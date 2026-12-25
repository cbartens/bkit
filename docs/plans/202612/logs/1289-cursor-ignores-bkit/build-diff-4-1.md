diff --git a/.bkit/core/engine/checks/before/files.ts b/.bkit/core/engine/checks/before/files.ts
index 9ca4daf5f..e7bf079a0 100644
--- a/.bkit/core/engine/checks/before/files.ts
+++ b/.bkit/core/engine/checks/before/files.ts
@@ -10,7 +10,6 @@ import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { readTemplate } from "../../render/parts.js";
 import { findTemplateSource, getPkgRoot } from "../../shared/package-roots.js";
 import { parseJson, readJsonFile } from "../../shared/json.js";
-import { oneLine } from "../../shared/text.js";
 import { ciWorkflowPath } from "../../shared/settings.js";
 import type { PreflightFinding } from "./index.js";
 
@@ -208,6 +207,19 @@ export function detectTier2JsonDrift(cwd: string, relPath: string): PreflightFin
   };
 }
 
+const CURSOR_UNKNOWN_EVENTS_SHOWN = 5;
+const CURSOR_KEY_SHOWN_CHARS = 80;
+
+/** JSON-quote a key, cut to a fixed length, with every control character shown as an escape. */
+function quoteKey(key: string): string {
+  const cut = key.length > CURSOR_KEY_SHOWN_CHARS;
+  const quoted = JSON.stringify(key.slice(0, CURSOR_KEY_SHOWN_CHARS)).replace(
+    /[\u007f-\u009f\u2028\u2029\ufeff]/g,
+    (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`,
+  );
+  return cut ? `${quoted.slice(0, -1)}…"` : quoted;
+}
+
 /**
  * Advisory: detect `hooks` keys in `.cursor/hooks.json` that are no documented Cursor event.
  * Cursor refuses the whole file while it names one, so no bkit hook runs.
@@ -224,7 +236,9 @@ export function detectCursorHooksUnknownEvent(cwd: string): PreflightFinding | n
   const known: readonly string[] = CURSOR_HOOK_EVENTS;
   const unknown = Object.keys(hooks).filter((k) => !known.includes(k));
   if (unknown.length === 0) return null;
-  const names = unknown.map((k) => `\`${oneLine(k, 80)}\``).join(", ");
+  const shown = unknown.slice(0, CURSOR_UNKNOWN_EVENTS_SHOWN).map((k) => `\`${quoteKey(k)}\``);
+  const rest = unknown.length - shown.length;
+  const names = shown.join(", ") + (rest > 0 ? ` and ${rest} more` : "");
   return {
     id: "cursor-hooks-unknown-event",
     severity: "advisory",
diff --git a/.bkit/core/engine/checks/before/index.test.ts b/.bkit/core/engine/checks/before/index.test.ts
index 36ecbf116..3121a7e0a 100644
--- a/.bkit/core/engine/checks/before/index.test.ts
+++ b/.bkit/core/engine/checks/before/index.test.ts
@@ -255,6 +255,34 @@ describe("runPreflight — Cursor hooks event keys", () => {
     expect(md.split("\n").filter((l) => l.startsWith("**Action:**"))).toHaveLength(1);
     expect(md).not.toContain("forged-advisory\n");
   });
+
+  it("caps the unknown Cursor hooks event keys the advisory names", () => {
+    const many: Record<string, unknown> = {};
+    for (let i = 0; i < 200; i++) many[`k${String(i).padStart(3, "0")}${"y".repeat(996)}`] = entry;
+    writeHooks({ ...DOCUMENTED, ...many });
+    const found = cursorAdvisories();
+    expect(found).toHaveLength(1);
+    for (const text of [found[0]!.detect, found[0]!.action]) {
+      expect(text.length).toBeLessThan(1200);
+      expect(text).not.toContain("k199");
+    }
+  });
+
+  it("names a Cursor hooks key that trims to a documented event in a form unlike the event", () => {
+    writeHooks({ ...DOCUMENTED, "beforeShellExecution\t": entry });
+    const found = cursorAdvisories();
+    expect(found).toHaveLength(1);
+    expect(found[0]!.detect).not.toContain("`beforeShellExecution`");
+    expect(found[0]!.detect).toContain("beforeShellExecution");
+  });
+
+  it("names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit", () => {
+    writeHooks({ ...DOCUMENTED, "\u00a0afterFileEdit": entry });
+    const found = cursorAdvisories();
+    expect(found).toHaveLength(1);
+    expect(found[0]!.detect).not.toContain("`afterFileEdit`");
+    expect(found[0]!.detect).toContain("afterFileEdit");
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 3c2bcad10..3ea9c2d8d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -405,3 +405,4 @@
 {"schema":3,"ts":1798154191736,"kind":"friction","key":"manage/worker-line-no-dev-edit-vs-debug-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-watch"},"references":["https://github.com/cbartens/bkit/issues/1094","https://github.com/cbartens/bkit/issues/1354","https://github.com/cbartens/bkit/issues/260"],"category":"workflow-gap","scope":"bkit-repo","severity":"LOW","summary":"The manager prompt's worker line forbids modifying dev under publish=false, but /bkit-debug adopts dev in place and commits its run there; its Step 11 close on dev also pushes","description":"In the #1094 managed run on 24 Dec 2026, debug-1354 ran /bkit-debug #1354 [repro] publish=false on local dev in the main checkout (no worktree). Its workflow steps committed the test, fix and run records directly on dev (7500d31ee..129c82088). The § Workarounds worker line 'Under publish=false, NEVER push, open a PR, modify main or dev' contradicts that route, and bkit-debug.md Step 11 on dev runs branches push --mode=dev --require-ci with no publish=false branch, so the run must stop before close and leave its record IN_PROGRESS.","status":"OPEN"}
 {"schema":3,"ts":1798155397543,"kind":"friction","key":"manage/worker-rebase-line-vs-resume-rebase","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-watch"},"references":["https://github.com/cbartens/bkit/issues/1094","https://github.com/cbartens/bkit/issues/1197","https://github.com/cbartens/bkit/issues/260"],"category":"workflow-gap","scope":"bkit-repo","severity":"LOW","summary":"The manager prompt's worker line 'Rebase onto dev only after a passing group gate and before build-group-start' collides with /bkit-build's resume route, whose Step 2 worktrees setup always rebases a resumed branch","description":"In the #1094 managed run on 24 Dec 2026, build-1197 resumed for phase 2 after the owner's box tick. Group 1's build-group-start and build-tests-red were already recorded and its gate had not run, so Step 2's bkit worktrees setup --detect (no skip flag) would rebase mid-group. The worker stopped to ask. The manager answered: follow the workflow's resume rebase (Decision order step 3), and check the recorded red baseline before code. The worker line should name the resume rebase as an exception, or the engine should defer the resume rebase to the next group boundary.","status":"OPEN"}
 {"schema":3,"ts":1798157613118,"kind":"friction","key":"build/approved-limits-edit-refused-by-run-limits-guard","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-watch"},"references":["https://github.com/cbartens/bkit/issues/1335","https://github.com/cbartens/bkit/issues/1335#issuecomment-8050476673",".bkit/core/engine/commands/workflow/steps.ts:2141"],"category":"workflow-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"A plan task with an owner-approved bkit.workflows edit in package.json cannot be committed by the build: steps finish exits 13 (EXIT_WORKFLOWS_CHANGED) and the workflow has no route for it","description":"#1335 Task 2 deletes bkit.workflows.build.plan.maxAttempts, approved in the plan's Sensitive-file changes. The run-limits guard refuses every step commit that changes bkit.workflows, so the build stops with no route, and the plan was approved without noting it. Plan generate/review or tests plan-check should flag a planned bkit.workflows edit and route it to a landing chore.","status":"OPEN"}
+{"schema":3,"ts":1798203319290,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798203319290}
diff --git a/dist/checks/before/files.js b/dist/checks/before/files.js
index 29cd40482..e2885064e 100644
--- a/dist/checks/before/files.js
+++ b/dist/checks/before/files.js
@@ -9,7 +9,6 @@ import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { readTemplate } from "../../render/parts.js";
 import { findTemplateSource, getPkgRoot } from "../../shared/package-roots.js";
 import { parseJson, readJsonFile } from "../../shared/json.js";
-import { oneLine } from "../../shared/text.js";
 import { ciWorkflowPath } from "../../shared/settings.js";
 /**
  * Strip out content inside bkit-managed block markers (HTML and slash style).
@@ -197,6 +196,14 @@ export function detectTier2JsonDrift(cwd, relPath) {
         action: "Run `pnpm bkit install` to restore the bkit-owned scope. Consumer-only keys outside the template tree will be preserved.",
     };
 }
+const CURSOR_UNKNOWN_EVENTS_SHOWN = 5;
+const CURSOR_KEY_SHOWN_CHARS = 80;
+/** JSON-quote a key, cut to a fixed length, with every control character shown as an escape. */
+function quoteKey(key) {
+    const cut = key.length > CURSOR_KEY_SHOWN_CHARS;
+    const quoted = JSON.stringify(key.slice(0, CURSOR_KEY_SHOWN_CHARS)).replace(/[\u007f-\u009f\u2028\u2029\ufeff]/g, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`);
+    return cut ? `${quoted.slice(0, -1)}…"` : quoted;
+}
 /**
  * Advisory: detect `hooks` keys in `.cursor/hooks.json` that are no documented Cursor event.
  * Cursor refuses the whole file while it names one, so no bkit hook runs.
@@ -216,7 +223,9 @@ export function detectCursorHooksUnknownEvent(cwd) {
     const unknown = Object.keys(hooks).filter((k) => !known.includes(k));
     if (unknown.length === 0)
         return null;
-    const names = unknown.map((k) => `\`${oneLine(k, 80)}\``).join(", ");
+    const shown = unknown.slice(0, CURSOR_UNKNOWN_EVENTS_SHOWN).map((k) => `\`${quoteKey(k)}\``);
+    const rest = unknown.length - shown.length;
+    const names = shown.join(", ") + (rest > 0 ? ` and ${rest} more` : "");
     return {
         id: "cursor-hooks-unknown-event",
         severity: "advisory",
