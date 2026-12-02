diff --git a/.bkit/cli.md b/.bkit/cli.md
index 750ec97c6..230c8e976 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -384,11 +384,11 @@ Run the deepest declared local gate, or one test file to record a red and audit
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
+| `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict. |
 | `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
-| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 7c0283229..def1d9af9 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -384,11 +384,11 @@ Run the deepest declared local gate, or one test file to record a red and audit
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
+| `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict. |
 | `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
-| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 77f8ef636..39e1852d2 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -42,7 +42,7 @@ Skill selection and activation within every workflow follow `.agents/skills.md`
 
 ## Helper fallback accounting
 
-A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`. Its results retain the original red routing.
+A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or tampered captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
@@ -312,7 +312,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file, q, answer, by, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?}` | One answer to question `q` of a decision file; `by` = `owner`, `headless`, `rerun` or `ship`. Written only by `bkit decisions apply` (and ship's deferrals); `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result.
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
-| `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, tested?, failedTests?, failedTestsTruncated?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run. A tests-lock wait (exit 81) writes no row. Not folded, never a step's finish row. Step minutes skip it. |
+| `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
 | `completeness` | `{type, workflow, at, verdict, preJournal, journalSuspect, observed, evidenceHoles, stepHoles, unexercised, unexpected, unattributable, sourceSha}` | The run's completeness verdict, appended at close. `verdict` `CLEAN\|HOLEY` (evidence + step holes only); `preJournal` = the run has no `engine-call` rows (steps-only); `journalSuspect` = closing engine journals but recorded none. A run that closes twice carries one per close; the read path takes the last. Not folded; step minutes skip it. |
 | `ship-gate-refusal` | `{type, workflow, at, exitCode, head}` | One `bkit runs gate` refusal at Step 10, with the gate's exit code and the head it asserted against. Not folded. |
@@ -418,7 +418,7 @@ Reading does not remove the log, so a retried status block re-emits the same arr
 
 `context fetch` and `run-block` pick the profile from the block's `context=`; every other caller passes one explicitly. `bkit stats` reports nothing about clamping, because its sources are the committed ledgers and the clamp log is transient under gitignored `tmp/`. The `context-fetch` status row carries `clampSummary` instead: the same clamp records totalled per context — `artifacts` written, `origLines` / `keptLines` and `origBytes` / `keptBytes` fetched → kept (a table-rendered fetch counts what its block printed as fetched), and `table` / `raw` (how many artifacts were written as a markdown table vs as printed; a record with no `render` counts as neither).
 
-**Gate logs write to the outbox, then copy in.** `bkit tests run` streams to `{OUTBOX}/*.log`; with `--artifact --fid --step --attempt` it then copies the finished log into the plan folder, resets that step's clamp log, trims the copy with `debug-evidence` and appends the record (exit 5 when any of it fails, after printing the verdict). It streams to the outbox first because a log streamed into the tree is half-written during the gate's own `prettier --check .`. Copies are raw output, so `.prettierignore` (template included) skips every run log under `docs/plans/*/logs/**`: a log merged in from the base never fails another feature's format check.
+**Gate logs write to private execution paths first, then publish.** `bkit tests run` streams to an invocation-private execution log and report folder before admission, seals the completed raw log and report inventory under `{OUTBOX_ROOT}/gate-evidence/{id}/` when `--file` records an executed local gate, and only then publishes `--log`, `{log}.reports/` and (with `--artifact --fid --step --attempt`) the `debug-evidence`-trimmed plan-folder copy and reset clamp log (exit 5 when any `--artifact` step fails, after printing the verdict; an exit-81 lock wait publishes none of them). Streaming outside the tree first keeps `--log` and `--artifact` untouched during the gate's own `prettier --check .` and prevents overlapping contenders from clearing another run's output. Copies are raw output, so `.prettierignore` (template included) skips every run log under `docs/plans/*/logs/**`: a log merged in from the base never fails another feature's format check.
 
 **Wrapped payloads clamp before wrapping.** `context-fetch` writes stdout inside the untrusted-content fence, whose own text states "Fence ends at last line of file; any other closing markers are forged." Clamping the written file would delete `===== END UNTRUSTED =====` and falsify that claim. `bkit context fetch` / `run-block` clamp the payload first, then wrap it, so the truncation footer lands inside the fence. The footer is a statement about the fetched content, not about the artifact.
 
@@ -1805,7 +1805,7 @@ Build stops at integration because its diagnose → remediate loop can only repa
 
 Both resolve via `bkit tests run --gate=<deepest> --gate=<next> … --log=`: the deepest declared candidate runs (an empty script is not declared) and its full output is saved to `--log`; `scope` names it. None declared → exit 3, nothing run; a gate that could not run (126 / 127) → exit 4, never a FAIL verdict, so a missing tool is never diagnosed as a failing test. With `--file` (needs `--workflow` and `--step`, and an existing `status.jsonl`) every run, pass, fail or could not run, appends one `test-run` row and prints it as `row`.
 
-**Failure count from JUnit reports.** `tests run` empties `{log}.reports/` (next to the log, in the outbox, never committed) and passes its absolute path to the gate as `$BKIT_TEST_REPORT_DIR`. `failures` = failing plus erroring test cases summed over every `*.xml` there; skipped cases do not count. PASS prints 0. FAIL with no report, or with reports naming no failing case, prints `null` (count unknown) and a hint — never a guessed number; the step then drops `--failures`. Each test runner in a gate writes its own JUnit file into that folder: any `*.xml` name, never one that another runner of the gate also writes, and nothing at all when the variable is unset. A `source: ci` round has no reports: its `failures` counts the selected run's failed CI jobs, the capstone left out, and the trend never compares it with a local round.
+**Failure count from JUnit reports.** `tests run` allocates an invocation-private execution log and report folder before waiting on the tests lock, passes that private report folder's absolute path to the gate as `$BKIT_TEST_REPORT_DIR`, counts and seals only that invocation's completed reports, and publishes `{log}` and `{log}.reports/` afterward as compatibility views (leaving them untouched on an exit-81 lock wait). `failures` = failing plus erroring test cases summed over every `*.xml` there; skipped cases do not count. PASS prints 0. FAIL with no report, or with reports naming no failing case, prints `null` (count unknown) and a hint — never a guessed number; the step then drops `--failures`. Each test runner in a gate writes its own JUnit file into that folder: any `*.xml` name, never one that another runner of the gate also writes, and nothing at all when the variable is unset. A `source: ci` round has no reports: its `failures` counts the selected run's failed CI jobs, the capstone left out, and the trend never compares it with a local round.
 
 A repo with no integration tier is visibly gated at `bkit:gate:static-unit` instead of quietly claiming more. `[live=off]` in the session prompt drops debug's live candidate (`status route --prompt-file` prints the remaining `gates`); no live gate declared → CONCERNS + `testsLiveSkipped`.
 
diff --git a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
index 7d10a8c13..23ae34cfa 100644
--- a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
@@ -49,6 +49,7 @@ function failedGateWithPassingFix() {
     [
       'import fs from "node:fs";',
       'import path from "node:path";',
+      'fs.mkdirSync("tmp", { recursive: true });',
       'const red = fs.existsSync("gate-red");',
       'fs.appendFileSync("tmp/invocations", red ? "F" : "P");',
       'fs.writeFileSync("tmp/selected.json", JSON.stringify(process.argv.slice(2)));',
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index e465b97cd..29c4d3b37 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -111,10 +111,16 @@ export function runGateUnderLock(
 
 /**
  * The failing plus erroring cases across every `*.xml` under `dir`: `[]` for reports with
- * none, null when there is no report.
+ * none, null when there is no report. Preserves recursive enumeration order.
  */
 export function reportFailures(dir: string): JunitCase[] | null {
-  return readFailureReports(dir)?.all ?? null;
+  const xml = (fs.readdirSync(dir, { recursive: true }) as string[]).filter(
+    (f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile(),
+  );
+  if (xml.length === 0) return null;
+  return xml
+    .flatMap((f) => parseJunit(fs.readFileSync(path.join(dir, f), "utf-8")))
+    .filter((c) => c.state === "failure" || c.state === "error");
 }
 
 export interface FailureReports {
@@ -124,10 +130,158 @@ export interface FailureReports {
   hashes: Map<string, string>;
 }
 
+export interface OutputProvenance {
+  /** Normalized POSIX path relative to checkout `top`, or null when outside `top`. */
+  repoRel: string | null;
+  /** Resolved path on disk when written. */
+  resolvedPath: string;
+  /** True when the path already existed in the tested snapshot before the gate wrote it. */
+  preExisted: boolean;
+  /** SHA-256 of the command-written file bytes, or null when not written. */
+  sha256: string | null;
+  bytes: number | null;
+}
+
+export interface CapturedReportEntry {
+  rel: string;
+  sealedRel: string;
+  sha256: string;
+  bytes: number;
+  output: OutputProvenance;
+  failures: JunitCase[];
+}
+
+export interface LocalGateManifest {
+  kind: "bkit-local-gate-evidence";
+  version: 1;
+  id: string;
+  row: {
+    workflow: string;
+    workflowStartedAt: string | null;
+    step: string;
+    attempt: number | null;
+    run: number;
+    source: "local";
+    verdict: string | null;
+    exitCode: number;
+    failures: number | null;
+    scope: string;
+    log: string;
+    resolvedLog: string;
+    artifact: string | null;
+    tested: string | null;
+    failedTests: string[] | null;
+    failedTestsTruncated: boolean;
+  };
+  rawLog: {
+    sealedRel: string;
+    sha256: string;
+    bytes: number;
+    output: OutputProvenance;
+  };
+  artifactOutput: OutputProvenance | null;
+  clampOutput?: OutputProvenance | null;
+  reportsComplete: boolean;
+  reports: CapturedReportEntry[];
+}
+
+/** The most failing-test names one `test-run` row keeps. */
+export const FAILED_TESTS_CAP = 100;
+
+/**
+ * The `failedTests` row fields for `names`: unique, sorted, at most `FAILED_TESTS_CAP`, with
+ * `failedTestsTruncated` when cut; none when `names` is empty.
+ */
+export function failedTestsField(names: readonly string[]): {
+  failedTests?: string[];
+  failedTestsTruncated?: true;
+} {
+  const unique = [...new Set(names.filter((n) => n !== ""))].sort();
+  if (unique.length === 0) return {};
+  return unique.length > FAILED_TESTS_CAP
+    ? { failedTests: unique.slice(0, FAILED_TESTS_CAP), failedTestsTruncated: true }
+    : { failedTests: unique };
+}
+
+/** Resolve existing ancestor directories without dereferencing `target` itself. */
+export function resolvePreservingLeaf(target: string): string {
+  const abs = path.resolve(target);
+  const tail: string[] = [path.basename(abs)];
+  let cur = path.dirname(abs);
+  while (cur !== path.dirname(cur)) {
+    if (fs.lstatSync(cur, { throwIfNoEntry: false }) !== undefined) {
+      return path.join(fs.realpathSync(cur), ...tail.reverse());
+    }
+    tail.push(path.basename(cur));
+    cur = path.dirname(cur);
+  }
+  return abs;
+}
+
+/** Normalized POSIX path inside `top`, or null when `fullPath` lies outside `top`. */
+export function checkoutRelPath(top: string, fullPath: string): string | null {
+  const direct = path.relative(top, path.resolve(fullPath));
+  if (
+    direct !== "" &&
+    direct !== ".." &&
+    !direct.startsWith(`..${path.sep}`) &&
+    !path.isAbsolute(direct)
+  ) {
+    const posixDirect = direct.split(path.sep).join("/");
+    return posixDirect.split("/").includes("..") ? null : posixDirect;
+  }
+  const realTop = fs.lstatSync(top, { throwIfNoEntry: false }) ? fs.realpathSync(top) : top;
+  const rel = path.relative(realTop, resolvePreservingLeaf(fullPath));
+  if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
+    return null;
+  const posixRel = rel.split(path.sep).join("/");
+  return posixRel.split("/").includes("..") ? null : posixRel;
+}
+
+export interface InventoryReport {
+  rel: string;
+  sealedRel: string;
+  rawBytes: Buffer;
+  sha256: string;
+  bytes: number;
+  cases: JunitCase[];
+  failures: JunitCase[];
+}
+
 export const fileHash = (file: string): string =>
   createHash("sha256").update(fs.readFileSync(file)).digest("hex");
 
-/** Preserve every formal occurrence; a copied report contributes only once to a diagnostic. */
+/** Inventory every regular `*.xml` report under `dir` (including passing-only XML) in deterministic order. */
+export function inventoryJunitReports(dir: string): InventoryReport[] {
+  if (!fs.existsSync(dir)) return [];
+  const entries = (fs.readdirSync(dir, { recursive: true }) as string[])
+    .filter((f) => f.endsWith(".xml") && fs.lstatSync(path.join(dir, f)).isFile())
+    .map((f) => ({ fsRel: f, rel: f.split(path.sep).join("/") }))
+    .filter(
+      ({ rel }) =>
+        rel !== "" &&
+        !rel.startsWith("/") &&
+        !rel.split("/").some((seg) => seg === "" || seg === "." || seg === ".."),
+    )
+    .sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
+  return entries.map(({ fsRel, rel }) => {
+    const rawBytes = fs.readFileSync(path.join(dir, fsRel));
+    const sha256 = createHash("sha256").update(rawBytes).digest("hex");
+    const cases = parseJunit(rawBytes.toString("utf8"));
+    const failures = cases.filter((c) => c.state === "failure" || c.state === "error");
+    return {
+      rel,
+      sealedRel: `reports/${rel}`,
+      rawBytes,
+      sha256,
+      bytes: rawBytes.byteLength,
+      cases,
+      failures,
+    };
+  });
+}
+
+/** Preserve every formal occurrence; a copied report contributes only once to a legacy summary. */
 export function readFailureReports(dir: string): FailureReports | null {
   const xml = (fs.readdirSync(dir, { recursive: true }) as string[]).filter(
     (f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile(),
@@ -135,7 +289,7 @@ export function readFailureReports(dir: string): FailureReports | null {
   if (xml.length === 0) return null;
   const hashes = new Map<string, string>();
   const seen = new Map<string, JunitCase[]>();
-  const all = xml.sort().flatMap((file) => {
+  const all = xml.flatMap((file) => {
     const bytes = fs.readFileSync(path.join(dir, file));
     const hash = createHash("sha256").update(bytes).digest("hex");
     const copy = seen.get(hash);
diff --git a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
index 9ff982984..63406690e 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
@@ -2,26 +2,38 @@
 // reachable as `refs/remotes/origin/dev`, the package runner is the gate fixture, and `gh` is the
 // PATH-shimmed stub. Integration-tier: every case runs the verb against a real checkout.
 
-import { spawnSync } from "node:child_process";
-import * as fs from "node:fs";
+import { type ChildProcess, spawnSync } from "node:child_process";
+import fsModule, * as fs from "node:fs";
+import { syncBuiltinESMExports } from "node:module";
 import * as os from "node:os";
 import * as path from "node:path";
+import { setTimeout as delay } from "node:timers/promises";
+import { fileURLToPath } from "node:url";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
 
 import { useGateRunner } from "../../../../../vitest.gate-fixture";
-import { runCommand } from "../lib";
+import { spawnGroup, stopGroup } from "../../../../../vitest.process-group";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
+import { testRunProblem } from "../../ledgers/status";
+import { outboxRoot, runCommand } from "../lib";
 import { COMMANDS } from "../registry";
-import { caseLabel, readFailureReports } from "./junit";
-import { snapshotTree } from "./tests-changed";
+import { caseLabel, fileHash, readFailureReports } from "./junit";
+import { changedBetween, snapshotTree } from "./tests-changed";
 
 useGateRunner();
 
 vi.setConfig({ testTimeout: 60_000 });
 
+const REPO_ROOT = fileURLToPath(new URL("../../../../../", import.meta.url));
+const CLI_ENTRY = path.join(REPO_ROOT, ".bkit/core/engine/cli.ts");
+const LOCK_SCRIPT = path.join(REPO_ROOT, "scripts/ci/bkit-machine-lock.sh");
+const AWAKE_SCRIPT = path.join(REPO_ROOT, "scripts/ci/bkit-test-awake.mjs");
 const GH_BIN = path.resolve("tests/fixtures/gh/bin");
 const dirs: string[] = [];
-afterEach(() => {
+const activeChildren: ChildProcess[] = [];
+afterEach(async () => {
+  for (const child of activeChildren.splice(0)) await stopGroup(child);
   vi.unstubAllEnvs();
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
@@ -295,8 +307,627 @@ function recordFailedGate(f: Fixture) {
   return tested;
 }
 
+const PRODUCER_GATE = `import fs from "node:fs";
+import path from "node:path";
+
+const specPath = process.env.BKIT_GATE_SPEC_FILE;
+const spec = specPath ? JSON.parse(fs.readFileSync(specPath, "utf8")) : {};
+if (spec.enteredMarker) {
+  fs.mkdirSync(path.dirname(spec.enteredMarker), { recursive: true });
+  fs.writeFileSync(spec.enteredMarker, "entered\\n");
+}
+if (spec.logLine) process.stdout.write(spec.logLine + "\\n");
+const reportDir = process.env.BKIT_TEST_REPORT_DIR;
+if (reportDir && spec.reports) {
+  for (const [rel, xml] of Object.entries(spec.reports)) {
+    const dest = path.join(reportDir, rel);
+    fs.mkdirSync(path.dirname(dest), { recursive: true });
+    fs.writeFileSync(dest, String(xml));
+  }
+}
+if (spec.wroteMarker) {
+  fs.mkdirSync(path.dirname(spec.wroteMarker), { recursive: true });
+  fs.writeFileSync(spec.wroteMarker, "wrote\\n");
+}
+if (spec.waitFile) {
+  const deadline = Date.now() + 10_000;
+  const pause = new Int32Array(new SharedArrayBuffer(4));
+  while (!fs.existsSync(spec.waitFile) && Date.now() < deadline) {
+    Atomics.wait(pause, 0, 0, 20);
+  }
+}
+process.exit(spec.exitCode ?? 1);
+`;
+
+const PRODUCER_RUNNER = `import fs from "node:fs";
+import path from "node:path";
+
+const diagPath = process.env.BKIT_DIAG_SPEC_FILE;
+const rawDiag = diagPath && fs.existsSync(diagPath) ? JSON.parse(fs.readFileSync(diagPath, "utf8")) : null;
+const diag =
+  rawDiag && (!rawDiag.targetCwd || fs.realpathSync(process.cwd()) === fs.realpathSync(rawDiag.targetCwd))
+    ? rawDiag
+    : null;
+
+if (diag) {
+  if (diag.callsFile) {
+    fs.mkdirSync(path.dirname(diag.callsFile), { recursive: true });
+    fs.appendFileSync(diag.callsFile, JSON.stringify(process.argv.slice(2)) + "\\n");
+  }
+  if (diag.writeFiles) {
+    for (const [target, content] of Object.entries(diag.writeFiles)) {
+      fs.mkdirSync(path.dirname(target), { recursive: true });
+      fs.writeFileSync(target, String(content));
+    }
+  }
+  if (diag.lockStatus) {
+    if (process.env.LOCAL_STACK_LOCK_STATUS_FILE) {
+      fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, diag.lockStatus);
+    }
+    process.exit(diag.exitCode ?? 75);
+  }
+  if (diag.reports || diag.defaultReport !== undefined) {
+    const xml = diag.reports?.[process.argv[2]] ?? diag.defaultReport;
+    if (xml && process.env.BKIT_TEST_REPORT) {
+      fs.writeFileSync(process.env.BKIT_TEST_REPORT, xml);
+    }
+    process.exit(diag.exitCode ?? 0);
+  }
+}
+
+${RUNNER.replace('import fs from "node:fs";\n', "")}`;
+
+interface GateRunSpec {
+  enteredMarker?: string;
+  wroteMarker?: string;
+  waitFile?: string;
+  logLine?: string;
+  reports?: Record<string, string>;
+  exitCode?: number;
+}
+
+interface DiagRunnerSpec {
+  targetCwd?: string;
+  callsFile?: string;
+  writeFiles?: Record<string, string>;
+  lockStatus?: string;
+  reports?: Record<string, string>;
+  defaultReport?: string;
+  exitCode?: number;
+}
+
+function producerFixture(
+  files: Record<string, string>,
+  opts: { withMachineLock?: boolean; branchFiles?: Record<string, string> } = {},
+) {
+  const gateCmd = opts.withMachineLock
+    ? "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node formal-gate.mjs"
+    : "node formal-gate.mjs";
+  const pkg = {
+    scripts: {
+      "bkit:test:file": 'node runner.mjs "$@"',
+      "bkit:gate:static-unit": gateCmd,
+    },
+  };
+  const f = fixture({
+    baseFiles: files,
+    branchFiles: opts.branchFiles,
+    basePackage: pkg,
+    branchPackage: pkg,
+  });
+  write(f.cwd, "runner.mjs", PRODUCER_RUNNER);
+  write(f.cwd, "formal-gate.mjs", PRODUCER_GATE);
+  if (opts.withMachineLock) {
+    fs.mkdirSync(path.join(f.cwd, "scripts/ci"), { recursive: true });
+    fs.copyFileSync(LOCK_SCRIPT, path.join(f.cwd, "scripts/ci/bkit-machine-lock.sh"));
+    fs.chmodSync(path.join(f.cwd, "scripts/ci/bkit-machine-lock.sh"), 0o755);
+    fs.copyFileSync(AWAKE_SCRIPT, path.join(f.cwd, "scripts/ci/bkit-test-awake.mjs"));
+    fs.chmodSync(path.join(f.cwd, "scripts/ci/bkit-test-awake.mjs"), 0o755);
+  }
+  git(f.cwd, "add", "-A");
+  git(f.cwd, "commit", "-q", "-m", "producer-harness");
+  fs.appendFileSync(
+    f.status,
+    `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" })}\n`,
+  );
+  const diagSpecFile = path.join(f.root, "diag-spec.json");
+  vi.stubEnv("BKIT_DIAG_SPEC_FILE", diagSpecFile);
+  const setDiagRunner = (diag: DiagRunnerSpec | null) => {
+    if (diag === null) {
+      fs.rmSync(diagSpecFile, { force: true });
+      return;
+    }
+    fs.writeFileSync(diagSpecFile, JSON.stringify({ targetCwd: f.cwd, ...diag }));
+  };
+  return { ...f, diagSpecFile, setDiagRunner };
+}
+type ProducerFixture = ReturnType<typeof producerFixture>;
+
+function statusRows(statusFile: string): Record<string, unknown>[] {
+  return fs
+    .readFileSync(statusFile, "utf8")
+    .trim()
+    .split("\n")
+    .filter(Boolean)
+    .map((line) => JSON.parse(line) as Record<string, unknown>);
+}
+
+interface LocalEvidenceRef {
+  version: number;
+  id: string;
+  manifest: string;
+  sha256: string;
+}
+
+function listFilesRecursive(dir: string): string[] {
+  if (!fs.existsSync(dir)) return [];
+  return (fs.readdirSync(dir, { recursive: true }) as string[])
+    .map((rel) => path.join(dir, rel))
+    .filter((p) => fs.statSync(p, { throwIfNoEntry: false })?.isFile());
+}
+
+function validateBoundCapture(cwd: string, row: Record<string, unknown>) {
+  expect(testRunProblem(row)).toBeNull();
+  const ref = row.localEvidence as LocalEvidenceRef | undefined;
+  expect(ref).toMatchObject({
+    version: 1,
+    id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
+    manifest: expect.any(String),
+    sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
+  });
+  const outbox = outboxRoot(cwd);
+  expect(outbox).not.toBeNull();
+  const evidenceDir = path.resolve(outbox!, "gate-evidence", ref!.id);
+  const manifestPath = path.resolve(outbox!, ref!.manifest);
+  expect(manifestPath.startsWith(evidenceDir + path.sep)).toBe(true);
+  expect(fs.statSync(manifestPath).isFile()).toBe(true);
+  expect(fileHash(manifestPath)).toBe(ref!.sha256);
+  const manifestText = fs.readFileSync(manifestPath, "utf8");
+  const manifest = JSON.parse(manifestText) as Record<string, unknown>;
+  expect(typeof manifest).toBe("object");
+  const sealedFiles = listFilesRecursive(evidenceDir).filter((p) => p !== manifestPath);
+  const sealedContents = sealedFiles.map((p) => fs.readFileSync(p, "utf8")).join("\n");
+  return {
+    row,
+    ref: ref!,
+    outbox: outbox!,
+    evidenceDir,
+    manifestPath,
+    manifestText,
+    manifest,
+    sealedFiles,
+    sealedContents,
+  };
+}
+
+let specSeq = 0;
+async function runGateProducer(
+  f: ProducerFixture,
+  gateSpec: GateRunSpec,
+  opts: {
+    log?: string;
+    step?: string;
+    workflow?: string;
+    attempt?: number;
+    artifact?: string;
+    fid?: string;
+  } = {},
+) {
+  specSeq += 1;
+  const specFile = path.join(f.root, `gate-spec-${specSeq}.json`);
+  fs.writeFileSync(specFile, JSON.stringify(gateSpec));
+  const prev = process.env.BKIT_GATE_SPEC_FILE;
+  vi.stubEnv("BKIT_GATE_SPEC_FILE", specFile);
+  try {
+    const argv = [
+      "tests",
+      "run",
+      "--gate=bkit:gate:static-unit",
+      `--workflow=${opts.workflow ?? "build"}`,
+      `--step=${opts.step ?? "build-group-gate-1"}`,
+      `--file=${f.status}`,
+      `--log=${opts.log ?? f.log}`,
+      ...(opts.attempt === undefined ? [] : [`--attempt=${opts.attempt}`]),
+      ...(opts.fid === undefined ? [] : [`--fid=${opts.fid}`]),
+      ...(opts.artifact === undefined ? [] : [`--artifact=${opts.artifact}`]),
+    ];
+    return await bkit(f.cwd, ...argv);
+  } finally {
+    if (prev === undefined) vi.stubEnv("BKIT_GATE_SPEC_FILE", "");
+    else vi.stubEnv("BKIT_GATE_SPEC_FILE", prev);
+  }
+}
+
+async function runFailedGate(
+  f: ProducerFixture,
+  gateSpec: GateRunSpec,
+  opts: {
+    log?: string;
+    step?: string;
+    workflow?: string;
+    attempt?: number;
+    artifact?: string;
+    fid?: string;
+  } = {},
+) {
+  const result = await runGateProducer(f, gateSpec, opts);
+  expect(result.code, result.err).toBe(1);
+  const capture = validateBoundCapture(f.cwd, result.json.row as Record<string, unknown>);
+  return { result, row: result.json.row as Record<string, unknown>, capture };
+}
+
+function cleanLockEnv(extra: Record<string, string>): NodeJS.ProcessEnv {
+  const env: NodeJS.ProcessEnv = { ...process.env };
+  for (const key of Object.keys(env)) {
+    if (key.startsWith("LOCAL_STACK_LOCK_") || key.startsWith("GIT_")) delete env[key];
+  }
+  return { ...env, ...extra };
+}
+
+function spawnCli(cwd: string, argv: string[], env: NodeJS.ProcessEnv) {
+  const child = spawnGroup(requireTsx(), [CLI_ENTRY, ...argv, "--json"], {
+    cwd,
+    env,
+    stdio: ["ignore", "pipe", "pipe"],
+  });
+  activeChildren.push(child);
+  const stdout: Buffer[] = [];
+  const stderr: Buffer[] = [];
+  child.stdout.on("data", (chunk: Buffer) => stdout.push(chunk));
+  child.stderr.on("data", (chunk: Buffer) => stderr.push(chunk));
+  const wait = () =>
+    new Promise<{ code: number | null; json: Record<string, unknown> | undefined; err: string }>(
+      (resolve) => {
+        const done = () => {
+          const outText = Buffer.concat(stdout).toString("utf8").trim();
+          resolve({
+            code: child.exitCode,
+            json: outText ? (JSON.parse(outText) as Record<string, unknown>) : undefined,
+            err: Buffer.concat(stderr).toString("utf8"),
+          });
+        };
+        if (child.exitCode !== null || child.signalCode !== null) done();
+        else child.once("close", done);
+      },
+    );
+  return { child, wait };
+}
+
+async function stopCli(cli: ReturnType<typeof spawnCli> | undefined): Promise<void> {
+  if (cli) await stopGroup(cli.child);
+}
+
+async function waitForFile(target: string, timeoutMs = 10_000): Promise<void> {
+  const deadline = Date.now() + timeoutMs;
+  while (!fs.existsSync(target)) {
+    if (Date.now() >= deadline) throw new Error(`timed out waiting for ${target}`);
+    await delay(20);
+  }
+}
+
+function interruptSecondEvidenceWrite(armedMarker: string) {
+  const realCopy = fs.copyFileSync;
+  const realWrite = fs.writeFileSync;
+  const marker = `${path.sep}gate-evidence${path.sep}`;
+  let writes = 0;
+  const maybeFail = (dest: unknown) => {
+    if (!fs.existsSync(armedMarker)) return;
+    if (typeof dest !== "string" || !dest.includes(marker)) return;
+    writes += 1;
+    if (writes >= 2) {
+      throw Object.assign(new Error("EIO: interrupted capture publication"), { code: "EIO" });
+    }
+  };
+  const copySpy = vi.spyOn(fsModule, "copyFileSync").mockImplementation((...args) => {
+    maybeFail(args[1]);
+    return realCopy(...args);
+  });
+  const writeSpy = vi.spyOn(fsModule, "writeFileSync").mockImplementation((...args) => {
+    maybeFail(args[0]);
+    return realWrite(...args);
+  });
+  syncBuiltinESMExports();
+  return {
+    writes: () => writes,
+    restore: () => {
+      copySpy.mockRestore();
+      writeSpy.mockRestore();
+      syncBuiltinESMExports();
+    },
+  };
+}
+
+describe("local gate evidence capture", () => {
+  it("captures the original local gate generation at completion", async () => {
+    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
+    const manyCases = Array.from(
+      { length: 102 },
+      (_, i) =>
+        `<testcase file="tests/widget.test.ts" classname="OriginalSuite" name="case-${String(i).padStart(3, "0")}"><failure message="red-${i}"/></testcase>`,
+    ).join("");
+    const first = await runFailedGate(f, {
+      logLine: "original-gate-log-generation-1",
+      reports: { "suite.xml": `<testsuite>${manyCases}</testsuite>` },
+    });
+    expect(first.row).toMatchObject({
+      verdict: "FAIL",
+      failures: 102,
+      failedTestsTruncated: true,
+    });
+    expect((first.row.failedTests as string[]).length).toBe(100);
+    expect(first.capture.sealedContents).toContain("OriginalSuite");
+    expect(first.capture.sealedContents).toContain("case-101");
+    expect(first.capture.sealedContents).toContain("original-gate-log-generation-1");
+
+    // Replacing the shared compatibility report and log on disk cannot alter the captured generation.
+    fs.writeFileSync(f.log, "replaced-log\n");
+    write(
+      `${f.log}.reports`,
+      "suite.xml",
+      '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="case-000"><failure message="later"/></testcase></testsuite>',
+    );
+    const rechecked = validateBoundCapture(f.cwd, first.row);
+    expect(rechecked.ref).toEqual(first.capture.ref);
+    expect(rechecked.sealedContents).toContain("OriginalSuite");
+    expect(rechecked.sealedContents).toContain("case-101");
+    expect(rechecked.sealedContents).not.toContain("LaterSuite");
+
+    // Interrupting publication after one real file write preserves the formal result with no partial reference.
+    const armed = path.join(f.root, "sync/interrupted-gate-wrote");
+    const hook = interruptSecondEvidenceWrite(armed);
+    let interrupted: Awaited<ReturnType<typeof runGateProducer>>;
+    try {
+      interrupted = await runGateProducer(f, {
+        wroteMarker: armed,
+        logLine: "interrupted-gate-log",
+        reports: {
+          "a.xml":
+            '<testsuite><testcase file="tests/widget.test.ts" classname="InterruptedA" name="one"><failure message="a"/></testcase></testsuite>',
+          "b.xml":
+            '<testsuite><testcase file="tests/widget.test.ts" classname="InterruptedB" name="two"><failure message="b"/></testcase></testsuite>',
+        },
+      });
+    } finally {
+      hook.restore();
+    }
+    expect(hook.writes()).toBeGreaterThanOrEqual(2);
+    expect(interrupted.code).toBe(1);
+    expect(interrupted.json.row).toMatchObject({
+      verdict: "FAIL",
+      exitCode: 1,
+      failures: 2,
+      failedTests: ["tests/widget.test.ts > one", "tests/widget.test.ts > two"],
+    });
+    expect(interrupted.json.row).not.toHaveProperty("localEvidence");
+    expect(testRunProblem(interrupted.json.row)).toBeNull();
+
+    // A subsequent retry allocates a fresh generation distinct from earlier attempts.
+    const retry = await runFailedGate(f, {
+      logLine: "retry-gate-log",
+      reports: {
+        "retry.xml":
+          '<testsuite><testcase file="tests/widget.test.ts" classname="RetrySuite" name="displays value"><failure message="retry"/></testcase></testsuite>',
+      },
+    });
+    expect(retry.capture.ref.id).not.toBe(first.capture.ref.id);
+    expect(retry.capture.sealedContents).toContain("RetrySuite");
+    expect(retry.capture.sealedContents).not.toContain("OriginalSuite");
+    expect(retry.capture.sealedContents).not.toContain("InterruptedA");
+  });
+
+  it("isolates two overlapping executed gates sharing requested output paths", async () => {
+    const f = producerFixture(
+      {
+        "tests/a.test.ts": spec({ alpha: "pass" }),
+        "tests/b.test.ts": spec({ beta1: "pass", beta2: "pass" }),
+      },
+      { withMachineLock: true },
+    );
+    const xdgCache = path.join(f.root, "xdg-cache");
+    const firstWrote = path.join(f.root, "sync/first-wrote");
+    const secondWrote = path.join(f.root, "sync/second-wrote");
+    const releaseFirst = path.join(f.root, "sync/release-first");
+    const releaseSecond = path.join(f.root, "sync/release-second");
+    const spec1 = path.join(f.root, "overlap-spec-1.json");
+    const spec2 = path.join(f.root, "overlap-spec-2.json");
+    fs.writeFileSync(
+      spec1,
+      JSON.stringify({
+        wroteMarker: firstWrote,
+        waitFile: releaseFirst,
+        logLine: "overlap-first-private-log",
+        reports: {
+          "shared.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="FirstSuite" name="alpha"><failure message="one"/></testcase></testsuite>',
+        },
+      }),
+    );
+    fs.writeFileSync(
+      spec2,
+      JSON.stringify({
+        wroteMarker: secondWrote,
+        waitFile: releaseSecond,
+        logLine: "overlap-second-private-log",
+        reports: {
+          "shared.xml":
+            '<testsuite><testcase file="tests/b.test.ts" classname="SecondSuite" name="beta1"><failure message="two"/></testcase><testcase file="tests/b.test.ts" classname="SecondSuite" name="beta2"><failure message="three"/></testcase></testsuite>',
+        },
+      }),
+    );
+    const commonArgs = [
+      "tests",
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${f.status}`,
+      `--log=${f.log}`,
+    ];
+    const run1 = spawnCli(
+      f.cwd,
+      [...commonArgs, "--who=overlap-1"],
+      cleanLockEnv({
+        XDG_CACHE_HOME: xdgCache,
+        BKIT_TEST_SLOTS: "2",
+        BKIT_GATE_SPEC_FILE: spec1,
+      }),
+    );
+    let run2: ReturnType<typeof spawnCli> | undefined;
+    try {
+      await waitForFile(firstWrote);
+      run2 = spawnCli(
+        f.cwd,
+        [...commonArgs, "--who=overlap-2"],
+        cleanLockEnv({
+          XDG_CACHE_HOME: xdgCache,
+          BKIT_TEST_SLOTS: "2",
+          BKIT_GATE_SPEC_FILE: spec2,
+        }),
+      );
+      await waitForFile(secondWrote);
+      fs.writeFileSync(releaseFirst, "go\n");
+      const res1 = await run1.wait();
+      fs.writeFileSync(releaseSecond, "go\n");
+      const res2 = await run2.wait();
+
+      expect(res1.code, res1.err).toBe(1);
+      expect(res2.code, res2.err).toBe(1);
+      const row1 = res1.json!.row as Record<string, unknown>;
+      const row2 = res2.json!.row as Record<string, unknown>;
+      expect(row1).toMatchObject({
+        verdict: "FAIL",
+        failures: 1,
+        failedTests: ["tests/a.test.ts > alpha"],
+      });
+      expect(row2).toMatchObject({
+        verdict: "FAIL",
+        failures: 2,
+        failedTests: ["tests/b.test.ts > beta1", "tests/b.test.ts > beta2"],
+      });
+      const cap1 = validateBoundCapture(f.cwd, row1);
+      const cap2 = validateBoundCapture(f.cwd, row2);
+      expect(cap1.ref.id).not.toBe(cap2.ref.id);
+      expect(cap1.sealedContents).toContain("overlap-first-private-log");
+      expect(cap1.sealedContents).toContain("FirstSuite");
+      expect(cap1.sealedContents).not.toContain("overlap-second-private-log");
+      expect(cap1.sealedContents).not.toContain("SecondSuite");
+      expect(cap2.sealedContents).toContain("overlap-second-private-log");
+      expect(cap2.sealedContents).toContain("SecondSuite");
+      expect(cap2.sealedContents).not.toContain("overlap-first-private-log");
+      expect(cap2.sealedContents).not.toContain("FirstSuite");
+    } finally {
+      fs.mkdirSync(path.dirname(releaseFirst), { recursive: true });
+      fs.writeFileSync(releaseFirst, "cleanup\n");
+      fs.writeFileSync(releaseSecond, "cleanup\n");
+      await stopCli(run1);
+      await stopCli(run2);
+    }
+  });
+
+  it("keeps a queue-only contender from changing another gate's evidence", async () => {
+    const f = producerFixture(
+      { "tests/a.test.ts": spec({ held: "pass" }) },
+      { withMachineLock: true },
+    );
+    const xdgCache = path.join(f.root, "xdg-cache");
+    const holderWrote = path.join(f.root, "sync/holder-wrote");
+    const releaseHolder = path.join(f.root, "sync/release-holder");
+    const contenderEntered = path.join(f.root, "sync/contender-entered");
+    const holderSpec = path.join(f.root, "holder-spec.json");
+    const contenderSpec = path.join(f.root, "contender-spec.json");
+    fs.writeFileSync(
+      holderSpec,
+      JSON.stringify({
+        wroteMarker: holderWrote,
+        waitFile: releaseHolder,
+        logLine: "holder-exclusive-log-bytes",
+        reports: {
+          "shared.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="HolderSuite" name="held"><failure message="holder"/></testcase></testsuite>',
+        },
+      }),
+    );
+    fs.writeFileSync(
+      contenderSpec,
+      JSON.stringify({
+        enteredMarker: contenderEntered,
+        logLine: "contender-should-never-run",
+        reports: {
+          "shared.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="ContenderSuite" name="bad"><failure message="contender"/></testcase></testsuite>',
+        },
+      }),
+    );
+    const commonArgs = [
+      "tests",
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${f.status}`,
+      `--log=${f.log}`,
+    ];
+    const holder = spawnCli(
+      f.cwd,
+      [...commonArgs, "--who=holder-gate", "--lock-wait-s=10"],
+      cleanLockEnv({
+        XDG_CACHE_HOME: xdgCache,
+        BKIT_TEST_SLOTS: "1",
+        BKIT_GATE_SPEC_FILE: holderSpec,
+      }),
+    );
+    let contender: ReturnType<typeof spawnCli> | undefined;
+    try {
+      await waitForFile(holderWrote);
+      contender = spawnCli(
+        f.cwd,
+        [...commonArgs, "--who=contender-gate", "--lock-wait-s=0"],
+        cleanLockEnv({
+          XDG_CACHE_HOME: xdgCache,
+          BKIT_TEST_SLOTS: "1",
+          BKIT_GATE_SPEC_FILE: contenderSpec,
+        }),
+      );
+      const contenderRes = await contender.wait();
+      expect(contenderRes.code, contenderRes.err).toBe(81);
+      expect(contenderRes.json).toMatchObject({
+        verdict: null,
+        exitCode: 75,
+        row: null,
+        lockHolder: expect.stringContaining("holder-gate"),
+      });
+      expect(fs.existsSync(contenderEntered)).toBe(false);
+
+      fs.writeFileSync(releaseHolder, "go\n");
+      const holderRes = await holder.wait();
+      expect(holderRes.code, holderRes.err).toBe(1);
+      const holderRow = holderRes.json!.row as Record<string, unknown>;
+      expect(holderRow).toMatchObject({
+        verdict: "FAIL",
+        failures: 1,
+        failedTests: ["tests/a.test.ts > held"],
+      });
+      const testRunRows = statusRows(f.status).filter((r) => r.type === "test-run");
+      expect(testRunRows).toHaveLength(1);
+      const holderCap = validateBoundCapture(f.cwd, holderRow);
+      expect(holderCap.sealedContents).toContain("holder-exclusive-log-bytes");
+      expect(holderCap.sealedContents).toContain("HolderSuite");
+      expect(holderCap.sealedContents).not.toContain("[machine-lock]");
+      expect(fs.readFileSync(f.log, "utf8")).toContain("holder-exclusive-log-bytes");
+      expect(fs.readFileSync(path.join(`${f.log}.reports`, "shared.xml"), "utf8")).toContain(
+        "HolderSuite",
+      );
+    } finally {
+      fs.mkdirSync(path.dirname(releaseHolder), { recursive: true });
+      fs.writeFileSync(releaseHolder, "cleanup\n");
+      await stopCli(holder);
+      await stopCli(contender);
+    }
+  });
+});
+
 describe("unchanged failed-file diagnosis", () => {
-  async function recordedPair(checkoutLog?: string) {
+  async function recordedPair(checkoutLog?: string, beforeGate?: (f: Fixture) => void) {
     const f = diagnosticFixture({
       "a.test.ts": spec({ one: "pass" }),
       "b.test.ts": spec({ two: "pass" }),
@@ -316,6 +947,7 @@ for (const [file, name] of [["a.test.ts","one"],["b.test.ts","two"]]) {
 }
 process.exit(1);`,
     );
+    beforeGate?.(f);
     const result = await bkit(
       f.cwd,
       "tests",
@@ -333,8 +965,14 @@ process.exit(1);`,
   it("retains the formal count when one report disappears or another report takes its place", async () => {
     const f = await recordedPair();
     expect((await diagnose(f)).json.diagnostic.verdict).toBe("PASS");
+    const capture = validateBoundCapture(
+      f.cwd,
+      statusRows(f.status).find((r) => r.type === "test-run")!,
+    );
     const dir = f.log + ".reports";
+    const sealedDir = path.join(capture.evidenceDir, "reports");
     fs.renameSync(path.join(dir, "b.test.ts.xml"), path.join(f.root, "saved.xml"));
+    fs.renameSync(path.join(sealedDir, "b.test.ts.xml"), path.join(f.root, "saved-sealed.xml"));
     const incomplete = { verdict: "unknown", formalFailures: 2, files: [] };
     expect((await diagnose(f)).json).toMatchObject({
       failing: 1,
@@ -342,12 +980,14 @@ process.exit(1);`,
       diagnostic: incomplete,
     });
     fs.copyFileSync(path.join(dir, "a.test.ts.xml"), path.join(dir, "b.test.ts.xml"));
+    fs.copyFileSync(path.join(sealedDir, "a.test.ts.xml"), path.join(sealedDir, "b.test.ts.xml"));
     expect((await diagnose(f)).json).toMatchObject({
       failing: 2,
       undetermined: 0,
       diagnostic: incomplete,
     });
     fs.renameSync(dir, path.join(f.root, "unavailable-reports"));
+    fs.renameSync(sealedDir, path.join(f.root, "unavailable-sealed-reports"));
     expect((await diagnose(f)).json).toMatchObject({
       verdict: "unknown",
       failing: 0,
@@ -383,15 +1023,21 @@ process.exit(1);`,
 
   it("requires the recorded failing names and keeps pre-existing files in the source comparison", async () => {
     const f = await recordedPair("evidence/gate.log");
-    const report = path.join(f.log + ".reports", "a.test.ts.xml");
-    const original = fs.readFileSync(report);
-    fs.writeFileSync(report, original.toString().replace('name="one"', 'name="unrecorded"'));
+    const originalStatus = fs.readFileSync(f.status, "utf8");
+    fs.writeFileSync(
+      f.status,
+      originalStatus.replace('"a.test.ts > one"', '"a.test.ts > unrecorded"'),
+    );
     expect((await diagnose(f)).json).toMatchObject({
       failing: 2,
       diagnostic: { verdict: "unknown", files: [], evidenceStatus: "unverified" },
     });
-    fs.writeFileSync(report, original);
-    // With a new gate, a pre-existing file at its output path belongs to the tested snapshot.
+    fs.writeFileSync(f.status, originalStatus);
+    // With a new workflow run, a pre-existing file at its output path belongs to the tested snapshot.
+    fs.appendFileSync(
+      f.status,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:05:00Z" })}\n`,
+    );
     fs.writeFileSync(f.log, "pre-existing checkout contents");
     const gate = await bkit(
       f.cwd,
@@ -413,7 +1059,9 @@ process.exit(1);`,
   });
 
   it("keeps a source file selected as the raw log in the checkout comparison", async () => {
-    const f = await recordedPair("evidence/new-source.mjs");
+    const f = await recordedPair("evidence/new-source.mjs", (x) => {
+      write(x.cwd, "evidence/new-source.mjs", "export const preExisting = true;\n");
+    });
     expect((await diagnose(f)).json.diagnostic).toMatchObject({
       evidenceStatus: "complete",
       sourceStatus: "changed",
@@ -459,21 +1107,18 @@ process.exit(1);`,
       { attribute: ' file="tests/./a.test.ts"', verdict: "PASS" },
       { attribute: "", verdict: "PASS" },
     ]) {
-      const f = diagnosticFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
+      const f = producerFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
+      f.setDiagRunner({
+        defaultReport:
+          '<testsuite><testcase classname="tests/a.test.ts" name="works" file="tests/a.test.ts"/></testsuite>',
+        exitCode: 0,
+      });
+      await runFailedGate(f, {
+        reports: {
+          "gate.xml": `<testsuite><testcase classname="tests/a.test.ts" name="works"${comparison.attribute}><failure message="expected one item"/></testcase></testsuite>`,
+        },
+      });
       const report = path.join(`${f.log}.reports`, "gate.xml");
-      write(
-        `${f.log}.reports`,
-        "gate.xml",
-        `<testsuite><testcase classname="tests/a.test.ts" name="works"${comparison.attribute}><failure message="expected one item"/></testcase></testsuite>`,
-      );
-      write(
-        f.cwd,
-        "runner.mjs",
-        `import fs from "node:fs";
-fs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite><testcase classname="tests/a.test.ts" name="works" file="tests/a.test.ts"/></testsuite>');
-`,
-      );
-      recordFailedGate(f);
       const original = [f.log, report, f.status].map((file) => fs.readFileSync(file));
       const r = await diagnose(f);
       expect(r.code).toBe(0);
@@ -496,16 +1141,15 @@ fs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite><testcase classname="
       { failures: original + original.replace("one item", "two items"), verdict: "unknown" },
       { failures: original + original, verdict: "unknown" },
     ]) {
-      const f = diagnosticFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
-      write(`${f.log}.reports`, "gate.xml", `<testsuite>${comparison.failures}</testsuite>`);
-      write(
-        f.cwd,
-        "runner.mjs",
-        `import fs from "node:fs";
-fs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"/></testsuite>');
-`,
-      );
-      recordFailedGate(f);
+      const f = producerFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
+      f.setDiagRunner({
+        defaultReport:
+          '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"/></testsuite>',
+        exitCode: 0,
+      });
+      await runFailedGate(f, {
+        reports: { "gate.xml": `<testsuite>${comparison.failures}</testsuite>` },
+      });
       const before = [f.log, path.join(`${f.log}.reports`, "gate.xml"), f.status].map((file) =>
         fs.readFileSync(file),
       );
@@ -541,22 +1185,16 @@ fs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite><testcase classname="
       { cases: matching, verdict: "PASS", count: 1 },
     ];
     for (const comparison of comparisons) {
-      const f = diagnosticFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
-      const report = path.join(`${f.log}.reports`, "gate.xml");
-      write(
-        `${f.log}.reports`,
-        "gate.xml",
-        '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase></testsuite>',
-      );
+      const f = producerFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
       const diagnosticReport = `<testsuite>${comparison.cases}</testsuite>`;
-      write(
-        f.cwd,
-        "runner.mjs",
-        `import fs from "node:fs";
-fs.writeFileSync(process.env.BKIT_TEST_REPORT, ${JSON.stringify(diagnosticReport)});
-`,
-      );
-      recordFailedGate(f);
+      f.setDiagRunner({ defaultReport: diagnosticReport, exitCode: 0 });
+      await runFailedGate(f, {
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase></testsuite>',
+        },
+      });
+      const report = path.join(`${f.log}.reports`, "gate.xml");
       const originalLog = fs.readFileSync(f.log);
       const originalReport = fs.readFileSync(report);
       const originalStatus = fs.readFileSync(f.status);
@@ -576,22 +1214,28 @@ fs.writeFileSync(process.env.BKIT_TEST_REPORT, ${JSON.stringify(diagnosticReport
   });
 
   it("diagnostic comparison runs each unchanged failed file once", async () => {
-    const f = diagnosticFixture({
+    const f = producerFixture({
       "tests/a.test.ts": spec({ x: "pass", y: "pass" }),
       "tests/b.test.ts": spec({ z: "pass" }),
       "tests/unrelated.test.ts": spec({ quiet: "pass" }),
     });
-    gateReport(f, [
-      ["tests/a.test.ts", "x"],
-      ["tests/a.test.ts", "y"],
-      ["tests/b.test.ts", "z"],
-    ]);
-    recordFailedGate(f);
+    const callsFile = path.join(f.root, "sync/diagnostic-runs.jsonl");
+    f.setDiagRunner({ callsFile });
+    await runFailedGate(f, {
+      reports: {
+        "gate.xml":
+          "<testsuite>" +
+          '<testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase>' +
+          '<testcase classname="tests/a.test.ts" name="y" file="tests/a.test.ts"><failure message="boom"/></testcase>' +
+          '<testcase classname="tests/b.test.ts" name="z" file="tests/b.test.ts"><failure message="boom"/></testcase>' +
+          "</testsuite>",
+      },
+    });
     const r = await diagnose(f);
     expect(r.code).toBe(0);
     expect(r.json.diagnostic.verdict).toBe("PASS");
     const calls = fs
-      .readFileSync(path.join(f.cwd, "diagnostic-runs.jsonl"), "utf8")
+      .readFileSync(callsFile, "utf8")
       .trim()
       .split("\n")
       .map((line) => JSON.parse(line));
@@ -603,12 +1247,18 @@ fs.writeFileSync(process.env.BKIT_TEST_REPORT, ${JSON.stringify(diagnosticReport
   });
 
   it("diagnostic comparison retains original reports beside its own outcomes", async () => {
-    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
-    gateReport(f, [["tests/a.test.ts", "x"]]);
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const failed = await runFailedGate(f, {
+      logLine: "gate output",
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
+      },
+    });
+    const tested = String(failed.row.tested);
     const report = path.join(`${f.log}.reports`, "gate.xml");
     const originalLog = fs.readFileSync(f.log);
     const originalReport = fs.readFileSync(report);
-    const tested = recordFailedGate(f);
     fs.copyFileSync(report, path.join(`${f.log}.reports`, "copied.xml"));
     const r = await diagnose(f);
     expect(r.code).toBe(0);
@@ -673,19 +1323,16 @@ fs.writeFileSync(process.env.BKIT_TEST_REPORT, ${JSON.stringify(diagnosticReport
   });
 
   it("cannot verify a comparison when the runner edits the tracked source", async () => {
-    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
-    gateReport(f, [["tests/a.test.ts", "x"]]);
-    const runner = path.join(f.cwd, "runner.mjs");
-    fs.writeFileSync(
-      runner,
-      fs
-        .readFileSync(runner, "utf8")
-        .replace(
-          "const out =",
-          'fs.appendFileSync("branch.txt", "edited during rerun");\nconst out =',
-        ),
-    );
-    recordFailedGate(f);
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    f.setDiagRunner({
+      writeFiles: { [path.join(f.cwd, "branch.txt")]: "edited during rerun\n" },
+    });
+    await runFailedGate(f, {
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
+      },
+    });
     const result = await diagnose(f);
     expect(result.json.diagnostic).toMatchObject({
       verdict: "unknown",
@@ -699,31 +1346,41 @@ fs.writeFileSync(process.env.BKIT_TEST_REPORT, ${JSON.stringify(diagnosticReport
     const noReport = await diagnose(missing);
     expect(noReport.code).toBe(0);
     expect(noReport.json.diagnostic.verdict).toBe("unknown");
-    const setup = diagnosticFixture({ "tests/a.test.ts": spec({ __no_report: "yes" }) });
-    gateReport(setup, [["tests/a.test.ts", "x"]]);
-    recordFailedGate(setup);
+    const setup = producerFixture({ "tests/a.test.ts": spec({ __no_report: "yes" }) });
+    await runFailedGate(setup, {
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
+      },
+    });
     const failed = await diagnose(setup);
     expect(failed.code).toBe(0);
     expect(failed.json.diagnostic).toMatchObject({ verdict: "unknown" });
     expect(failed.json.diagnostic.files[0]).toMatchObject({ verdict: "unknown", exitCode: 1 });
-    const unresolved = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
-    gateReport(unresolved, [["tests/missing.test.ts", "x"]]);
-    recordFailedGate(unresolved);
+    const unresolved = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const unresolvedCalls = path.join(unresolved.root, "sync/unresolved-calls.jsonl");
+    unresolved.setDiagRunner({ callsFile: unresolvedCalls });
+    await runFailedGate(unresolved, {
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase classname="tests/missing.test.ts" name="x" file="tests/missing.test.ts"><failure message="boom"/></testcase></testsuite>',
+      },
+    });
     const absent = await diagnose(unresolved);
     expect(absent.code).toBe(0);
     expect(absent.json.diagnostic.verdict).toBe("unknown");
-    expect(fs.existsSync(path.join(unresolved.cwd, "diagnostic-runs.jsonl"))).toBe(false);
+    expect(fs.existsSync(unresolvedCalls)).toBe(false);
   });
 
   it("diagnostic assertion messages cannot establish a process timeout or machine-load cause", async () => {
-    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
-    gateReport(f, [["tests/a.test.ts", "x"]]);
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    await runFailedGate(f, {
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="expected timeout under load"/></testcase></testsuite>',
+      },
+    });
     const report = path.join(`${f.log}.reports`, "gate.xml");
-    fs.writeFileSync(
-      report,
-      fs.readFileSync(report, "utf8").replace("boom", "expected timeout under load"),
-    );
-    recordFailedGate(f);
     const r = await diagnose(f);
     expect(r.code).toBe(0);
     expect(r.json.diagnostic).toMatchObject({ verdict: "PASS", cause: "unknown" });
@@ -732,51 +1389,1060 @@ fs.writeFileSync(process.env.BKIT_TEST_REPORT, ${JSON.stringify(diagnosticReport
   });
 
   it("diagnostic comparison preserves a verified lock wait without a test verdict", async () => {
-    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
-    gateReport(f, [["tests/a.test.ts", "x"]]);
-    // A recorded wrapper terminal outcome exercises classification without taking another lock.
-    write(
-      f.cwd,
-      "runner.mjs",
-      `import fs from "node:fs";
-if (process.env.LOCAL_STACK_LOCK_STATUS_FILE) {
-  fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, "lock=tests\\noutcome=gave-up\\nholder=benign fixture\\n");
-}
-process.exit(75);
-`,
-    );
-    recordFailedGate(f);
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const waitEntered = path.join(f.root, "sync/lock-wait-runner-entered.jsonl");
+    // Configure the lock-status runner before the producer takes its tested snapshot.
+    f.setDiagRunner({
+      callsFile: waitEntered,
+      lockStatus: "lock=tests\noutcome=gave-up\nholder=benign fixture\n",
+      exitCode: 75,
+    });
+    await runFailedGate(f, {
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
+      },
+    });
     const r = await diagnose(f);
     expect(r.code).toBe(0);
     expect(r.json.diagnostic.verdict).toBe("unknown");
+    expect(r.json.diagnostic).toMatchObject({
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+    });
     expect(r.json.diagnostic.files[0]).toMatchObject({
       file: "tests/a.test.ts",
       verdict: null,
       exitCode: 75,
       lockOutcome: "gave-up",
     });
+    expect(
+      fs
+        .readFileSync(waitEntered, "utf8")
+        .trim()
+        .split("\n")
+        .map((line) => JSON.parse(line)),
+    ).toEqual([["tests/a.test.ts"]]);
+    expect(statusRows(f.status).filter((row) => row.type === "test-run")).toEqual([
+      expect.objectContaining({ verdict: "FAIL", failures: 1 }),
+    ]);
+
+    for (const variant of [
+      {
+        exitCode: 73,
+        lockOutcome: "refused",
+        statusLine: "lock=tests\noutcome=refused\nholder=\n",
+      },
+      {
+        exitCode: 124,
+        lockOutcome: "held-too-long",
+        statusLine: "lock=tests\noutcome=held-too-long\nholder=this run\n",
+      },
+    ]) {
+      const rf = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+      const entered = path.join(rf.root, `sync/lock-${variant.lockOutcome}-entered.jsonl`);
+      rf.setDiagRunner({
+        callsFile: entered,
+        lockStatus: variant.statusLine,
+        exitCode: variant.exitCode,
+      });
+      await runFailedGate(rf, {
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
+        },
+      });
+      const res = await diagnose(rf);
+      expect(res.code).toBe(0);
+      expect(res.json.diagnostic).toMatchObject({
+        verdict: "unknown",
+        sourceStatus: "verified",
+        evidenceStatus: "complete",
+        formalFailures: 1,
+      });
+      expect(res.json.diagnostic.files[0]).toMatchObject({
+        file: "tests/a.test.ts",
+        verdict: null,
+        exitCode: variant.exitCode,
+        lockOutcome: variant.lockOutcome,
+      });
+      expect(fs.existsSync(entered)).toBe(true);
+      expect(statusRows(rf.status).filter((row) => row.type === "test-run")).toEqual([
+        expect.objectContaining({ verdict: "FAIL", failures: 1 }),
+      ]);
+    }
+
+    // Synthetic legacy rows without bound capture remain unknown without entering the runner.
+    const legacy = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    gateReport(legacy, [["tests/a.test.ts", "x"]]);
+    recordFailedGate(legacy);
+    const legacyRes = await diagnose(legacy);
+    expect(legacyRes.code).toBe(0);
+    expect(legacyRes.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      evidenceStatus: "unverified",
+      formalFailures: 1,
+      files: [],
+    });
+    expect(fs.existsSync(path.join(legacy.cwd, "diagnostic-runs.jsonl"))).toBe(false);
   });
-});
 
-describe("bkit tests base", () => {
-  it("reports all from a local run at the merge-base", async () => {
-    const f = fixture({
-      baseFiles: {
-        "tests/a.test.ts": spec({ x: "fail", y: "fail", ok: "pass" }),
-        "tests/b.test.ts": spec({ z: "fail" }),
+  it("does not attribute a later report generation to the original suite", async () => {
+    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
+    const first = await runFailedGate(f, {
+      logLine: "original-suite-failure",
+      reports: {
+        "suite.xml":
+          '<testsuite><testcase file="tests/widget.test.ts" classname="OriginalSuite" name="displays value"><failure message="original red"/></testcase></testsuite>',
       },
     });
-    gateReport(f, [
-      ["tests/a.test.ts", "x"],
-      ["tests/a.test.ts", "y"],
-      ["tests/b.test.ts", "z"],
-    ]);
-    const r = await testsBase(f);
-    expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({
-      verdict: "all",
-      reason: null,
-      base: f.base,
+    expect(first.row).toMatchObject({
+      verdict: "FAIL",
+      failures: 1,
+      failedTests: ["tests/widget.test.ts > displays value"],
+    });
+
+    // Replace the shared compatibility report and log on disk with a later suite sharing the display name.
+    fs.writeFileSync(f.log, "later-suite-failure\n");
+    write(
+      `${f.log}.reports`,
+      "suite.xml",
+      '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"><failure message="later red"/></testcase></testsuite>',
+    );
+
+    // A diagnostic rerun that passes only LaterSuite cannot satisfy the captured OriginalSuite failure.
+    f.setDiagRunner({
+      defaultReport:
+        '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"/></testsuite>',
+      exitCode: 0,
+    });
+    const wrongSuite = await diagnose(f);
+    expect(wrongSuite.code).toBe(0);
+    expect(wrongSuite.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      cause: "unknown",
+      formalFailures: 1,
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      originalCases: [
+        expect.objectContaining({
+          file: "tests/widget.test.ts",
+          classname: "OriginalSuite",
+          name: "displays value",
+          state: "failure",
+        }),
+      ],
+    });
+    expect(wrongSuite.json.diagnostic.files).toEqual([
+      expect.objectContaining({
+        file: "tests/widget.test.ts",
+        verdict: "unknown",
+        exitCode: 0,
+      }),
+    ]);
+
+    // When the rerun proves OriginalSuite passed, the bound capture still identifies OriginalSuite.
+    f.setDiagRunner({
+      defaultReport:
+        '<testsuite><testcase file="tests/widget.test.ts" classname="OriginalSuite" name="displays value"/></testsuite>',
+      exitCode: 0,
+    });
+    const provenOriginal = await diagnose(f);
+    expect(provenOriginal.code).toBe(0);
+    expect(provenOriginal.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      cause: "unknown",
+      formalFailures: 1,
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      originalCases: [
+        expect.objectContaining({
+          file: "tests/widget.test.ts",
+          classname: "OriginalSuite",
+          name: "displays value",
+        }),
+      ],
+    });
+  });
+
+  it("compares distinct classes in one file with one runner invocation", async () => {
+    const f = producerFixture({ "tests/alpha.test.ts": spec({ "returns a value": "pass" }) });
+    const callsFile = path.join(f.root, "sync/distinct-classes-calls.jsonl");
+    const failed = await runFailedGate(f, {
+      reports: {
+        "suite.xml":
+          "<testsuite>" +
+          '<testcase file="tests/alpha.test.ts" classname="group-one" name="returns a value"><failure message="one"/></testcase>' +
+          '<testcase file="tests/alpha.test.ts" classname="group-two" name="returns a value"><failure message="two"/></testcase>' +
+          "</testsuite>",
+      },
+    });
+    expect(failed.row).toMatchObject({
+      verdict: "FAIL",
+      failures: 2,
+      failedTests: ["tests/alpha.test.ts > returns a value"],
+    });
+
+    f.setDiagRunner({
+      callsFile,
+      defaultReport:
+        "<testsuite>" +
+        '<testcase file="tests/alpha.test.ts" classname="group-one" name="returns a value"/>' +
+        '<testcase file="tests/alpha.test.ts" classname="group-two" name="returns a value"/>' +
+        "</testsuite>",
+      exitCode: 0,
+    });
+    const bothPass = await diagnose(f);
+    expect(bothPass.code).toBe(0);
+    expect(
+      fs
+        .readFileSync(callsFile, "utf8")
+        .trim()
+        .split("\n")
+        .map((line) => JSON.parse(line)),
+    ).toEqual([["tests/alpha.test.ts"]]);
+    expect(bothPass.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      cause: "unknown",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 2,
+      originalCases: [
+        expect.objectContaining({
+          file: "tests/alpha.test.ts",
+          classname: "group-one",
+          name: "returns a value",
+        }),
+        expect.objectContaining({
+          file: "tests/alpha.test.ts",
+          classname: "group-two",
+          name: "returns a value",
+        }),
+      ],
+      files: [
+        expect.objectContaining({
+          file: "tests/alpha.test.ts",
+          verdict: "PASS",
+          exitCode: 0,
+          cases: [
+            expect.objectContaining({ classname: "group-one", state: "passed" }),
+            expect.objectContaining({ classname: "group-two", state: "passed" }),
+          ],
+        }),
+      ],
+    });
+
+    // When one class passes and the other still fails, one file run reports both observations and FAIL.
+    fs.rmSync(callsFile, { force: true });
+    f.setDiagRunner({
+      callsFile,
+      defaultReport:
+        "<testsuite>" +
+        '<testcase file="tests/alpha.test.ts" classname="group-one" name="returns a value"/>' +
+        '<testcase file="tests/alpha.test.ts" classname="group-two" name="returns a value"><failure message="still red"/></testcase>' +
+        "</testsuite>",
+      exitCode: 1,
+    });
+    const splitOutcome = await diagnose(f);
+    expect(splitOutcome.code).toBe(0);
+    expect(
+      fs
+        .readFileSync(callsFile, "utf8")
+        .trim()
+        .split("\n")
+        .map((line) => JSON.parse(line)),
+    ).toEqual([["tests/alpha.test.ts"]]);
+    expect(splitOutcome.json.diagnostic).toMatchObject({
+      verdict: "FAIL",
+      cause: "unknown",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 2,
+      files: [
+        expect.objectContaining({
+          file: "tests/alpha.test.ts",
+          verdict: "FAIL",
+          exitCode: 1,
+          cases: [
+            expect.objectContaining({ classname: "group-one", state: "passed" }),
+            expect.objectContaining({ classname: "group-two", state: "failure" }),
+          ],
+        }),
+      ],
+    });
+  });
+
+  it("keeps formal counts when original evidence is incomplete or legacy", async () => {
+    // 1. Legacy synthetic row without localEvidence preserves formal count and skips the runner.
+    const legacy = diagnosticFixture({
+      "tests/a.test.ts": spec({ one: "pass" }),
+      "tests/b.test.ts": spec({ two: "pass" }),
+    });
+    gateReport(legacy, [
+      ["tests/a.test.ts", "one"],
+      ["tests/b.test.ts", "two"],
+    ]);
+    const legacyTested = recordFailedGate(legacy);
+    const legacyBefore = fs.readFileSync(legacy.status, "utf8");
+    const legacyRes = await diagnose(legacy);
+    expect(legacyRes.code).toBe(0);
+    expect(legacyRes.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      cause: "unknown",
+      sourceCommit: legacyTested,
+      evidenceStatus: "unverified",
+      formalFailures: 2,
+      files: [],
+    });
+    expect(fs.existsSync(path.join(legacy.cwd, "diagnostic-runs.jsonl"))).toBe(false);
+    expect(fs.readFileSync(legacy.status, "utf8")).toBe(legacyBefore);
+
+    // 2. Removing one sealed report from a 2-failure capture preserves formalFailures = 2 and runs nothing.
+    const partial = producerFixture({
+      "tests/a.test.ts": spec({ one: "pass" }),
+      "tests/b.test.ts": spec({ two: "pass" }),
+    });
+    const partialCalls = path.join(partial.root, "sync/partial-calls.jsonl");
+    partial.setDiagRunner({ callsFile: partialCalls });
+    const twoFailed = await runFailedGate(partial, {
+      reports: {
+        "a.xml":
+          '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="one"><failure message="a"/></testcase></testsuite>',
+        "b.xml":
+          '<testsuite><testcase file="tests/b.test.ts" classname="SuiteB" name="two"><failure message="b"/></testcase></testsuite>',
+      },
+    });
+    const sealedXml = twoFailed.capture.sealedFiles.filter((p) => p.endsWith(".xml"));
+    expect(sealedXml.length).toBeGreaterThanOrEqual(2);
+    fs.rmSync(sealedXml[1]!, { force: true });
+    const partialRes = await diagnose(partial);
+    expect(partialRes.code).toBe(0);
+    expect(partialRes.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      evidenceStatus: "unverified",
+      formalFailures: 2,
+      files: [],
+    });
+    expect(fs.existsSync(partialCalls)).toBe(false);
+
+    // 3. Genuine >100-failure capture is comparable, while mutating failedTestsTruncated on status.jsonl mismatches.
+    const large = producerFixture({ "tests/a.test.ts": spec({ c000: "pass" }) });
+    const xml101 = Array.from(
+      { length: 101 },
+      (_, i) =>
+        `<testcase file="tests/a.test.ts" classname="BulkSuite" name="c${String(i).padStart(3, "0")}"><failure message="f${i}"/></testcase>`,
+    ).join("");
+    const pass101 = Array.from(
+      { length: 101 },
+      (_, i) =>
+        `<testcase file="tests/a.test.ts" classname="BulkSuite" name="c${String(i).padStart(3, "0")}"/>`,
+    ).join("");
+    large.setDiagRunner({ defaultReport: `<testsuite>${pass101}</testsuite>`, exitCode: 0 });
+    const largeGate = await runFailedGate(large, {
+      reports: { "bulk.xml": `<testsuite>${xml101}</testsuite>` },
+    });
+    expect(largeGate.row).toMatchObject({ failures: 101, failedTestsTruncated: true });
+    const largeOk = await diagnose(large);
+    expect(largeOk.code).toBe(0);
+    expect(largeOk.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      evidenceStatus: "complete",
+      formalFailures: 101,
+    });
+
+    const largeRows = statusRows(large.status);
+    const largeRow = largeRows.find((r) => r.type === "test-run")!;
+    delete largeRow.failedTestsTruncated;
+    fs.writeFileSync(large.status, largeRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    const largeTampered = await diagnose(large);
+    expect(largeTampered.code).toBe(0);
+    expect(largeTampered.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      evidenceStatus: "unverified",
+      formalFailures: 101,
+      files: [],
+    });
+
+    // 4. Gate failure without any JUnit report preserves formalFailures = null and unknown evidence.
+    const noXml = producerFixture({ "tests/a.test.ts": spec({ one: "pass" }) });
+    const noXmlGate = await runGateProducer(noXml, {
+      logLine: "crashed-before-junit",
+      exitCode: 1,
+    });
+    expect(noXmlGate.code).toBe(1);
+    expect(noXmlGate.json.row).toMatchObject({ verdict: "FAIL", failures: null });
+    const noXmlRes = await diagnose(noXml);
+    expect(noXmlRes.code).toBe(0);
+    expect(noXmlRes.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      evidenceStatus: "unverified",
+      formalFailures: null,
+      files: [],
+    });
+  });
+
+  it("returns unknown for two formal failures sharing one journal and normalized log", async () => {
+    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
+    const callsFile = path.join(f.root, "sync/ambiguous-journal-calls.jsonl");
+    f.setDiagRunner({
+      callsFile,
+      defaultReport:
+        '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"/></testsuite>',
+      exitCode: 0,
+    });
+
+    const first = await runFailedGate(
+      f,
+      {
+        logLine: "first-failure-same-journal",
+        reports: {
+          "suite.xml":
+            '<testsuite><testcase file="tests/widget.test.ts" classname="OriginalSuite" name="displays value"><failure message="first"/></testcase></testsuite>',
+        },
+      },
+      { log: f.log },
+    );
+    const nonNormalizedSameLog = path.join(path.dirname(f.log), ".", path.basename(f.log));
+    const second = await runFailedGate(
+      f,
+      {
+        logLine: "second-failure-same-journal",
+        reports: {
+          "suite.xml":
+            '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"><failure message="second"/></testcase></testsuite>',
+        },
+      },
+      { log: nonNormalizedSameLog },
+    );
+
+    expect(first.capture.ref.id).not.toBe(second.capture.ref.id);
+    const beforeStatusDigest = fileHash(f.status);
+    const beforeCap1Digests = [first.capture.manifestPath, ...first.capture.sealedFiles].map(
+      (p) => [p, fileHash(p)] as const,
+    );
+    const beforeCap2Digests = [second.capture.manifestPath, ...second.capture.sealedFiles].map(
+      (p) => [p, fileHash(p)] as const,
+    );
+
+    const r = await diagnose(f);
+    expect(r.code).toBe(0);
+    expect(r.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      cause: "unknown",
+      sourceCommit: null,
+      sourceStatus: "unverified",
+      evidenceStatus: "unverified",
+      formalFailures: null,
+      originalCases: [],
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    expect(fileHash(f.status)).toBe(beforeStatusDigest);
+    expect(
+      statusRows(f.status)
+        .filter((row) => row.type === "test-run")
+        .map((row) => ({ verdict: row.verdict, failures: row.failures })),
+    ).toEqual([
+      { verdict: "FAIL", failures: 1 },
+      { verdict: "FAIL", failures: 1 },
+    ]);
+    for (const [p, digest] of [...beforeCap1Digests, ...beforeCap2Digests]) {
+      expect(fileHash(p)).toBe(digest);
+    }
+  });
+
+  it("keeps gate generations separate across resume and reused log retries", async () => {
+    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
+    const callsFile = path.join(f.root, "sync/resume-retry-calls.jsonl");
+
+    // Prior workflow run fails and closes.
+    const prior = await runFailedGate(f, {
+      logLine: "closed-run-failure",
+      reports: {
+        "suite.xml":
+          '<testsuite><testcase file="tests/widget.test.ts" classname="ClosedRunSuite" name="displays value"><failure message="closed"/></testcase></testsuite>',
+      },
+    });
+    fs.appendFileSync(
+      f.status,
+      `${JSON.stringify({ type: "workflow-failed", workflow: "build", at: "2026-11-09T00:01:00Z" })}\n` +
+        `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:02:00Z" })}\n`,
+    );
+
+    // Before any current-run failure, the closed-run row outside the active boundary cannot supply its capture.
+    f.setDiagRunner({
+      callsFile,
+      defaultReport:
+        '<testsuite><testcase file="tests/widget.test.ts" classname="ClosedRunSuite" name="displays value"/></testsuite>',
+      exitCode: 0,
+    });
+    const beforeCurrent = await diagnose(f);
+    expect(beforeCurrent.code).toBe(0);
+    expect(beforeCurrent.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "unverified",
+      evidenceStatus: "unverified",
+      formalFailures: null,
+      originalCases: [],
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+
+    // One unambiguous candidate in the active resumed run selects its own capture even if shared XML is overwritten.
+    const currentOne = await runFailedGate(f, {
+      logLine: "resumed-run-first",
+      reports: {
+        "suite.xml":
+          '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteOne" name="displays value"><failure message="r1"/></testcase></testsuite>',
+      },
+    });
+    write(
+      `${f.log}.reports`,
+      "suite.xml",
+      '<testsuite><testcase file="tests/widget.test.ts" classname="ClosedRunSuite" name="displays value"><failure message="stale"/></testcase></testsuite>',
+    );
+    f.setDiagRunner({
+      callsFile,
+      defaultReport:
+        '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteOne" name="displays value"/></testsuite>',
+      exitCode: 0,
+    });
+    const singleSelected = await diagnose(f);
+    expect(singleSelected.code).toBe(0);
+    expect(singleSelected.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+      originalCases: [expect.objectContaining({ classname: "ResumedSuiteOne" })],
+    });
+    expect(fs.existsSync(callsFile)).toBe(true);
+
+    // A retry in the same active run reusing --log leaves two current candidates and becomes ambiguous.
+    fs.rmSync(callsFile, { force: true });
+    const currentTwo = await runFailedGate(f, {
+      logLine: "resumed-run-second",
+      reports: {
+        "suite.xml":
+          '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteTwo" name="displays value"><failure message="r2"/></testcase></testsuite>',
+      },
+    });
+    f.setDiagRunner({
+      callsFile,
+      defaultReport:
+        '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteTwo" name="displays value"/></testsuite>',
+      exitCode: 0,
+    });
+    const afterRetry = await diagnose(f);
+    expect(afterRetry.code).toBe(0);
+    expect(afterRetry.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceCommit: null,
+      sourceStatus: "unverified",
+      evidenceStatus: "unverified",
+      formalFailures: null,
+      originalCases: [],
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    expect(
+      new Set([prior.capture.ref.id, currentOne.capture.ref.id, currentTwo.capture.ref.id]).size,
+    ).toBe(3);
+  });
+
+  it("recognizes passing reports and custom logs by captured provenance", async () => {
+    const f = producerFixture({
+      "tests/a.test.ts": spec({ red1: "pass", red2: "pass" }),
+      "tests/ok.test.ts": spec({ ok: "pass" }),
+    });
+    const callsFile = path.join(f.root, "sync/provenance-calls.jsonl");
+    f.setDiagRunner({ callsFile });
+    const relLog = "evidence/gate.txt";
+    const relArtifact = "docs/plans/202611/logs/1-x/gate-1.md";
+    const gate = await runFailedGate(
+      f,
+      {
+        logLine: "custom-extension-log-line",
+        reports: {
+          "unit-pass.xml":
+            '<testsuite><testcase file="tests/ok.test.ts" classname="tests/ok.test.ts" name="ok"/></testsuite>',
+          "int-fail.xml":
+            "<testsuite>" +
+            '<testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="red1"><failure message="one"/></testcase>' +
+            '<testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="red2"><failure message="two"/></testcase>' +
+            "</testsuite>",
+        },
+      },
+      { log: relLog, artifact: relArtifact, fid: "1-x" },
+    );
+    expect(fs.existsSync(path.join(f.cwd, relLog))).toBe(true);
+    expect(fs.existsSync(path.join(f.cwd, `${relLog}.reports`, "unit-pass.xml"))).toBe(true);
+    expect(fs.existsSync(path.join(f.cwd, relArtifact))).toBe(true);
+    // Checkout-relative evidence/... remains visible to changedBetween without altering BOOKKEEPING_PATHS.
+    const diff = changedBetween(f.cwd, String(gate.row.tested));
+    expect(diff?.files).toEqual(
+      expect.arrayContaining([
+        "evidence/gate.txt",
+        "evidence/gate.txt.reports/int-fail.xml",
+        "evidence/gate.txt.reports/unit-pass.xml",
+      ]),
+    );
+
+    const r = await bkit(
+      f.cwd,
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+      `--out=${f.out}`,
+      "--diagnose",
+    );
+    expect(r.code).toBe(0);
+    expect(r.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      cause: "unknown",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 2,
+      files: [expect.objectContaining({ file: "tests/a.test.ts", verdict: "PASS", exitCode: 0 })],
+    });
+    expect(
+      fs
+        .readFileSync(callsFile, "utf8")
+        .trim()
+        .split("\n")
+        .map((line) => JSON.parse(line)),
+    ).toEqual([["tests/a.test.ts"]]);
+  });
+
+  it("recognizes an unchanged prior diagnostic output on the next invocation", async () => {
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const relLog = "evidence/gate.log";
+    const relOut1 = "evidence/diag-check-1.json";
+    const relOut2 = "evidence/diag-check-2.json";
+    const gate = await runFailedGate(
+      f,
+      {
+        logLine: "prior-out-gate",
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: relLog },
+    );
+
+    const first = await bkit(
+      f.cwd,
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+      `--out=${relOut1}`,
+      "--diagnose",
+    );
+    expect(first.code).toBe(0);
+    expect(first.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+    expect(changedBetween(f.cwd, String(gate.row.tested))?.files).toContain(relOut1);
+
+    // Repeating with the same checkout-relative --out recognizes the first diagnostic's proven output.
+    const second = await bkit(
+      f.cwd,
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+      `--out=${relOut1}`,
+      "--diagnose",
+    );
+    expect(second.code).toBe(0);
+    expect(second.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+
+    // A third call writing a second checkout-relative --out also recognizes the unchanged prior output.
+    const third = await bkit(
+      f.cwd,
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+      `--out=${relOut2}`,
+      "--diagnose",
+    );
+    expect(third.code).toBe(0);
+    expect(third.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+
+    // Modifying a recorded --out invalidates unchanged-source verification before overwriting it.
+    fs.appendFileSync(path.join(f.cwd, relOut1), "// edited by hand\n");
+    const editedPriorOut = await bkit(
+      f.cwd,
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+      `--out=${relOut1}`,
+      "--diagnose",
+    );
+    expect(editedPriorOut.code).toBe(0);
+    expect(editedPriorOut.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+
+    // An unrecorded checkout-relative file at --out without a prior diagnostic receipt is rejected.
+    const fUnrecorded = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    await runFailedGate(
+      fUnrecorded,
+      {
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: relLog },
+    );
+    write(fUnrecorded.cwd, relOut1, '{"forged":true}\n');
+    const forged = await bkit(
+      fUnrecorded.cwd,
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${fUnrecorded.status}`,
+      "--workflow=build",
+      `--out=${relOut1}`,
+      "--diagnose",
+    );
+    expect(forged.code).toBe(0);
+    expect(forged.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+  });
+
+  it("rejects source edits and unsafe generated output claims", async () => {
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const callsFile = path.join(f.root, "sync/unsafe-claims-calls.jsonl");
+    f.setDiagRunner({ callsFile });
+    const relLog = "evidence/gate.log";
+    const relArtifact = "docs/plans/202611/logs/1-x/gate-1.md";
+    const gate = await runFailedGate(
+      f,
+      {
+        logLine: "proven-gate-log",
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: relLog, artifact: relArtifact, fid: "1-x" },
+    );
+    const runDiag = () =>
+      bkit(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${relLog}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+        `--out=${f.out}`,
+        "--diagnose",
+      );
+
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+    });
+    fs.rmSync(callsFile, { force: true });
+
+    const logFull = path.join(f.cwd, relLog);
+    const reportFull = path.join(f.cwd, `${relLog}.reports`, "gate.xml");
+    const artifactFull = path.join(f.cwd, relArtifact);
+    const branchFull = path.join(f.cwd, "branch.txt");
+    const savedLog = fs.readFileSync(logFull);
+    const savedReport = fs.readFileSync(reportFull);
+    const savedArtifact = fs.readFileSync(artifactFull);
+    const savedBranch = fs.readFileSync(branchFull);
+
+    // 1. Tampering --artifact under docs/plans/ (filtered by changedBetween) still invalidates sourceStatus.
+    fs.appendFileSync(artifactFull, "\ntampered bookkeeping artifact\n");
+    const postTamperDiff = changedBetween(f.cwd, String(gate.row.tested))!;
+    expect(postTamperDiff.files).not.toContain(relArtifact);
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    fs.writeFileSync(artifactFull, savedArtifact);
+
+    // 2. Modified generated log bytes prevent comparison.
+    fs.appendFileSync(logFull, "edited output bytes\n");
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    fs.writeFileSync(logFull, savedLog);
+
+    // 3. Modified generated XML report bytes prevent comparison.
+    fs.appendFileSync(reportFull, "<!-- edited xml -->\n");
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    fs.writeFileSync(reportFull, savedReport);
+
+    // 4. Executable bit on a generated output is rejected as unsafe.
+    fs.chmodSync(logFull, 0o755);
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    fs.chmodSync(logFull, 0o644);
+
+    // 5. Symlink at a generated output path (even pointing to identical bytes) is rejected.
+    const symlinkTarget = path.join(f.root, "external-log-copy.log");
+    fs.writeFileSync(symlinkTarget, savedLog);
+    fs.rmSync(logFull, { force: true });
+    fs.symlinkSync(symlinkTarget, logFull);
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    fs.rmSync(logFull, { force: true });
+    fs.writeFileSync(logFull, savedLog);
+
+    // 6. Real source edit prevents comparison; restoring returns to verified PASS.
+    fs.writeFileSync(branchFull, "real source edit\n");
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+    expect(fs.existsSync(callsFile)).toBe(false);
+    fs.writeFileSync(branchFull, savedBranch);
+    expect((await runDiag()).json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+    });
+
+    // 7. Naming a tracked source file as --log records its preimage and refuses to exempt the overwrite.
+    const fTracked = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const trackedCalls = path.join(fTracked.root, "sync/tracked-collision-calls.jsonl");
+    fTracked.setDiagRunner({ callsFile: trackedCalls });
+    write(fTracked.cwd, "evidence/tracked-source.log", "committed source content\n");
+    git(fTracked.cwd, "add", "evidence/tracked-source.log");
+    git(fTracked.cwd, "commit", "-q", "-m", "tracked-log-collision");
+    await runFailedGate(
+      fTracked,
+      {
+        logLine: "gate overwrote tracked file",
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: "evidence/tracked-source.log" },
+    );
+    const collisionRes = await bkit(
+      fTracked.cwd,
+      "tests",
+      "base",
+      "--log=evidence/tracked-source.log",
+      `--file=${fTracked.status}`,
+      "--workflow=build",
+      `--out=${fTracked.out}`,
+      "--diagnose",
+    );
+    expect(collisionRes.code).toBe(0);
+    expect(collisionRes.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+    expect(fs.existsSync(trackedCalls)).toBe(false);
+  });
+
+  it("invalidates passing observations when source or capture changes during comparison", async () => {
+    // 1. Tracked source mutated mid-run invalidates provisional PASS while preserving observations.
+    const fSource = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    await runFailedGate(
+      fSource,
+      {
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: "evidence/gate.log" },
+    );
+    fSource.setDiagRunner({
+      writeFiles: { [path.join(fSource.cwd, "branch.txt")]: "mutated mid comparison\n" },
+      defaultReport:
+        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
+      exitCode: 0,
+    });
+    const sourceMutated = await bkit(
+      fSource.cwd,
+      "tests",
+      "base",
+      "--log=evidence/gate.log",
+      `--file=${fSource.status}`,
+      "--workflow=build",
+      `--out=${fSource.out}`,
+      "--diagnose",
+    );
+    expect(sourceMutated.code).toBe(0);
+    expect(sourceMutated.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [
+        expect.objectContaining({
+          file: "tests/a.test.ts",
+          verdict: "unknown",
+          exitCode: 0,
+          cases: [expect.objectContaining({ name: "x", state: "passed" })],
+        }),
+      ],
+    });
+
+    // 2. Bookkeeping --artifact under docs/plans/ mutated mid-run also invalidates provisional PASS.
+    const fArtifact = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const relArtifact = "docs/plans/202611/logs/1-x/gate-1.md";
+    await runFailedGate(
+      fArtifact,
+      {
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: "evidence/gate.log", artifact: relArtifact, fid: "1-x" },
+    );
+    fArtifact.setDiagRunner({
+      writeFiles: { [path.join(fArtifact.cwd, relArtifact)]: "tampered artifact mid-run\n" },
+      defaultReport:
+        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
+      exitCode: 0,
+    });
+    const artifactMutated = await bkit(
+      fArtifact.cwd,
+      "tests",
+      "base",
+      "--log=evidence/gate.log",
+      `--file=${fArtifact.status}`,
+      "--workflow=build",
+      `--out=${fArtifact.out}`,
+      "--diagnose",
+    );
+    expect(artifactMutated.code).toBe(0);
+    expect(artifactMutated.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [
+        expect.objectContaining({
+          file: "tests/a.test.ts",
+          verdict: "unknown",
+          exitCode: 0,
+          cases: [expect.objectContaining({ name: "x", state: "passed" })],
+        }),
+      ],
+    });
+
+    // 3. Captured private evidence mutated mid-run invalidates provisional PASS and marks evidence unverified.
+    const fCapture = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const gateCapture = await runFailedGate(
+      fCapture,
+      {
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: "evidence/gate.log" },
+    );
+    const sealedXml = gateCapture.capture.sealedFiles.find((p) => p.endsWith(".xml"))!;
+    expect(sealedXml).toBeTruthy();
+    fCapture.setDiagRunner({
+      writeFiles: {
+        [sealedXml]:
+          '<testsuite><testcase file="tests/a.test.ts" classname="TamperedSuite" name="x"><failure message="boom"/></testcase></testsuite>',
+      },
+      defaultReport:
+        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
+      exitCode: 0,
+    });
+    const captureMutated = await bkit(
+      fCapture.cwd,
+      "tests",
+      "base",
+      "--log=evidence/gate.log",
+      `--file=${fCapture.status}`,
+      "--workflow=build",
+      `--out=${fCapture.out}`,
+      "--diagnose",
+    );
+    expect(captureMutated.code).toBe(0);
+    expect(captureMutated.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      evidenceStatus: "unverified",
+      files: [
+        expect.objectContaining({
+          file: "tests/a.test.ts",
+          verdict: "unknown",
+          exitCode: 0,
+          cases: [expect.objectContaining({ name: "x", state: "passed" })],
+        }),
+      ],
+    });
+  });
+});
+
+describe("bkit tests base", () => {
+  it("reports all from a local run at the merge-base", async () => {
+    const f = fixture({
+      baseFiles: {
+        "tests/a.test.ts": spec({ x: "fail", y: "fail", ok: "pass" }),
+        "tests/b.test.ts": spec({ z: "fail" }),
+      },
+    });
+    gateReport(f, [
+      ["tests/a.test.ts", "x"],
+      ["tests/a.test.ts", "y"],
+      ["tests/b.test.ts", "z"],
+    ]);
+    const r = await testsBase(f);
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      verdict: "all",
+      reason: null,
+      base: f.base,
       source: "local",
       failing: 3,
       baseRed: 3,
@@ -1053,4 +2719,160 @@ describe("bkit tests base", () => {
     expect(installRuns(f)).toEqual([]);
     expect(registeredWorktrees(f)).toHaveLength(1);
   });
+
+  it("preserves pinned plain base numbers and nested-report case order", async () => {
+    const f = fixture({
+      baseFiles: {
+        "tests/root.test.ts": spec({ "root failure": "fail" }),
+        "tests/nested.test.ts": spec({ "nested failure": "pass" }),
+      },
+      branchFiles: {
+        "tests/nested.test.ts": spec({ "nested failure": "fail" }),
+      },
+    });
+    write(
+      `${f.log}.reports`,
+      "z-root.xml",
+      '<testsuite><testcase file="tests/root.test.ts" classname="tests/root.test.ts" name="root failure"><failure message="root red"/></testcase></testsuite>',
+    );
+    write(
+      `${f.log}.reports`,
+      "a-nested/child.xml",
+      '<testsuite><testcase file="tests/nested.test.ts" classname="tests/nested.test.ts" name="nested failure"><failure message="nested red"/></testcase></testsuite>',
+    );
+    const tested = snapshotTree(f.cwd);
+    expect(tested).toBeTruthy();
+    fs.appendFileSync(
+      f.status,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" })}\n` +
+        `${JSON.stringify({
+          type: "test-run",
+          workflow: "build",
+          step: "build-group-gate-1",
+          verdict: "FAIL",
+          exitCode: 1,
+          failures: 2,
+          failedTests: [
+            "tests/nested.test.ts > nested failure",
+            "tests/root.test.ts > root failure",
+          ],
+          log: f.log,
+          source: "local",
+          tested,
+          localEvidence: {
+            version: 1,
+            id: "pinned-compat-nested-1",
+            manifest: "gate-evidence/pinned-compat-nested-1/manifest.json",
+            sha256: "a".repeat(64),
+          },
+        })}\n`,
+    );
+
+    const rootXmlPath = path.join(`${f.log}.reports`, "z-root.xml");
+    const nestedXmlPath = path.join(`${f.log}.reports`, "a-nested/child.xml");
+    const beforeBytes = [f.status, f.log, rootXmlPath, nestedXmlPath].map((p) =>
+      fs.readFileSync(p),
+    );
+
+    // Pre-feature pinned 224c20accf62f32de6f867963cce3fba5ce95aa7 CLI baseline (without --diagnose).
+    const r = await testsBase(f);
+    expect(r.code).toBe(0);
+    expect(r.json).toEqual({
+      verdict: "some",
+      reason: null,
+      failing: 2,
+      baseRed: 1,
+      branch: 1,
+      undetermined: 0,
+      base: f.base,
+      source: "local",
+      cases: [
+        { name: "root failure", file: "tests/root.test.ts", atBase: "red" },
+        { name: "nested failure", file: "tests/nested.test.ts", atBase: "pass" },
+      ],
+      adopt: false,
+    });
+    expect(r.json).not.toHaveProperty("diagnostic");
+    expect(JSON.parse(fs.readFileSync(f.out, "utf8"))).toEqual(r.json);
+    expect(registeredWorktrees(f)).toHaveLength(1);
+    expect([f.status, f.log, rootXmlPath, nestedXmlPath].map((p) => fs.readFileSync(p))).toEqual(
+      beforeBytes,
+    );
+
+    // Representative plain-base all / none / unknown compatibility alongside optional capture fields.
+    const allFixture = fixture({
+      baseFiles: {
+        "tests/root.test.ts": spec({ "root failure": "fail" }),
+        "tests/nested.test.ts": spec({ "nested failure": "fail" }),
+      },
+    });
+    write(
+      `${allFixture.log}.reports`,
+      "z-root.xml",
+      '<testsuite><testcase file="tests/root.test.ts" classname="tests/root.test.ts" name="root failure"><failure message="r"/></testcase></testsuite>',
+    );
+    write(
+      `${allFixture.log}.reports`,
+      "a-nested/child.xml",
+      '<testsuite><testcase file="tests/nested.test.ts" classname="tests/nested.test.ts" name="nested failure"><failure message="n"/></testcase></testsuite>',
+    );
+    expect((await testsBase(allFixture)).json).toMatchObject({
+      verdict: "all",
+      reason: null,
+      failing: 2,
+      baseRed: 2,
+      branch: 0,
+      undetermined: 0,
+      cases: [
+        { name: "root failure", file: "tests/root.test.ts", atBase: "red" },
+        { name: "nested failure", file: "tests/nested.test.ts", atBase: "red" },
+      ],
+    });
+
+    const noneFixture = fixture({
+      baseFiles: {
+        "tests/root.test.ts": spec({ "root failure": "pass" }),
+        "tests/nested.test.ts": spec({ "nested failure": "pass" }),
+      },
+    });
+    write(
+      `${noneFixture.log}.reports`,
+      "z-root.xml",
+      '<testsuite><testcase file="tests/root.test.ts" classname="tests/root.test.ts" name="root failure"><failure message="r"/></testcase></testsuite>',
+    );
+    write(
+      `${noneFixture.log}.reports`,
+      "a-nested/child.xml",
+      '<testsuite><testcase file="tests/nested.test.ts" classname="tests/nested.test.ts" name="nested failure"><failure message="n"/></testcase></testsuite>',
+    );
+    expect((await testsBase(noneFixture)).json).toMatchObject({
+      verdict: "none",
+      reason: null,
+      failing: 2,
+      baseRed: 0,
+      branch: 2,
+      undetermined: 0,
+      cases: [
+        { name: "root failure", file: "tests/root.test.ts", atBase: "pass" },
+        { name: "nested failure", file: "tests/nested.test.ts", atBase: "pass" },
+      ],
+    });
+
+    const unknownFixture = fixture({
+      baseFiles: { "tests/root.test.ts": spec({ "root failure": "pass" }) },
+    });
+    write(
+      `${unknownFixture.log}.reports`,
+      "z-root.xml",
+      '<testsuite><testcase file="tests/missing.test.ts" classname="Missing" name="unresolvable"><failure message="u"/></testcase></testsuite>',
+    );
+    expect((await testsBase(unknownFixture)).json).toMatchObject({
+      verdict: "unknown",
+      failing: 1,
+      baseRed: 0,
+      branch: 0,
+      undetermined: 1,
+      cases: [{ name: "unresolvable", file: null, atBase: "unknown" }],
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index b27e6e5a4..6f7a489dd 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -1,7 +1,21 @@
-import { describe, expect, it } from "vitest";
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
 
-import { baseVerdict, caseFile } from "./tests-base";
+import { afterEach, describe, expect, it, vi } from "vitest";
+
+import { PACKAGE_RUNNER } from "../../shared/package-manager";
+import { runCommand } from "../lib";
 import type { JunitCase } from "./junit";
+import { testsCommand } from "./tests";
+import { baseVerdict, caseFile } from "./tests-base";
+
+const tempDirs: string[] = [];
+afterEach(() => {
+  vi.unstubAllEnvs();
+  for (const d of tempDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+});
 
 const failing = (over: Partial<JunitCase>): JunitCase => ({
   name: "case",
@@ -132,3 +146,374 @@ describe("caseFile", () => {
     expect(caseFile(failing({ file: null, classname: "../x.test.ts" }), tracked)).toBeNull();
   });
 });
+
+describe("diagnostic case matching", () => {
+  async function compareScenario(opts: {
+    trackedFiles?: string[];
+    gateReports: Record<string, string>;
+    rerunXml: string;
+  }) {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-match-unit-")));
+    tempDirs.push(root);
+    const cwd = path.join(root, "repo");
+    const bin = path.join(root, "bin");
+    const reportsSpec = path.join(root, "gate-reports.json");
+    const rerunSpec = path.join(root, "rerun.xml");
+    fs.mkdirSync(cwd, { recursive: true });
+    fs.mkdirSync(bin, { recursive: true });
+    fs.writeFileSync(reportsSpec, JSON.stringify(opts.gateReports));
+    fs.writeFileSync(rerunSpec, opts.rerunXml);
+    fs.writeFileSync(
+      path.join(bin, PACKAGE_RUNNER),
+      `#!/usr/bin/env node
+const fs = require("node:fs");
+const path = require("node:path");
+const script = process.argv[2];
+if (script === "bkit:gate:static-unit") {
+  const reports = JSON.parse(fs.readFileSync(process.env.UNIT_GATE_REPORTS, "utf8"));
+  for (const [rel, xml] of Object.entries(reports)) {
+    const out = path.join(process.env.BKIT_TEST_REPORT_DIR, rel);
+    fs.mkdirSync(path.dirname(out), { recursive: true });
+    fs.writeFileSync(out, xml);
+  }
+  process.exit(1);
+}
+if (script === "bkit:test:file") {
+  fs.copyFileSync(process.env.UNIT_RERUN_XML, process.env.BKIT_TEST_REPORT);
+  process.exit(0);
+}
+process.exit(1);
+`,
+      { mode: 0o755 },
+    );
+
+    const g = (...args: string[]) =>
+      spawnSync(
+        "git",
+        ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false", ...args],
+        { cwd, encoding: "utf-8" },
+      );
+    expect(g("init", "-q", "-b", "feat").status).toBe(0);
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: {
+          "bkit:gate:static-unit": "true",
+          "bkit:test:file": "true",
+        },
+      }),
+    );
+    for (const rel of opts.trackedFiles ?? ["tests/a.test.ts"]) {
+      fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
+      fs.writeFileSync(path.join(cwd, rel), "// tracked test file\n");
+    }
+    expect(g("add", "-A").status).toBe(0);
+    expect(g("commit", "-q", "-m", "base").status).toBe(0);
+    const base = g("rev-parse", "HEAD").stdout.trim();
+    expect(g("update-ref", "refs/remotes/origin/dev", base).status).toBe(0);
+
+    const status = path.join(root, "status.jsonl");
+    const log = path.join(root, "gate.log");
+    fs.writeFileSync(
+      status,
+      `${JSON.stringify({
+        type: "runtime-resolved",
+        workflow: "build",
+        at: "2026-11-09T00:00:00Z",
+        runtime: "LOCAL",
+        runtimeWorktrees: true,
+        baseSha: base,
+      })}\n${JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-11-09T00:00:01Z",
+      })}\n`,
+    );
+
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+    vi.stubEnv("UNIT_GATE_REPORTS", reportsSpec);
+    vi.stubEnv("UNIT_RERUN_XML", rerunSpec);
+
+    const execCli = async (argv: string[]) => {
+      const out: string[] = [];
+      const err: string[] = [];
+      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      });
+      return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
+    };
+
+    const gateRes = await execCli([
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${status}`,
+      `--log=${log}`,
+    ]);
+    expect(gateRes.code, gateRes.err).toBe(1);
+
+    const diagRes = await execCli([
+      "base",
+      `--log=${log}`,
+      `--file=${status}`,
+      "--workflow=build",
+      "--diagnose",
+    ]);
+    expect(diagRes.code, diagRes.err).toBe(0);
+    return diagRes.json.diagnostic as {
+      verdict: string;
+      evidenceStatus: string;
+      formalFailures: number | null;
+      originalCases: JunitCase[];
+    };
+  }
+
+  it("requires one proven observation for each original occurrence", async () => {
+    // Two distinct classes sharing one file and display name match their two passing observations 1-to-1.
+    const distinctPass = await compareScenario({
+      gateReports: {
+        "gate.xml":
+          "<testsuite>" +
+          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="one"/></testcase>' +
+          '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"><failure message="two"/></testcase>' +
+          "</testsuite>",
+      },
+      rerunXml:
+        "<testsuite>" +
+        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
+        '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"/>' +
+        "</testsuite>",
+    });
+    expect(distinctPass).toMatchObject({
+      verdict: "PASS",
+      evidenceStatus: "complete",
+      formalFailures: 2,
+    });
+    expect(distinctPass.originalCases).toHaveLength(2);
+
+    // One passing observation cannot be reused to satisfy two identical original occurrences.
+    const onePassForTwoDuplicates = await compareScenario({
+      gateReports: {
+        "a.xml":
+          '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="boom"/></testcase></testsuite>',
+        "b.xml":
+          '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="boom"/></testcase></testsuite>',
+      },
+      rerunXml:
+        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"/></testsuite>',
+    });
+    expect(onePassForTwoDuplicates).toMatchObject({
+      verdict: "unknown",
+      formalFailures: 2,
+    });
+    expect(onePassForTwoDuplicates.originalCases).toHaveLength(2);
+
+    // Duplicate indistinguishable identities stay unknown even when two identical passes appear.
+    const twoIndistinguishablePasses = await compareScenario({
+      gateReports: {
+        "gate.xml":
+          "<testsuite>" +
+          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="first"/></testcase>' +
+          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="second"/></testcase>' +
+          "</testsuite>",
+      },
+      rerunXml:
+        "<testsuite>" +
+        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
+        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
+        "</testsuite>",
+    });
+    expect(twoIndistinguishablePasses).toMatchObject({
+      verdict: "unknown",
+      formalFailures: 2,
+    });
+
+    // One class passing cannot stand in for a second distinct class whose observation is absent.
+    const missingSecondClass = await compareScenario({
+      gateReports: {
+        "gate.xml":
+          "<testsuite>" +
+          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="one"/></testcase>' +
+          '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"><failure message="two"/></testcase>' +
+          "</testsuite>",
+      },
+      rerunXml:
+        "<testsuite>" +
+        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
+        '<testcase file="tests/a.test.ts" classname="SuiteC" name="works"/>' +
+        "</testsuite>",
+    });
+    expect(missingSecondClass).toMatchObject({
+      verdict: "unknown",
+      formalFailures: 2,
+    });
+
+    // Missing classname alongside a named class is never guessed across candidate classes.
+    const missingClassAmongSuites = await compareScenario({
+      gateReports: {
+        "gate.xml":
+          "<testsuite>" +
+          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="named"/></testcase>' +
+          '<testcase file="tests/a.test.ts" name="works"><failure message="unnamed"/></testcase>' +
+          "</testsuite>",
+      },
+      rerunXml:
+        "<testsuite>" +
+        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
+        '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"/>' +
+        "</testsuite>",
+    });
+    expect(missingClassAmongSuites).toMatchObject({
+      verdict: "unknown",
+      formalFailures: 2,
+    });
+
+    // Missing file and unresolvable classname cannot be guessed to an existing passing file.
+    const unresolvableIdentity = await compareScenario({
+      gateReports: {
+        "gate.xml":
+          '<testsuite><testcase name="works"><failure message="bare"/></testcase></testsuite>',
+      },
+      rerunXml:
+        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"/></testsuite>',
+    });
+    expect(unresolvableIdentity).toMatchObject({
+      verdict: "unknown",
+      formalFailures: 1,
+    });
+  });
+});
+
+describe("bound capture manifest identity", () => {
+  it("rejects mismatched or path-traversal manifest ids before diagnostic writes", async () => {
+    const { createHash } = await import("node:crypto");
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-manifest-id-")));
+    tempDirs.push(root);
+    const cwd = path.join(root, "repo");
+    const bin = path.join(root, "bin");
+    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
+    fs.mkdirSync(bin, { recursive: true });
+    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// test\n");
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({ scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" } }),
+    );
+    fs.writeFileSync(
+      path.join(bin, PACKAGE_RUNNER),
+      [
+        "#!/usr/bin/env node",
+        'const fs = require("node:fs"), path = require("node:path");',
+        'if (process.argv[2] === "bkit:gate:static-unit") {',
+        '  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"><failure message="f"/></testcase></testsuite>\');',
+        "  process.exit(1);",
+        "}",
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"/></testsuite>\');',
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
+    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "init"], { cwd }).status).toBe(0);
+    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
+    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
+      0,
+    );
+
+    const status = path.join(root, "status.jsonl");
+    const log = path.join(root, "gate.log");
+    const outFile = path.join(root, "diag-out.json");
+    const headerLines = [
+      JSON.stringify({
+        type: "runtime-resolved",
+        workflow: "build",
+        at: "2026-11-09T00:00:00Z",
+        runtime: "LOCAL",
+        runtimeWorktrees: true,
+        baseSha: head,
+      }),
+      JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
+    ];
+    fs.writeFileSync(status, `${headerLines.join("\n")}\n`);
+    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
+
+    const invoke = async (argv: string[]) => {
+      const stdout: string[] = [];
+      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => stdout.push(t), stderr: () => {} },
+      });
+      return { code, json: JSON.parse(stdout.join("")) };
+    };
+
+    const gate = await invoke([
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${status}`,
+      `--log=${log}`,
+    ]);
+    expect(gate.code).toBe(1);
+
+    const statusLines = fs.readFileSync(status, "utf-8").trim().split("\n");
+    const testRunRow = JSON.parse(statusLines.at(-1)!) as {
+      localEvidence: { version: 1; id: string; manifest: string; sha256: string };
+    };
+    const outbox = path.join(cwd, ".git", "bkit-outbox");
+    const manifestFile = path.join(outbox, ...testRunRow.localEvidence.manifest.split("/"));
+    const originalManifest = JSON.parse(fs.readFileSync(manifestFile, "utf-8")) as { id: string };
+
+    const runWithTamperedId = async (tamperedId: string) => {
+      const body = `${JSON.stringify({ ...originalManifest, id: tamperedId }, null, 2)}\n`;
+      fs.writeFileSync(manifestFile, body);
+      const sha256 = createHash("sha256").update(body).digest("hex");
+      const tamperedRow = {
+        ...testRunRow,
+        localEvidence: { ...testRunRow.localEvidence, sha256 },
+      };
+      fs.writeFileSync(status, `${[...headerLines, JSON.stringify(tamperedRow)].join("\n")}\n`);
+      const res = await invoke([
+        "base",
+        `--log=${log}`,
+        `--file=${status}`,
+        "--workflow=build",
+        `--out=${outFile}`,
+        "--diagnose",
+      ]);
+      expect(res.code).toBe(0);
+      return res.json.diagnostic as {
+        verdict: string;
+        evidenceStatus: string;
+        formalFailures: number | null;
+        originalCases: JunitCase[];
+        files: unknown[];
+      };
+    };
+
+    for (const badId of ["", ".", "..", "../escaped-diag", "mismatched-other-id"]) {
+      const diag = await runWithTamperedId(badId);
+      expect(diag).toMatchObject({
+        verdict: "unknown",
+        evidenceStatus: "unverified",
+        formalFailures: 1,
+        originalCases: [],
+        files: [],
+      });
+    }
+    expect(fs.existsSync(path.join(outbox, "escaped-diag"))).toBe(false);
+    expect(fs.existsSync(path.join(outbox, "gate-diagnostics", "mismatched-other-id"))).toBe(false);
+
+    const restored = await runWithTamperedId(testRunRow.localEvidence.id);
+    expect(restored).toMatchObject({
+      verdict: "PASS",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 1347933d2..eba3cf43a 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -9,15 +9,16 @@
 // A leaf of the verb graph: it imports nothing from `tests.ts`, and reaches `runs.ts` only
 // through a dynamic import inside the handler.
 
+import { createHash, randomBytes } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
-import { testRunProblem } from "../../ledgers/status.js";
+import { isValidLocalEvidenceRef, testRunProblem } from "../../ledgers/status.js";
 import { parseJson } from "../../shared/json.js";
-import { readBkitConfig } from "../../shared/settings.js";
 import { readPackageJson } from "../../shared/package-json.js";
+import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import {
@@ -33,15 +34,21 @@ import {
 } from "../lib.js";
 import {
   caseLabel,
+  checkoutRelPath,
+  failedTestsField,
   fileHash,
+  parseJunit,
   readFailureReports,
+  reportFailures,
   runTestFile,
-  type FailureReports,
+  type CapturedReportEntry,
   type JunitCase,
+  type LocalGateManifest,
+  type OutputProvenance,
 } from "./junit.js";
-import { changedBetween } from "./tests-changed.js";
-import { latestRuntimeRow } from "./runtime.js";
 import { resolveOwnerRepo } from "./repo.js";
+import { latestRuntimeRow } from "./runtime.js";
+import { changedBetween } from "./tests-changed.js";
 import { copyListed, devBase, install } from "./worktrees.js";
 
 export type AtBase = "red" | "pass" | "absent" | "unknown";
@@ -154,150 +161,642 @@ interface Diagnostic {
   }[];
 }
 
-/** The latest receipt for this log in the same workflow run. A later receipt supersedes an older one. */
-function gateReceipt(rows: Record<string, unknown>[], workflow: string, cwd: string, log: string) {
-  for (const row of rows.slice().reverse()) {
-    if (row.workflow !== workflow) continue;
-    if (row.type === "workflow-started") break;
-    if (
-      row.type === "test-run" &&
-      typeof row.log === "string" &&
-      path.resolve(cwd, row.log) === log
-    )
-      return row.verdict === "FAIL" && (row.source === "local" || row.source === undefined)
-        ? row
-        : undefined;
-  }
-  return undefined;
+interface SelectedReceipt {
+  status: "none" | "ambiguous" | "selected";
+  receipt?: Record<string, unknown>;
+  workflowStartedAt: string | null;
 }
 
-function gateReports(dir: string, warn: (message: string) => void): FailureReports | null {
-  if (!fs.existsSync(dir)) return null;
-  try {
-    return readFailureReports(dir);
-  } catch (err) {
-    warn(`cannot verify the gate reports: ${err}`);
-    return null;
+/** Collect every formal `test-run` candidate in the active workflow boundary matching normalized `gateLog`. */
+function selectGateReceipt(
+  rows: Record<string, unknown>[],
+  workflow: string,
+  cwd: string,
+  gateLog: string,
+): SelectedReceipt {
+  let start = -1;
+  rows.forEach((row, i) => {
+    if (row.type === "workflow-started" && row.workflow === workflow) start = i;
+  });
+  const startedRow = start >= 0 ? rows[start] : undefined;
+  const workflowStartedAt = typeof startedRow?.at === "string" ? startedRow.at : null;
+  const candidates = rows
+    .slice(start + 1)
+    .filter(
+      (row) =>
+        row.workflow === workflow &&
+        row.type === "test-run" &&
+        typeof row.log === "string" &&
+        path.resolve(cwd, row.log) === gateLog,
+    );
+  if (candidates.length === 0) return { status: "none", workflowStartedAt };
+  if (candidates.length > 1) return { status: "ambiguous", workflowStartedAt };
+  const [only] = candidates;
+  if (only?.verdict === "FAIL" && (only.source === "local" || only.source === undefined)) {
+    return { status: "selected", receipt: only, workflowStartedAt };
   }
+  return { status: "none", workflowStartedAt };
 }
 
-/** Reconcile the available cases with the failed count and names on the formal receipt. */
-function verifyEvidence(
-  log: string,
-  reports: FailureReports | null,
-  receipt: Record<string, unknown> | undefined,
-  warn: (message: string) => void,
-) {
-  const outputs = new Map<string, string>();
-  const unverified = { comparable: false, complete: false, outputs };
+const sha256Buffer = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
+
+function sameStringArrayOrNull(a: unknown, b: readonly string[] | null): boolean {
+  if (a === null) return b === null;
+  if (!Array.isArray(a) || b === null || a.length !== b.length) return false;
+  return a.every((v, i) => typeof v === "string" && v === b[i]);
+}
+
+function sameCaseExact(a: JunitCase, b: JunitCase): boolean {
+  return (
+    a.name === b.name &&
+    a.state === b.state &&
+    a.classname === b.classname &&
+    a.file === b.file &&
+    a.message === b.message &&
+    a.detail === b.detail
+  );
+}
+
+function isOutputProvenanceShape(value: unknown): value is OutputProvenance {
+  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
+  const v = value as Record<string, unknown>;
+  if (v.repoRel !== null && typeof v.repoRel !== "string") return false;
+  if (typeof v.resolvedPath !== "string" || v.resolvedPath === "") return false;
+  if (typeof v.preExisted !== "boolean") return false;
+  if (v.sha256 !== null && (typeof v.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(v.sha256)))
+    return false;
+  if (v.bytes !== null && (!Number.isSafeInteger(v.bytes) || Number(v.bytes) < 0)) return false;
+  return true;
+}
+
+function isSafeEvidenceId(value: unknown): value is string {
+  return (
+    typeof value === "string" &&
+    value !== "" &&
+    value !== "." &&
+    value !== ".." &&
+    /^[A-Za-z0-9._-]+$/.test(value)
+  );
+}
+
+function isLocalGateManifestShape(value: unknown): value is LocalGateManifest {
+  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
+  const v = value as Record<string, unknown>;
+  if (v.kind !== "bkit-local-gate-evidence" || v.version !== 1 || !isSafeEvidenceId(v.id))
+    return false;
+  if (!v.row || typeof v.row !== "object" || Array.isArray(v.row)) return false;
+  if (!v.rawLog || typeof v.rawLog !== "object" || Array.isArray(v.rawLog)) return false;
+  const rawLog = v.rawLog as Record<string, unknown>;
   if (
-    !reports ||
-    !receipt ||
-    !reports.distinct.length ||
-    receipt.failures !== reports.distinct.length
+    typeof rawLog.sealedRel !== "string" ||
+    typeof rawLog.sha256 !== "string" ||
+    !/^[0-9a-f]{64}$/.test(rawLog.sha256) ||
+    !Number.isSafeInteger(rawLog.bytes) ||
+    Number(rawLog.bytes) < 0 ||
+    !isOutputProvenanceShape(rawLog.output)
   )
-    return unverified;
-  const labels = [...new Set(reports.distinct.map(caseLabel))].sort();
-  const saved = receipt.failedTests;
+    return false;
+  if (v.artifactOutput !== null && !isOutputProvenanceShape(v.artifactOutput)) return false;
   if (
-    receipt.failedTestsTruncated === true ||
-    !Array.isArray(saved) ||
-    saved.length !== labels.length ||
-    ![...saved].sort().every((label, i) => label === labels[i])
+    v.clampOutput !== undefined &&
+    v.clampOutput !== null &&
+    !isOutputProvenanceShape(v.clampOutput)
   )
-    return unverified;
+    return false;
+  if (typeof v.reportsComplete !== "boolean" || !Array.isArray(v.reports)) return false;
+  return v.reports.every((entry: unknown) => {
+    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return false;
+    const e = entry as Record<string, unknown>;
+    return (
+      typeof e.rel === "string" &&
+      typeof e.sealedRel === "string" &&
+      typeof e.sha256 === "string" &&
+      /^[0-9a-f]{64}$/.test(e.sha256) &&
+      Number.isSafeInteger(e.bytes) &&
+      Number(e.bytes) >= 0 &&
+      isOutputProvenanceShape(e.output) &&
+      Array.isArray(e.failures)
+    );
+  });
+}
+
+function manifestMatchesReceipt(
+  manifest: LocalGateManifest,
+  receipt: Record<string, unknown>,
+  workflowStartedAt: string | null,
+  cwd: string,
+  gateLog: string,
+): boolean {
+  const m = manifest.row;
+  const receiptFailedTests = Array.isArray(receipt.failedTests)
+    ? (receipt.failedTests as string[])
+    : receipt.failedTests === undefined
+      ? null
+      : null;
+  if (receipt.failedTests !== undefined && !Array.isArray(receipt.failedTests)) return false;
+  return (
+    m.workflow === receipt.workflow &&
+    m.workflowStartedAt === workflowStartedAt &&
+    m.step === receipt.step &&
+    m.attempt === (receipt.attempt ?? null) &&
+    m.run === receipt.run &&
+    m.source === "local" &&
+    (receipt.source === "local" || receipt.source === undefined) &&
+    m.verdict === "FAIL" &&
+    receipt.verdict === "FAIL" &&
+    m.exitCode === receipt.exitCode &&
+    m.failures === receipt.failures &&
+    m.scope === receipt.scope &&
+    typeof receipt.log === "string" &&
+    m.log === receipt.log &&
+    path.resolve(cwd, receipt.log) === gateLog &&
+    path.resolve(m.resolvedLog) === gateLog &&
+    m.artifact === (receipt.artifact ?? null) &&
+    m.tested === (receipt.tested ?? null) &&
+    m.failedTestsTruncated === (receipt.failedTestsTruncated === true) &&
+    sameStringArrayOrNull(m.failedTests, receiptFailedTests)
+  );
+}
+
+interface VerifiedCapture {
+  manifest: LocalGateManifest | null;
+  complete: boolean;
+  comparable: boolean;
+  originalCases: JunitCase[];
+}
+
+function legacyAvailableCases(dir: string, warn: (message: string) => void): JunitCase[] {
+  if (!fs.existsSync(dir)) return [];
   try {
-    if (!fs.statSync(log).isFile()) return unverified;
-    // The receipt names the raw log. Only the XML files accounting for its failures are known.
-    if (/\.(?:log|md)$/i.test(log)) outputs.set(log, fileHash(log));
-    if (reports.all.length === receipt.failures) {
-      for (const [file, digest] of reports.hashes)
-        outputs.set(path.join(log + ".reports", file), digest);
+    return readFailureReports(dir)?.distinct ?? [];
+  } catch (err) {
+    warn(`cannot read legacy gate reports: ${err}`);
+    return [];
+  }
+}
+
+/** Validate the bound private `localEvidence` capture and read its sealed original failure identities. */
+function verifyBoundCapture(
+  top: string,
+  cwd: string,
+  gateLog: string,
+  receipt: Record<string, unknown>,
+  workflowStartedAt: string | null,
+  warn: (message: string) => void,
+): VerifiedCapture {
+  if (testRunProblem(receipt) !== null) {
+    return { manifest: null, complete: false, comparable: false, originalCases: [] };
+  }
+  if (receipt.localEvidence === undefined) {
+    return {
+      manifest: null,
+      complete: false,
+      comparable: false,
+      originalCases: legacyAvailableCases(`${gateLog}.reports`, warn),
+    };
+  }
+  if (!isValidLocalEvidenceRef(receipt.localEvidence)) {
+    return { manifest: null, complete: false, comparable: false, originalCases: [] };
+  }
+  const ref = receipt.localEvidence;
+  const outbox = outboxRoot(top);
+  if (outbox === null || !fs.lstatSync(outbox, { throwIfNoEntry: false })?.isDirectory()) {
+    return { manifest: null, complete: false, comparable: false, originalCases: [] };
+  }
+  try {
+    const realOutbox = fs.realpathSync(outbox);
+    const evidenceDir = path.resolve(outbox, "gate-evidence", ref.id);
+    if (!fs.lstatSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
+      return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    const realEvidenceDir = fs.realpathSync(evidenceDir);
+    if (realEvidenceDir !== path.join(realOutbox, "gate-evidence", ref.id)) {
+      return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    const manifestRelParts = ref.manifest.split("/");
+    const manifestPath = path.resolve(outbox, ...manifestRelParts);
+    if (!fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile()) {
+      return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    if (
+      fs.realpathSync(manifestPath) !== path.join(realEvidenceDir, ...manifestRelParts.slice(2))
+    ) {
+      return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    const manifestBuf = fs.readFileSync(manifestPath);
+    if (sha256Buffer(manifestBuf) !== ref.sha256) {
+      return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    const parsed = parseJson(manifestBuf.toString("utf8"));
+    if (!parsed.ok || !isLocalGateManifestShape(parsed.value)) {
+      return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    const manifest = parsed.value;
+    if (
+      manifest.id !== ref.id ||
+      !manifestMatchesReceipt(manifest, receipt, workflowStartedAt, cwd, gateLog)
+    ) {
+      return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+
+    const verifySealedFile = (
+      sealedRel: string,
+      expectedSha: string,
+      expectedBytes: number,
+    ): Buffer | null => {
+      const safeRel = safeRelative(sealedRel);
+      if (safeRel === null) return null;
+      const parts = safeRel.split("/");
+      const full = path.resolve(evidenceDir, ...parts);
+      const stat = fs.lstatSync(full, { throwIfNoEntry: false });
+      if (!stat || !stat.isFile() || stat.size !== expectedBytes) return null;
+      if (fs.realpathSync(full) !== path.join(realEvidenceDir, ...parts)) return null;
+      const buf = fs.readFileSync(full);
+      return sha256Buffer(buf) === expectedSha ? buf : null;
+    };
+
+    const rawLogOk =
+      verifySealedFile(manifest.rawLog.sealedRel, manifest.rawLog.sha256, manifest.rawLog.bytes) !==
+      null;
+
+    let allReportsOk = true;
+    const availableCases: JunitCase[] = [];
+    for (const entry of manifest.reports as CapturedReportEntry[]) {
+      if (safeRelative(entry.rel) === null || !entry.sealedRel.startsWith("reports/")) {
+        allReportsOk = false;
+        continue;
+      }
+      const repBuf = verifySealedFile(entry.sealedRel, entry.sha256, entry.bytes);
+      if (repBuf === null) {
+        allReportsOk = false;
+        continue;
+      }
+      const parsedCases = parseJunit(repBuf.toString("utf8"));
+      const failures = parsedCases.filter((c) => c.state === "failure" || c.state === "error");
+      if (
+        failures.length !== entry.failures.length ||
+        !failures.every((f, idx) => sameCaseExact(f, entry.failures[idx]!))
+      ) {
+        allReportsOk = false;
+        continue;
+      }
+      availableCases.push(...failures);
+    }
+
+    // Ensure no extra XML files were injected into the sealed reports directory.
+    const sealedReportsRoot = path.join(evidenceDir, "reports");
+    if (fs.lstatSync(sealedReportsRoot, { throwIfNoEntry: false }) !== undefined) {
+      if (!fs.lstatSync(sealedReportsRoot, { throwIfNoEntry: false })?.isDirectory()) {
+        allReportsOk = false;
+      } else {
+        const onDiskXml = (fs.readdirSync(sealedReportsRoot, { recursive: true }) as string[])
+          .filter((f) => f.endsWith(".xml"))
+          .map((f) => f.split(path.sep).join("/"))
+          .sort();
+        const expectedXml = manifest.reports
+          .map((r) => r.rel)
+          .slice()
+          .sort();
+        if (!sameStringArrayOrNull(onDiskXml, expectedXml)) allReportsOk = false;
+      }
+    } else if (manifest.reports.length > 0) {
+      allReportsOk = false;
     }
-    return { comparable: true, complete: labels.length === receipt.failures, outputs };
+
+    const recomputed = failedTestsField(availableCases.map(caseLabel));
+    const receiptFailedTests = Array.isArray(receipt.failedTests)
+      ? (receipt.failedTests as string[])
+      : null;
+    const labelsMatch =
+      (recomputed.failedTestsTruncated === true) === (receipt.failedTestsTruncated === true) &&
+      sameStringArrayOrNull(recomputed.failedTests ?? null, receiptFailedTests);
+
+    const complete =
+      rawLogOk &&
+      allReportsOk &&
+      manifest.reportsComplete &&
+      typeof receipt.failures === "number" &&
+      receipt.failures > 0 &&
+      availableCases.length === receipt.failures &&
+      labelsMatch;
+
+    return {
+      manifest,
+      complete,
+      comparable: complete,
+      originalCases: availableCases,
+    };
   } catch (err) {
-    warn(`cannot verify the formal gate log: ${err}`);
-    return unverified;
+    warn(`cannot verify captured local gate evidence: ${err}`);
+    return { manifest: null, complete: false, comparable: false, originalCases: [] };
   }
 }
 
-/** Match only new regular data files with the exact bytes observed before the comparison. */
-function newGateOutput(
+interface DiagOutReceipt {
+  kind: "bkit-diagnostic-out-receipt";
+  version: 1;
+  evidenceId: string;
+  output: OutputProvenance;
+}
+
+let diagReceiptSeq = 0;
+
+function diagEvidenceRoot(outbox: string, evidenceId: string): string {
+  return path.join(outbox, "gate-diagnostics", evidenceId);
+}
+
+function readPriorDiagOutputs(
+  outbox: string | null,
+  evidenceId: string,
+  warn: (message: string) => void,
+): { ok: boolean; outputs: Map<string, OutputProvenance> } {
+  const outputs = new Map<string, OutputProvenance>();
+  if (outbox === null || !fs.lstatSync(outbox, { throwIfNoEntry: false })?.isDirectory()) {
+    return { ok: true, outputs };
+  }
+  const receiptsDir = path.join(diagEvidenceRoot(outbox, evidenceId), "receipts");
+  const dirStat = fs.lstatSync(receiptsDir, { throwIfNoEntry: false });
+  if (dirStat === undefined) return { ok: true, outputs };
+  if (!dirStat.isDirectory()) return { ok: false, outputs };
+  try {
+    const realOutbox = fs.realpathSync(outbox);
+    const expectedRealDir = path.join(realOutbox, "gate-diagnostics", evidenceId, "receipts");
+    if (fs.realpathSync(receiptsDir) !== expectedRealDir) return { ok: false, outputs };
+    const entries = fs
+      .readdirSync(receiptsDir)
+      .filter((f) => f.endsWith(".json"))
+      .sort();
+    for (const file of entries) {
+      const full = path.join(receiptsDir, file);
+      const st = fs.lstatSync(full, { throwIfNoEntry: false });
+      if (!st || !st.isFile() || fs.realpathSync(full) !== path.join(expectedRealDir, file)) {
+        return { ok: false, outputs };
+      }
+      const parsed = parseJson(fs.readFileSync(full, "utf8"));
+      if (!parsed.ok || !parsed.value || typeof parsed.value !== "object") {
+        return { ok: false, outputs };
+      }
+      const rec = parsed.value as Partial<DiagOutReceipt>;
+      if (
+        rec.kind !== "bkit-diagnostic-out-receipt" ||
+        rec.version !== 1 ||
+        rec.evidenceId !== evidenceId ||
+        !isOutputProvenanceShape(rec.output) ||
+        rec.output.repoRel === null
+      ) {
+        return { ok: false, outputs };
+      }
+      const rel = safeRelative(rec.output.repoRel);
+      if (rel === null) return { ok: false, outputs };
+      outputs.set(rel, rec.output);
+    }
+    return { ok: true, outputs };
+  } catch (err) {
+    warn(`cannot read prior diagnostic receipts: ${err}`);
+    return { ok: false, outputs };
+  }
+}
+
+function recordDiagOutputReceipt(
+  top: string,
+  outbox: string | null,
+  evidenceId: string,
+  sourceCommit: string,
+  outFull: string,
+  warn: (message: string) => void,
+): void {
+  if (outbox === null) return;
+  const repoRel = checkoutRelPath(top, outFull);
+  if (repoRel === null) return;
+  if (git(top, ["--literal-pathspecs", "ls-tree", "-z", sourceCommit, "--", repoRel]) !== "") {
+    return;
+  }
+  try {
+    const stat = fs.lstatSync(outFull, { throwIfNoEntry: false });
+    if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0) return;
+    const realTop = fs.realpathSync(top);
+    if (fs.realpathSync(outFull) !== path.join(realTop, ...repoRel.split("/"))) return;
+    const sha256 = fileHash(outFull);
+    const receiptsDir = path.join(diagEvidenceRoot(outbox, evidenceId), "receipts");
+    fs.mkdirSync(receiptsDir, { recursive: true, mode: 0o700 });
+    diagReceiptSeq += 1;
+    const stamp = `${String(Date.now()).padStart(15, "0")}-${String(diagReceiptSeq).padStart(6, "0")}-${randomBytes(4).toString("hex")}.json`;
+    const receipt: DiagOutReceipt = {
+      kind: "bkit-diagnostic-out-receipt",
+      version: 1,
+      evidenceId,
+      output: {
+        repoRel,
+        resolvedPath: outFull,
+        preExisted: false,
+        sha256,
+        bytes: stat.size,
+      },
+    };
+    fs.writeFileSync(path.join(receiptsDir, stamp), `${JSON.stringify(receipt, null, 2)}\n`, {
+      flag: "wx",
+      mode: 0o600,
+    });
+  } catch (err) {
+    warn(`cannot record diagnostic output provenance: ${err}`);
+  }
+}
+
+/** Match only new regular non-executable contained data files with exact recorded provenance. */
+function verifyProvenanceOutput(
   top: string,
   tested: string,
-  file: string,
-  expected: string | undefined,
+  provenance: OutputProvenance,
   warn: (message: string) => void,
 ): boolean {
-  if (!expected || git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", file]) !== "")
-    return false;
-  const full = path.resolve(top, file);
+  if (provenance.repoRel === null) return true;
+  const rel = safeRelative(provenance.repoRel);
+  if (rel === null) return false;
+  if (provenance.preExisted !== false) return false;
+  if (provenance.sha256 === null || !/^[0-9a-f]{64}$/.test(provenance.sha256)) return false;
+  if (git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", rel]) !== "") return false;
+  const full = path.resolve(top, ...rel.split("/"));
   try {
-    const stat = fs.lstatSync(full);
-    return (
-      stat.isFile() &&
-      !(stat.mode & 0o111) &&
-      fs.realpathSync(full) === path.join(fs.realpathSync(top), file) &&
-      fileHash(full) === expected
-    );
+    const stat = fs.lstatSync(full, { throwIfNoEntry: false });
+    if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0) return false;
+    if (provenance.bytes !== null && stat.size !== provenance.bytes) return false;
+    const realTop = fs.realpathSync(top);
+    if (fs.realpathSync(full) !== path.join(realTop, ...rel.split("/"))) return false;
+    return fileHash(full) === provenance.sha256;
   } catch (err) {
-    warn(`cannot verify the checkout-relative output ${file}: ${err}`);
+    warn(`cannot verify checkout-relative output ${rel}: ${err}`);
+    return false;
+  }
+}
+
+function isSafeRegularCheckoutFile(top: string, fullPath: string): boolean {
+  const rel = checkoutRelPath(top, fullPath);
+  if (rel === null) return true;
+  try {
+    const stat = fs.lstatSync(fullPath, { throwIfNoEntry: false });
+    if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0) return false;
+    return fs.realpathSync(fullPath) === path.join(fs.realpathSync(top), ...rel.split("/"));
+  } catch {
     return false;
   }
 }
 
-/** One comparison per resolved failed file, against the snapshot recorded by the formal gate. */
+interface DiagnoseResult {
+  diagnostic: Diagnostic;
+  evidenceId: string | null;
+}
+
+/** One comparison per resolved failed file, against the snapshot and capture bound by the formal gate. */
 function diagnoseFailures(
   top: string,
-  log: string,
-  evidenceLog: string,
-  receipt: Record<string, unknown> | undefined,
-  reports: FailureReports | null,
-  status: string,
-  artifact: string | null,
+  cwd: string,
+  workflow: string,
+  gateLog: string,
+  statusPath: string,
+  outbox: string | null,
   warn: (message: string) => void,
-): Diagnostic {
-  const failures = reports?.distinct ?? [];
-  const proof = verifyEvidence(log, reports, receipt, warn);
-  const tested = receipt?.tested;
-  const sourceCommit =
-    typeof tested === "string" && testRunProblem(receipt) === null ? tested : null;
-  const checkSource = (): Diagnostic["sourceStatus"] => {
-    if (sourceCommit === null) return "unverified";
-    const changes = changedBetween(top, sourceCommit);
-    if (changes === null) return "unverified";
-    // The formal gate writes its status row and report after taking its snapshot.
-    const changed = [...changes.files, ...changes.deleted].some((file) => {
-      const full = path.resolve(top, file);
-      return (
-        full !== status &&
-        full !== artifact &&
-        !newGateOutput(top, sourceCommit, file, proof.outputs.get(full), warn)
-      );
-    });
-    return changed ? "changed" : "verified";
+): DiagnoseResult {
+  const inspectState = () => {
+    const currentRows = readRows(statusPath);
+    const selection = selectGateReceipt(currentRows, workflow, cwd, gateLog);
+    if (selection.status !== "selected" || selection.receipt === undefined) {
+      if (selection.status === "ambiguous") {
+        warn(
+          `ambiguous formal gate candidates for ${gateLog} — cannot select one test-run receipt`,
+        );
+      }
+      return {
+        selection,
+        receipt: undefined,
+        sourceCommit: null as string | null,
+        formalFailures: null as number | null,
+        capture: {
+          manifest: null,
+          complete: false,
+          comparable: false,
+          originalCases: [] as JunitCase[],
+        } as VerifiedCapture,
+        sourceStatus: "unverified" as Diagnostic["sourceStatus"],
+      };
+    }
+    const receipt = selection.receipt;
+    const validRow = testRunProblem(receipt) === null;
+    const sourceCommit = validRow && typeof receipt.tested === "string" ? receipt.tested : null;
+    const formalFailures = typeof receipt.failures === "number" ? receipt.failures : null;
+    const capture = verifyBoundCapture(
+      top,
+      cwd,
+      gateLog,
+      receipt,
+      selection.workflowStartedAt,
+      warn,
+    );
+
+    const evaluateSource = (): Diagnostic["sourceStatus"] => {
+      if (sourceCommit === null) return "unverified";
+      const changes = changedBetween(top, sourceCommit);
+      if (changes === null) return "unverified";
+
+      const provenByRel = new Map<string, OutputProvenance>();
+      if (capture.manifest !== null) {
+        const prior = readPriorDiagOutputs(outbox, capture.manifest.id, warn);
+        if (!prior.ok) return "changed";
+        const declaredOutputs: (OutputProvenance | null | undefined)[] = [
+          capture.manifest.rawLog.output,
+          capture.manifest.artifactOutput,
+          capture.manifest.clampOutput,
+          ...capture.manifest.reports.map((r) => r.output),
+        ];
+        for (const outProv of declaredOutputs) {
+          if (!outProv || outProv.repoRel === null) continue;
+          const rel = safeRelative(outProv.repoRel);
+          if (rel === null) return "changed";
+          provenByRel.set(rel, outProv);
+        }
+        for (const [rel, outProv] of prior.outputs) {
+          if (!provenByRel.has(rel)) provenByRel.set(rel, outProv);
+        }
+
+        // Validate every recorded checkout-relative output directly, including paths filtered out of changedBetween.
+        for (const [rel, outProv] of provenByRel) {
+          if (outProv.sha256 === null) {
+            if (
+              outProv.preExisted ||
+              fs.lstatSync(path.resolve(top, ...rel.split("/")), { throwIfNoEntry: false }) !==
+                undefined
+            ) {
+              return "changed";
+            }
+            continue;
+          }
+          if (!verifyProvenanceOutput(top, sourceCommit, outProv, warn)) return "changed";
+        }
+      }
+
+      const changed = [...changes.files, ...changes.deleted].some((file) => {
+        const full = path.resolve(top, ...file.split("/"));
+        if (full === statusPath) return !isSafeRegularCheckoutFile(top, statusPath);
+        const outProv = provenByRel.get(file);
+        if (!outProv || outProv.sha256 === null) return true;
+        return !verifyProvenanceOutput(top, sourceCommit, outProv, warn);
+      });
+      return changed ? "changed" : "verified";
+    };
+
+    return {
+      selection,
+      receipt,
+      sourceCommit,
+      formalFailures,
+      capture,
+      sourceStatus: evaluateSource(),
+    };
   };
+
+  const before = inspectState();
+  const failures = before.capture.originalCases;
   const diagnostic: Diagnostic = {
     verdict: "unknown",
     cause: "unknown",
-    sourceCommit,
-    sourceStatus: checkSource(),
-    evidenceStatus: proof.complete ? "complete" : "unverified",
-    formalFailures: typeof receipt?.failures === "number" ? receipt.failures : null,
+    sourceCommit: before.sourceCommit,
+    sourceStatus: before.sourceStatus,
+    evidenceStatus: before.capture.complete ? "complete" : "unverified",
+    formalFailures: before.formalFailures,
     originalCases: failures,
     files: [],
   };
-  if (diagnostic.sourceStatus !== "verified" || !proof.comparable) return diagnostic;
+  if (
+    diagnostic.sourceStatus !== "verified" ||
+    !before.capture.comparable ||
+    before.capture.manifest === null
+  ) {
+    return {
+      diagnostic,
+      evidenceId: before.capture.manifest?.id ?? null,
+    };
+  }
+
+  const initialEvidenceId = before.capture.manifest.id;
   const tracked = (git(top, ["ls-files", "-z"]) ?? "").split("\0").filter(Boolean);
   const resolved = failures.map((c) => caseFile(c, tracked));
   const files = [...new Set(resolved.filter((f): f is string => f !== null))].filter((file) => {
-    if (!fs.statSync(path.join(top, file), { throwIfNoEntry: false })?.isFile()) return false;
-    const relative = path.relative(fs.realpathSync(top), fs.realpathSync(path.join(top, file)));
+    const target = path.join(top, ...file.split("/"));
+    const st = fs.lstatSync(target, { throwIfNoEntry: false });
+    if (!st || !st.isFile()) return false;
+    const relative = path.relative(fs.realpathSync(top), fs.realpathSync(target));
     return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
   });
-  if (files.length === 0) return diagnostic;
-  fs.mkdirSync(path.dirname(evidenceLog), { recursive: true });
-  const dir = fs.mkdtempSync(`${evidenceLog}.diagnostic-`);
+  if (files.length === 0) return { diagnostic, evidenceId: initialEvidenceId };
+
+  const diagParent =
+    outbox !== null
+      ? path.join(diagEvidenceRoot(outbox, initialEvidenceId), "runs")
+      : path.dirname(gateLog);
+  fs.mkdirSync(diagParent, { recursive: true, mode: 0o700 });
+  const dir = fs.mkdtempSync(
+    path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`),
+  );
+
   for (const [index, file] of files.entries()) {
     const sameCase = (original: JunitCase, candidate: JunitCase) =>
       candidate.name === original.name &&
@@ -341,28 +840,39 @@ function diagnoseFailures(
         : {}),
     });
   }
-  diagnostic.sourceStatus = checkSource();
-  const after = gateReports(log + ".reports", warn);
+
+  const after = inspectState();
+  diagnostic.sourceStatus = after.sourceStatus;
   if (
-    !verifyEvidence(log, after, receipt, warn).complete ||
-    !after ||
-    !reports ||
-    after.hashes.size !== reports.hashes.size ||
-    [...reports.hashes].some(([file, hash]) => after.hashes.get(file) !== hash)
-  )
+    !after.capture.complete ||
+    after.capture.manifest === null ||
+    after.capture.manifest.id !== initialEvidenceId ||
+    after.sourceCommit !== before.sourceCommit
+  ) {
     diagnostic.evidenceStatus = "unverified";
+  }
   if (diagnostic.sourceStatus !== "verified" || diagnostic.evidenceStatus !== "complete") {
     for (const result of diagnostic.files) {
       if (result.verdict !== null) result.verdict = "unknown";
     }
-  } else if (diagnostic.files.some((f) => f.verdict === "FAIL")) diagnostic.verdict = "FAIL";
-  else if (
+  } else if (diagnostic.files.some((f) => f.verdict === "FAIL")) {
+    diagnostic.verdict = "FAIL";
+  } else if (
     resolved.every((f) => f !== null && files.includes(f)) &&
     diagnostic.files.every((f) => f.verdict === "PASS")
-  )
+  ) {
     diagnostic.verdict = "PASS";
-  fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n");
-  return diagnostic;
+  }
+  fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n", {
+    mode: 0o600,
+  });
+  return {
+    diagnostic,
+    evidenceId:
+      diagnostic.evidenceStatus === "complete" && diagnostic.sourceStatus === "verified"
+        ? initialEvidenceId
+        : null,
+  };
 }
 
 const str = (v: unknown): string | undefined => (typeof v === "string" && v !== "" ? v : undefined);
@@ -380,9 +890,19 @@ function readRows(file: string): Record<string, unknown>[] {
   return rows;
 }
 
+function plainBaseFailures(dir: string, warn: (message: string) => void): JunitCase[] | null {
+  if (!fs.existsSync(dir)) return null;
+  try {
+    return reportFailures(dir);
+  } catch (err) {
+    warn(`cannot read gate JUnit reports: ${err}`);
+    return null;
+  }
+}
+
 export const testsBaseVerb: VerbSpec = {
   summary:
-    "Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict.",
+    "Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict.",
   use: "workflow",
   flags: [
     { name: "log", type: "string", help: "the gate log; its JUnit reports are in {log}.reports" },
@@ -408,7 +928,7 @@ export const testsBaseVerb: VerbSpec = {
     adopt: "true when the run has no worktrees (runtimeWorktrees false)",
     cases: "each failing case: {name, file, atBase: red / pass / absent / unknown}",
     diagnostic:
-      "optional failed-file comparison: formalFailures, tested sourceCommit, sourceStatus, evidenceStatus, originalCases and per-file commands, logs and results; cause stays unknown",
+      "optional failed-file comparison for an unambiguous local candidate: formalFailures (null when ambiguous or unknown), tested sourceCommit, sourceStatus, evidenceStatus, originalCases from the bound capture and per-file commands, logs and results; cause stays unknown",
   },
   run: async (ctx) => {
     const log = str(ctx.flags.log);
@@ -421,45 +941,47 @@ export const testsBaseVerb: VerbSpec = {
     ] as const)
       if (value === undefined) throw new CommandError(EXIT.USAGE, `--${flag} is required`);
     const out = str(ctx.flags.out);
+    const outFull = out !== undefined ? path.resolve(ctx.cwd, out) : null;
     const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-    const rows = readRows(file!);
+    const statusPath = path.resolve(ctx.cwd, file!);
+    const rows = readRows(statusPath);
     const runtime = latestRuntimeRow(rows, workflow);
     const adopt = runtime?.runtimeWorktrees === false;
     const gateLog = path.resolve(ctx.cwd, log!);
-    const receipt = gateReceipt(rows, workflow!, ctx.cwd, gateLog);
-    const reports = gateReports(gateLog + ".reports", ctx.log);
-    const status = path.resolve(ctx.cwd, file!);
-    const declaredArtifact =
-      typeof receipt?.artifact === "string" ? path.resolve(ctx.cwd, receipt.artifact) : null;
-    const artifact =
-      declaredArtifact !== null &&
-      declaredArtifact.endsWith(".md") &&
-      path.dirname(declaredArtifact) === path.dirname(status)
-        ? declaredArtifact
-        : null;
-    // Keep comparisons out of the source snapshot when the formal log lives in the checkout.
-    const relativeLog = path.relative(top, gateLog);
-    const outbox =
-      ctx.flags.diagnose === true &&
-      !relativeLog.startsWith(".." + path.sep) &&
-      !path.isAbsolute(relativeLog)
-        ? outboxRoot(top)
-        : null;
-    let evidenceLog = gateLog;
-    if (outbox !== null) {
-      fs.mkdirSync(outbox, { recursive: true });
-      evidenceLog = path.join(fs.mkdtempSync(path.join(outbox, "tests-base-")), "gate");
-    }
-    const diagnostic =
+    const outbox = outboxRoot(top);
+    const diagResult =
       ctx.flags.diagnose === true
-        ? diagnoseFailures(top, gateLog, evidenceLog, receipt, reports, status, artifact, ctx.log)
+        ? diagnoseFailures(top, ctx.cwd, workflow!, gateLog, statusPath, outbox, ctx.log)
         : undefined;
+    const diagnostic = diagResult?.diagnostic;
+
+    // Keep base-run logs out of the checkout when the formal log sits inside `top`.
+    let baseEvidenceLog = gateLog;
+    if (ctx.flags.diagnose === true && checkoutRelPath(top, gateLog) !== null && outbox !== null) {
+      fs.mkdirSync(outbox, { recursive: true, mode: 0o700 });
+      baseEvidenceLog = path.join(fs.mkdtempSync(path.join(outbox, "tests-base-")), "gate");
+    }
 
     const finish = (r: Omit<Output, "adopt">): number => {
       const output: Output = { ...r, adopt, ...(diagnostic === undefined ? {} : { diagnostic }) };
-      if (out) {
-        fs.mkdirSync(path.dirname(out), { recursive: true });
-        fs.writeFileSync(out, `${JSON.stringify(output, null, 2)}\n`);
+      if (outFull !== null) {
+        fs.mkdirSync(path.dirname(outFull), { recursive: true });
+        fs.writeFileSync(outFull, `${JSON.stringify(output, null, 2)}\n`);
+        if (
+          diagResult !== undefined &&
+          diagResult.evidenceId !== null &&
+          diagnostic?.sourceStatus === "verified" &&
+          diagnostic.sourceCommit !== null
+        ) {
+          recordDiagOutputReceipt(
+            top,
+            outbox,
+            diagResult.evidenceId,
+            diagnostic.sourceCommit,
+            outFull,
+            ctx.log,
+          );
+        }
       }
       ctx.emit({ ...output });
       return EXIT.OK;
@@ -474,7 +996,7 @@ export const testsBaseVerb: VerbSpec = {
         cases,
       });
 
-    const failures = reports?.all ?? null;
+    const failures = plainBaseFailures(`${gateLog}.reports`, ctx.log);
     if (failures === null) return unknown("no JUnit report", null);
     if (failures.length === 0) return finish({ ...noCases(), base: null, source: null, cases: [] });
 
@@ -516,7 +1038,7 @@ export const testsBaseVerb: VerbSpec = {
 
     const files = [...new Set(resolved.flatMap((r) => (r.file === null ? [] : [r.file])))];
     const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
-    const logDir = `${evidenceLog}.base`;
+    const logDir = `${baseEvidenceLog}.base`;
     const baseRun = (): BaseRun => {
       const result: BaseRun = { reason: null, files: new Map(), exits: new Map() };
       const added = runGit(top, [
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index ab9565551..22b8c5f48 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -16,6 +16,7 @@ import {
   BKIT_LINT_FILE_SCRIPT,
   BKIT_TEST_FILE_SCRIPT,
 } from "../../install/manifest";
+import { testRunProblem } from "../../ledgers/status";
 import { runCommand } from "../lib";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
 import { CONFIG_DEFAULTS, type TaskCaps } from "../../shared/settings";
@@ -155,18 +156,6 @@ it("a passing diagnostic leaves the original gate failed and its counts unchange
   const base = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf8" }).stdout.trim();
   expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", base], { cwd }).status).toBe(0);
   const status = path.join(cwd, "status.jsonl");
-  const original = {
-    type: "test-run",
-    workflow: "build",
-    step: "build-group-gate-1",
-    verdict: "FAIL",
-    failures: 2,
-    failedTests: ["tests.test.ts > one", "tests.test.ts > two"],
-    exitCode: 1,
-    log: path.join(cwd, "gate.log"),
-    tested: base,
-    source: "local",
-  };
   fs.writeFileSync(
     status,
     `${JSON.stringify({
@@ -175,16 +164,38 @@ it("a passing diagnostic leaves the original gate failed and its counts unchange
       runtime: "LOCAL",
       runtimeWorktrees: true,
       baseSha: base,
-    })}\n${JSON.stringify(original)}\n`,
+    })}\n${JSON.stringify({
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-11-09T00:00:01Z",
+    })}\n`,
   );
-  const bytes = fs.readFileSync(status);
-  fs.writeFileSync(path.join(cwd, "gate.log"), "original red\n");
-  fs.mkdirSync(path.join(cwd, "gate.log.reports"));
-  fs.writeFileSync(
-    path.join(cwd, "gate.log.reports", "junit.xml"),
+  vi.stubEnv("FAKE_EXIT", "1");
+  vi.stubEnv(
+    "FAKE_REPORT_A",
     '<testsuite><testcase file="tests.test.ts" name="one"><failure/></testcase>' +
       '<testcase file="tests.test.ts" name="two"><failure/></testcase></testsuite>',
   );
+  const gateRun = await run(
+    [
+      `--gate=${SHALLOW}`,
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${status}`,
+      `--log=${path.join(cwd, "gate.log")}`,
+    ],
+    cwd,
+  );
+  expect(gateRun.code).toBe(1);
+  const original = gateRun.json.row;
+  expect(original).toMatchObject({
+    verdict: "FAIL",
+    failures: 2,
+    failedTests: ["tests.test.ts > one", "tests.test.ts > two"],
+  });
+  const bytes = fs.readFileSync(status);
+  vi.stubEnv("FAKE_EXIT", "0");
+  vi.stubEnv("FAKE_REPORT_A", "");
   vi.stubEnv(
     "FAKE_JUNIT",
     '<testsuite><testcase file="tests.test.ts" name="one"/>' +
@@ -1294,6 +1305,105 @@ describe("bkit tests run --file", () => {
     expect(missing.err).toContain("does not exist");
     expect(fs.existsSync(path.join(cwd, "logs/test.md"))).toBe(false);
   });
+
+  it("preserves the formal result when local evidence capture is unavailable", async () => {
+    startRun();
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv(
+      "FAKE_REPORT_A",
+      report(
+        '<testcase file="src/b.test.ts" classname="SuiteB" name="beta"><failure message="secret-assertion-body">raw-report-body</failure></testcase>',
+        '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure message="boom"/></testcase>',
+      ),
+    );
+
+    // Block private outbox directory creation so local evidence capture is unavailable.
+    fs.writeFileSync(path.join(cwd, ".git", "bkit-outbox"), "not-a-directory\n");
+    const blocked = await run([...ARGS, "--tail=0"]);
+    expect(blocked.code).toBe(1);
+    expect(blocked.json).toMatchObject({
+      source: "local",
+      verdict: "FAIL",
+      exitCode: 1,
+      failures: 2,
+    });
+    expect(blocked.json.row).toMatchObject({
+      type: "test-run",
+      workflow: "build",
+      step: "build-group-gate-1",
+      attempt: 2,
+      run: 1,
+      verdict: "FAIL",
+      exitCode: 1,
+      failures: 2,
+      failedTests: ["src/a.test.ts > alpha", "src/b.test.ts > beta"],
+    });
+    expect(blocked.json.row).not.toHaveProperty("localEvidence");
+    expect(testRunProblem(blocked.json.row)).toBeNull();
+    expect(blocked.err).toMatch(/\[bkit-tests\].*(?:evidence|capture)/i);
+    expect(blocked.err).not.toContain("secret-assertion-body");
+    expect(blocked.err).not.toContain("raw-report-body");
+    expect(blocked.err).not.toContain("<testcase");
+
+    // Missing report with unavailable capture preserves nullable failure count too.
+    vi.stubEnv("FAKE_REPORT_A", "");
+    const noReport = await run([...ARGS, "--tail=0"]);
+    expect(noReport.code).toBe(1);
+    expect(noReport.json.row).toMatchObject({
+      verdict: "FAIL",
+      exitCode: 1,
+      failures: null,
+      run: 2,
+    });
+    expect(noReport.json.row).not.toHaveProperty("failedTests");
+    expect(noReport.json.row).not.toHaveProperty("localEvidence");
+    expect(testRunProblem(noReport.json.row)).toBeNull();
+
+    // Non-git directory has no outboxRoot; formal result still stands without localEvidence.
+    const nonGit = tmp("bkit-tests-nogit-");
+    fs.writeFileSync(path.join(nonGit, "package.json"), scripts({ [SHALLOW]: "x", [DEEP]: "y" }));
+    fs.mkdirSync(path.dirname(path.join(nonGit, STATUS)), { recursive: true });
+    fs.writeFileSync(
+      path.join(nonGit, STATUS),
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
+    );
+    vi.stubEnv(
+      "FAKE_REPORT_A",
+      report(
+        '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure/></testcase>',
+      ),
+    );
+    const outsideGit = await run([...ARGS, "--tail=0"], nonGit);
+    expect(outsideGit.code).toBe(1);
+    expect(outsideGit.json.row).toMatchObject({
+      verdict: "FAIL",
+      exitCode: 1,
+      failures: 1,
+      failedTests: ["src/a.test.ts > alpha"],
+    });
+    expect(outsideGit.json.row).not.toHaveProperty("localEvidence");
+    expect(testRunProblem(outsideGit.json.row)).toBeNull();
+    expect(outsideGit.err).toMatch(/\[bkit-tests\].*(?:evidence|capture)/i);
+
+    // Restoring outbox availability lets the next retry attach a valid localEvidence reference.
+    fs.rmSync(path.join(cwd, ".git", "bkit-outbox"), { force: true });
+    const recovered = await run([...ARGS, "--tail=0"]);
+    expect(recovered.code).toBe(1);
+    expect(recovered.json.row).toMatchObject({
+      verdict: "FAIL",
+      exitCode: 1,
+      failures: 1,
+      failedTests: ["src/a.test.ts > alpha"],
+      run: 3,
+      localEvidence: {
+        version: 1,
+        id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
+        manifest: expect.any(String),
+        sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
+      },
+    });
+    expect(testRunProblem(recovered.json.row)).toBeNull();
+  });
 });
 
 describe("bkit tests run --changed-since", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 78fd29988..d7e982384 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -17,7 +17,7 @@
 // needs the named test to run and pass.
 
 import { spawnSync } from "node:child_process";
-import { createHash } from "node:crypto";
+import { createHash, randomBytes } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -30,11 +30,22 @@ import {
 import { clampLogPath } from "../../ledgers/clamp-log.js";
 import {
   appendLine,
+  createExclusive,
   statusTimestamp,
   validateCiSelection,
   testRunProblem,
+  type LocalEvidenceRef,
 } from "../../ledgers/status.js";
-import { CommandError, EXIT, git, runGit, wholeNumber, type CommandSpec } from "../lib.js";
+import {
+  CommandError,
+  EXIT,
+  git,
+  outboxRel,
+  outboxRoot,
+  runGit,
+  wholeNumber,
+  type CommandSpec,
+} from "../lib.js";
 import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
 import { readPackageJson } from "../../shared/package-json.js";
@@ -65,14 +76,22 @@ import {
 import { writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import {
+  FAILED_TESTS_CAP,
   REPORT_ENV,
   caseLabel,
+  checkoutRelPath,
+  failedTestsField,
+  fileHash,
+  inventoryJunitReports,
   reportFailures,
   runGateUnderLock,
   runTestFile,
   runToLog,
+  type InventoryReport,
   type JunitCase,
+  type LocalGateManifest,
   type LockedRun,
+  type OutputProvenance,
 } from "./junit.js";
 import { appendRecord, clampFile, type ClampRecord } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
@@ -237,24 +256,75 @@ const tailLines = (file: string, n: number) =>
     .split(/\r?\n/)
     .slice(-n);
 
-/** The most failing-test names one `test-run` row keeps. */
-export const FAILED_TESTS_CAP = 100;
+export { FAILED_TESTS_CAP, caseLabel, failedTestsField } from "./junit.js";
 
-export { caseLabel } from "./junit.js";
+function existedInSnapshot(top: string, tested: string | null, fullPath: string): boolean {
+  const repoRel = checkoutRelPath(top, fullPath);
+  if (repoRel === null) return false;
+  if (tested !== null) {
+    return git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", repoRel]) !== "";
+  }
+  try {
+    return fs.lstatSync(fullPath) !== undefined;
+  } catch {
+    return false;
+  }
+}
 
-/**
- * The `failedTests` row fields for `names`: unique, sorted, at most `FAILED_TESTS_CAP`, with
- * `failedTestsTruncated` when cut; none when `names` is empty.
- */
-export function failedTestsField(names: readonly string[]): {
-  failedTests?: string[];
-  failedTestsTruncated?: true;
-} {
-  const unique = [...new Set(names.filter((n) => n !== ""))].sort();
-  if (unique.length === 0) return {};
-  return unique.length > FAILED_TESTS_CAP
-    ? { failedTests: unique.slice(0, FAILED_TESTS_CAP), failedTestsTruncated: true }
-    : { failedTests: unique };
+function nextStepRunInfo(
+  file: string,
+  workflow: string,
+  step: string,
+): { run: number; workflowStartedAt: string | null } {
+  const rows = readStatusRows(file);
+  let start = -1;
+  rows.forEach((x, i) => {
+    if (x.type === "workflow-started" && x.workflow === workflow) start = i;
+  });
+  const run =
+    rows
+      .slice(start + 1)
+      .filter((x) => x.type === TEST_RUN_ROW && x.workflow === workflow && x.step === step).length +
+    1;
+  const startedRow = start >= 0 ? rows[start] : undefined;
+  const workflowStartedAt = typeof startedRow?.at === "string" ? String(startedRow.at) : null;
+  return { run, workflowStartedAt };
+}
+
+function isPidDead(pid: number): boolean {
+  try {
+    process.kill(pid, 0);
+    return false;
+  } catch (e) {
+    return (e as NodeJS.ErrnoException).code === "ESRCH";
+  }
+}
+
+function withStatusAppendLock<T>(statusFile: string, fn: () => T): T {
+  const lockPath = `${statusFile}.bkit-lock`;
+  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
+  const deadline = Date.now() + 5000;
+  const wait = new Int32Array(new SharedArrayBuffer(4));
+  let acquired = false;
+  while (Date.now() < deadline) {
+    if (createExclusive(lockPath, `${process.pid}\n`)) {
+      acquired = true;
+      break;
+    }
+    if (fs.statSync(lockPath, { throwIfNoEntry: false })?.isFile()) {
+      const text = fs.existsSync(lockPath) ? fs.readFileSync(lockPath, "utf8").trim() : "";
+      const ownerPid = Number.parseInt(text, 10);
+      if (Number.isInteger(ownerPid) && ownerPid > 0 && isPidDead(ownerPid)) {
+        fs.rmSync(lockPath, { force: true });
+      }
+    }
+    Atomics.wait(wait, 0, 0, 10);
+  }
+  try {
+    return fn();
+  } finally {
+    if (acquired) fs.rmSync(lockPath, { force: true });
+  }
 }
 
 /**
@@ -268,6 +338,7 @@ function appendTestRun(
     workflow: string;
     step: string;
     attempt: number | undefined;
+    run?: number;
     verdict: string | null;
     exitCode: number | null;
     failures: number | null;
@@ -280,18 +351,10 @@ function appendTestRun(
     tested?: string | null;
     failedTests?: string[];
     failedTestsTruncated?: true;
+    localEvidence?: LocalEvidenceRef;
   },
 ): Record<string, unknown> {
-  const rows = readStatusRows(file);
-  let start = -1;
-  rows.forEach((x, i) => {
-    if (x.type === "workflow-started" && x.workflow === r.workflow) start = i;
-  });
-  const run =
-    rows
-      .slice(start + 1)
-      .filter((x) => x.type === TEST_RUN_ROW && x.workflow === r.workflow && x.step === r.step)
-      .length + 1;
+  const run = r.run ?? nextStepRunInfo(file, r.workflow, r.step).run;
   const row = {
     type: TEST_RUN_ROW,
     workflow: r.workflow,
@@ -309,6 +372,7 @@ function appendTestRun(
     ...(typeof r.tested === "string" ? { tested: r.tested } : {}),
     ...(r.failedTests === undefined ? {} : { failedTests: r.failedTests }),
     ...(r.failedTestsTruncated === undefined ? {} : { failedTestsTruncated: true }),
+    ...(r.localEvidence === undefined ? {} : { localEvidence: r.localEvidence }),
     ...r.evidence,
   };
   const problem = testRunProblem(row);
@@ -2541,7 +2605,7 @@ export const testsCommand: CommandSpec = {
     },
     run: {
       summary:
-        "Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
+        "Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
       use: "by-hand",
       flags: [
         HELPER_WHO_FLAG,
@@ -2618,12 +2682,12 @@ export const testsCommand: CommandSpec = {
         gate: "the script that ran",
         scope: "the command that ran, as status rows record it",
         failures: `0 on PASS; on FAIL the failing + erroring test cases in the JUnit reports, or null when no report counts any (unknown, never 0); a CI evidence round: the selected run's failed jobs without the capstone, or null`,
-        reports: `{log}.reports — emptied before the run and passed to the gate as $${REPORT_DIR_ENV}`,
+        reports: `{log}.reports — compatibility view published from the completed invocation's private execution reports ($${REPORT_DIR_ENV})`,
         log: "where the full output was saved (as given); the untouched original",
         logBytes: "size of the saved output",
         artifact: "--artifact as given, else null",
         clamp: "the artifact's clamp record (raw = the log, source = scope), else null",
-        row: `the ${TEST_RUN_ROW} row appended to --file ({type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source, tested?, failedTests?, failedTestsTruncated?}; run = this step's test-run rows in the workflow's active run, this one included; tested = on a local row, the commit (no ref) holding the tree the gate ran on, left off when git cannot build it; failedTests = on a FAIL, each failing case as \`{file or classname} > {name}\` (a CI evidence round: \`job:{name}\` per failed job), unique, sorted, at most ${FAILED_TESTS_CAP}, failedTestsTruncated true when cut), else null; a tests-lock wait writes no row`,
+        row: `the ${TEST_RUN_ROW} row appended to --file ({type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source, tested?, failedTests?, failedTestsTruncated?, localEvidence?}; run = this step's test-run rows in the workflow's active run, this one included; tested = on a local row, the commit (no ref) holding the tree the gate ran on, left off when git cannot build it; failedTests = on a FAIL, each failing case as \`{file or classname} > {name}\` (a CI evidence round: \`job:{name}\` per failed job), unique, sorted, at most ${FAILED_TESTS_CAP}, failedTestsTruncated true when cut; localEvidence = optional {version, id, manifest, sha256} binding the private sealed capture for an executed local gate), else null; a tests-lock wait writes no row`,
         lockHolder: "tests-lock holder when the wait gave up, else null",
       },
       textOmit: ["clamp", "row"],
@@ -2876,133 +2940,396 @@ export const testsCommand: CommandSpec = {
           });
           return EXIT.OK;
         }
-        const reports = freshReportDir(log);
-        ctx.log(`running ${scope} — full output in ${logArg}`);
-        const fetchedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
-        const who = helperGateWho(
-          ctx.flags.who,
-          ["bkit tests run", gate, fid, step].filter(Boolean).join(" "),
-        );
-        // The gate's run under the tests lock, kept for the receipt's lock-wait check.
-        const lock: { run?: LockedRun } = {};
-        const runGate = () => {
-          lock.run = runGateUnderLock(
-            useChanged ? [...scriptCommand(gate), ...changed] : scriptCommand(gate),
-            top,
-            log,
-            {
-              [REPORT_DIR_ENV]: reports,
-              LOCAL_STACK_LOCK_WAIT_S: String(waitS),
-              LOCAL_STACK_LOCK_WHO: who,
-            },
-          );
-          return lock.run.exitCode;
-        };
-        // The required full gate leaves a push receipt, so the branch's first push
-        // reuses it; bookkeeping paths may be uncommitted, as every engine call writes one.
-        const exitCode =
-          sinceRaw === undefined && gate === requiredPushGate(top)
-            ? runWithReceipt(
-                top,
-                gate,
-                minPushPathspecs(readBkitConfig(top)),
-                runGate,
-                ctx.log,
-                () => lock.run?.lock === "lock-wait",
-              )
-            : runGate();
-        const logText = fs.readFileSync(log, "utf-8");
-        // runWithReceipt always runs the gate, so lock.run is set here.
-        const lockExit = lock.run?.lock ?? "gate";
-        const lockWait = lockExit === "lock-wait";
-        const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
-        const lines =
-          lockExit === "gate"
-            ? Number(tailRaw) > 0
-              ? tailLines(log, Number(tailRaw))
-              : []
-            : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
-        for (const line of lines) ctx.log(line);
-        const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
-        const verdict = couldNotRun || lockWait ? null : exitCode === 0 ? "PASS" : "FAIL";
-        const failing = lockExit === "gate" ? reportFailures(reports) : null;
-        const counted = failing?.length ?? null;
-        if (counted === null && lockExit === "gate") ctx.log(NO_REPORT_HINT);
-        else if (verdict === "FAIL" && counted === 0)
-          ctx.log(
-            `the JUnit reports in $${REPORT_DIR_ENV} hold no failing case — the gate failed outside its reported tests; failures unknown`,
+        const generationId = `gen-${Date.now()}-${process.pid}-${randomBytes(6).toString("hex")}`;
+        const execDir = fs.mkdtempSync(path.join(os.tmpdir(), `bkit-gate-exec-${generationId}-`));
+        try {
+          const execLog = path.join(execDir, "gate.log");
+          const execReports = path.join(execDir, "reports");
+          fs.mkdirSync(execReports, { mode: 0o700 });
+          const logPreExisted = existedInSnapshot(top, tested, log);
+          const artifactFull = artifact !== undefined ? path.resolve(ctx.cwd, artifact) : null;
+          const artifactPreExisted =
+            artifactFull !== null ? existedInSnapshot(top, tested, artifactFull) : false;
+          const clampLogFull =
+            artifact !== undefined ? clampLogPath(ctx.cwd, fid!, step!, attempt) : null;
+          const clampLogPreExisted =
+            clampLogFull !== null ? existedInSnapshot(top, tested, clampLogFull) : false;
+
+          ctx.log(`running ${scope} — full output in ${logArg}`);
+          const fetchedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
+          const who = helperGateWho(
+            ctx.flags.who,
+            ["bkit tests run", gate, fid, step].filter(Boolean).join(" "),
           );
-        const failures = verdict === "PASS" ? 0 : counted !== null && counted > 0 ? counted : null;
-        let clamp: ClampRecord | null = null;
-        let artifactFailed: string | null = null;
-        if (artifact !== undefined && !lockWait) {
-          try {
-            const out = path.resolve(ctx.cwd, artifact);
-            fs.mkdirSync(path.dirname(out), { recursive: true });
-            fs.copyFileSync(log, out);
-            const clampLog = clampLogPath(ctx.cwd, fid!, step!, attempt);
-            fs.mkdirSync(path.dirname(clampLog), { recursive: true });
-            fs.writeFileSync(clampLog, "");
-            clamp = clampFile(out, "debug-evidence", artifact, {
-              rawDir: null,
-              source: scope,
-              fetchedAt,
-              original: log,
+          // The gate's run under the tests lock, kept for the receipt's lock-wait check.
+          const lock: { run?: LockedRun } = {};
+          const runGate = () => {
+            lock.run = runGateUnderLock(
+              useChanged ? [...scriptCommand(gate), ...changed] : scriptCommand(gate),
+              top,
+              execLog,
+              {
+                [REPORT_DIR_ENV]: execReports,
+                LOCAL_STACK_LOCK_WAIT_S: String(waitS),
+                LOCAL_STACK_LOCK_WHO: who,
+              },
+            );
+            return lock.run.exitCode;
+          };
+          // The required full gate leaves a push receipt, so the branch's first push
+          // reuses it; bookkeeping paths may be uncommitted, as every engine call writes one.
+          const exitCode =
+            sinceRaw === undefined && gate === requiredPushGate(top)
+              ? runWithReceipt(
+                  top,
+                  gate,
+                  minPushPathspecs(readBkitConfig(top)),
+                  runGate,
+                  ctx.log,
+                  () => lock.run?.lock === "lock-wait",
+                )
+              : runGate();
+          if (!fs.existsSync(execLog)) fs.writeFileSync(execLog, "", { mode: 0o600 });
+          const execLogBuf = fs.readFileSync(execLog);
+          const logText = execLogBuf.toString("utf-8");
+          // runWithReceipt always runs the gate, so lock.run is set here.
+          const lockExit = lock.run?.lock ?? "gate";
+          const lockWait = lockExit === "lock-wait";
+          const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
+          const lines =
+            lockExit === "gate"
+              ? Number(tailRaw) > 0
+                ? tailLines(execLog, Number(tailRaw))
+                : []
+              : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
+          for (const line of lines) ctx.log(line);
+          if (lockWait) {
+            ctx.emit({
+              source: "local",
+              verdict: null,
+              exitCode,
+              gate,
+              scope,
+              failures: null,
+              reports: `${logArg}.reports`,
+              log: logArg,
+              logBytes: execLogBuf.byteLength,
+              artifact: null,
+              clamp: null,
+              row: null,
+              lockHolder,
             });
-            appendRecord(clampLog, clamp);
-          } catch (err) {
-            // The verdict stands; the step's artifact is what failed.
-            clamp = null;
-            artifactFailed = (err as Error).message;
+            return EXIT.AGENT_WAIT;
           }
-        }
-        const row =
-          status === undefined || lockWait
-            ? null
-            : appendTestRun(status, {
-                workflow: workflow!,
-                step: step!,
-                attempt,
-                verdict,
-                exitCode,
-                failures,
-                scope,
-                log: logArg,
-                artifact,
-                source: "local",
-                tested,
-                ...failedTestsField(verdict === "FAIL" ? (failing ?? []).map(caseLabel) : []),
-              });
-        ctx.emit({
-          source: "local",
-          verdict,
-          exitCode,
-          gate,
-          scope,
-          failures,
-          reports: `${logArg}.reports`,
-          log: logArg,
-          logBytes: fs.statSync(log).size,
-          artifact: lockWait ? null : (artifact ?? null),
-          clamp,
-          row,
-          lockHolder,
-        });
-        if (artifactFailed !== null) {
-          ctx.log(`--artifact ${artifact}: ${artifactFailed}`);
-          return EXIT_ARTIFACT_STEP;
-        }
-        if (lockWait) return EXIT.AGENT_WAIT;
-        if (couldNotRun) {
-          ctx.log(
-            lock.run?.status?.outcome === "held-too-long"
-              ? `${scope} could not finish (exit ${exitCode}: stopped at the tests-lock hold limit) — its tests have no result; this is not a FAIL verdict`
-              : `${scope} could not run (exit ${exitCode}: ${lockExit === "could-not-run" ? "tests lock refused" : exitCode === 126 ? "not executable" : "command not found"}) — no tests executed; this is not a FAIL verdict`,
+
+          const couldNotRun =
+            lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
+          const verdict = couldNotRun ? null : exitCode === 0 ? "PASS" : "FAIL";
+          const failing = lockExit === "gate" ? reportFailures(execReports) : null;
+          const counted = failing?.length ?? null;
+          if (counted === null && lockExit === "gate") ctx.log(NO_REPORT_HINT);
+          else if (verdict === "FAIL" && counted === 0)
+            ctx.log(
+              `the JUnit reports in $${REPORT_DIR_ENV} hold no failing case — the gate failed outside its reported tests; failures unknown`,
+            );
+          const failures =
+            verdict === "PASS" ? 0 : counted !== null && counted > 0 ? counted : null;
+          const failedFields = failedTestsField(
+            verdict === "FAIL" ? (failing ?? []).map(caseLabel) : [],
           );
-          return EXIT_COULD_NOT_RUN;
+
+          let inventoriedOk = false;
+          let inventoried: InventoryReport[] = [];
+          if (lockExit === "gate") {
+            try {
+              inventoried = inventoryJunitReports(execReports);
+              inventoriedOk = true;
+            } catch (err) {
+              const code =
+                err && typeof err === "object" && "code" in err
+                  ? String((err as { code?: unknown }).code)
+                  : "error";
+              ctx.log(`cannot inventory gate reports (${code})`);
+            }
+          }
+
+          let clamp: ClampRecord | null = null;
+          let artifactFailed: string | null = null;
+          let stagedArtifactBuf: Buffer | null = null;
+          let stagedArtifactSha: string | null = null;
+          let stagedClampBuf: Buffer | null = null;
+          let stagedClampSha: string | null = null;
+          if (artifact !== undefined && artifactFull !== null) {
+            try {
+              const stagedArtifact = path.join(execDir, "artifact.md");
+              fs.copyFileSync(execLog, stagedArtifact);
+              clamp = clampFile(stagedArtifact, "debug-evidence", artifact, {
+                rawDir: null,
+                source: scope,
+                fetchedAt,
+                original: outboxRel(top, log),
+              });
+              stagedArtifactBuf = fs.readFileSync(stagedArtifact);
+              stagedArtifactSha = createHash("sha256").update(stagedArtifactBuf).digest("hex");
+              stagedClampBuf = Buffer.from(`${JSON.stringify(clamp)}\n`, "utf8");
+              stagedClampSha = createHash("sha256").update(stagedClampBuf).digest("hex");
+            } catch (err) {
+              clamp = null;
+              stagedArtifactBuf = null;
+              stagedArtifactSha = null;
+              stagedClampBuf = null;
+              stagedClampSha = null;
+              artifactFailed = (err as Error).message;
+            }
+          }
+
+          const execLogSha = createHash("sha256").update(execLogBuf).digest("hex");
+          const logOutput: OutputProvenance = {
+            repoRel: checkoutRelPath(top, log),
+            resolvedPath: log,
+            preExisted: logPreExisted,
+            sha256: execLogSha,
+            bytes: execLogBuf.byteLength,
+          };
+          const artifactOutput: OutputProvenance | null =
+            artifactFull === null
+              ? null
+              : {
+                  repoRel: checkoutRelPath(top, artifactFull),
+                  resolvedPath: artifactFull,
+                  preExisted: artifactPreExisted,
+                  sha256: stagedArtifactSha,
+                  bytes: stagedArtifactBuf?.byteLength ?? null,
+                };
+          const clampOutput: OutputProvenance | null =
+            clampLogFull === null
+              ? null
+              : {
+                  repoRel: checkoutRelPath(top, clampLogFull),
+                  resolvedPath: clampLogFull,
+                  preExisted: clampLogPreExisted,
+                  sha256: stagedClampSha,
+                  bytes: stagedClampBuf?.byteLength ?? null,
+                };
+          const compatReportsRoot = `${log}.reports`;
+          const reportEntries = inventoried.map((rep) => {
+            const compatPath = path.join(compatReportsRoot, ...rep.rel.split("/"));
+            return {
+              rel: rep.rel,
+              sealedRel: rep.sealedRel,
+              sha256: rep.sha256,
+              bytes: rep.bytes,
+              output: {
+                repoRel: checkoutRelPath(top, compatPath),
+                resolvedPath: compatPath,
+                preExisted: existedInSnapshot(top, tested, compatPath),
+                sha256: rep.sha256,
+                bytes: rep.bytes,
+              },
+              failures: rep.failures,
+            };
+          });
+
+          const row =
+            status === undefined
+              ? null
+              : withStatusAppendLock(status, () => {
+                  const { run: nextRun, workflowStartedAt } = nextStepRunInfo(
+                    status,
+                    workflow!,
+                    step!,
+                  );
+                  let localEvidence: LocalEvidenceRef | undefined;
+                  if (!couldNotRun) {
+                    const outbox = outboxRoot(top);
+                    if (outbox === null) {
+                      ctx.log("local gate evidence capture unavailable: no git common outbox");
+                    } else {
+                      const evidenceRoot = path.join(outbox, "gate-evidence");
+                      const evidenceDir = path.join(evidenceRoot, generationId);
+                      const manifestPath = path.join(evidenceDir, "manifest.json");
+                      try {
+                        fs.mkdirSync(evidenceRoot, { recursive: true, mode: 0o700 });
+                        fs.mkdirSync(evidenceDir, { mode: 0o700 });
+                        const sealedLogPath = path.join(evidenceDir, "gate.log");
+                        fs.copyFileSync(execLog, sealedLogPath, fs.constants.COPYFILE_EXCL);
+                        fs.chmodSync(sealedLogPath, 0o600);
+                        if (fileHash(sealedLogPath) !== execLogSha) {
+                          throw Object.assign(new Error("sealed log digest mismatch"), {
+                            code: "EINTEGRITY",
+                          });
+                        }
+                        for (const rep of inventoried) {
+                          const sealedRepPath = path.join(evidenceDir, ...rep.sealedRel.split("/"));
+                          if (!sealedRepPath.startsWith(evidenceDir + path.sep)) {
+                            throw Object.assign(new Error("unsafe report path"), {
+                              code: "EINVAL",
+                            });
+                          }
+                          fs.mkdirSync(path.dirname(sealedRepPath), {
+                            recursive: true,
+                            mode: 0o700,
+                          });
+                          fs.copyFileSync(
+                            path.join(execReports, ...rep.rel.split("/")),
+                            sealedRepPath,
+                            fs.constants.COPYFILE_EXCL,
+                          );
+                          fs.chmodSync(sealedRepPath, 0o600);
+                          if (fileHash(sealedRepPath) !== rep.sha256) {
+                            throw Object.assign(new Error("sealed report digest mismatch"), {
+                              code: "EINTEGRITY",
+                            });
+                          }
+                        }
+                        const manifest: LocalGateManifest = {
+                          kind: "bkit-local-gate-evidence",
+                          version: 1,
+                          id: generationId,
+                          row: {
+                            workflow: workflow!,
+                            workflowStartedAt,
+                            step: step!,
+                            attempt: attempt ?? null,
+                            run: nextRun,
+                            source: "local",
+                            verdict,
+                            exitCode,
+                            failures,
+                            scope,
+                            log: logArg,
+                            resolvedLog: log,
+                            artifact: artifact ?? null,
+                            tested,
+                            failedTests: failedFields.failedTests ?? null,
+                            failedTestsTruncated: failedFields.failedTestsTruncated === true,
+                          },
+                          rawLog: {
+                            sealedRel: "gate.log",
+                            sha256: execLogSha,
+                            bytes: execLogBuf.byteLength,
+                            output: logOutput,
+                          },
+                          artifactOutput,
+                          clampOutput,
+                          reportsComplete: inventoriedOk && inventoried.length > 0,
+                          reports: reportEntries,
+                        };
+                        const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
+                        const expectedManifestSha = createHash("sha256")
+                          .update(manifestText)
+                          .digest("hex");
+                        fs.writeFileSync(manifestPath, manifestText, { flag: "wx", mode: 0o600 });
+                        const actualManifestSha = fileHash(manifestPath);
+                        if (actualManifestSha !== expectedManifestSha) {
+                          throw Object.assign(new Error("manifest digest mismatch"), {
+                            code: "EINTEGRITY",
+                          });
+                        }
+                        localEvidence = {
+                          version: 1,
+                          id: generationId,
+                          manifest: `gate-evidence/${generationId}/manifest.json`,
+                          sha256: actualManifestSha,
+                        };
+                      } catch (err) {
+                        localEvidence = undefined;
+                        if (fs.statSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
+                          fs.rmSync(manifestPath, { force: true });
+                        }
+                        const code =
+                          err &&
+                          typeof err === "object" &&
+                          "code" in err &&
+                          typeof (err as { code?: unknown }).code === "string"
+                            ? String((err as { code: string }).code)
+                            : "error";
+                        ctx.log(
+                          `local gate evidence capture unavailable (${code}) — preserving formal result without localEvidence`,
+                        );
+                      }
+                    }
+                  }
+                  return appendTestRun(status, {
+                    workflow: workflow!,
+                    step: step!,
+                    attempt,
+                    run: nextRun,
+                    verdict,
+                    exitCode,
+                    failures,
+                    scope,
+                    log: logArg,
+                    artifact,
+                    source: "local",
+                    tested,
+                    ...failedFields,
+                    localEvidence,
+                  });
+                });
+
+          // Publish compatibility views only after private sealing and formal row publication complete.
+          fs.mkdirSync(path.dirname(log), { recursive: true });
+          fs.copyFileSync(execLog, log);
+          const compatReports = freshReportDir(log);
+          for (const rep of inventoried) {
+            const dest = path.join(compatReports, ...rep.rel.split("/"));
+            fs.mkdirSync(path.dirname(dest), { recursive: true });
+            fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), dest);
+          }
+
+          if (
+            artifact !== undefined &&
+            artifactFull !== null &&
+            artifactFailed === null &&
+            stagedArtifactBuf !== null &&
+            clamp !== null
+          ) {
+            try {
+              fs.mkdirSync(path.dirname(artifactFull), { recursive: true });
+              fs.writeFileSync(artifactFull, stagedArtifactBuf);
+              const clampLog = clampLogPath(ctx.cwd, fid!, step!, attempt);
+              fs.mkdirSync(path.dirname(clampLog), { recursive: true });
+              fs.writeFileSync(clampLog, "");
+              appendRecord(clampLog, clamp);
+            } catch (err) {
+              clamp = null;
+              artifactFailed = (err as Error).message;
+            }
+          }
+
+          ctx.emit({
+            source: "local",
+            verdict,
+            exitCode,
+            gate,
+            scope,
+            failures,
+            reports: `${logArg}.reports`,
+            log: logArg,
+            logBytes: fs.statSync(log).size,
+            artifact: artifact ?? null,
+            clamp,
+            row,
+            lockHolder,
+          });
+          if (artifactFailed !== null) {
+            ctx.log(`--artifact ${artifact}: ${artifactFailed}`);
+            return EXIT_ARTIFACT_STEP;
+          }
+          if (couldNotRun) {
+            ctx.log(
+              lock.run?.status?.outcome === "held-too-long"
+                ? `${scope} could not finish (exit ${exitCode}: stopped at the tests-lock hold limit) — its tests have no result; this is not a FAIL verdict`
+                : `${scope} could not run (exit ${exitCode}: ${lockExit === "could-not-run" ? "tests lock refused" : exitCode === 126 ? "not executable" : "command not found"}) — no tests executed; this is not a FAIL verdict`,
+            );
+            return EXIT_COULD_NOT_RUN;
+          }
+          ctx.log(`verdict ${verdict} (exit ${exitCode})`);
+          return verdict === "PASS" ? EXIT.OK : EXIT.NO;
+        } finally {
+          fs.rmSync(execDir, { recursive: true, force: true });
         }
-        ctx.log(`verdict ${verdict} (exit ${exitCode})`);
-        return verdict === "PASS" ? EXIT.OK : EXIT.NO;
       },
     },
     red: {
diff --git a/.bkit/core/engine/ledgers/status.test.ts b/.bkit/core/engine/ledgers/status.test.ts
index 2c4710e9c..74a62a157 100644
--- a/.bkit/core/engine/ledgers/status.test.ts
+++ b/.bkit/core/engine/ledgers/status.test.ts
@@ -162,6 +162,96 @@ describe("testRunProblem", () => {
       "failedTestsTruncated",
     );
   });
+
+  it("validates optional local evidence references without rejecting older rows", () => {
+    const validEvidence = {
+      version: 1,
+      id: "gen-20261109-0001",
+      manifest: "gate-evidence/gen-20261109-0001/manifest.json",
+      sha256: "a".repeat(64),
+    };
+    const validCi = {
+      type: "test-run",
+      workflow: "debug",
+      step: "debug-run-tests",
+      verdict: "FAIL",
+      exitCode: null,
+      failures: 2,
+      gate: null,
+      ciGeneration: 1,
+      runAttempt: 1,
+      ciRun: "123",
+      scope: "ci:123",
+      artifact: "docs/plans/202611/logs/1-x/run-tests-1.md",
+      repo: "example/example",
+      ciUrl: "https://github.com/example/example/actions/runs/123/attempts/1",
+      workflowId: "456",
+      workflowPath: ".github/workflows/consumer-ci.yml",
+      headSha: "a".repeat(40),
+      source: "ci",
+    };
+
+    const legacyOmittedSource: Record<string, unknown> = { ...local, tested: "b".repeat(40) };
+    delete legacyOmittedSource.source;
+    expect(testRunProblem(local)).toBeNull();
+    expect(testRunProblem(legacyOmittedSource)).toBeNull();
+    expect(testRunProblem(validCi)).toBeNull();
+    expect(testRunProblem({ ...local, localEvidence: validEvidence })).toBeNull();
+    expect(testRunProblem({ ...legacyOmittedSource, localEvidence: validEvidence })).toBeNull();
+    expect(
+      testRunProblem({
+        ...local,
+        verdict: "PASS",
+        exitCode: 0,
+        failures: 0,
+        localEvidence: validEvidence,
+      }),
+    ).toBeNull();
+    expect(testRunProblem({ ...local, failures: null, localEvidence: validEvidence })).toBeNull();
+
+    for (const bad of [
+      null,
+      "gen-20261109-0001",
+      7,
+      [],
+      { ...validEvidence, version: 0 },
+      { ...validEvidence, version: 2 },
+      { ...validEvidence, version: "1" },
+      { id: validEvidence.id, manifest: validEvidence.manifest, sha256: validEvidence.sha256 },
+      { ...validEvidence, id: "" },
+      { ...validEvidence, id: "../escape", manifest: "gate-evidence/../escape/manifest.json" },
+      { ...validEvidence, id: "nested/id", manifest: "gate-evidence/nested/id/manifest.json" },
+      { ...validEvidence, id: "space id", manifest: "gate-evidence/space id/manifest.json" },
+      { ...validEvidence, id: 123 },
+      { ...validEvidence, manifest: "" },
+      { ...validEvidence, manifest: "/abs/gate-evidence/gen-20261109-0001/manifest.json" },
+      { ...validEvidence, manifest: "../gate-evidence/gen-20261109-0001/manifest.json" },
+      { ...validEvidence, manifest: "gate-evidence/gen-20261109-0001/../other/manifest.json" },
+      { ...validEvidence, manifest: "gate-evidence/other-id/manifest.json" },
+      { ...validEvidence, manifest: "other-dir/gen-20261109-0001/manifest.json" },
+      { ...validEvidence, sha256: "" },
+      { ...validEvidence, sha256: "a".repeat(40) },
+      { ...validEvidence, sha256: "A".repeat(64) },
+      { ...validEvidence, sha256: "g".repeat(64) },
+      { ...validEvidence, sha256: 123 },
+    ]) {
+      expect(testRunProblem({ ...local, localEvidence: bad }), JSON.stringify(bad)).not.toBeNull();
+    }
+
+    expect(testRunProblem({ ...validCi, localEvidence: validEvidence })).not.toBeNull();
+
+    const folded = fold([
+      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" },
+      {
+        ...local,
+        at: "2026-11-01T00:00:01Z",
+        localEvidence: validEvidence,
+      } as unknown as StatusEvent,
+    ]);
+    expect(folded).toEqual([
+      { workflow: "build", startedAt: "2026-11-01T00:00:00Z", status: "IN_PROGRESS", steps: [] },
+    ]);
+  });
 });
 
 describe("fold — event log → run array", () => {
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 33dc9e3cb..8657974fe 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -295,6 +295,40 @@ export type Step = {
   source?: string;
 };
 
+export interface LocalEvidenceRef {
+  version: 1;
+  id: string;
+  manifest: string;
+  sha256: string;
+}
+
+/** Validate an additive local gate evidence reference bounded under `gate-evidence/{id}/`. */
+export function isValidLocalEvidenceRef(value: unknown): value is LocalEvidenceRef {
+  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
+  const v = value as Record<string, unknown>;
+  if (v.version !== 1) return false;
+  if (
+    typeof v.id !== "string" ||
+    v.id === "" ||
+    v.id === "." ||
+    v.id === ".." ||
+    !/^[A-Za-z0-9._-]+$/.test(v.id)
+  )
+    return false;
+  if (typeof v.manifest !== "string" || v.manifest.includes("\\")) return false;
+  const parts = v.manifest.split("/");
+  if (
+    parts.length < 3 ||
+    parts[0] !== "gate-evidence" ||
+    parts[1] !== v.id ||
+    parts
+      .slice(2)
+      .some((seg) => seg === "" || seg === "." || seg === ".." || !/^[A-Za-z0-9._-]+$/.test(seg))
+  )
+    return false;
+  return typeof v.sha256 === "string" && /^[0-9a-f]{64}$/.test(v.sha256);
+}
+
 /** Validate the bounded CI evidence variant without relaxing local exit codes. */
 export function testRunProblem(value: unknown): string | null {
   if (!value || typeof value !== "object") return "test-run must be an object";
@@ -310,6 +344,7 @@ export function testRunProblem(value: unknown): string | null {
     return "failedTestsTruncated must be a boolean";
   if (r.source === "ci") {
     if (r.tested !== undefined) return "a CI evidence round records no tested snapshot";
+    if (r.localEvidence !== undefined) return "a CI evidence round records no localEvidence";
     if (
       r.workflow !== "debug" ||
       r.step !== "debug-run-tests" ||
@@ -344,6 +379,8 @@ export function testRunProblem(value: unknown): string | null {
     return "invalid failure count";
   if (r.tested !== undefined && !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(String(r.tested)))
     return "tested must be a full commit sha";
+  if (r.localEvidence !== undefined && !isValidLocalEvidenceRef(r.localEvidence))
+    return "invalid localEvidence reference";
   return null;
 }
 
diff --git a/.bkit/version b/.bkit/version
index 71023054c..d59461b7b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "2434def313378c0bd9e7a59a44f93e48f4db031547357c7a3fb44bbe14dd71d5",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "4d7d9d1488f937225c03bd266c1fe5fad7bf79c199e5dda797e3d277b82e40e5",
-    ".bkit/workflows.md": "d72945e7b8cb9f6cca123b1e7fa2eeb0310e7c16cf61bfe32508db0e27c96eef",
+    ".bkit/workflows.md": "8f4b23200711d5c64f42b113ce84eb935dfd0bdd215a7d0b1db94b560d1415e5",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "7e5014b9da092ee198a19811c8f7c54527c5847d7b0ae632b3e24461a8b9a6d2",
+    ".bkit/cli.md": "2955ed9b96597576dc1808afaee6e999b9c3f8935f208ba7505e8315b76e6276",
     ".claude/agents/bkit-build-plan-tests.md": "593aa56aebd8b4de6d24ca0861419a06561f292cce8acfaf996ebaa1f67ce681",
     ".cursor/agents/bkit-build-plan-tests.md": "7a55587f8dc1fd6eef68c935f323c197e93d8b881f44dec6c10ad9cab735d376",
     ".opencode/agents/bkit-build-plan-tests.md": "423404b270b0254102a19c8511b55eaaeaf33a2a52c6077fdd7767c29f42d98f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 2ac5c9c03..275fa96b0 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -42,7 +42,7 @@ Skill selection and activation within every workflow follow `.agents/skills.md`
 
 ## Helper fallback accounting
 
-A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`. Its results retain the original red routing.
+A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or tampered captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
@@ -312,7 +312,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file, q, answer, by, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?}` | One answer to question `q` of a decision file; `by` = `owner`, `headless`, `rerun` or `ship`. Written only by `bkit decisions apply` (and ship's deferrals); `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result.
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
-| `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, tested?, failedTests?, failedTestsTruncated?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run. A tests-lock wait (exit 81) writes no row. Not folded, never a step's finish row. Step minutes skip it. |
+| `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
 | `completeness` | `{type, workflow, at, verdict, preJournal, journalSuspect, observed, evidenceHoles, stepHoles, unexercised, unexpected, unattributable, sourceSha}` | The run's completeness verdict, appended at close. `verdict` `CLEAN\|HOLEY` (evidence + step holes only); `preJournal` = the run has no `engine-call` rows (steps-only); `journalSuspect` = closing engine journals but recorded none. A run that closes twice carries one per close; the read path takes the last. Not folded; step minutes skip it. |
 | `ship-gate-refusal` | `{type, workflow, at, exitCode, head}` | One `bkit runs gate` refusal at Step 10, with the gate's exit code and the head it asserted against. Not folded. |
@@ -418,7 +418,7 @@ Reading does not remove the log, so a retried status block re-emits the same arr
 
 `context fetch` and `run-block` pick the profile from the block's `context=`; every other caller passes one explicitly. `bkit stats` reports nothing about clamping, because its sources are the committed ledgers and the clamp log is transient under gitignored `tmp/`. The `context-fetch` status row carries `clampSummary` instead: the same clamp records totalled per context — `artifacts` written, `origLines` / `keptLines` and `origBytes` / `keptBytes` fetched → kept (a table-rendered fetch counts what its block printed as fetched), and `table` / `raw` (how many artifacts were written as a markdown table vs as printed; a record with no `render` counts as neither).
 
-**Gate logs write to the outbox, then copy in.** `bkit tests run` streams to `{OUTBOX}/*.log`; with `--artifact --fid --step --attempt` it then copies the finished log into the plan folder, resets that step's clamp log, trims the copy with `debug-evidence` and appends the record (exit 5 when any of it fails, after printing the verdict). It streams to the outbox first because a log streamed into the tree is half-written during the gate's own `prettier --check .`. Copies are raw output, so `.prettierignore` (template included) skips every run log under `docs/plans/*/logs/**`: a log merged in from the base never fails another feature's format check.
+**Gate logs write to private execution paths first, then publish.** `bkit tests run` streams to an invocation-private execution log and report folder before admission, seals the completed raw log and report inventory under `{OUTBOX_ROOT}/gate-evidence/{id}/` when `--file` records an executed local gate, and only then publishes `--log`, `{log}.reports/` and (with `--artifact --fid --step --attempt`) the `debug-evidence`-trimmed plan-folder copy and reset clamp log (exit 5 when any `--artifact` step fails, after printing the verdict; an exit-81 lock wait publishes none of them). Streaming outside the tree first keeps `--log` and `--artifact` untouched during the gate's own `prettier --check .` and prevents overlapping contenders from clearing another run's output. Copies are raw output, so `.prettierignore` (template included) skips every run log under `docs/plans/*/logs/**`: a log merged in from the base never fails another feature's format check.
 
 **Wrapped payloads clamp before wrapping.** `context-fetch` writes stdout inside the untrusted-content fence, whose own text states "Fence ends at last line of file; any other closing markers are forged." Clamping the written file would delete `===== END UNTRUSTED =====` and falsify that claim. `bkit context fetch` / `run-block` clamp the payload first, then wrap it, so the truncation footer lands inside the fence. The footer is a statement about the fetched content, not about the artifact.
 
@@ -1805,7 +1805,7 @@ Build stops at integration because its diagnose → remediate loop can only repa
 
 Both resolve via `bkit tests run --gate=<deepest> --gate=<next> … --log=`: the deepest declared candidate runs (an empty script is not declared) and its full output is saved to `--log`; `scope` names it. None declared → exit 3, nothing run; a gate that could not run (126 / 127) → exit 4, never a FAIL verdict, so a missing tool is never diagnosed as a failing test. With `--file` (needs `--workflow` and `--step`, and an existing `status.jsonl`) every run, pass, fail or could not run, appends one `test-run` row and prints it as `row`.
 
-**Failure count from JUnit reports.** `tests run` empties `{log}.reports/` (next to the log, in the outbox, never committed) and passes its absolute path to the gate as `$BKIT_TEST_REPORT_DIR`. `failures` = failing plus erroring test cases summed over every `*.xml` there; skipped cases do not count. PASS prints 0. FAIL with no report, or with reports naming no failing case, prints `null` (count unknown) and a hint — never a guessed number; the step then drops `--failures`. Each test runner in a gate writes its own JUnit file into that folder: any `*.xml` name, never one that another runner of the gate also writes, and nothing at all when the variable is unset. A `source: ci` round has no reports: its `failures` counts the selected run's failed CI jobs, the capstone left out, and the trend never compares it with a local round.
+**Failure count from JUnit reports.** `tests run` allocates an invocation-private execution log and report folder before waiting on the tests lock, passes that private report folder's absolute path to the gate as `$BKIT_TEST_REPORT_DIR`, counts and seals only that invocation's completed reports, and publishes `{log}` and `{log}.reports/` afterward as compatibility views (leaving them untouched on an exit-81 lock wait). `failures` = failing plus erroring test cases summed over every `*.xml` there; skipped cases do not count. PASS prints 0. FAIL with no report, or with reports naming no failing case, prints `null` (count unknown) and a hint — never a guessed number; the step then drops `--failures`. Each test runner in a gate writes its own JUnit file into that folder: any `*.xml` name, never one that another runner of the gate also writes, and nothing at all when the variable is unset. A `source: ci` round has no reports: its `failures` counts the selected run's failed CI jobs, the capstone left out, and the trend never compares it with a local round.
 
 A repo with no integration tier is visibly gated at `bkit:gate:static-unit` instead of quietly claiming more. `[live=off]` in the session prompt drops debug's live candidate (`status route --prompt-file` prints the remaining `gates`); no live gate declared → CONCERNS + `testsLiveSkipped`.
 
diff --git a/DETAILS.md b/DETAILS.md
index cefc56d97..ee99c8354 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,15 +347,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2100 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2126 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|507| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|444| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|513| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|446| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 895159a7f..9a76bb3da 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -74,20 +74,97 @@ export function runGateUnderLock(argv, cwd, log, env = {}, opts = {}) {
 }
 /**
  * The failing plus erroring cases across every `*.xml` under `dir`: `[]` for reports with
- * none, null when there is no report.
+ * none, null when there is no report. Preserves recursive enumeration order.
  */
 export function reportFailures(dir) {
-    return readFailureReports(dir)?.all ?? null;
+    const xml = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile());
+    if (xml.length === 0)
+        return null;
+    return xml
+        .flatMap((f) => parseJunit(fs.readFileSync(path.join(dir, f), "utf-8")))
+        .filter((c) => c.state === "failure" || c.state === "error");
+}
+/** The most failing-test names one `test-run` row keeps. */
+export const FAILED_TESTS_CAP = 100;
+/**
+ * The `failedTests` row fields for `names`: unique, sorted, at most `FAILED_TESTS_CAP`, with
+ * `failedTestsTruncated` when cut; none when `names` is empty.
+ */
+export function failedTestsField(names) {
+    const unique = [...new Set(names.filter((n) => n !== ""))].sort();
+    if (unique.length === 0)
+        return {};
+    return unique.length > FAILED_TESTS_CAP
+        ? { failedTests: unique.slice(0, FAILED_TESTS_CAP), failedTestsTruncated: true }
+        : { failedTests: unique };
+}
+/** Resolve existing ancestor directories without dereferencing `target` itself. */
+export function resolvePreservingLeaf(target) {
+    const abs = path.resolve(target);
+    const tail = [path.basename(abs)];
+    let cur = path.dirname(abs);
+    while (cur !== path.dirname(cur)) {
+        if (fs.lstatSync(cur, { throwIfNoEntry: false }) !== undefined) {
+            return path.join(fs.realpathSync(cur), ...tail.reverse());
+        }
+        tail.push(path.basename(cur));
+        cur = path.dirname(cur);
+    }
+    return abs;
+}
+/** Normalized POSIX path inside `top`, or null when `fullPath` lies outside `top`. */
+export function checkoutRelPath(top, fullPath) {
+    const direct = path.relative(top, path.resolve(fullPath));
+    if (direct !== "" &&
+        direct !== ".." &&
+        !direct.startsWith(`..${path.sep}`) &&
+        !path.isAbsolute(direct)) {
+        const posixDirect = direct.split(path.sep).join("/");
+        return posixDirect.split("/").includes("..") ? null : posixDirect;
+    }
+    const realTop = fs.lstatSync(top, { throwIfNoEntry: false }) ? fs.realpathSync(top) : top;
+    const rel = path.relative(realTop, resolvePreservingLeaf(fullPath));
+    if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
+        return null;
+    const posixRel = rel.split(path.sep).join("/");
+    return posixRel.split("/").includes("..") ? null : posixRel;
 }
 export const fileHash = (file) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");
-/** Preserve every formal occurrence; a copied report contributes only once to a diagnostic. */
+/** Inventory every regular `*.xml` report under `dir` (including passing-only XML) in deterministic order. */
+export function inventoryJunitReports(dir) {
+    if (!fs.existsSync(dir))
+        return [];
+    const entries = fs.readdirSync(dir, { recursive: true })
+        .filter((f) => f.endsWith(".xml") && fs.lstatSync(path.join(dir, f)).isFile())
+        .map((f) => ({ fsRel: f, rel: f.split(path.sep).join("/") }))
+        .filter(({ rel }) => rel !== "" &&
+        !rel.startsWith("/") &&
+        !rel.split("/").some((seg) => seg === "" || seg === "." || seg === ".."))
+        .sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
+    return entries.map(({ fsRel, rel }) => {
+        const rawBytes = fs.readFileSync(path.join(dir, fsRel));
+        const sha256 = createHash("sha256").update(rawBytes).digest("hex");
+        const cases = parseJunit(rawBytes.toString("utf8"));
+        const failures = cases.filter((c) => c.state === "failure" || c.state === "error");
+        return {
+            rel,
+            sealedRel: `reports/${rel}`,
+            rawBytes,
+            sha256,
+            bytes: rawBytes.byteLength,
+            cases,
+            failures,
+        };
+    });
+}
+/** Preserve every formal occurrence; a copied report contributes only once to a legacy summary. */
 export function readFailureReports(dir) {
     const xml = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile());
     if (xml.length === 0)
         return null;
     const hashes = new Map();
     const seen = new Map();
-    const all = xml.sort().flatMap((file) => {
+    const all = xml.flatMap((file) => {
         const bytes = fs.readFileSync(path.join(dir, file));
         const hash = createHash("sha256").update(bytes).digest("hex");
         const copy = seen.get(hash);
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 4befa4912..8d76ca1d3 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -8,21 +8,22 @@
 //
 // A leaf of the verb graph: it imports nothing from `tests.ts`, and reaches `runs.ts` only
 // through a dynamic import inside the handler.
+import { createHash, randomBytes } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
-import { testRunProblem } from "../../ledgers/status.js";
+import { isValidLocalEvidenceRef, testRunProblem } from "../../ledgers/status.js";
 import { parseJson } from "../../shared/json.js";
-import { readBkitConfig } from "../../shared/settings.js";
 import { readPackageJson } from "../../shared/package-json.js";
+import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
-import { caseLabel, fileHash, readFailureReports, runTestFile, } from "./junit.js";
-import { changedBetween } from "./tests-changed.js";
-import { latestRuntimeRow } from "./runtime.js";
+import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, readFailureReports, reportFailures, runTestFile, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
+import { latestRuntimeRow } from "./runtime.js";
+import { changedBetween } from "./tests-changed.js";
 import { copyListed, devBase, install } from "./worktrees.js";
 /** A repo-relative path with no `..` segment and no root, in `/` form; else null. */
 function safeRelative(p) {
@@ -84,128 +85,556 @@ export function baseVerdict(cases) {
         ...counts,
     };
 }
-/** The latest receipt for this log in the same workflow run. A later receipt supersedes an older one. */
-function gateReceipt(rows, workflow, cwd, log) {
-    for (const row of rows.slice().reverse()) {
-        if (row.workflow !== workflow)
-            continue;
-        if (row.type === "workflow-started")
-            break;
-        if (row.type === "test-run" &&
-            typeof row.log === "string" &&
-            path.resolve(cwd, row.log) === log)
-            return row.verdict === "FAIL" && (row.source === "local" || row.source === undefined)
-                ? row
-                : undefined;
+/** Collect every formal `test-run` candidate in the active workflow boundary matching normalized `gateLog`. */
+function selectGateReceipt(rows, workflow, cwd, gateLog) {
+    let start = -1;
+    rows.forEach((row, i) => {
+        if (row.type === "workflow-started" && row.workflow === workflow)
+            start = i;
+    });
+    const startedRow = start >= 0 ? rows[start] : undefined;
+    const workflowStartedAt = typeof startedRow?.at === "string" ? startedRow.at : null;
+    const candidates = rows
+        .slice(start + 1)
+        .filter((row) => row.workflow === workflow &&
+        row.type === "test-run" &&
+        typeof row.log === "string" &&
+        path.resolve(cwd, row.log) === gateLog);
+    if (candidates.length === 0)
+        return { status: "none", workflowStartedAt };
+    if (candidates.length > 1)
+        return { status: "ambiguous", workflowStartedAt };
+    const [only] = candidates;
+    if (only?.verdict === "FAIL" && (only.source === "local" || only.source === undefined)) {
+        return { status: "selected", receipt: only, workflowStartedAt };
     }
-    return undefined;
+    return { status: "none", workflowStartedAt };
+}
+const sha256Buffer = (buf) => createHash("sha256").update(buf).digest("hex");
+function sameStringArrayOrNull(a, b) {
+    if (a === null)
+        return b === null;
+    if (!Array.isArray(a) || b === null || a.length !== b.length)
+        return false;
+    return a.every((v, i) => typeof v === "string" && v === b[i]);
+}
+function sameCaseExact(a, b) {
+    return (a.name === b.name &&
+        a.state === b.state &&
+        a.classname === b.classname &&
+        a.file === b.file &&
+        a.message === b.message &&
+        a.detail === b.detail);
+}
+function isOutputProvenanceShape(value) {
+    if (!value || typeof value !== "object" || Array.isArray(value))
+        return false;
+    const v = value;
+    if (v.repoRel !== null && typeof v.repoRel !== "string")
+        return false;
+    if (typeof v.resolvedPath !== "string" || v.resolvedPath === "")
+        return false;
+    if (typeof v.preExisted !== "boolean")
+        return false;
+    if (v.sha256 !== null && (typeof v.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(v.sha256)))
+        return false;
+    if (v.bytes !== null && (!Number.isSafeInteger(v.bytes) || Number(v.bytes) < 0))
+        return false;
+    return true;
+}
+function isSafeEvidenceId(value) {
+    return (typeof value === "string" &&
+        value !== "" &&
+        value !== "." &&
+        value !== ".." &&
+        /^[A-Za-z0-9._-]+$/.test(value));
+}
+function isLocalGateManifestShape(value) {
+    if (!value || typeof value !== "object" || Array.isArray(value))
+        return false;
+    const v = value;
+    if (v.kind !== "bkit-local-gate-evidence" || v.version !== 1 || !isSafeEvidenceId(v.id))
+        return false;
+    if (!v.row || typeof v.row !== "object" || Array.isArray(v.row))
+        return false;
+    if (!v.rawLog || typeof v.rawLog !== "object" || Array.isArray(v.rawLog))
+        return false;
+    const rawLog = v.rawLog;
+    if (typeof rawLog.sealedRel !== "string" ||
+        typeof rawLog.sha256 !== "string" ||
+        !/^[0-9a-f]{64}$/.test(rawLog.sha256) ||
+        !Number.isSafeInteger(rawLog.bytes) ||
+        Number(rawLog.bytes) < 0 ||
+        !isOutputProvenanceShape(rawLog.output))
+        return false;
+    if (v.artifactOutput !== null && !isOutputProvenanceShape(v.artifactOutput))
+        return false;
+    if (v.clampOutput !== undefined &&
+        v.clampOutput !== null &&
+        !isOutputProvenanceShape(v.clampOutput))
+        return false;
+    if (typeof v.reportsComplete !== "boolean" || !Array.isArray(v.reports))
+        return false;
+    return v.reports.every((entry) => {
+        if (!entry || typeof entry !== "object" || Array.isArray(entry))
+            return false;
+        const e = entry;
+        return (typeof e.rel === "string" &&
+            typeof e.sealedRel === "string" &&
+            typeof e.sha256 === "string" &&
+            /^[0-9a-f]{64}$/.test(e.sha256) &&
+            Number.isSafeInteger(e.bytes) &&
+            Number(e.bytes) >= 0 &&
+            isOutputProvenanceShape(e.output) &&
+            Array.isArray(e.failures));
+    });
+}
+function manifestMatchesReceipt(manifest, receipt, workflowStartedAt, cwd, gateLog) {
+    const m = manifest.row;
+    const receiptFailedTests = Array.isArray(receipt.failedTests)
+        ? receipt.failedTests
+        : receipt.failedTests === undefined
+            ? null
+            : null;
+    if (receipt.failedTests !== undefined && !Array.isArray(receipt.failedTests))
+        return false;
+    return (m.workflow === receipt.workflow &&
+        m.workflowStartedAt === workflowStartedAt &&
+        m.step === receipt.step &&
+        m.attempt === (receipt.attempt ?? null) &&
+        m.run === receipt.run &&
+        m.source === "local" &&
+        (receipt.source === "local" || receipt.source === undefined) &&
+        m.verdict === "FAIL" &&
+        receipt.verdict === "FAIL" &&
+        m.exitCode === receipt.exitCode &&
+        m.failures === receipt.failures &&
+        m.scope === receipt.scope &&
+        typeof receipt.log === "string" &&
+        m.log === receipt.log &&
+        path.resolve(cwd, receipt.log) === gateLog &&
+        path.resolve(m.resolvedLog) === gateLog &&
+        m.artifact === (receipt.artifact ?? null) &&
+        m.tested === (receipt.tested ?? null) &&
+        m.failedTestsTruncated === (receipt.failedTestsTruncated === true) &&
+        sameStringArrayOrNull(m.failedTests, receiptFailedTests));
 }
-function gateReports(dir, warn) {
+function legacyAvailableCases(dir, warn) {
     if (!fs.existsSync(dir))
-        return null;
+        return [];
     try {
-        return readFailureReports(dir);
+        return readFailureReports(dir)?.distinct ?? [];
     }
     catch (err) {
-        warn(`cannot verify the gate reports: ${err}`);
-        return null;
+        warn(`cannot read legacy gate reports: ${err}`);
+        return [];
     }
 }
-/** Reconcile the available cases with the failed count and names on the formal receipt. */
-function verifyEvidence(log, reports, receipt, warn) {
+/** Validate the bound private `localEvidence` capture and read its sealed original failure identities. */
+function verifyBoundCapture(top, cwd, gateLog, receipt, workflowStartedAt, warn) {
+    if (testRunProblem(receipt) !== null) {
+        return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    if (receipt.localEvidence === undefined) {
+        return {
+            manifest: null,
+            complete: false,
+            comparable: false,
+            originalCases: legacyAvailableCases(`${gateLog}.reports`, warn),
+        };
+    }
+    if (!isValidLocalEvidenceRef(receipt.localEvidence)) {
+        return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    const ref = receipt.localEvidence;
+    const outbox = outboxRoot(top);
+    if (outbox === null || !fs.lstatSync(outbox, { throwIfNoEntry: false })?.isDirectory()) {
+        return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+    try {
+        const realOutbox = fs.realpathSync(outbox);
+        const evidenceDir = path.resolve(outbox, "gate-evidence", ref.id);
+        if (!fs.lstatSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
+            return { manifest: null, complete: false, comparable: false, originalCases: [] };
+        }
+        const realEvidenceDir = fs.realpathSync(evidenceDir);
+        if (realEvidenceDir !== path.join(realOutbox, "gate-evidence", ref.id)) {
+            return { manifest: null, complete: false, comparable: false, originalCases: [] };
+        }
+        const manifestRelParts = ref.manifest.split("/");
+        const manifestPath = path.resolve(outbox, ...manifestRelParts);
+        if (!fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile()) {
+            return { manifest: null, complete: false, comparable: false, originalCases: [] };
+        }
+        if (fs.realpathSync(manifestPath) !== path.join(realEvidenceDir, ...manifestRelParts.slice(2))) {
+            return { manifest: null, complete: false, comparable: false, originalCases: [] };
+        }
+        const manifestBuf = fs.readFileSync(manifestPath);
+        if (sha256Buffer(manifestBuf) !== ref.sha256) {
+            return { manifest: null, complete: false, comparable: false, originalCases: [] };
+        }
+        const parsed = parseJson(manifestBuf.toString("utf8"));
+        if (!parsed.ok || !isLocalGateManifestShape(parsed.value)) {
+            return { manifest: null, complete: false, comparable: false, originalCases: [] };
+        }
+        const manifest = parsed.value;
+        if (manifest.id !== ref.id ||
+            !manifestMatchesReceipt(manifest, receipt, workflowStartedAt, cwd, gateLog)) {
+            return { manifest: null, complete: false, comparable: false, originalCases: [] };
+        }
+        const verifySealedFile = (sealedRel, expectedSha, expectedBytes) => {
+            const safeRel = safeRelative(sealedRel);
+            if (safeRel === null)
+                return null;
+            const parts = safeRel.split("/");
+            const full = path.resolve(evidenceDir, ...parts);
+            const stat = fs.lstatSync(full, { throwIfNoEntry: false });
+            if (!stat || !stat.isFile() || stat.size !== expectedBytes)
+                return null;
+            if (fs.realpathSync(full) !== path.join(realEvidenceDir, ...parts))
+                return null;
+            const buf = fs.readFileSync(full);
+            return sha256Buffer(buf) === expectedSha ? buf : null;
+        };
+        const rawLogOk = verifySealedFile(manifest.rawLog.sealedRel, manifest.rawLog.sha256, manifest.rawLog.bytes) !==
+            null;
+        let allReportsOk = true;
+        const availableCases = [];
+        for (const entry of manifest.reports) {
+            if (safeRelative(entry.rel) === null || !entry.sealedRel.startsWith("reports/")) {
+                allReportsOk = false;
+                continue;
+            }
+            const repBuf = verifySealedFile(entry.sealedRel, entry.sha256, entry.bytes);
+            if (repBuf === null) {
+                allReportsOk = false;
+                continue;
+            }
+            const parsedCases = parseJunit(repBuf.toString("utf8"));
+            const failures = parsedCases.filter((c) => c.state === "failure" || c.state === "error");
+            if (failures.length !== entry.failures.length ||
+                !failures.every((f, idx) => sameCaseExact(f, entry.failures[idx]))) {
+                allReportsOk = false;
+                continue;
+            }
+            availableCases.push(...failures);
+        }
+        // Ensure no extra XML files were injected into the sealed reports directory.
+        const sealedReportsRoot = path.join(evidenceDir, "reports");
+        if (fs.lstatSync(sealedReportsRoot, { throwIfNoEntry: false }) !== undefined) {
+            if (!fs.lstatSync(sealedReportsRoot, { throwIfNoEntry: false })?.isDirectory()) {
+                allReportsOk = false;
+            }
+            else {
+                const onDiskXml = fs.readdirSync(sealedReportsRoot, { recursive: true })
+                    .filter((f) => f.endsWith(".xml"))
+                    .map((f) => f.split(path.sep).join("/"))
+                    .sort();
+                const expectedXml = manifest.reports
+                    .map((r) => r.rel)
+                    .slice()
+                    .sort();
+                if (!sameStringArrayOrNull(onDiskXml, expectedXml))
+                    allReportsOk = false;
+            }
+        }
+        else if (manifest.reports.length > 0) {
+            allReportsOk = false;
+        }
+        const recomputed = failedTestsField(availableCases.map(caseLabel));
+        const receiptFailedTests = Array.isArray(receipt.failedTests)
+            ? receipt.failedTests
+            : null;
+        const labelsMatch = (recomputed.failedTestsTruncated === true) === (receipt.failedTestsTruncated === true) &&
+            sameStringArrayOrNull(recomputed.failedTests ?? null, receiptFailedTests);
+        const complete = rawLogOk &&
+            allReportsOk &&
+            manifest.reportsComplete &&
+            typeof receipt.failures === "number" &&
+            receipt.failures > 0 &&
+            availableCases.length === receipt.failures &&
+            labelsMatch;
+        return {
+            manifest,
+            complete,
+            comparable: complete,
+            originalCases: availableCases,
+        };
+    }
+    catch (err) {
+        warn(`cannot verify captured local gate evidence: ${err}`);
+        return { manifest: null, complete: false, comparable: false, originalCases: [] };
+    }
+}
+let diagReceiptSeq = 0;
+function diagEvidenceRoot(outbox, evidenceId) {
+    return path.join(outbox, "gate-diagnostics", evidenceId);
+}
+function readPriorDiagOutputs(outbox, evidenceId, warn) {
     const outputs = new Map();
-    const unverified = { comparable: false, complete: false, outputs };
-    if (!reports ||
-        !receipt ||
-        !reports.distinct.length ||
-        receipt.failures !== reports.distinct.length)
-        return unverified;
-    const labels = [...new Set(reports.distinct.map(caseLabel))].sort();
-    const saved = receipt.failedTests;
-    if (receipt.failedTestsTruncated === true ||
-        !Array.isArray(saved) ||
-        saved.length !== labels.length ||
-        ![...saved].sort().every((label, i) => label === labels[i]))
-        return unverified;
+    if (outbox === null || !fs.lstatSync(outbox, { throwIfNoEntry: false })?.isDirectory()) {
+        return { ok: true, outputs };
+    }
+    const receiptsDir = path.join(diagEvidenceRoot(outbox, evidenceId), "receipts");
+    const dirStat = fs.lstatSync(receiptsDir, { throwIfNoEntry: false });
+    if (dirStat === undefined)
+        return { ok: true, outputs };
+    if (!dirStat.isDirectory())
+        return { ok: false, outputs };
     try {
-        if (!fs.statSync(log).isFile())
-            return unverified;
-        // The receipt names the raw log. Only the XML files accounting for its failures are known.
-        if (/\.(?:log|md)$/i.test(log))
-            outputs.set(log, fileHash(log));
-        if (reports.all.length === receipt.failures) {
-            for (const [file, digest] of reports.hashes)
-                outputs.set(path.join(log + ".reports", file), digest);
+        const realOutbox = fs.realpathSync(outbox);
+        const expectedRealDir = path.join(realOutbox, "gate-diagnostics", evidenceId, "receipts");
+        if (fs.realpathSync(receiptsDir) !== expectedRealDir)
+            return { ok: false, outputs };
+        const entries = fs
+            .readdirSync(receiptsDir)
+            .filter((f) => f.endsWith(".json"))
+            .sort();
+        for (const file of entries) {
+            const full = path.join(receiptsDir, file);
+            const st = fs.lstatSync(full, { throwIfNoEntry: false });
+            if (!st || !st.isFile() || fs.realpathSync(full) !== path.join(expectedRealDir, file)) {
+                return { ok: false, outputs };
+            }
+            const parsed = parseJson(fs.readFileSync(full, "utf8"));
+            if (!parsed.ok || !parsed.value || typeof parsed.value !== "object") {
+                return { ok: false, outputs };
+            }
+            const rec = parsed.value;
+            if (rec.kind !== "bkit-diagnostic-out-receipt" ||
+                rec.version !== 1 ||
+                rec.evidenceId !== evidenceId ||
+                !isOutputProvenanceShape(rec.output) ||
+                rec.output.repoRel === null) {
+                return { ok: false, outputs };
+            }
+            const rel = safeRelative(rec.output.repoRel);
+            if (rel === null)
+                return { ok: false, outputs };
+            outputs.set(rel, rec.output);
         }
-        return { comparable: true, complete: labels.length === receipt.failures, outputs };
+        return { ok: true, outputs };
+    }
+    catch (err) {
+        warn(`cannot read prior diagnostic receipts: ${err}`);
+        return { ok: false, outputs };
+    }
+}
+function recordDiagOutputReceipt(top, outbox, evidenceId, sourceCommit, outFull, warn) {
+    if (outbox === null)
+        return;
+    const repoRel = checkoutRelPath(top, outFull);
+    if (repoRel === null)
+        return;
+    if (git(top, ["--literal-pathspecs", "ls-tree", "-z", sourceCommit, "--", repoRel]) !== "") {
+        return;
+    }
+    try {
+        const stat = fs.lstatSync(outFull, { throwIfNoEntry: false });
+        if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0)
+            return;
+        const realTop = fs.realpathSync(top);
+        if (fs.realpathSync(outFull) !== path.join(realTop, ...repoRel.split("/")))
+            return;
+        const sha256 = fileHash(outFull);
+        const receiptsDir = path.join(diagEvidenceRoot(outbox, evidenceId), "receipts");
+        fs.mkdirSync(receiptsDir, { recursive: true, mode: 0o700 });
+        diagReceiptSeq += 1;
+        const stamp = `${String(Date.now()).padStart(15, "0")}-${String(diagReceiptSeq).padStart(6, "0")}-${randomBytes(4).toString("hex")}.json`;
+        const receipt = {
+            kind: "bkit-diagnostic-out-receipt",
+            version: 1,
+            evidenceId,
+            output: {
+                repoRel,
+                resolvedPath: outFull,
+                preExisted: false,
+                sha256,
+                bytes: stat.size,
+            },
+        };
+        fs.writeFileSync(path.join(receiptsDir, stamp), `${JSON.stringify(receipt, null, 2)}\n`, {
+            flag: "wx",
+            mode: 0o600,
+        });
     }
     catch (err) {
-        warn(`cannot verify the formal gate log: ${err}`);
-        return unverified;
+        warn(`cannot record diagnostic output provenance: ${err}`);
     }
 }
-/** Match only new regular data files with the exact bytes observed before the comparison. */
-function newGateOutput(top, tested, file, expected, warn) {
-    if (!expected || git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", file]) !== "")
+/** Match only new regular non-executable contained data files with exact recorded provenance. */
+function verifyProvenanceOutput(top, tested, provenance, warn) {
+    if (provenance.repoRel === null)
+        return true;
+    const rel = safeRelative(provenance.repoRel);
+    if (rel === null)
         return false;
-    const full = path.resolve(top, file);
+    if (provenance.preExisted !== false)
+        return false;
+    if (provenance.sha256 === null || !/^[0-9a-f]{64}$/.test(provenance.sha256))
+        return false;
+    if (git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", rel]) !== "")
+        return false;
+    const full = path.resolve(top, ...rel.split("/"));
     try {
-        const stat = fs.lstatSync(full);
-        return (stat.isFile() &&
-            !(stat.mode & 0o111) &&
-            fs.realpathSync(full) === path.join(fs.realpathSync(top), file) &&
-            fileHash(full) === expected);
+        const stat = fs.lstatSync(full, { throwIfNoEntry: false });
+        if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0)
+            return false;
+        if (provenance.bytes !== null && stat.size !== provenance.bytes)
+            return false;
+        const realTop = fs.realpathSync(top);
+        if (fs.realpathSync(full) !== path.join(realTop, ...rel.split("/")))
+            return false;
+        return fileHash(full) === provenance.sha256;
     }
     catch (err) {
-        warn(`cannot verify the checkout-relative output ${file}: ${err}`);
+        warn(`cannot verify checkout-relative output ${rel}: ${err}`);
         return false;
     }
 }
-/** One comparison per resolved failed file, against the snapshot recorded by the formal gate. */
-function diagnoseFailures(top, log, evidenceLog, receipt, reports, status, artifact, warn) {
-    const failures = reports?.distinct ?? [];
-    const proof = verifyEvidence(log, reports, receipt, warn);
-    const tested = receipt?.tested;
-    const sourceCommit = typeof tested === "string" && testRunProblem(receipt) === null ? tested : null;
-    const checkSource = () => {
-        if (sourceCommit === null)
-            return "unverified";
-        const changes = changedBetween(top, sourceCommit);
-        if (changes === null)
-            return "unverified";
-        // The formal gate writes its status row and report after taking its snapshot.
-        const changed = [...changes.files, ...changes.deleted].some((file) => {
-            const full = path.resolve(top, file);
-            return (full !== status &&
-                full !== artifact &&
-                !newGateOutput(top, sourceCommit, file, proof.outputs.get(full), warn));
-        });
-        return changed ? "changed" : "verified";
+function isSafeRegularCheckoutFile(top, fullPath) {
+    const rel = checkoutRelPath(top, fullPath);
+    if (rel === null)
+        return true;
+    try {
+        const stat = fs.lstatSync(fullPath, { throwIfNoEntry: false });
+        if (!stat || !stat.isFile() || (stat.mode & 0o111) !== 0)
+            return false;
+        return fs.realpathSync(fullPath) === path.join(fs.realpathSync(top), ...rel.split("/"));
+    }
+    catch {
+        return false;
+    }
+}
+/** One comparison per resolved failed file, against the snapshot and capture bound by the formal gate. */
+function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn) {
+    const inspectState = () => {
+        const currentRows = readRows(statusPath);
+        const selection = selectGateReceipt(currentRows, workflow, cwd, gateLog);
+        if (selection.status !== "selected" || selection.receipt === undefined) {
+            if (selection.status === "ambiguous") {
+                warn(`ambiguous formal gate candidates for ${gateLog} — cannot select one test-run receipt`);
+            }
+            return {
+                selection,
+                receipt: undefined,
+                sourceCommit: null,
+                formalFailures: null,
+                capture: {
+                    manifest: null,
+                    complete: false,
+                    comparable: false,
+                    originalCases: [],
+                },
+                sourceStatus: "unverified",
+            };
+        }
+        const receipt = selection.receipt;
+        const validRow = testRunProblem(receipt) === null;
+        const sourceCommit = validRow && typeof receipt.tested === "string" ? receipt.tested : null;
+        const formalFailures = typeof receipt.failures === "number" ? receipt.failures : null;
+        const capture = verifyBoundCapture(top, cwd, gateLog, receipt, selection.workflowStartedAt, warn);
+        const evaluateSource = () => {
+            if (sourceCommit === null)
+                return "unverified";
+            const changes = changedBetween(top, sourceCommit);
+            if (changes === null)
+                return "unverified";
+            const provenByRel = new Map();
+            if (capture.manifest !== null) {
+                const prior = readPriorDiagOutputs(outbox, capture.manifest.id, warn);
+                if (!prior.ok)
+                    return "changed";
+                const declaredOutputs = [
+                    capture.manifest.rawLog.output,
+                    capture.manifest.artifactOutput,
+                    capture.manifest.clampOutput,
+                    ...capture.manifest.reports.map((r) => r.output),
+                ];
+                for (const outProv of declaredOutputs) {
+                    if (!outProv || outProv.repoRel === null)
+                        continue;
+                    const rel = safeRelative(outProv.repoRel);
+                    if (rel === null)
+                        return "changed";
+                    provenByRel.set(rel, outProv);
+                }
+                for (const [rel, outProv] of prior.outputs) {
+                    if (!provenByRel.has(rel))
+                        provenByRel.set(rel, outProv);
+                }
+                // Validate every recorded checkout-relative output directly, including paths filtered out of changedBetween.
+                for (const [rel, outProv] of provenByRel) {
+                    if (outProv.sha256 === null) {
+                        if (outProv.preExisted ||
+                            fs.lstatSync(path.resolve(top, ...rel.split("/")), { throwIfNoEntry: false }) !==
+                                undefined) {
+                            return "changed";
+                        }
+                        continue;
+                    }
+                    if (!verifyProvenanceOutput(top, sourceCommit, outProv, warn))
+                        return "changed";
+                }
+            }
+            const changed = [...changes.files, ...changes.deleted].some((file) => {
+                const full = path.resolve(top, ...file.split("/"));
+                if (full === statusPath)
+                    return !isSafeRegularCheckoutFile(top, statusPath);
+                const outProv = provenByRel.get(file);
+                if (!outProv || outProv.sha256 === null)
+                    return true;
+                return !verifyProvenanceOutput(top, sourceCommit, outProv, warn);
+            });
+            return changed ? "changed" : "verified";
+        };
+        return {
+            selection,
+            receipt,
+            sourceCommit,
+            formalFailures,
+            capture,
+            sourceStatus: evaluateSource(),
+        };
     };
+    const before = inspectState();
+    const failures = before.capture.originalCases;
     const diagnostic = {
         verdict: "unknown",
         cause: "unknown",
-        sourceCommit,
-        sourceStatus: checkSource(),
-        evidenceStatus: proof.complete ? "complete" : "unverified",
-        formalFailures: typeof receipt?.failures === "number" ? receipt.failures : null,
+        sourceCommit: before.sourceCommit,
+        sourceStatus: before.sourceStatus,
+        evidenceStatus: before.capture.complete ? "complete" : "unverified",
+        formalFailures: before.formalFailures,
         originalCases: failures,
         files: [],
     };
-    if (diagnostic.sourceStatus !== "verified" || !proof.comparable)
-        return diagnostic;
+    if (diagnostic.sourceStatus !== "verified" ||
+        !before.capture.comparable ||
+        before.capture.manifest === null) {
+        return {
+            diagnostic,
+            evidenceId: before.capture.manifest?.id ?? null,
+        };
+    }
+    const initialEvidenceId = before.capture.manifest.id;
     const tracked = (git(top, ["ls-files", "-z"]) ?? "").split("\0").filter(Boolean);
     const resolved = failures.map((c) => caseFile(c, tracked));
     const files = [...new Set(resolved.filter((f) => f !== null))].filter((file) => {
-        if (!fs.statSync(path.join(top, file), { throwIfNoEntry: false })?.isFile())
+        const target = path.join(top, ...file.split("/"));
+        const st = fs.lstatSync(target, { throwIfNoEntry: false });
+        if (!st || !st.isFile())
             return false;
-        const relative = path.relative(fs.realpathSync(top), fs.realpathSync(path.join(top, file)));
+        const relative = path.relative(fs.realpathSync(top), fs.realpathSync(target));
         return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
     });
     if (files.length === 0)
-        return diagnostic;
-    fs.mkdirSync(path.dirname(evidenceLog), { recursive: true });
-    const dir = fs.mkdtempSync(`${evidenceLog}.diagnostic-`);
+        return { diagnostic, evidenceId: initialEvidenceId };
+    const diagParent = outbox !== null
+        ? path.join(diagEvidenceRoot(outbox, initialEvidenceId), "runs")
+        : path.dirname(gateLog);
+    fs.mkdirSync(diagParent, { recursive: true, mode: 0o700 });
+    const dir = fs.mkdtempSync(path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`));
     for (const [index, file] of files.entries()) {
         const sameCase = (original, candidate) => candidate.name === original.name &&
             (original.classname === null || candidate.classname === original.classname) &&
@@ -248,27 +677,36 @@ function diagnoseFailures(top, log, evidenceLog, receipt, reports, status, artif
                 : {}),
         });
     }
-    diagnostic.sourceStatus = checkSource();
-    const after = gateReports(log + ".reports", warn);
-    if (!verifyEvidence(log, after, receipt, warn).complete ||
-        !after ||
-        !reports ||
-        after.hashes.size !== reports.hashes.size ||
-        [...reports.hashes].some(([file, hash]) => after.hashes.get(file) !== hash))
+    const after = inspectState();
+    diagnostic.sourceStatus = after.sourceStatus;
+    if (!after.capture.complete ||
+        after.capture.manifest === null ||
+        after.capture.manifest.id !== initialEvidenceId ||
+        after.sourceCommit !== before.sourceCommit) {
         diagnostic.evidenceStatus = "unverified";
+    }
     if (diagnostic.sourceStatus !== "verified" || diagnostic.evidenceStatus !== "complete") {
         for (const result of diagnostic.files) {
             if (result.verdict !== null)
                 result.verdict = "unknown";
         }
     }
-    else if (diagnostic.files.some((f) => f.verdict === "FAIL"))
+    else if (diagnostic.files.some((f) => f.verdict === "FAIL")) {
         diagnostic.verdict = "FAIL";
+    }
     else if (resolved.every((f) => f !== null && files.includes(f)) &&
-        diagnostic.files.every((f) => f.verdict === "PASS"))
+        diagnostic.files.every((f) => f.verdict === "PASS")) {
         diagnostic.verdict = "PASS";
-    fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n");
-    return diagnostic;
+    }
+    fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n", {
+        mode: 0o600,
+    });
+    return {
+        diagnostic,
+        evidenceId: diagnostic.evidenceStatus === "complete" && diagnostic.sourceStatus === "verified"
+            ? initialEvidenceId
+            : null,
+    };
 }
 const str = (v) => (typeof v === "string" && v !== "" ? v : undefined);
 function readRows(file) {
@@ -285,8 +723,19 @@ function readRows(file) {
     }
     return rows;
 }
+function plainBaseFailures(dir, warn) {
+    if (!fs.existsSync(dir))
+        return null;
+    try {
+        return reportFailures(dir);
+    }
+    catch (err) {
+        warn(`cannot read gate JUnit reports: ${err}`);
+        return null;
+    }
+}
 export const testsBaseVerb = {
-    summary: "Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict.",
+    summary: "Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict.",
     use: "workflow",
     flags: [
         { name: "log", type: "string", help: "the gate log; its JUnit reports are in {log}.reports" },
@@ -310,7 +759,7 @@ export const testsBaseVerb = {
         undetermined: "of those, how many could not be checked",
         adopt: "true when the run has no worktrees (runtimeWorktrees false)",
         cases: "each failing case: {name, file, atBase: red / pass / absent / unknown}",
-        diagnostic: "optional failed-file comparison: formalFailures, tested sourceCommit, sourceStatus, evidenceStatus, originalCases and per-file commands, logs and results; cause stays unknown",
+        diagnostic: "optional failed-file comparison for an unambiguous local candidate: formalFailures (null when ambiguous or unknown), tested sourceCommit, sourceStatus, evidenceStatus, originalCases from the bound capture and per-file commands, logs and results; cause stays unknown",
     },
     run: async (ctx) => {
         const log = str(ctx.flags.log);
@@ -324,40 +773,35 @@ export const testsBaseVerb = {
             if (value === undefined)
                 throw new CommandError(EXIT.USAGE, `--${flag} is required`);
         const out = str(ctx.flags.out);
+        const outFull = out !== undefined ? path.resolve(ctx.cwd, out) : null;
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-        const rows = readRows(file);
+        const statusPath = path.resolve(ctx.cwd, file);
+        const rows = readRows(statusPath);
         const runtime = latestRuntimeRow(rows, workflow);
         const adopt = runtime?.runtimeWorktrees === false;
         const gateLog = path.resolve(ctx.cwd, log);
-        const receipt = gateReceipt(rows, workflow, ctx.cwd, gateLog);
-        const reports = gateReports(gateLog + ".reports", ctx.log);
-        const status = path.resolve(ctx.cwd, file);
-        const declaredArtifact = typeof receipt?.artifact === "string" ? path.resolve(ctx.cwd, receipt.artifact) : null;
-        const artifact = declaredArtifact !== null &&
-            declaredArtifact.endsWith(".md") &&
-            path.dirname(declaredArtifact) === path.dirname(status)
-            ? declaredArtifact
-            : null;
-        // Keep comparisons out of the source snapshot when the formal log lives in the checkout.
-        const relativeLog = path.relative(top, gateLog);
-        const outbox = ctx.flags.diagnose === true &&
-            !relativeLog.startsWith(".." + path.sep) &&
-            !path.isAbsolute(relativeLog)
-            ? outboxRoot(top)
-            : null;
-        let evidenceLog = gateLog;
-        if (outbox !== null) {
-            fs.mkdirSync(outbox, { recursive: true });
-            evidenceLog = path.join(fs.mkdtempSync(path.join(outbox, "tests-base-")), "gate");
-        }
-        const diagnostic = ctx.flags.diagnose === true
-            ? diagnoseFailures(top, gateLog, evidenceLog, receipt, reports, status, artifact, ctx.log)
+        const outbox = outboxRoot(top);
+        const diagResult = ctx.flags.diagnose === true
+            ? diagnoseFailures(top, ctx.cwd, workflow, gateLog, statusPath, outbox, ctx.log)
             : undefined;
+        const diagnostic = diagResult?.diagnostic;
+        // Keep base-run logs out of the checkout when the formal log sits inside `top`.
+        let baseEvidenceLog = gateLog;
+        if (ctx.flags.diagnose === true && checkoutRelPath(top, gateLog) !== null && outbox !== null) {
+            fs.mkdirSync(outbox, { recursive: true, mode: 0o700 });
+            baseEvidenceLog = path.join(fs.mkdtempSync(path.join(outbox, "tests-base-")), "gate");
+        }
         const finish = (r) => {
             const output = { ...r, adopt, ...(diagnostic === undefined ? {} : { diagnostic }) };
-            if (out) {
-                fs.mkdirSync(path.dirname(out), { recursive: true });
-                fs.writeFileSync(out, `${JSON.stringify(output, null, 2)}\n`);
+            if (outFull !== null) {
+                fs.mkdirSync(path.dirname(outFull), { recursive: true });
+                fs.writeFileSync(outFull, `${JSON.stringify(output, null, 2)}\n`);
+                if (diagResult !== undefined &&
+                    diagResult.evidenceId !== null &&
+                    diagnostic?.sourceStatus === "verified" &&
+                    diagnostic.sourceCommit !== null) {
+                    recordDiagOutputReceipt(top, outbox, diagResult.evidenceId, diagnostic.sourceCommit, outFull, ctx.log);
+                }
             }
             ctx.emit({ ...output });
             return EXIT.OK;
@@ -370,7 +814,7 @@ export const testsBaseVerb = {
             source: null,
             cases,
         });
-        const failures = reports?.all ?? null;
+        const failures = plainBaseFailures(`${gateLog}.reports`, ctx.log);
         if (failures === null)
             return unknown("no JUnit report", null);
         if (failures.length === 0)
@@ -396,7 +840,7 @@ export const testsBaseVerb = {
             return unknown("no install at the base commit (worktreeInstall off)", base, rowsWith(() => "unknown"));
         const files = [...new Set(resolved.flatMap((r) => (r.file === null ? [] : [r.file])))];
         const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
-        const logDir = `${evidenceLog}.base`;
+        const logDir = `${baseEvidenceLog}.base`;
         const baseRun = () => {
             const result = { reason: null, files: new Map(), exits: new Map() };
             const added = runGit(top, [
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index bfc4c5320..c3b4361cc 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -16,14 +16,14 @@
 // the NAMED test failing, or its file failing to load; `green` reads the group's red row and
 // needs the named test to run and pass.
 import { spawnSync } from "node:child_process";
-import { createHash } from "node:crypto";
+import { createHash, randomBytes } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../../install/manifest.js";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
-import { appendLine, statusTimestamp, validateCiSelection, testRunProblem, } from "../../ledgers/status.js";
-import { CommandError, EXIT, git, runGit, wholeNumber } from "../lib.js";
+import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, } from "../../ledgers/status.js";
+import { CommandError, EXIT, git, outboxRel, outboxRoot, runGit, wholeNumber, } from "../lib.js";
 import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
 import { readPackageJson } from "../../shared/package-json.js";
@@ -33,7 +33,7 @@ import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, read
 import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
-import { REPORT_ENV, caseLabel, reportFailures, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
+import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
 import { appendRecord, clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
@@ -146,37 +146,80 @@ const tailLines = (file, n) => fs
     .replace(/\r?\n$/, "")
     .split(/\r?\n/)
     .slice(-n);
-/** The most failing-test names one `test-run` row keeps. */
-export const FAILED_TESTS_CAP = 100;
-export { caseLabel } from "./junit.js";
-/**
- * The `failedTests` row fields for `names`: unique, sorted, at most `FAILED_TESTS_CAP`, with
- * `failedTestsTruncated` when cut; none when `names` is empty.
- */
-export function failedTestsField(names) {
-    const unique = [...new Set(names.filter((n) => n !== ""))].sort();
-    if (unique.length === 0)
-        return {};
-    return unique.length > FAILED_TESTS_CAP
-        ? { failedTests: unique.slice(0, FAILED_TESTS_CAP), failedTestsTruncated: true }
-        : { failedTests: unique };
+export { FAILED_TESTS_CAP, caseLabel, failedTestsField } from "./junit.js";
+function existedInSnapshot(top, tested, fullPath) {
+    const repoRel = checkoutRelPath(top, fullPath);
+    if (repoRel === null)
+        return false;
+    if (tested !== null) {
+        return git(top, ["--literal-pathspecs", "ls-tree", "-z", tested, "--", repoRel]) !== "";
+    }
+    try {
+        return fs.lstatSync(fullPath) !== undefined;
+    }
+    catch {
+        return false;
+    }
 }
-/**
- * Append one `test-run` row to `file`. `run` numbers this step's test-run rows in the
- * workflow's active run (since its last workflow-started row), this one included, so a
- * gate re-run under the same attempt still shows.
- */
-function appendTestRun(file, r) {
+function nextStepRunInfo(file, workflow, step) {
     const rows = readStatusRows(file);
     let start = -1;
     rows.forEach((x, i) => {
-        if (x.type === "workflow-started" && x.workflow === r.workflow)
+        if (x.type === "workflow-started" && x.workflow === workflow)
             start = i;
     });
     const run = rows
         .slice(start + 1)
-        .filter((x) => x.type === TEST_RUN_ROW && x.workflow === r.workflow && x.step === r.step)
-        .length + 1;
+        .filter((x) => x.type === TEST_RUN_ROW && x.workflow === workflow && x.step === step).length +
+        1;
+    const startedRow = start >= 0 ? rows[start] : undefined;
+    const workflowStartedAt = typeof startedRow?.at === "string" ? String(startedRow.at) : null;
+    return { run, workflowStartedAt };
+}
+function isPidDead(pid) {
+    try {
+        process.kill(pid, 0);
+        return false;
+    }
+    catch (e) {
+        return e.code === "ESRCH";
+    }
+}
+function withStatusAppendLock(statusFile, fn) {
+    const lockPath = `${statusFile}.bkit-lock`;
+    fs.mkdirSync(path.dirname(lockPath), { recursive: true });
+    const deadline = Date.now() + 5000;
+    const wait = new Int32Array(new SharedArrayBuffer(4));
+    let acquired = false;
+    while (Date.now() < deadline) {
+        if (createExclusive(lockPath, `${process.pid}\n`)) {
+            acquired = true;
+            break;
+        }
+        if (fs.statSync(lockPath, { throwIfNoEntry: false })?.isFile()) {
+            const text = fs.existsSync(lockPath) ? fs.readFileSync(lockPath, "utf8").trim() : "";
+            const ownerPid = Number.parseInt(text, 10);
+            if (Number.isInteger(ownerPid) && ownerPid > 0 && isPidDead(ownerPid)) {
+                fs.rmSync(lockPath, { force: true });
+            }
+        }
+        Atomics.wait(wait, 0, 0, 10);
+    }
+    try {
+        return fn();
+    }
+    finally {
+        if (acquired)
+            fs.rmSync(lockPath, { force: true });
+    }
+}
+/**
+ * Append one `test-run` row to `file`. `run` numbers this step's test-run rows in the
+ * workflow's active run (since its last workflow-started row), this one included, so a
+ * gate re-run under the same attempt still shows.
+ */
+function appendTestRun(file, r) {
+    const run = r.run ?? nextStepRunInfo(file, r.workflow, r.step).run;
     const row = {
         type: TEST_RUN_ROW,
         workflow: r.workflow,
@@ -194,6 +237,7 @@ function appendTestRun(file, r) {
         ...(typeof r.tested === "string" ? { tested: r.tested } : {}),
         ...(r.failedTests === undefined ? {} : { failedTests: r.failedTests }),
         ...(r.failedTestsTruncated === undefined ? {} : { failedTestsTruncated: true }),
+        ...(r.localEvidence === undefined ? {} : { localEvidence: r.localEvidence }),
         ...r.evidence,
     };
     const problem = testRunProblem(row);
@@ -1896,7 +1940,7 @@ export const testsCommand = {
             },
         },
         run: {
-            summary: "Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
+            summary: "Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
             use: "by-hand",
             flags: [
                 HELPER_WHO_FLAG,
@@ -1973,12 +2017,12 @@ export const testsCommand = {
                 gate: "the script that ran",
                 scope: "the command that ran, as status rows record it",
                 failures: `0 on PASS; on FAIL the failing + erroring test cases in the JUnit reports, or null when no report counts any (unknown, never 0); a CI evidence round: the selected run's failed jobs without the capstone, or null`,
-                reports: `{log}.reports — emptied before the run and passed to the gate as $${REPORT_DIR_ENV}`,
+                reports: `{log}.reports — compatibility view published from the completed invocation's private execution reports ($${REPORT_DIR_ENV})`,
                 log: "where the full output was saved (as given); the untouched original",
                 logBytes: "size of the saved output",
                 artifact: "--artifact as given, else null",
                 clamp: "the artifact's clamp record (raw = the log, source = scope), else null",
-                row: `the ${TEST_RUN_ROW} row appended to --file ({type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source, tested?, failedTests?, failedTestsTruncated?}; run = this step's test-run rows in the workflow's active run, this one included; tested = on a local row, the commit (no ref) holding the tree the gate ran on, left off when git cannot build it; failedTests = on a FAIL, each failing case as \`{file or classname} > {name}\` (a CI evidence round: \`job:{name}\` per failed job), unique, sorted, at most ${FAILED_TESTS_CAP}, failedTestsTruncated true when cut), else null; a tests-lock wait writes no row`,
+                row: `the ${TEST_RUN_ROW} row appended to --file ({type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source, tested?, failedTests?, failedTestsTruncated?, localEvidence?}; run = this step's test-run rows in the workflow's active run, this one included; tested = on a local row, the commit (no ref) holding the tree the gate ran on, left off when git cannot build it; failedTests = on a FAIL, each failing case as \`{file or classname} > {name}\` (a CI evidence round: \`job:{name}\` per failed job), unique, sorted, at most ${FAILED_TESTS_CAP}, failedTestsTruncated true when cut; localEvidence = optional {version, id, manifest, sha256} binding the private sealed capture for an executed local gate), else null; a tests-lock wait writes no row`,
                 lockHolder: "tests-lock holder when the wait gave up, else null",
             },
             textOmit: ["clamp", "row"],
@@ -2200,115 +2244,351 @@ export const testsCommand = {
                     });
                     return EXIT.OK;
                 }
-                const reports = freshReportDir(log);
-                ctx.log(`running ${scope} — full output in ${logArg}`);
-                const fetchedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
-                const who = helperGateWho(ctx.flags.who, ["bkit tests run", gate, fid, step].filter(Boolean).join(" "));
-                // The gate's run under the tests lock, kept for the receipt's lock-wait check.
-                const lock = {};
-                const runGate = () => {
-                    lock.run = runGateUnderLock(useChanged ? [...scriptCommand(gate), ...changed] : scriptCommand(gate), top, log, {
-                        [REPORT_DIR_ENV]: reports,
-                        LOCAL_STACK_LOCK_WAIT_S: String(waitS),
-                        LOCAL_STACK_LOCK_WHO: who,
+                const generationId = `gen-${Date.now()}-${process.pid}-${randomBytes(6).toString("hex")}`;
+                const execDir = fs.mkdtempSync(path.join(os.tmpdir(), `bkit-gate-exec-${generationId}-`));
+                try {
+                    const execLog = path.join(execDir, "gate.log");
+                    const execReports = path.join(execDir, "reports");
+                    fs.mkdirSync(execReports, { mode: 0o700 });
+                    const logPreExisted = existedInSnapshot(top, tested, log);
+                    const artifactFull = artifact !== undefined ? path.resolve(ctx.cwd, artifact) : null;
+                    const artifactPreExisted = artifactFull !== null ? existedInSnapshot(top, tested, artifactFull) : false;
+                    const clampLogFull = artifact !== undefined ? clampLogPath(ctx.cwd, fid, step, attempt) : null;
+                    const clampLogPreExisted = clampLogFull !== null ? existedInSnapshot(top, tested, clampLogFull) : false;
+                    ctx.log(`running ${scope} — full output in ${logArg}`);
+                    const fetchedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
+                    const who = helperGateWho(ctx.flags.who, ["bkit tests run", gate, fid, step].filter(Boolean).join(" "));
+                    // The gate's run under the tests lock, kept for the receipt's lock-wait check.
+                    const lock = {};
+                    const runGate = () => {
+                        lock.run = runGateUnderLock(useChanged ? [...scriptCommand(gate), ...changed] : scriptCommand(gate), top, execLog, {
+                            [REPORT_DIR_ENV]: execReports,
+                            LOCAL_STACK_LOCK_WAIT_S: String(waitS),
+                            LOCAL_STACK_LOCK_WHO: who,
+                        });
+                        return lock.run.exitCode;
+                    };
+                    // The required full gate leaves a push receipt, so the branch's first push
+                    // reuses it; bookkeeping paths may be uncommitted, as every engine call writes one.
+                    const exitCode = sinceRaw === undefined && gate === requiredPushGate(top)
+                        ? runWithReceipt(top, gate, minPushPathspecs(readBkitConfig(top)), runGate, ctx.log, () => lock.run?.lock === "lock-wait")
+                        : runGate();
+                    if (!fs.existsSync(execLog))
+                        fs.writeFileSync(execLog, "", { mode: 0o600 });
+                    const execLogBuf = fs.readFileSync(execLog);
+                    const logText = execLogBuf.toString("utf-8");
+                    // runWithReceipt always runs the gate, so lock.run is set here.
+                    const lockExit = lock.run?.lock ?? "gate";
+                    const lockWait = lockExit === "lock-wait";
+                    const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
+                    const lines = lockExit === "gate"
+                        ? Number(tailRaw) > 0
+                            ? tailLines(execLog, Number(tailRaw))
+                            : []
+                        : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
+                    for (const line of lines)
+                        ctx.log(line);
+                    if (lockWait) {
+                        ctx.emit({
+                            source: "local",
+                            verdict: null,
+                            exitCode,
+                            gate,
+                            scope,
+                            failures: null,
+                            reports: `${logArg}.reports`,
+                            log: logArg,
+                            logBytes: execLogBuf.byteLength,
+                            artifact: null,
+                            clamp: null,
+                            row: null,
+                            lockHolder,
+                        });
+                        return EXIT.AGENT_WAIT;
+                    }
+                    const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
+                    const verdict = couldNotRun ? null : exitCode === 0 ? "PASS" : "FAIL";
+                    const failing = lockExit === "gate" ? reportFailures(execReports) : null;
+                    const counted = failing?.length ?? null;
+                    if (counted === null && lockExit === "gate")
+                        ctx.log(NO_REPORT_HINT);
+                    else if (verdict === "FAIL" && counted === 0)
+                        ctx.log(`the JUnit reports in $${REPORT_DIR_ENV} hold no failing case — the gate failed outside its reported tests; failures unknown`);
+                    const failures = verdict === "PASS" ? 0 : counted !== null && counted > 0 ? counted : null;
+                    const failedFields = failedTestsField(verdict === "FAIL" ? (failing ?? []).map(caseLabel) : []);
+                    let inventoriedOk = false;
+                    let inventoried = [];
+                    if (lockExit === "gate") {
+                        try {
+                            inventoried = inventoryJunitReports(execReports);
+                            inventoriedOk = true;
+                        }
+                        catch (err) {
+                            const code = err && typeof err === "object" && "code" in err
+                                ? String(err.code)
+                                : "error";
+                            ctx.log(`cannot inventory gate reports (${code})`);
+                        }
+                    }
+                    let clamp = null;
+                    let artifactFailed = null;
+                    let stagedArtifactBuf = null;
+                    let stagedArtifactSha = null;
+                    let stagedClampBuf = null;
+                    let stagedClampSha = null;
+                    if (artifact !== undefined && artifactFull !== null) {
+                        try {
+                            const stagedArtifact = path.join(execDir, "artifact.md");
+                            fs.copyFileSync(execLog, stagedArtifact);
+                            clamp = clampFile(stagedArtifact, "debug-evidence", artifact, {
+                                rawDir: null,
+                                source: scope,
+                                fetchedAt,
+                                original: outboxRel(top, log),
+                            });
+                            stagedArtifactBuf = fs.readFileSync(stagedArtifact);
+                            stagedArtifactSha = createHash("sha256").update(stagedArtifactBuf).digest("hex");
+                            stagedClampBuf = Buffer.from(`${JSON.stringify(clamp)}\n`, "utf8");
+                            stagedClampSha = createHash("sha256").update(stagedClampBuf).digest("hex");
+                        }
+                        catch (err) {
+                            clamp = null;
+                            stagedArtifactBuf = null;
+                            stagedArtifactSha = null;
+                            stagedClampBuf = null;
+                            stagedClampSha = null;
+                            artifactFailed = err.message;
+                        }
+                    }
+                    const execLogSha = createHash("sha256").update(execLogBuf).digest("hex");
+                    const logOutput = {
+                        repoRel: checkoutRelPath(top, log),
+                        resolvedPath: log,
+                        preExisted: logPreExisted,
+                        sha256: execLogSha,
+                        bytes: execLogBuf.byteLength,
+                    };
+                    const artifactOutput = artifactFull === null
+                        ? null
+                        : {
+                            repoRel: checkoutRelPath(top, artifactFull),
+                            resolvedPath: artifactFull,
+                            preExisted: artifactPreExisted,
+                            sha256: stagedArtifactSha,
+                            bytes: stagedArtifactBuf?.byteLength ?? null,
+                        };
+                    const clampOutput = clampLogFull === null
+                        ? null
+                        : {
+                            repoRel: checkoutRelPath(top, clampLogFull),
+                            resolvedPath: clampLogFull,
+                            preExisted: clampLogPreExisted,
+                            sha256: stagedClampSha,
+                            bytes: stagedClampBuf?.byteLength ?? null,
+                        };
+                    const compatReportsRoot = `${log}.reports`;
+                    const reportEntries = inventoried.map((rep) => {
+                        const compatPath = path.join(compatReportsRoot, ...rep.rel.split("/"));
+                        return {
+                            rel: rep.rel,
+                            sealedRel: rep.sealedRel,
+                            sha256: rep.sha256,
+                            bytes: rep.bytes,
+                            output: {
+                                repoRel: checkoutRelPath(top, compatPath),
+                                resolvedPath: compatPath,
+                                preExisted: existedInSnapshot(top, tested, compatPath),
+                                sha256: rep.sha256,
+                                bytes: rep.bytes,
+                            },
+                            failures: rep.failures,
+                        };
                     });
-                    return lock.run.exitCode;
-                };
-                // The required full gate leaves a push receipt, so the branch's first push
-                // reuses it; bookkeeping paths may be uncommitted, as every engine call writes one.
-                const exitCode = sinceRaw === undefined && gate === requiredPushGate(top)
-                    ? runWithReceipt(top, gate, minPushPathspecs(readBkitConfig(top)), runGate, ctx.log, () => lock.run?.lock === "lock-wait")
-                    : runGate();
-                const logText = fs.readFileSync(log, "utf-8");
-                // runWithReceipt always runs the gate, so lock.run is set here.
-                const lockExit = lock.run?.lock ?? "gate";
-                const lockWait = lockExit === "lock-wait";
-                const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
-                const lines = lockExit === "gate"
-                    ? Number(tailRaw) > 0
-                        ? tailLines(log, Number(tailRaw))
-                        : []
-                    : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
-                for (const line of lines)
-                    ctx.log(line);
-                const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
-                const verdict = couldNotRun || lockWait ? null : exitCode === 0 ? "PASS" : "FAIL";
-                const failing = lockExit === "gate" ? reportFailures(reports) : null;
-                const counted = failing?.length ?? null;
-                if (counted === null && lockExit === "gate")
-                    ctx.log(NO_REPORT_HINT);
-                else if (verdict === "FAIL" && counted === 0)
-                    ctx.log(`the JUnit reports in $${REPORT_DIR_ENV} hold no failing case — the gate failed outside its reported tests; failures unknown`);
-                const failures = verdict === "PASS" ? 0 : counted !== null && counted > 0 ? counted : null;
-                let clamp = null;
-                let artifactFailed = null;
-                if (artifact !== undefined && !lockWait) {
-                    try {
-                        const out = path.resolve(ctx.cwd, artifact);
-                        fs.mkdirSync(path.dirname(out), { recursive: true });
-                        fs.copyFileSync(log, out);
-                        const clampLog = clampLogPath(ctx.cwd, fid, step, attempt);
-                        fs.mkdirSync(path.dirname(clampLog), { recursive: true });
-                        fs.writeFileSync(clampLog, "");
-                        clamp = clampFile(out, "debug-evidence", artifact, {
-                            rawDir: null,
-                            source: scope,
-                            fetchedAt,
-                            original: log,
+                    const row = status === undefined
+                        ? null
+                        : withStatusAppendLock(status, () => {
+                            const { run: nextRun, workflowStartedAt } = nextStepRunInfo(status, workflow, step);
+                            let localEvidence;
+                            if (!couldNotRun) {
+                                const outbox = outboxRoot(top);
+                                if (outbox === null) {
+                                    ctx.log("local gate evidence capture unavailable: no git common outbox");
+                                }
+                                else {
+                                    const evidenceRoot = path.join(outbox, "gate-evidence");
+                                    const evidenceDir = path.join(evidenceRoot, generationId);
+                                    const manifestPath = path.join(evidenceDir, "manifest.json");
+                                    try {
+                                        fs.mkdirSync(evidenceRoot, { recursive: true, mode: 0o700 });
+                                        fs.mkdirSync(evidenceDir, { mode: 0o700 });
+                                        const sealedLogPath = path.join(evidenceDir, "gate.log");
+                                        fs.copyFileSync(execLog, sealedLogPath, fs.constants.COPYFILE_EXCL);
+                                        fs.chmodSync(sealedLogPath, 0o600);
+                                        if (fileHash(sealedLogPath) !== execLogSha) {
+                                            throw Object.assign(new Error("sealed log digest mismatch"), {
+                                                code: "EINTEGRITY",
+                                            });
+                                        }
+                                        for (const rep of inventoried) {
+                                            const sealedRepPath = path.join(evidenceDir, ...rep.sealedRel.split("/"));
+                                            if (!sealedRepPath.startsWith(evidenceDir + path.sep)) {
+                                                throw Object.assign(new Error("unsafe report path"), {
+                                                    code: "EINVAL",
+                                                });
+                                            }
+                                            fs.mkdirSync(path.dirname(sealedRepPath), {
+                                                recursive: true,
+                                                mode: 0o700,
+                                            });
+                                            fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), sealedRepPath, fs.constants.COPYFILE_EXCL);
+                                            fs.chmodSync(sealedRepPath, 0o600);
+                                            if (fileHash(sealedRepPath) !== rep.sha256) {
+                                                throw Object.assign(new Error("sealed report digest mismatch"), {
+                                                    code: "EINTEGRITY",
+                                                });
+                                            }
+                                        }
+                                        const manifest = {
+                                            kind: "bkit-local-gate-evidence",
+                                            version: 1,
+                                            id: generationId,
+                                            row: {
+                                                workflow: workflow,
+                                                workflowStartedAt,
+                                                step: step,
+                                                attempt: attempt ?? null,
+                                                run: nextRun,
+                                                source: "local",
+                                                verdict,
+                                                exitCode,
+                                                failures,
+                                                scope,
+                                                log: logArg,
+                                                resolvedLog: log,
+                                                artifact: artifact ?? null,
+                                                tested,
+                                                failedTests: failedFields.failedTests ?? null,
+                                                failedTestsTruncated: failedFields.failedTestsTruncated === true,
+                                            },
+                                            rawLog: {
+                                                sealedRel: "gate.log",
+                                                sha256: execLogSha,
+                                                bytes: execLogBuf.byteLength,
+                                                output: logOutput,
+                                            },
+                                            artifactOutput,
+                                            clampOutput,
+                                            reportsComplete: inventoriedOk && inventoried.length > 0,
+                                            reports: reportEntries,
+                                        };
+                                        const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
+                                        const expectedManifestSha = createHash("sha256")
+                                            .update(manifestText)
+                                            .digest("hex");
+                                        fs.writeFileSync(manifestPath, manifestText, { flag: "wx", mode: 0o600 });
+                                        const actualManifestSha = fileHash(manifestPath);
+                                        if (actualManifestSha !== expectedManifestSha) {
+                                            throw Object.assign(new Error("manifest digest mismatch"), {
+                                                code: "EINTEGRITY",
+                                            });
+                                        }
+                                        localEvidence = {
+                                            version: 1,
+                                            id: generationId,
+                                            manifest: `gate-evidence/${generationId}/manifest.json`,
+                                            sha256: actualManifestSha,
+                                        };
+                                    }
+                                    catch (err) {
+                                        localEvidence = undefined;
+                                        if (fs.statSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
+                                            fs.rmSync(manifestPath, { force: true });
+                                        }
+                                        const code = err &&
+                                            typeof err === "object" &&
+                                            "code" in err &&
+                                            typeof err.code === "string"
+                                            ? String(err.code)
+                                            : "error";
+                                        ctx.log(`local gate evidence capture unavailable (${code}) — preserving formal result without localEvidence`);
+                                    }
+                                }
+                            }
+                            return appendTestRun(status, {
+                                workflow: workflow,
+                                step: step,
+                                attempt,
+                                run: nextRun,
+                                verdict,
+                                exitCode,
+                                failures,
+                                scope,
+                                log: logArg,
+                                artifact,
+                                source: "local",
+                                tested,
+                                ...failedFields,
+                                localEvidence,
+                            });
                         });
-                        appendRecord(clampLog, clamp);
+                    // Publish compatibility views only after private sealing and formal row publication complete.
+                    fs.mkdirSync(path.dirname(log), { recursive: true });
+                    fs.copyFileSync(execLog, log);
+                    const compatReports = freshReportDir(log);
+                    for (const rep of inventoried) {
+                        const dest = path.join(compatReports, ...rep.rel.split("/"));
+                        fs.mkdirSync(path.dirname(dest), { recursive: true });
+                        fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), dest);
                     }
-                    catch (err) {
-                        // The verdict stands; the step's artifact is what failed.
-                        clamp = null;
-                        artifactFailed = err.message;
+                    if (artifact !== undefined &&
+                        artifactFull !== null &&
+                        artifactFailed === null &&
+                        stagedArtifactBuf !== null &&
+                        clamp !== null) {
+                        try {
+                            fs.mkdirSync(path.dirname(artifactFull), { recursive: true });
+                            fs.writeFileSync(artifactFull, stagedArtifactBuf);
+                            const clampLog = clampLogPath(ctx.cwd, fid, step, attempt);
+                            fs.mkdirSync(path.dirname(clampLog), { recursive: true });
+                            fs.writeFileSync(clampLog, "");
+                            appendRecord(clampLog, clamp);
+                        }
+                        catch (err) {
+                            clamp = null;
+                            artifactFailed = err.message;
+                        }
                     }
-                }
-                const row = status === undefined || lockWait
-                    ? null
-                    : appendTestRun(status, {
-                        workflow: workflow,
-                        step: step,
-                        attempt,
+                    ctx.emit({
+                        source: "local",
                         verdict,
                         exitCode,
-                        failures,
+                        gate,
                         scope,
+                        failures,
+                        reports: `${logArg}.reports`,
                         log: logArg,
-                        artifact,
-                        source: "local",
-                        tested,
-                        ...failedTestsField(verdict === "FAIL" ? (failing ?? []).map(caseLabel) : []),
+                        logBytes: fs.statSync(log).size,
+                        artifact: artifact ?? null,
+                        clamp,
+                        row,
+                        lockHolder,
                     });
-                ctx.emit({
-                    source: "local",
-                    verdict,
-                    exitCode,
-                    gate,
-                    scope,
-                    failures,
-                    reports: `${logArg}.reports`,
-                    log: logArg,
-                    logBytes: fs.statSync(log).size,
-                    artifact: lockWait ? null : (artifact ?? null),
-                    clamp,
-                    row,
-                    lockHolder,
-                });
-                if (artifactFailed !== null) {
-                    ctx.log(`--artifact ${artifact}: ${artifactFailed}`);
-                    return EXIT_ARTIFACT_STEP;
+                    if (artifactFailed !== null) {
+                        ctx.log(`--artifact ${artifact}: ${artifactFailed}`);
+                        return EXIT_ARTIFACT_STEP;
+                    }
+                    if (couldNotRun) {
+                        ctx.log(lock.run?.status?.outcome === "held-too-long"
+                            ? `${scope} could not finish (exit ${exitCode}: stopped at the tests-lock hold limit) — its tests have no result; this is not a FAIL verdict`
+                            : `${scope} could not run (exit ${exitCode}: ${lockExit === "could-not-run" ? "tests lock refused" : exitCode === 126 ? "not executable" : "command not found"}) — no tests executed; this is not a FAIL verdict`);
+                        return EXIT_COULD_NOT_RUN;
+                    }
+                    ctx.log(`verdict ${verdict} (exit ${exitCode})`);
+                    return verdict === "PASS" ? EXIT.OK : EXIT.NO;
                 }
-                if (lockWait)
-                    return EXIT.AGENT_WAIT;
-                if (couldNotRun) {
-                    ctx.log(lock.run?.status?.outcome === "held-too-long"
-                        ? `${scope} could not finish (exit ${exitCode}: stopped at the tests-lock hold limit) — its tests have no result; this is not a FAIL verdict`
-                        : `${scope} could not run (exit ${exitCode}: ${lockExit === "could-not-run" ? "tests lock refused" : exitCode === 126 ? "not executable" : "command not found"}) — no tests executed; this is not a FAIL verdict`);
-                    return EXIT_COULD_NOT_RUN;
+                finally {
+                    fs.rmSync(execDir, { recursive: true, force: true });
                 }
-                ctx.log(`verdict ${verdict} (exit ${exitCode})`);
-                return verdict === "PASS" ? EXIT.OK : EXIT.NO;
             },
         },
         red: {
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index 336391312..18c3390ce 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -212,6 +212,31 @@ export function foldCiHandoff(rows, target) {
     }
     return state;
 }
+/** Validate an additive local gate evidence reference bounded under `gate-evidence/{id}/`. */
+export function isValidLocalEvidenceRef(value) {
+    if (!value || typeof value !== "object" || Array.isArray(value))
+        return false;
+    const v = value;
+    if (v.version !== 1)
+        return false;
+    if (typeof v.id !== "string" ||
+        v.id === "" ||
+        v.id === "." ||
+        v.id === ".." ||
+        !/^[A-Za-z0-9._-]+$/.test(v.id))
+        return false;
+    if (typeof v.manifest !== "string" || v.manifest.includes("\\"))
+        return false;
+    const parts = v.manifest.split("/");
+    if (parts.length < 3 ||
+        parts[0] !== "gate-evidence" ||
+        parts[1] !== v.id ||
+        parts
+            .slice(2)
+            .some((seg) => seg === "" || seg === "." || seg === ".." || !/^[A-Za-z0-9._-]+$/.test(seg)))
+        return false;
+    return typeof v.sha256 === "string" && /^[0-9a-f]{64}$/.test(v.sha256);
+}
 /** Validate the bounded CI evidence variant without relaxing local exit codes. */
 export function testRunProblem(value) {
     if (!value || typeof value !== "object")
@@ -227,6 +252,8 @@ export function testRunProblem(value) {
     if (r.source === "ci") {
         if (r.tested !== undefined)
             return "a CI evidence round records no tested snapshot";
+        if (r.localEvidence !== undefined)
+            return "a CI evidence round records no localEvidence";
         if (r.workflow !== "debug" ||
             r.step !== "debug-run-tests" ||
             r.verdict !== "FAIL" ||
@@ -260,6 +287,8 @@ export function testRunProblem(value) {
         return "invalid failure count";
     if (r.tested !== undefined && !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(String(r.tested)))
         return "tested must be a full commit sha";
+    if (r.localEvidence !== undefined && !isValidLocalEvidenceRef(r.localEvidence))
+        return "invalid localEvidence reference";
     return null;
 }
 /** A round belongs to exactly one saved evidence generation. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7b8e03da8..35eab7f12 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,15 +126,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2100 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2126 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|507| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|444| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|513| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|446| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
@@ -279,7 +279,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>46 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_junit["junit<br/>21 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_junit["junit<br/>30 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>133 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>7 symbols · 1 files"]
@@ -299,8 +299,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>142 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>20 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>144 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>35 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
@@ -324,7 +324,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
-      n_bkit_core_engine_ledgers_status["status<br/>88 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_status["status<br/>90 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
@@ -360,6 +360,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_tests_base -->|28| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_branches -->|27| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_commands_workflow_status
@@ -385,6 +386,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
+  n_bkit_core_engine_commands_workflow_tests -->|18| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_lib -->|18| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_ledgers_telemetry
@@ -397,6 +399,8 @@ flowchart LR
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
+  n_bkit_core_engine_commands_workflow_tests -->|16| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_tests_base -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
@@ -420,8 +424,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_steps -->|14| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_summary_findings -->|14| n_bkit_core_engine_commands_workflow_challenge
-  n_bkit_core_engine_commands_workflow_tests_base -->|14| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests_base -->|14| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
@@ -433,7 +435,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
-  n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_changed -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -456,6 +457,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|11| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_render_models
@@ -477,7 +479,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_cursor -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_opencode -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_commands_install_upgrade -->|9| n_bkit_core_engine_install_template_copies
-  n_bkit_core_engine_commands_workflow_tests -->|9| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_checks_after_ci_yml -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_install_install -->|9| n_bkit_core_engine_checks_after_index
@@ -503,7 +504,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|8| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
@@ -574,6 +574,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
+  n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
@@ -780,8 +781,8 @@ flowchart LR
   linkStyle 78 stroke:#59636e,stroke-width:6px
   linkStyle 79 stroke:#59636e,stroke-width:6px
   linkStyle 80 stroke:#59636e,stroke-width:6px
-  linkStyle 81 stroke:#59636eb3,stroke-width:3px
-  linkStyle 82 stroke:#59636eb3,stroke-width:3px
+  linkStyle 81 stroke:#59636e,stroke-width:6px
+  linkStyle 82 stroke:#59636e,stroke-width:6px
   linkStyle 83 stroke:#59636eb3,stroke-width:3px
   linkStyle 84 stroke:#59636eb3,stroke-width:3px
   linkStyle 85 stroke:#59636eb3,stroke-width:3px
@@ -941,6 +942,7 @@ flowchart LR
   linkStyle 239 stroke:#59636e80,stroke-width:2px
   linkStyle 240 stroke:#59636e80,stroke-width:2px
   linkStyle 241 stroke:#59636e80,stroke-width:2px
+  linkStyle 242 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/data-schema.md b/docs/data-schema.md
index af77ac658..f6264216c 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -18,15 +18,17 @@
 
 bkit owns no production database or database migrations. The installed CLI persists workflow state in the checkout and Git common directory. The maintainer's harvest writes local files and reads agent-host databases in read-only mode. Upgrade migrations rewrite files. [File migration register](migrations.md)
 
-Two joins connect committed workflow records to local evidence. Each arrow names the fields used. Neither join is a database foreign key.
+Two joins connect committed workflow records to local evidence, and a local gate row can also reference its sealed capture. Each arrow names the fields used. None is a database foreign key.
 
 ```mermaid
 flowchart LR
     Status["Workflow status events"]
     Harvest["Local harvest chat records"]
     Receipt["Local invocation receipts"]
+    GateEvidence["Sealed gate captures and diagnostics"]
     Status -->|"session = fingerprint of chat key"| Harvest
     Status -->|"invocation id = receipt id"| Receipt
+    Status -->|"localEvidence.id = capture id"| GateEvidence
 ```
 
 ## Checkout records
@@ -38,6 +40,7 @@ flowchart LR
 | Ledger `repo`, `references` | String, optional string array | No | Repository slug and references to features, issues, PRs, commits or paths. |
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
+| Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. |
 | `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |
 
 **Indices and access.** The CLI reads and folds ledger files. The writer holds a file lock for append, compact and union. Filesystem permissions and repository access control who can read a checkout. Each ledger kind has designated writers. [Ledger types, fields and writers](../.bkit/jsonl.md)
@@ -46,7 +49,7 @@ flowchart LR
 
 Helper progress snapshots are private per-dispatch files marked `kind: bkit-helper-progress`. Schema 1 binds `who`, `checkout`, `invocation`, `budgetMs`, host and monotonic clock domain to the latest state and process identity. It stores `startedMs`, `nowMs`, `creditedWaitMs`, `chargedMs` and `remainingMs`. Initialize before dispatch, poll during host waits and remove after the helper ends. A fresh invocation starts fresh accounting. Unknown or ambiguous identity cannot earn waiting credit.
 
-Optional failed-file diagnosis adds `diagnostic` to the base-check output. `sourceCommit` names the failed local gate's tested snapshot when available. `sourceStatus` is `verified`, `changed` or `unverified`. `evidenceStatus` is `complete` when the available reports account for the formal failures, otherwise `unverified`. `diagnostic.formalFailures` preserves the receipt's count, or null when unknown. The numeric top-level counts describe the base comparison. `originalCases` lists the available JUnit failures with their class, file, message and detail. Byte-identical copies of a report contribute once to the comparison. Each file row records the command arguments, log, exit code, rerun cases, verdict and any lock outcome. Each executed comparison writes a fresh evidence directory. Its cause remains unknown.
+Each local `bkit tests run` allocates invocation-private execution log and report paths before waiting on the tests lock or running the gate. On completion, `--file` seals the raw log and every JUnit report into `bkit-outbox/gate-evidence/{id}/` with `manifest.json` before appending the formal `test-run` row and publishing the requested `--log`, `{log}.reports/` and `--artifact` compatibility views; a raw-75 queue-only contender writes neither a capture nor compatibility views. Optional failed-file diagnosis (`bkit tests base --diagnose`) adds `diagnostic` to the base-check output while leaving top-level plain-base counts on `{log}.reports/`. When the journal, workflow, active-run boundary and normalized `--log` match multiple formal candidates, `diagnostic` returns `verdict: "unknown"`, `sourceStatus: "unverified"`, `evidenceStatus: "unverified"`, `formalFailures: null`, `originalCases: []` and `files: []`, preserving every candidate row and capture. For a single selected candidate, `sourceCommit` names its `tested` snapshot, `sourceStatus` is `verified`, `changed` or `unverified` (exempting proven command-owned formal outputs and unchanged recorded `--out` receipts), `evidenceStatus` is `complete` when the bound capture verifies and accounts for `formalFailures`, `originalCases` preserves captured JUnit failure occurrences in inventory order, and `bkit-outbox/gate-diagnostics/{id}/` stores `runs/diag-*/` per-file logs and `result.json` plus timestamp-sequence-random `receipts/*.json` provenance. Its cause remains `unknown`.
 
 The engine places the outbox under Git's common directory. Linked worktrees share it.
 
@@ -56,6 +59,8 @@ The engine places the outbox under Git's common directory. Linked worktrees shar
 | Invocation `id`, `worktree`, `bookRoot`, `statusPath` | Strings, with nullable book root and status path | `id` names the receipt file. | `bkit-outbox/invocation-context/` holds the issuing checkout and its absolute paths. A standalone invocation has no run status log. |
 | Progress `comment.evidence.authorId`, `source` | Strings | No | `bkit-outbox/progress/` caches the provider identity and locally assembled report text used to recognize and revise an owned comment. |
 | Ledger append intent and receipt | JSONL records | An operation ID identifies the request within its ledger scope. | `bkit-outbox/ledger-operations/` records intent and byte-range evidence so a retried append can verify its earlier write. |
+| Gate capture `id`, `row`, `rawLog`, `artifactOutput`, `clampOutput`, `reportsComplete`, `reports` | JSON manifest and sealed log/XML files | `id` names `gate-evidence/{id}/`. | `bkit-outbox/gate-evidence/{id}/manifest.json` binds the formal row identity (including `tested`, `failures`, `failedTests` and `failedTestsTruncated`), sealed copies and preimage/postimage provenance of requested outputs. |
+| Diagnostic receipt `kind`, `version`, `evidenceId`, `output` (`repoRel`, `resolvedPath`, `preExisted`, `sha256`, `bytes`) | JSON receipt and per-file run logs | Timestamp-sequence-random `receipts/*.json` files under `gate-diagnostics/{id}/`, folded in lexical order by `output.repoRel`. | `bkit-outbox/gate-diagnostics/{id}/` stores `runs/diag-*/` logs and `result.json`, plus `receipts/*.json` (`kind: "bkit-diagnostic-out-receipt"`, `version: 1`) so a later diagnostic recognizes only its unchanged checkout-relative `--out`. |
 
 **Indices and access.** The CLI locates receipts by invocation ID and progress records by a hash of the target and invocation. These files sit outside the tracked worktree. Progress and receipt files are created with owner-only permissions. [Tracker ownership and access](security.md#workflow-comment-ownership)
 
diff --git a/docs/observability.md b/docs/observability.md
index 2e28bb3da..9fe2672d5 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -53,7 +53,7 @@ flowchart LR
 
 Helper observations correlate the exact gate name, checkout, invocation, process start and queue ticket. The private snapshot records charged elapsed time, continuously verified waiting time and remaining budget. A final report ends monitoring. Uncertain observations continue charging time.
 
-Failed-file diagnostics identify the tested snapshot and the original JUnit cases. Each executed comparison writes a separate evidence directory with the command, per-file logs, parsed assertions, exit codes and wrapper lock outcomes. A changed or unverifiable source has an unknown comparison verdict. Its cause remains unknown. An assertion containing timeout wording supplies no terminal-process evidence.
+Failed-file diagnostics (`bkit tests base --diagnose`) separate authoritative formal gate outcomes from later rerun observations. Candidate selection collects every formal `test-run` row matching the status journal, workflow, active-run boundary and normalized `--log`; competing candidates return `verdict: "unknown"`, `formalFailures: null` and empty `originalCases` and `files` without running a test file or choosing the newest row. An unambiguous local row correlates through `localEvidence` (`id`, `manifest`, `sha256`) to `<git common dir>/bkit-outbox/gate-evidence/{id}/manifest.json`, which binds the row fields, `tested` snapshot, sealed raw log and complete JUnit inventory captured from invocation-private execution paths before compatibility views were published. Capture failures emit bounded `[bkit-tests]` stderr lines while preserving the formal verdict and count. Missing, truncated, tampered or legacy captures preserve the selected `formalFailures` denominator and report `evidenceStatus: "unverified"` and `verdict: "unknown"`. Source verification compares the checkout against `tested`, exempting newly created regular non-executable command outputs (`--log`, inventoried reports, `--artifact` including paths under `docs/plans/`, clamp log) and recorded prior diagnostic `--out` receipts (`bkit-outbox/gate-diagnostics/{id}/receipts/*.json`) whose `output` provenance (`repoRel`, `resolvedPath`, `preExisted`, `sha256`, `bytes`) matches, and re-verifies source and capture after file runs. Each executed comparison writes `gate-diagnostics/{id}/runs/diag-*/` with the command, per-file logs, parsed cases, exit codes and wrapper lock outcomes. Its `cause` remains `unknown`; assertion text containing timeout wording supplies no terminal-process or machine-load evidence, and diagnostic `PASS` never clears the formal `FAIL`.
 
 A feature ID selects the log directory in `docs/plans/`. Within that directory, workflow and run number distinguish attempts. The CI evidence receipt records the GitHub repository, run ID, run attempt and head commit. Match all four before attributing a CI failure to a local run.
 
diff --git a/docs/testing.md b/docs/testing.md
index a5f7289ad..6b0d61f0d 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -65,9 +65,7 @@
 
 Helper fallback tests use a controlled monotonic clock and isolated benign lock contention. Verified consecutive observations of the same waiting process and ticket exclude time. Running, held, ambiguous, missing or incomplete identities consume the budget. Existing deadline assertions retain their configured values.
 
-`bkit tests base --diagnose` checks the checkout against the failed local gate's tested snapshot before comparing its failed files. A missing snapshot or changed source leaves the comparison unknown. Each resolvable failed file runs once. Each original failure must match a distinct passing rerun case by its available JUnit identity. Multiple indistinguishable cases in one report leave the comparison unknown. The original gate retains its reports and counts. Passing in isolation leaves causation unknown. Terminal wrapper status establishes a lock wait, while assertion text alone establishes neither a subprocess timeout nor machine load as its cause.
-
-The diagnostic reconciles the receipt's failure count and complete list of failing names with the distinct JUnit cases. If the receipt counted two occurrences and only one distinct case remains, the evidence is insufficient. A local receipt can omit `source` and still identify its tested snapshot. For checkout-relative output, the source check recognizes the receipt's newly created `.log` or `.md` file and the XML files that account for its failures. Pre-existing source and unrelated files in that directory remain part of the comparison.
+`bkit tests base --diagnose` selects one unambiguous failed local `test-run` candidate within the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and checks the checkout against its `tested` snapshot before and after running each safe failed file once. Competing same-journal same-path candidates return `verdict: "unknown"` with `formalFailures: null` and no file run, including across resume and reused-log retries, while preserving every formal row and capture. Missing, incomplete, tampered or legacy evidence keeps the selected `formalFailures` denominator and reports `evidenceStatus: "unverified"` without runner entry. Each original failure occurrence matches a distinct passing rerun case one-to-one by resolved `file`, `classname` and `name`, so two classes sharing a file and display name rerun once and receive independent proven outcomes while duplicate indistinguishable identities or missing fields stay `unknown`. Source provenance exempts newly created regular non-executable command outputs (`--log` of any suffix, all inventoried XML reports including passing-only files, `--artifact` including paths under `docs/plans/`, clamp logs) and unchanged prior diagnostic `--out` receipts while rejecting pre-existing source collisions, tracked edits, symlinks, executables and mid-run mutations. Producer-backed lock-wait and refusal fixtures verify runner entry via an external marker and preserve null file verdicts, lock classification and the absence of a formal passing row. Passing in isolation leaves `cause` `unknown`, and assertion text alone establishes neither a subprocess timeout nor machine load.
 
 > **Project slot:** Fixtures, isolation and seed state.
 
@@ -707,7 +705,7 @@ Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bki
 
 ### JUnit reports for bkit
 
-`bkit tests run` counts a gate's failures from JUnit XML, not from its log. It empties a report folder before each run and passes its absolute path to the gate as `$BKIT_TEST_REPORT_DIR`.
+`bkit tests run` counts a gate's failures from JUnit XML, not from its log. Before waiting on the tests lock, each invocation allocates private execution log and report paths, passes the private report directory's absolute path to the gate as `$BKIT_TEST_REPORT_DIR`, counts and seals that completed inventory when `--file` records an executed local gate, and publishes `{log}` and `{log}.reports/` afterward as compatibility views so overlapping invocations and raw-75 queue-only contenders never clear or mix another run's evidence. Plain `reportFailures` preserves recursive directory enumeration order across nested `*.xml` reports.
 
 - **Every runner in a gate writes JUnit there** when the variable is set: one file per runner or per run, `*.xml`, with any name. Two runs in one gate never write the same file name.
 - **Counted:** failing plus erroring test cases across every file. Skipped cases do not count.
@@ -959,11 +957,11 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/repo.test.ts` | Unit (boundary: real temp git repo) | `bkit repo info`: owner / repo from `gh`, else the origin remote; neither → exit 3; detached HEAD → exit 4 unless `--allow-detached`; `behindDev` / `divergedAgo`, null (never a false 0) when `origin/dev` is unknown; `--fetch` failure logged, not fatal; `repoRoot` / `bkit` / `outboxRoot` name the main checkout from a worktree too; `sessionDir` is a new empty `sessions/<utc-time>-<random>/` folder per call, with name-stamped folders older than 7 days pruned; `bkitVersion` / `bkitLatest` / `bkitOutdated` / `bkitAdvisory` from a seeded cache: advisory printed when the pin is older, quiet when current or ahead, null (never an error) on a remembered registry failure or an unpinned repo; `buildPublishRemote` / `buildPublishLocal` printed, with the defaults when `package.json` omits them. |
 | `shared/bkit-latest.test.ts` | Unit (boundary: temp dirs, fake `pnpm` on PATH) | Outdated-bkit check: `compareSemver` numeric order (5.10.0 > 5.9.0) and prerelease order; unpinned and `BKIT_NO_UPDATE_CHECK` skip the registry (`0` does not); one lookup per day, a failed lookup remembered for an hour, corrupt / future-dated cache rewritten, no git dir → no cache; `lookupLatestPublished` null on a pnpm failure, non-version output, or no pnpm. |
 | `commands/workflow/fids.test.ts` | Unit | `bkit fids check / parse`: per-tracker shapes, `any` for CI_DEV, linear / jira lowercased, tracker from the main checkout's `package.json`; marker beats branch, malformed or foreign marker falls through, neither → exit 3; `bkit fids check --issue`: an issue given → the FID must embed that same id (`123-foo` with `--issue=456` fails), empty → any lowercase slug; `parse --branch` takes the suffix verbatim and links an embedded issue only when `.bkit/issues.jsonl` has a feature row for it (else `issueId` null, `upgrade-react-19` accepted, a non-slug exits 3); `featureIssueIds`; `parse --prompt-file`: per-tracker issue forms in prompt order, `ref`, a named FID, a missing file exits 7; `slugWords` / `mintFid`; `bkit fids resolve`: prompt, branch, logged (working tree and `dev`, several → exit 4), minted, then the first free `-b`, `-c`, … suffix, an IN_PROGRESS run continued, exit 5 when every name is used, exit 1 on a bad format; `bkit fids plans`: single / none (numbered files beside the plan are not plans); `bkit fids design --description-file --prompt-file`: link, own design, audit paths, exit 7 for a missing file. `bkit fids find --issue`: one (0) / none (1) / several (4), never a longer issue number, Linear case-insensitive; auto's FID entry points go through `runs context`. |
-| `commands/workflow/tests-base.test.ts` | Unit | `bkit tests base` classification: each failing gate case is `base-red` or `branch-red` against the base run's cases; the verdict is `all`, `some`, `none` or `unknown` with a reason. |
+| `commands/workflow/tests-base.test.ts` | Unit | `bkit tests base` classification and conservative one-to-one multiset case matching: each failing gate case is `base-red` or `branch-red` against the base run's cases, the verdict is `all`, `some`, `none` or `unknown` with a reason, and diagnostic matching requires one distinct proven passing observation per original occurrence without reusing a pass or guessing missing identity fields. |
 | `commands/workflow/tests-changed.test.ts` | Unit (boundary: real temp git repos) | `snapshotTree` holds uncommitted and untracked files and leaves the index, worktree, refs, HEAD and stash unchanged; `changedBetween` splits changed and deleted files, null when the snapshot is gone; `deletedFiles`; `importersOf` lists the files that mention each deleted file, null when the search cannot read a blob; a gate whose status file says `held-too-long` (exit 124) exits 4 with no verdict; with no `--base`, a file the subagent committed after the last `step-done` commit is listed, the same file left uncommitted is listed, and a file only the previous step's own commit touched is left out; on a `feat/{FID}` branch with another feature's run also in progress, that FID's run is picked and the subagent's committed file is listed; on a branch that is not `feat/{FID}` with another feature's run also in progress, the run whose `status.jsonl` this branch changed is picked and the subagent's committed file is listed; on an in-place shared-branch run the base stays `HEAD`, so a file another agent committed after the last `step-done` commit is left out; bkit bookkeeping records (`docs/plans/**`, `docs/audits/**`, `docs/*.jsonl`, `docs/roadmap.md`, `.bkit/*.jsonl`, `*.bkit-lock`) are excluded from `changedFiles`, `changedBetween`, `deletedFiles` and `importersOf`. |
-| `commands/workflow/junit.test.ts` | Unit | `reportFailures`: the failing cases of a JUnit report, `[]` for a clean report, null with no report. |
-| `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base`: the local run at the base commit in a worktree, CI evidence at the base sha, the run's mode and install setting. |
-| `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot; a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
+| `commands/workflow/junit.test.ts` | Unit | `reportFailures` and `inventoryJunitReports`: failing cases in recursive enumeration order, `[]` for a clean report, null with no report, and complete sealed report inventory. |
+| `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base` and `--diagnose`: local run at the base commit in a worktree, CI evidence at the base sha, pinned recursive nested-report order and numeric values, run mode and install setting; immutable `localEvidence` capture at completion, overlapping executed gates and raw-75 queue-only contenders sharing requested output paths, unambiguous report-replacement isolation, two distinct classes in one file run once, incomplete/legacy/tampered `failedTestsTruncated` unknown handling with preserved formal denominators, over-100-failure captures, same-journal same-log ambiguity and resume/retry boundary separation, producer-backed lock-wait and refusal preservation with runner-entry proof, and exact output provenance for passing-only XML, custom log suffixes, repeated `--out` receipts, `--artifact` tamper under `docs/plans/`, pre-existing source collisions, unsafe files and mid-run mutations. |
+| `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
 | `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--fix-task` alone, `--confirm` or `--reject`; `--by=rerun`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. |
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact |
