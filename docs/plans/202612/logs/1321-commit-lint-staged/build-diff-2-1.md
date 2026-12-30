diff --git a/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
index 8cb6ba1d1..5bd46a185 100644
--- a/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
+++ b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
@@ -9,6 +9,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { localLimit } from "../../../../../vitest.timeout-budget";
 import { getPkgRoot } from "../../shared/package-roots";
 
 const repo = path.resolve(getPkgRoot());
@@ -95,7 +96,7 @@ afterEach(() => {
 });
 
 describe("the commit checks of this repo's lint-staged config", () => {
-  it("refuses a staged engine file with a lint error", { timeout: 120_000 }, () => {
+  it("refuses a staged engine file with a lint error", { timeout: localLimit(120_000) }, () => {
     const rel = ".bkit/core/engine/lint-error.test.ts";
     write(rel, LINT_ERROR_TEST);
     git("add", rel);
@@ -108,21 +109,25 @@ describe("the commit checks of this repo's lint-staged config", () => {
     expect(fs.existsSync(path.join(scratch, "node_modules"))).toBe(false);
   });
 
-  it("refuses a badly formatted hook source and leaves it unchanged", { timeout: 120_000 }, () => {
-    const rel = ".bkit/core/hooks/badly-formatted.js";
-    const bytes = "const   a  =   { b:1,\n c:2 }\n";
-    write(rel, bytes);
-    git("add", rel);
-
-    const run = lintStaged();
-
-    expect(read(rel), run.output).toBe(bytes);
-    expect(git("show", `:${rel}`)).toBe(bytes);
-    expect(run.status, run.output).not.toBe(0);
-    expect(run.output).toContain("badly-formatted.js");
-  });
+  it(
+    "refuses a badly formatted hook source and leaves it unchanged",
+    { timeout: localLimit(120_000) },
+    () => {
+      const rel = ".bkit/core/hooks/badly-formatted.js";
+      const bytes = "const   a  =   { b:1,\n c:2 }\n";
+      write(rel, bytes);
+      git("add", rel);
+
+      const run = lintStaged();
+
+      expect(read(rel), run.output).toBe(bytes);
+      expect(git("show", `:${rel}`)).toBe(bytes);
+      expect(run.status, run.output).not.toBe(0);
+      expect(run.output).toContain("badly-formatted.js");
+    },
+  );
 
-  it("ignores a lint error in an unstaged file", { timeout: 120_000 }, () => {
+  it("ignores a lint error in an unstaged file", { timeout: localLimit(120_000) }, () => {
     const unstaged = ".bkit/core/engine/unstaged.test.ts";
     const staged = ".bkit/core/engine/staged.test.ts";
     write(unstaged, CLEAN_TEST);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b47d07f6e..6864eae85 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -17,3 +17,4 @@
 {"schema":3,"ts":1798597057770,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":18,"lastConfirmed":1798597057770}
 {"schema":3,"ts":1798597210928,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":19,"lastConfirmed":1798597210928}
 {"schema":3,"ts":1798597445026,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":20,"lastConfirmed":1798597445026}
+{"schema":3,"ts":1798599453384,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":21,"lastConfirmed":1798599453384}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index b248d6180..e27f7b880 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -525,3 +525,4 @@
 {"schema":3,"ts":1798597893834,"firstTs":1798596638633,"updates":2,"kind":"failure","key":"lint-staged-test-unstaged-case-fails-under-pnpm-silent","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate-fix"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts","#1321"],"category":"testing","severity":"LOW","summary":"lint-staged.integration.test.ts `ignores a lint error in an unstaged file` fails when the test is started with `pnpm -s`","description":"The test matches the header that the nested pnpm prints for bkit:lint:file. `pnpm -s <script>` passes npm_config_reporter=silent to the test process, the test env() handed it on, and the header was not printed. Run on 2026-12-30: with npm_config_reporter=silent, and under `pnpm -s test <file>`, the case failed; with npm_config_loglevel=silent it passed. An earlier version of this row named npm_config_loglevel, which is not the cause.","status":"CLOSED","rootCause":"env() passed npm_config_reporter on to the nested pnpm.","remediation":"env() drops npm_config_reporter along with the GIT_* variables. The file passes 3 of 3 under `pnpm test` and `pnpm -s test`."}
 {"schema":3,"ts":1798598391210,"firstTs":1798598391210,"updates":1,"kind":"failure","key":"lint-staged-test-scratch-repo-has-no-package-manager-pin","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate-fix"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts","vitest.setup.ts","#1321"],"category":"testing","severity":"MEDIUM","status":"CLOSED","summary":"lint-staged.integration.test.ts fails 2 of 3 tests where pnpm is a Corepack shim without a cached default version","description":"The scratch package.json named no packageManager, so a Corepack pnpm shim picked its own default version and tried to download it, which test workers refuse. Reproduced on 2026-12-30 with a HOME whose Corepack cache holds only pnpm 10.34.9 and a Corepack pnpm shim on PATH: 2 failed, 1 passed, with 'Network access disabled by the environment'.","rootCause":"beforeEach wrote a scratch package.json without the repo's packageManager.","remediation":"beforeEach copies packageManager from the repo's package.json. The same setup then passes 3 of 3."}
 {"schema":3,"ts":1798598391212,"firstTs":1798598391212,"updates":1,"kind":"failure","key":"lint-staged-test-sets-bare-test-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate-fix"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts","#1321"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"lint-staged.integration.test.ts sets three bare numeric test limits, so the unit test `no test file sets a bare numeric test or hook limit` fails","description":"The three planned it() cases pass { timeout: 120_000 }. They are recorded planned tests, so a code step may not edit them.","rootCause":"The tests step wrote the limits without localLimit.","remediation":"A tests-step rewrite to { timeout: localLimit(120_000) }, importing localLimit from ../../../../../vitest.timeout-budget."}
+{"schema":3,"ts":1798599290630,"firstTs":1798598391212,"updates":2,"kind":"failure","key":"lint-staged-test-sets-bare-test-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts","#1321","ba47f6088"],"category":"testing","severity":"MEDIUM","status":"CLOSED","summary":"lint-staged.integration.test.ts sets three bare numeric test limits, so the unit test `no test file sets a bare numeric test or hook limit` fails","description":"The three planned it() cases passed { timeout: 120_000 }. TASK 3 of the plan for #1321 took them over, and the tests step rewrote the limits.","rootCause":"The tests step wrote the limits without localLimit.","remediation":"The three limits are { timeout: localLimit(120_000) }, with localLimit imported from ../../../../../vitest.timeout-budget."}
