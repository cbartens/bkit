diff --git a/.bkit/core/.opencode/plugin/bkit-gateguard.js b/.bkit/core/.opencode/plugin/bkit-gateguard.js
index 1bccad9a3..dbb88499d 100644
--- a/.bkit/core/.opencode/plugin/bkit-gateguard.js
+++ b/.bkit/core/.opencode/plugin/bkit-gateguard.js
@@ -51,7 +51,6 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 import { createRequire } from "node:module";
 
@@ -61,7 +60,8 @@ const require = createRequire(import.meta.url);
 // undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
 // the repository, so this is the root when no directory arrives with the call.
 const PLUGIN_PROJECT_ROOT = (() => {
-  const dir = path.dirname(fileURLToPath(import.meta.url));
+  const dir =
+    import.meta.dirname ?? path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
   return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
     ? path.resolve(dir, "..", "..")
     : undefined;
diff --git a/.bkit/core/.opencode/plugin/bkit-guardrails.js b/.bkit/core/.opencode/plugin/bkit-guardrails.js
index 109589aad..3220233ac 100644
--- a/.bkit/core/.opencode/plugin/bkit-guardrails.js
+++ b/.bkit/core/.opencode/plugin/bkit-guardrails.js
@@ -28,7 +28,6 @@ import * as fs from "node:fs";
 import { createRequire } from "node:module";
 import * as os from "node:os";
 import * as path from "node:path";
-import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 
 const require = createRequire(import.meta.url);
@@ -37,7 +36,8 @@ const require = createRequire(import.meta.url);
 // undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
 // the repository, so this is the root when no directory arrives with the call.
 const PLUGIN_PROJECT_ROOT = (() => {
-  const dir = path.dirname(fileURLToPath(import.meta.url));
+  const dir =
+    import.meta.dirname ?? path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
   return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
     ? path.resolve(dir, "..", "..")
     : undefined;
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 9e18022e0..d710fa41a 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -1,7 +1,9 @@
 import { createHash } from "node:crypto";
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { pathToFileURL } from "node:url";
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import {
   RETIRED_DRIVER_HASHES,
@@ -787,6 +789,40 @@ describe("writeTier2 — retired OpenCode guardrails, gateguard and rules driver
       }
     }
   });
+
+  const EDIT =
+    '\nimport { fileURLToPath } from "node:url";\nexport const editedHere = fileURLToPath;\n';
+
+  /** Upgrades a seeded 6.3.0 driver (plus `extra` below the block) and returns Node's load error, or "". */
+  function upgradeAndLoad(name: "guardrails" | "gateguard", extra: string): string {
+    const src = path.resolve(__dirname, "../..", `.opencode/plugin/bkit-${name}.js`);
+    const root = path.join(tmpDir, `load-${name}-${extra.length}`);
+    const dst = seed(root, "opencode-6.3.0", name, extra);
+    fs.writeFileSync(path.join(root, "package.json"), '{"type":"module"}\n', "utf-8");
+    writeTier2(src, dst, TOKENS, "slash-comment", false, makeWriteSet());
+    const url = JSON.stringify(pathToFileURL(dst).href);
+    const run = spawnSync(
+      process.execPath,
+      [
+        "--input-type=module",
+        "-e",
+        `const m = await import(${url}); if (!m.default) throw new Error("no default export");`,
+      ],
+      { encoding: "utf-8", cwd: root },
+    );
+    const kept = extra === "" || fs.readFileSync(dst, "utf-8").includes("editedHere");
+    const loadError = run.status === 0 ? "" : run.stderr.split("\n").slice(0, 6).join(" | ");
+    return kept ? loadError : `edit lost on upgrade ${loadError}`;
+  }
+
+  it("upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath", () => {
+    expect({
+      guardrails6: upgradeAndLoad("guardrails", ""),
+      gateguard6: upgradeAndLoad("gateguard", ""),
+      guardrailsEdited: upgradeAndLoad("guardrails", EDIT),
+      gateguardEdited: upgradeAndLoad("gateguard", EDIT),
+    }).toEqual({ guardrails6: "", gateguard6: "", guardrailsEdited: "", gateguardEdited: "" });
+  });
 });
 
 describe("writeTier2 — retired Codex guardrails driver (docs/migrations.md)", () => {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index a42509646..30ec4c812 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -245,3 +245,4 @@
 {"schema":3,"ts":1797825535303,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":14,"lastConfirmed":1797825535303}
 {"schema":3,"ts":1797825645170,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":15,"lastConfirmed":1797825645170}
 {"schema":3,"ts":1797825889485,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":13,"lastConfirmed":1797825889485}
+{"schema":3,"ts":1797829121408,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":25,"lastConfirmed":1797829121408}
diff --git a/.bkit/version b/.bkit/version
index e3eb63d01..ae8ddfaa9 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -222,7 +222,7 @@
     ".cursor/hooks/bkit-gateguard.cjs": "896a7ba693f0c5fa105aa3915418ede5dc7893871537fb559e72500fc1833a60",
     ".cursor/hooks/bkit-guardrails.cjs": "3ece09eba76b8738df015de14ed5ce636c3110807df482cb6a36b660f2e0bc09",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "e4d43235236df697d8e0d32d174b11897070df3b5bb91aa06a2fa3e5c03c2c63",
+    ".opencode/plugin/bkit-gateguard.js": "46dd5c04a667a69bd59c8741cb002751211bdb575df0ddbf965a40c4b4b897f4",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "937c7a16a032af8868a95832a1450e3ef9b311d2b022be591c4bab424a5c742d",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "66f3a05c91f2798e2885105a8238c5aa33a28e6114fa4d41c0c959d0d1110ae1",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "1eab569429449e00cc55ccac92c91eaf266786462811113d924a4b7969846a2c",
+    ".opencode/plugin/bkit-guardrails.js": "9be878816872e0d9ed4b981eb415ca5932932df0923e064bdc645e9115c51f18",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
   "claudeAllowDerived": [
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 2b5ef8276..fafbc9b51 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -51,7 +51,6 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 import { createRequire } from "node:module";
 
@@ -61,7 +60,8 @@ const require = createRequire(import.meta.url);
 // undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
 // the repository, so this is the root when no directory arrives with the call.
 const PLUGIN_PROJECT_ROOT = (() => {
-  const dir = path.dirname(fileURLToPath(import.meta.url));
+  const dir =
+    import.meta.dirname ?? path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
   return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
     ? path.resolve(dir, "..", "..")
     : undefined;
@@ -1447,6 +1447,7 @@ function bkitGateguard(toolName, filePath, sessionId, isNewOverride, cwd) {
 }
 
 // bkit:end
+import { fileURLToPath } from "node:url";
 
 // ---------------------------------------------------------------------------
 // DOGFOOD ONLY — bkit's own authoring rules for its own files.
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 527c1d3e4..824d103a9 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -28,7 +28,6 @@ import * as fs from "node:fs";
 import { createRequire } from "node:module";
 import * as os from "node:os";
 import * as path from "node:path";
-import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 
 const require = createRequire(import.meta.url);
@@ -37,7 +36,8 @@ const require = createRequire(import.meta.url);
 // undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
 // the repository, so this is the root when no directory arrives with the call.
 const PLUGIN_PROJECT_ROOT = (() => {
-  const dir = path.dirname(fileURLToPath(import.meta.url));
+  const dir =
+    import.meta.dirname ?? path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
   return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
     ? path.resolve(dir, "..", "..")
     : undefined;
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d1cf170a0..00767b6a7 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -447,3 +447,4 @@
 {"schema":3,"ts":1797820025525,"firstTs":1797820025525,"updates":1,"kind":"failure","key":"later-group-takeover-invisible-to-gate-rerun","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1288","1288-opencode-v2-plugins","1300","https://github.com/cbartens/bkit/issues/1300","docs/plans/202612/logs/1288-opencode-v2-plugins/build-decision-1-4.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","summary":"A takeover task for a planned test that keeps a group's gate red cannot fix that gate: the group cap forces it into a later group, and the gate rerun ignores later groups","description":"Group 1's gate failed only on a type error inside a planned Task 2 test (TS2339 at gateguard-opencode.test.ts:1180). The Step 9 fixer may not rewrite a planned test, so the fix needs a takeover task whose TEST FIRST names the same test. Group 1 already held the 5-task cap, so the takeover (Task 7) went into group 2. At decision pause 4 a Try again then routed with granted: false, gateRerun: true and pendingTakeovers: false: the rerun only looks for pending takeovers in the current group, so it would re-run group 1's gate with the error still in place and loop back to the same pause. Recording the answer also needed `--point=build.verify` on `decisions apply --by=headless --answer=Q1=A`; without it the command exited 2 ('--by=headless needs --point').","rootCause":"`pendingTakeovers` in `decisions route` is scoped to the current group, and the group cap (`bkit.workflows.tasks.maxPerGroup`) stops a takeover from joining a full current group. No route lets a later group's takeover run before an earlier group's gate rerun.","remediation":"Open. Let a gate rerun run a pending takeover of a test owned by the current group, whatever group the takeover sits in, or let a takeover join a full current group above the cap. Related: #1300 (A manager's answer can only be recorded as headless or owner, https://github.com/cbartens/bkit/issues/1300).","status":"OPEN"}
 {"schema":3,"ts":1797823920219,"firstTs":1796686291963,"updates":2,"kind":"failure","key":"workflows-test-flush-refused-twice-git-timeout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-group-gate"},"references":[".bkit/core/engine/commands/workflow/workflows.test.ts","docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-2-2.md","docs/plans/202612/logs/1288-opencode-v2-plugins/build-group-gate-1-2.md"],"category":"flaky-test","severity":"MEDIUM","status":"OPEN","summary":"`bkit workflows handover > --flush refused by dev …` cases in `.bkit/core/engine/commands/workflow/workflows.test.ts` fail when their git subprocesses run out of the test's remaining time under heavy machine load; they pass on base and when run alone","description":"Build 1169 group 2 gate attempt 2 (2026-12-08): `--flush refused by dev twice for one FID publishes the second record through a PR` failed when `git rev-parse ship-failed/12-export-csv` timed out (spawnSync ETIMEDOUT, 13 ms of the test's 30 s left) at a 15-minute load average of about 69; the file alone passed 253/253. Build 1288 group 1 gate attempt 2 (2026-12-21) failed three cases the same way: `links the handover comment at dev once the PR merged`, `twice for one FID publishes the second record through a PR` and `onto a leftover ship-failed branch keeps the skip token on the pushed head`, each on `git worktree unlock … did not finish within 1 ms (the running test's remaining time)`. The gate had waited behind three other test runs at a load average of about 22; all three pass on base 0094b9a05 and the branch does not touch `workflows.ts`. The tests run many git subprocesses and have little slack under heavy machine load."}
 {"schema":3,"ts":1797826090379,"firstTs":1797826090379,"updates":1,"kind":"failure","key":"hand-finished-takeover-task-not-recognised-and-shifts-remediate-attempt","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["#1288","docs/plans/202612/logs/1288-opencode-v2-plugins/manual-finish-1288.md","docs/plans/202612/logs/1288-opencode-v2-plugins/build-plan-gaps-remediate-1-3-log.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"A plan task fixed and ticked by hand during an owner-approved unstick is not counted as a takeover of the planned test it changes, and its remediate log, saved with no status row, makes the next `steps finish --attempt-of=build-plan-verify:current` refuse with exit 12","description":"Build 1288 group 1 (2026-12-21): under the owner's Q11 unstick, TASK 7 (a takeover of TASK 2's `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` test, listed by `tests plan-check` as task 7 from 2) was fixed by hand, ticked, and its log written as `build-plan-gaps-remediate-1-3-log.md` with no status row. The next fix round's `steps finish --attempt-of=build-plan-verify:current` derived attempt 2 and exited 12 (`attempt 2 is not the latest`), because the unrowed `-1-3` log sat one number above it. Retried with `--attempt=3`, it exited 11: the test differed from its recorded red baseline (blob 25693a03), since TASK 7 never ran the tests step that records a takeover. The engine then minted TASK 8 in a new group 3 to take the test over, and the hand fix had to be reverted so TASK 8 could redo it through the tests step. A hand unstick of a takeover task has no engine route that records it as a takeover."}
+{"schema":3,"ts":1797827260452,"firstTs":1797807736584,"updates":2,"kind":"failure","key":"opencode-managed-block-import-collides-with-edited-driver","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1288","1288-opencode-v2-plugins",".bkit/core/.opencode/plugin/bkit-gateguard.js",".bkit/core/engine/install/write.ts"],"category":"tooling","severity":"MEDIUM","summary":"bkit upgrade can leave an OpenCode plugin that fails to load: the managed block adds an import the edited driver also declares","description":"Fixed in Task 6: the managed block of bkit-gateguard.js and bkit-guardrails.js derives the plugin folder from import.meta.dirname with a URL fallback and adds no import. The write.test.ts test loads upgraded plugins from a 6.3.0 driver and an edited driver that imports fileURLToPath.","status":"CLOSED"}
