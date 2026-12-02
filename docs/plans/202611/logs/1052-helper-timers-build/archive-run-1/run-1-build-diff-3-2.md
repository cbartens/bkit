diff --git a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
index b0c71abc5..2e01b3145 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
@@ -272,6 +272,125 @@ function diagnosticFixture(files: Record<string, string>) {
 }
 
 describe("unchanged failed-file diagnosis", () => {
+  it("diagnostic comparison preserves an explicit original file during class fallback", async () => {
+    for (const comparison of [
+      { attribute: ' file="tests/missing.test.ts"', verdict: "unknown" },
+      { attribute: ' file="../a.test.ts"', verdict: "unknown" },
+      { attribute: ' file="tests/./a.test.ts"', verdict: "PASS" },
+      { attribute: "", verdict: "PASS" },
+    ]) {
+      const f = diagnosticFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
+      const report = path.join(`${f.log}.reports`, "gate.xml");
+      write(
+        `${f.log}.reports`,
+        "gate.xml",
+        `<testsuite><testcase classname="tests/a.test.ts" name="works"${comparison.attribute}><failure message="expected one item"/></testcase></testsuite>`,
+      );
+      write(
+        f.cwd,
+        "runner.mjs",
+        `import fs from "node:fs";
+fs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite><testcase classname="tests/a.test.ts" name="works" file="tests/a.test.ts"/></testsuite>');
+`,
+      );
+      const original = [f.log, report, f.status].map((file) => fs.readFileSync(file));
+      const r = await diagnose(f);
+      expect(r.code).toBe(0);
+      expect(r.json.diagnostic, comparison.attribute).toMatchObject({
+        verdict: comparison.verdict,
+        cause: "unknown",
+        files: [{ file: "tests/a.test.ts", verdict: comparison.verdict, exitCode: 0 }],
+      });
+      expect([f.log, report, f.status].map((file) => fs.readFileSync(file))).toEqual(original);
+    }
+  });
+
+  it("diagnostic comparison keeps ambiguous original identities unknown", async () => {
+    const original =
+      '<testcase classname="SuiteA" name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase>';
+    const incomplete =
+      '<testcase name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase>';
+    for (const comparison of [
+      { failures: original + incomplete, verdict: "unknown" },
+      { failures: original + original, verdict: "PASS" },
+    ]) {
+      const f = diagnosticFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
+      write(`${f.log}.reports`, "gate.xml", `<testsuite>${comparison.failures}</testsuite>`);
+      write(
+        f.cwd,
+        "runner.mjs",
+        `import fs from "node:fs";
+fs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"/></testsuite>');
+`,
+      );
+      const before = [f.log, path.join(`${f.log}.reports`, "gate.xml"), f.status].map((file) =>
+        fs.readFileSync(file),
+      );
+      const r = await diagnose(f);
+      expect(r.code).toBe(0);
+      expect(r.json.diagnostic).toMatchObject({
+        verdict: comparison.verdict,
+        cause: "unknown",
+        files: [{ file: "tests/a.test.ts", verdict: comparison.verdict, exitCode: 0 }],
+      });
+      expect(
+        [f.log, path.join(`${f.log}.reports`, "gate.xml"), f.status].map((file) =>
+          fs.readFileSync(file),
+        ),
+      ).toEqual(before);
+    }
+  });
+
+  it("diagnostic comparison does not substitute a same-name case from another class", async () => {
+    const matching = '<testcase classname="SuiteA" name="works" file="tests/a.test.ts"/>';
+    const comparisons = [
+      {
+        cases: '<testcase classname="SuiteB" name="works" file="tests/a.test.ts"/>',
+        verdict: "unknown",
+        count: 1,
+      },
+      {
+        cases: '<testcase classname="SuiteA" name="works" file="tests/b.test.ts"/>',
+        verdict: "unknown",
+        count: 1,
+      },
+      { cases: matching + matching, verdict: "unknown", count: 2 },
+      { cases: matching, verdict: "PASS", count: 1 },
+    ];
+    for (const comparison of comparisons) {
+      const f = diagnosticFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
+      const report = path.join(`${f.log}.reports`, "gate.xml");
+      write(
+        `${f.log}.reports`,
+        "gate.xml",
+        '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase></testsuite>',
+      );
+      const diagnosticReport = `<testsuite>${comparison.cases}</testsuite>`;
+      write(
+        f.cwd,
+        "runner.mjs",
+        `import fs from "node:fs";
+fs.writeFileSync(process.env.BKIT_TEST_REPORT, ${JSON.stringify(diagnosticReport)});
+`,
+      );
+      const originalLog = fs.readFileSync(f.log);
+      const originalReport = fs.readFileSync(report);
+      const originalStatus = fs.readFileSync(f.status);
+      const r = await diagnose(f);
+      expect(r.code).toBe(0);
+      expect(r.json.diagnostic, comparison.cases).toMatchObject({
+        verdict: comparison.verdict,
+        cause: "unknown",
+        files: [{ file: "tests/a.test.ts", verdict: comparison.verdict, exitCode: 0 }],
+      });
+      expect(r.json.diagnostic.files).toHaveLength(1);
+      expect(r.json.diagnostic.files[0].cases).toHaveLength(comparison.count);
+      expect(fs.readFileSync(f.log)).toEqual(originalLog);
+      expect(fs.readFileSync(report)).toEqual(originalReport);
+      expect(fs.readFileSync(f.status)).toEqual(originalStatus);
+    }
+  });
+
   it("diagnostic comparison runs each unchanged failed file once", async () => {
     const f = diagnosticFixture({
       "tests/a.test.ts": spec({ x: "pass", y: "pass" }),
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index ebb333ce3..872b8b9da 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -153,6 +153,11 @@ function diagnoseFailures(top: string, log: string, failures: JunitCase[] | null
   fs.mkdirSync(path.dirname(log), { recursive: true });
   const dir = fs.mkdtempSync(`${log}.diagnostic-`);
   for (const [index, file] of files.entries()) {
+    const sameCase = (original: JunitCase, candidate: JunitCase) =>
+      candidate.name === original.name &&
+      (original.classname === null || candidate.classname === original.classname) &&
+      (original.file === null || safeRelative(original.file) === file) &&
+      (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
     const output = path.join(dir, `${index}.log`);
     const ran = runTestFile(top, file, output);
     const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
@@ -166,11 +171,20 @@ function diagnoseFailures(top: string, log: string, failures: JunitCase[] | null
             ? "FAIL"
             : ran.exitCode === 0 &&
                 cases.every((c) => c.state === "passed") &&
-                failures.every(
-                  (original, i) =>
-                    resolved[i] !== file ||
-                    cases.some((c) => c.name === original.name && c.state === "passed"),
-                )
+                failures.every((original, i) => {
+                  if (resolved[i] !== file) return true;
+                  const matches = cases.filter((c) => sameCase(original, c));
+                  const [match] = matches;
+                  if (matches.length !== 1 || match?.state !== "passed") return false;
+                  const originals = new Set(
+                    failures.flatMap((other, j) =>
+                      resolved[j] === file && sameCase(other, match)
+                        ? [JSON.stringify([other.name, other.classname, file])]
+                        : [],
+                    ),
+                  );
+                  return originals.size === 1;
+                })
               ? "PASS"
               : "unknown";
     diagnostic.files.push({
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index fa7aa7bbb..cdab72c58 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -100,6 +100,10 @@ function diagnoseFailures(top, log, failures) {
     fs.mkdirSync(path.dirname(log), { recursive: true });
     const dir = fs.mkdtempSync(`${log}.diagnostic-`);
     for (const [index, file] of files.entries()) {
+        const sameCase = (original, candidate) => candidate.name === original.name &&
+            (original.classname === null || candidate.classname === original.classname) &&
+            (original.file === null || safeRelative(original.file) === file) &&
+            (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
         const output = path.join(dir, `${index}.log`);
         const ran = runTestFile(top, file, output);
         const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
@@ -112,8 +116,18 @@ function diagnoseFailures(top, log, failures) {
                     ? "FAIL"
                     : ran.exitCode === 0 &&
                         cases.every((c) => c.state === "passed") &&
-                        failures.every((original, i) => resolved[i] !== file ||
-                            cases.some((c) => c.name === original.name && c.state === "passed"))
+                        failures.every((original, i) => {
+                            if (resolved[i] !== file)
+                                return true;
+                            const matches = cases.filter((c) => sameCase(original, c));
+                            const [match] = matches;
+                            if (matches.length !== 1 || match?.state !== "passed")
+                                return false;
+                            const originals = new Set(failures.flatMap((other, j) => resolved[j] === file && sameCase(other, match)
+                                ? [JSON.stringify([other.name, other.classname, file])]
+                                : []));
+                            return originals.size === 1;
+                        })
                         ? "PASS"
                         : "unknown";
         diagnostic.files.push({
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 408d469a6..16c6bd431 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -413,3 +413,5 @@
 {"schema":3,"ts":1795610825956,"firstTs":1795608887710,"updates":2,"kind":"failure","key":"helper-progress-holder-record-partial-publication","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/commands/workflow/tests-lock.integration.test.ts","tmp/bkit-1052-group1-changed.log","docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-1.md","tmp/bkit-1052-remediate-publisher-red.log","tmp/bkit-1052-remediate-progress-green.log","tmp/bkit-1052-remediate-changed-14.log"],"category":"testing","severity":"MEDIUM","summary":"Helper progress holder-record assertion intermittently sees a partial publication","description":"The duplicate-name progress test passed in targeted execution, then failed in the original changed-files run and the formal test-first audit. The initial holder snapshot contained one line and the later snapshot also contained started=. A deterministic paused process-start fixture reproduced the visible partial record before the lookup completed.","rootCause":"The lock publisher opened the final holder-note path and wrote its first line before running the process-start lookup and appending the second line.","remediation":"The publisher now resolves optional start identity before an atomic same-directory rename. The deterministic publisher regression and unchanged planned duplicate-name assertion passed. Attempt 14 executed the named progress file and reported only the distinct legacy global-setup diagnostic failure. That separate metadata compatibility regression is recorded as machine-lock-holder-metadata-breaks-legacy-diagnostic.","status":"CLOSED"}
 {"schema":3,"ts":1795610825957,"firstTs":1795610825957,"updates":1,"kind":"failure","key":"machine-lock-holder-metadata-breaks-legacy-diagnostic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts",".bkit/templates/scripts/ci/bkit-machine-lock.sh","tmp/bkit-1052-remediate-changed-14.log"],"category":"testing","severity":"MEDIUM","summary":"Additional holder-file metadata breaks the legacy exact diagnostic contract","description":"Changed-files attempt 14 acquired its test slot and exited 1/FAIL. All 3155 related tests passed across 40 files. The named Vitest phase had one failed assertion, 1604 passed and three skipped across 21 files. The existing global-setup case reads the entire holder file and expects it in the lock-wait diagnostic. The file now has the original note plus started= metadata, but the diagnostic still contains its original single-line note. This is an assertion failure after actual test execution, distinct from the earlier exit-81 waits.","rootCause":"The helper progress change added a second line to the legacy holder file while the existing diagnostic reads its first line. The complete holder-file contract therefore diverges from the diagnostic observed by the existing global-setup test.","remediation":"Preserve the established single-line holder-note and diagnostic contract in the next fix round while retaining separately verifiable process-start identity. Receipt collection makes no source or test changes.","status":"OPEN"}
 {"schema":3,"ts":1795647935361,"firstTs":1795610825957,"updates":2,"kind":"failure","key":"machine-lock-holder-metadata-breaks-legacy-diagnostic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts",".bkit/templates/scripts/ci/bkit-machine-lock.sh","tmp/bkit-1052-remediate-changed-14.log","tmp/bkit-1052-holder-contract-red.log","tmp/bkit-1052-holder-contract-green.log","tmp/bkit-1052-holder-contract-generate-resume.log","tmp/bkit-1052-holder-contract-changed-resume.log","tmp/bkit-1052-holder-contract-fix-gate-resume-2.log"],"category":"testing","severity":"MEDIUM","summary":"Additional holder-file metadata breaks the legacy exact diagnostic contract","description":"The original changed-files attempt and formal group gate failed the existing assertion that the complete single-line holder note appears in the wait diagnostic. Added process-start metadata had changed that holder file to two lines. The new isolated legacy-note regression reproduced the same contract failure before the source correction.","rootCause":"The helper progress writer added identity metadata to the established display record, while diagnostic and older adopted readers consume that record as display text.","remediation":"Restored the exact single-line holder note and atomically publish correlated process-start identity in an accompanying record. Seven focused cases passed with the unchanged legacy diagnostic assertion. Resumed generation passed 290 renderer tests and changed-files passed all stages. The prescribed formal Group 1 fix gate exited 0/PASS with zero failures, 3179 related tests and 7260 named Vitest tests passed, with three existing skips.","status":"CLOSED"}
+{"schema":3,"ts":1795668135871,"firstTs":1795668135871,"updates":1,"kind":"failure","key":"darwin-helper-budget-uses-adjustable-boot-time","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/tests.ts","tmp/1052-group3-code-mwx116pu.observations.log","tmp/1052-group3-code-mwx116pu.retired.json"],"category":"correctness","severity":"MEDIUM","summary":"An adjustment to the macOS boot timestamp expires a live helper early","description":"The original Group 3 code helper began at monotonic 1490714562.133375 ms with kern.boottime 1794175061.074962. Its last waiting observation still accounted to that same start and recorded 737521.322 ms credited and 68405.772 ms remaining. Only 20482.659 ms later the same invocation recorded kern.boottime 1794175060.983578, state unknown and zero remaining. The preceding balance allowed at least 47923.113 ms more work.","rootCause":"The Darwin helperClock uses the full kern.boottime value as a boot identity. A 91.384 ms adjustment changed that value during the same running process. helperProgressBudget correctly refuses continuity across unequal identities, so the unstable identity source caused a false expiry.","remediation":"Use a stable per-boot identity on Darwin and verify same-boot continuity as well as genuine boot changes and unreadable identity. The local kern.bootsessionuuid query was available.","status":"OPEN"}
+{"schema":3,"ts":1795730497652,"firstTs":1795730497652,"updates":1,"kind":"failure","key":"diagnostic-class-fallback-loses-original-file","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/commands/workflow/tests-base.ts",".bkit/core/engine/commands/workflow/tests-base.integration.test.ts","docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-3-1.md","tmp/1052-g3-fix-checks/red-001","tmp/1052-g3-fix-checks/green-001"],"category":"correctness","severity":"MEDIUM","summary":"Diagnostic class fallback can discard an explicit original file","description":"An original failed JUnit case names an untracked file and a classname that resolves to a tracked file. A passed case from that tracked file was accepted as evidence for the original case.","rootCause":"The diagnostic matcher checked the candidate file against the resolved run path but did not require the original explicit file to identify that path.","remediation":"Require any original explicit file to normalize to the resolved diagnostic path. The new real-command regression first failed with PASS versus unknown, then all 26 affected integration tests passed. Required generation and changed-files validation follow in the remediation log.","status":"CLOSED"}
