diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index b9f6b48b0..b4fbab754 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -1097,4 +1097,42 @@ describe("tests base — load limit", () => {
     expect(String(res.json?.reason)).not.toContain("/Users/");
     expect(String(res.json?.reason)).not.toContain("other-repo");
   });
+
+  it("tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run", async () => {
+    const { invoke, status, log, markerFile } = await customLoadFixture({
+      files: ["tests/a.test.ts"],
+      maxLoadPerCore: 0.000001,
+      waitS: "1",
+    });
+    const res = await invoke([
+      "base",
+      `--log=${log}`,
+      `--file=${status}`,
+      "--workflow=build",
+      "--diagnose",
+    ]);
+    expect(res.code).toBe(0);
+    expect(fs.existsSync(markerFile)).toBe(false);
+    const diagnostic = res.json?.diagnostic as {
+      files: Array<{
+        file: string;
+        verdict: string | null;
+        exitCode: number;
+        log: string;
+        lockOutcome?: string;
+      }>;
+    };
+    expect(diagnostic.files).toHaveLength(1);
+    expect(diagnostic.files[0]).toMatchObject({
+      file: "tests/a.test.ts",
+      verdict: null,
+      exitCode: 75,
+      lockOutcome: "load-high",
+    });
+    expect(fs.readFileSync(diagnostic.files[0]!.log, "utf-8")).toContain("waited 1 s");
+    expect(res.json).toMatchObject({
+      verdict: "unknown",
+      reason: expect.stringMatching(/^not run: 1-minute load .*, waited 0 s$/),
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 6e78d4e75..5800c6967 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -547,6 +547,7 @@ function isSafeRegularCheckoutFile(top: string, fullPath: string): boolean {
 interface DiagnoseResult {
   diagnostic: Diagnostic;
   evidenceId: string | null;
+  remainingWaitS: number;
 }
 
 /** One comparison per resolved failed file, against the snapshot and capture bound by the formal gate. */
@@ -558,6 +559,7 @@ function diagnoseFailures(
   statusPath: string,
   outbox: string | null,
   warn: (message: string) => void,
+  initialRemainingWaitS: number,
 ): DiagnoseResult {
   const inspectState = () => {
     const currentRows = readRows(statusPath);
@@ -683,6 +685,7 @@ function diagnoseFailures(
     return {
       diagnostic,
       evidenceId: before.capture.manifest?.id ?? null,
+      remainingWaitS: initialRemainingWaitS,
     };
   }
 
@@ -696,7 +699,8 @@ function diagnoseFailures(
     const relative = path.relative(fs.realpathSync(top), fs.realpathSync(target));
     return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
   });
-  if (files.length === 0) return { diagnostic, evidenceId: initialEvidenceId };
+  if (files.length === 0)
+    return { diagnostic, evidenceId: initialEvidenceId, remainingWaitS: initialRemainingWaitS };
 
   const diagParent =
     outbox !== null
@@ -707,7 +711,7 @@ function diagnoseFailures(
     path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`),
   );
 
-  let remainingWaitS = resolveLoadBudgetS(process.env);
+  let remainingWaitS = initialRemainingWaitS;
   for (const [index, file] of files.entries()) {
     const sameCase = (original: JunitCase, candidate: JunitCase) =>
       candidate.name === original.name &&
@@ -784,6 +788,7 @@ function diagnoseFailures(
       diagnostic.evidenceStatus === "complete" && diagnostic.sourceStatus === "verified"
         ? initialEvidenceId
         : null,
+    remainingWaitS,
   };
 }
 
@@ -884,10 +889,21 @@ export const testsBaseVerb: VerbSpec = {
     const adopt = runtime?.runtimeWorktrees === false;
     const gateLog = path.resolve(ctx.cwd, log!);
     const outbox = outboxRoot(top);
+    let remainingWaitS = resolveLoadBudgetS(process.env);
     const diagResult =
       ctx.flags.diagnose === true
-        ? diagnoseFailures(top, ctx.cwd, workflow!, gateLog, statusPath, outbox, ctx.log)
+        ? diagnoseFailures(
+            top,
+            ctx.cwd,
+            workflow!,
+            gateLog,
+            statusPath,
+            outbox,
+            ctx.log,
+            remainingWaitS,
+          )
         : undefined;
+    if (diagResult !== undefined) remainingWaitS = diagResult.remainingWaitS;
     const diagnostic = diagResult?.diagnostic;
 
     // Keep base-run logs out of the checkout when the formal log sits inside `top`.
@@ -1001,7 +1017,6 @@ export const testsBaseVerb: VerbSpec = {
         return { ...result, reason: `${BKIT_TEST_FILE_SCRIPT} not declared at the base commit` };
       const status = install(tmp, ctx.log, { preferOffline: true });
       if (status !== 0) return { ...result, reason: `base install failed (exit ${status})` };
-      let remainingWaitS = resolveLoadBudgetS(process.env);
       for (const [n, f] of files.entries()) {
         if (!fs.existsSync(path.join(tmp, f))) continue;
         const targetLog = path.join(logDir, `${n}.log`);
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 876193c18..8420b7850 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -419,7 +419,7 @@ function isSafeRegularCheckoutFile(top, fullPath) {
     return stat !== undefined && stat.isFile();
 }
 /** One comparison per resolved failed file, against the snapshot and capture bound by the formal gate. */
-function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn) {
+function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn, initialRemainingWaitS) {
     const inspectState = () => {
         const currentRows = readRows(statusPath);
         const selection = selectGateReceipt(currentRows, workflow, cwd, gateLog);
@@ -537,6 +537,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
         return {
             diagnostic,
             evidenceId: before.capture.manifest?.id ?? null,
+            remainingWaitS: initialRemainingWaitS,
         };
     }
     const initialEvidenceId = before.capture.manifest.id;
@@ -551,13 +552,13 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
         return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
     });
     if (files.length === 0)
-        return { diagnostic, evidenceId: initialEvidenceId };
+        return { diagnostic, evidenceId: initialEvidenceId, remainingWaitS: initialRemainingWaitS };
     const diagParent = outbox !== null
         ? path.join(diagEvidenceRoot(outbox, initialEvidenceId), "runs")
         : path.dirname(gateLog);
     fs.mkdirSync(diagParent, { recursive: true, mode: 0o700 });
     const dir = fs.mkdtempSync(path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`));
-    let remainingWaitS = resolveLoadBudgetS(process.env);
+    let remainingWaitS = initialRemainingWaitS;
     for (const [index, file] of files.entries()) {
         const sameCase = (original, candidate) => candidate.name === original.name &&
             candidate.classname === original.classname &&
@@ -630,6 +631,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
         evidenceId: diagnostic.evidenceStatus === "complete" && diagnostic.sourceStatus === "verified"
             ? initialEvidenceId
             : null,
+        remainingWaitS,
     };
 }
 const str = (v) => (typeof v === "string" && v !== "" ? v : undefined);
@@ -722,9 +724,12 @@ export const testsBaseVerb = {
         const adopt = runtime?.runtimeWorktrees === false;
         const gateLog = path.resolve(ctx.cwd, log);
         const outbox = outboxRoot(top);
+        let remainingWaitS = resolveLoadBudgetS(process.env);
         const diagResult = ctx.flags.diagnose === true
-            ? diagnoseFailures(top, ctx.cwd, workflow, gateLog, statusPath, outbox, ctx.log)
+            ? diagnoseFailures(top, ctx.cwd, workflow, gateLog, statusPath, outbox, ctx.log, remainingWaitS)
             : undefined;
+        if (diagResult !== undefined)
+            remainingWaitS = diagResult.remainingWaitS;
         const diagnostic = diagResult?.diagnostic;
         // Keep base-run logs out of the checkout when the formal log sits inside `top`.
         let baseEvidenceLog = gateLog;
@@ -810,7 +815,6 @@ export const testsBaseVerb = {
             const status = install(tmp, ctx.log, { preferOffline: true });
             if (status !== 0)
                 return { ...result, reason: `base install failed (exit ${status})` };
-            let remainingWaitS = resolveLoadBudgetS(process.env);
             for (const [n, f] of files.entries()) {
                 if (!fs.existsSync(path.join(tmp, f)))
                     continue;
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index c913f48bb..0f6d7c8ec 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -744,3 +744,5 @@
 {"schema":3,"ts":1797311114096,"firstTs":1797311114096,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-1008-9262bae6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`tests-base.ts` uses nullish coalescing on `lockStatus.holder` (which `readLockStatus` normalizes to a string), emitting a blank `not run: ` reason when a lock status file has an empty `holder=`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1008: `tests-base.ts` uses nullish coalescing on `lockStatus.holder` (which `readLockStatus` normalizes to a string), emitting a blank `not run: ` reason when a lock status file has an empty `holder=`. Done when: `tests-base.ts:1008` falls back on an empty or whitespace-only `holder` (`ran.lockStatus?.holder.trim() || \"tests lock held\"`), so a `lock-wait` status file with an empty `holder=` produces `not run: tests lock held` rather than `not run: ` (`.bkit/templates.md` § Machine lock).","source":".bkit/core/engine/commands/workflow/tests-base.ts:1008","status":"OPEN"}
 {"schema":3,"ts":1797311114100,"firstTs":1797311114100,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-lib-ts-217-63ca2f19","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`writeLockStatus` writes unsanitized newlines that corrupt `readLockStatus` key-value parsing and leaks its temp file when `fs.renameSync` fails","description":"LOW build challenge finding at .bkit/core/engine/commands/lib.ts:217: `writeLockStatus` writes unsanitized newlines that corrupt `readLockStatus` key-value parsing and leaks its temp file when `fs.renameSync` fails. Done when: `writeLockStatus` (`lib.ts:217-223`) flattens CR/LF characters in `lock`, `outcome` and `holder` before serializing the three-line status file so round-tripping through `readLockStatus` cannot inject or overwrite fields (`.bkit/templates.md` § Machine lock), and unlinks `tmp` in a `catch` block before rethrowing if `fs.renameSync` fails.","source":".bkit/core/engine/commands/lib.ts:217","status":"OPEN"}
 {"schema":3,"ts":1797311114101,"firstTs":1797311114101,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-lib-ts-220-4fb40acb","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Newline characters in `writeLockStatus` fields allow forging `lock=` or `outcome=` lines parsed by `readLockStatus`","description":"LOW build challenge finding at .bkit/core/engine/commands/lib.ts:220: Newline characters in `writeLockStatus` fields allow forging `lock=` or `outcome=` lines parsed by `readLockStatus`. Done when: `writeLockStatus` neutralizes CR/LF characters in `status.lock`, `status.outcome`, and `status.holder` before writing the three-line `key=value` file (matching `scripts/ci/bkit-machine-lock.sh:741`) and writes the temp file with mode `0o600`, so a `holder` value containing newlines cannot inject a second `lock=` or `outcome=` line that overwrites the fields `readLockStatus` returns (and `dist/` is rebuilt).","source":".bkit/core/engine/commands/lib.ts:220","status":"OPEN"}
+{"schema":3,"ts":1797318992965,"firstTs":1797318992965,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-workflow-junit-ts-114-c170ab91","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A backward wall-clock jump (NTP correction or wake-from-sleep clock resync) resets `waitForRoom` elapsed time toward zero, extending the load wait past `budgetS` and suppressing periodic waiting notes","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/junit.ts:114: A backward wall-clock jump (NTP correction or wake-from-sleep clock resync) resets `waitForRoom` elapsed time toward zero, extending the load wait past `budgetS` and suppressing periodic waiting notes. Done when: `waitForRoom` (`junit.ts:114`) defaults its clock to a monotonic timer (`() => performance.now()`, matching `locks.ts:175`, `tracker.ts:71` and `tests.ts:2910`) rather than wall-clock `Date.now`, rounds up fractional millisecond remainders before calling `sleep` (`Math.ceil(Math.min(LOAD_POLL_MS, budgetMs - elapsedMs))` at `junit.ts:153`) so `Atomics.wait` never truncates a sub-millisecond remainder to `0`, and `dist/` is rebuilt, keeping the wait bounded to `budgetS` and minute notes on cadence across wall-clock adjustments (`.bkit/workflows.md` § Tests lock, `docs/testing.md` § Tests lock).","source":".bkit/core/engine/commands/workflow/junit.ts:114","status":"OPEN"}
+{"schema":3,"ts":1797318992968,"firstTs":1797318992968,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-lib-ts-220-8162e548","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unsanitized newlines in `writeLockStatus` allow forging `lock` or `outcome` fields parsed by `readLockStatus`","description":"LOW build challenge finding at .bkit/core/engine/commands/lib.ts:220: Unsanitized newlines in `writeLockStatus` allow forging `lock` or `outcome` fields parsed by `readLockStatus`. Done when: `writeLockStatus` (`.bkit/core/engine/commands/lib.ts:217-223`) flattens CR/LF characters in `status.lock`, `status.outcome` and `status.holder` before writing the three-line `key=value` file (matching `scripts/ci/bkit-machine-lock.sh:741`), writes the temp file with mode `0o600`, unlinks `tmp` in a `catch` block before rethrowing if `fs.renameSync` fails, and `dist/commands/lib.js` is rebuilt, so multiline field values cannot overwrite earlier keys in `readLockStatus` (`docs/security.md` § Input validation).","source":".bkit/core/engine/commands/lib.ts:220","status":"OPEN"}
