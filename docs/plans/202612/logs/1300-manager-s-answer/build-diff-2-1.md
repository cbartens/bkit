diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 70e62e4ac..0aafec345 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5031,9 +5031,9 @@ describe("bkit decisions route", () => {
     expect(r.code, r.err).toBe(0);
     const lines = rawAnswers(f.status);
     expect(lines).toHaveLength(1);
-    expect(lines[0]).toContain('"by":"owner"');
-    expect(lines[0]).toContain('"why":"rerun"');
-    expect(lines[0]).not.toContain('"by":"rerun"');
+    const row = JSON.parse(String(lines[0])) as Record<string, unknown>;
+    expect(row["by"]).toBe("owner");
+    expect(row["why"]).toBe("rerun");
   });
 
   it("route --rerun in a bound managed run records Try again by manager with why rerun", async () => {
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index aa9a4620a..4acf23ce4 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -492,7 +492,7 @@ function canonicalPathWithAncestor(p: string): { real: string; ancestor: string
   return { real: path.join(realHead, ...tail), ancestor };
 }
 
-export function activeRoots(root: string): string[] {
+function activeRoots(root: string): string[] {
   const primary = safeRealpath(root);
   const seen = new Set<string>([primary]);
   const out = [primary];
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index 045297529..91756a6c0 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -2415,7 +2415,7 @@ describe("migrateDecisionAnswerBy (via runBkitDocs)", () => {
     expect(fs.readFileSync(file, "utf-8")).toBe(once);
   });
 
-  it("migrateDecisionAnswerBy rewrites the status logs of a linked worktree", () => {
+  it("migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged", () => {
     const git = (args: string[], cwd = tmpDir): void => {
       const res = spawnSync("git", args, { cwd, encoding: "utf-8" });
       expect(res.status, res.stderr).toBe(0);
@@ -2437,10 +2437,13 @@ describe("migrateDecisionAnswerBy (via runBkitDocs)", () => {
     try {
       git(["worktree", "add", "-q", "-b", "other", linked]);
       const linkedFile = seed(linked);
-      run();
-      expect(fs.readFileSync(linkedFile, "utf-8")).not.toContain('"by":"headless"');
-      expect(fs.readFileSync(linkedFile, "utf-8")).not.toContain('"by":"rerun"');
-      expect(fs.readFileSync(linkedFile, "utf-8")).toContain('"by":"worker"');
+      const mainFile = seed(tmpDir);
+      const before = fs.readFileSync(linkedFile, "utf-8");
+      const ctx = run();
+      expect(fs.readFileSync(linkedFile, "utf-8")).toBe(before);
+      expect(fs.readFileSync(linkedFile, "utf-8")).toBe(OLD_HEADLESS + OLD_RERUN);
+      expect(paths(ctx).some((p) => p.startsWith(linked))).toBe(false);
+      expect(fs.readFileSync(mainFile, "utf-8")).toContain('"by":"worker"');
     } finally {
       fs.rmSync(linked, { recursive: true, force: true });
     }
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 111bbfd2b..4f0f4ff9e 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -64,7 +64,6 @@ import {
   BKIT_TEST_FILE_SCRIPT,
 } from "../manifest.js";
 import { migrateLedgers, migrateStatusLogs } from "../../ledgers/migrate.js";
-import { activeRoots } from "../../commands/workflow/plans.js";
 import type { ModuleContext } from "./index.js";
 
 export function listMdFiles(dir: string, prefix?: string): string[] {
@@ -546,24 +545,15 @@ export function migrateLedgerSchema(dryRun: boolean, ws: WriteSet, logPrefix: st
 
 // Migration (installs up to 6.3.x, `docs/migrations.md`): `decision-answer` rows in run
 // status logs carry `by` as who decided. `headless` becomes `worker`; `rerun` becomes
-// `owner` with `why: "rerun"`. This checkout's logs are recorded in the write set; the
-// logs of every other live worktree are rewritten and logged without being recorded.
+// `owner` with `why: "rerun"`. Only this checkout's logs are rewritten, and each is
+// recorded in the write set; another worktree migrates in its own upgrade.
 export function migrateDecisionAnswerBy(dryRun: boolean, ws: WriteSet, logPrefix: string): void {
-  const report = (where: string, file: string, rewritten: number, dropped: number): void => {
+  for (const { file, rewritten, dropped } of migrateStatusLogs(process.cwd(), dryRun)) {
+    ws.writes.push({ path: file, action: "update" });
     const copies = dropped > 0 ? `, ${dropped} old copy(ies) dropped` : "";
     console.log(
-      `${logPrefix} ${dryRun ? "[dry-run] " : ""}core: ${where}${file} — ${rewritten} decision-answer row(s) renamed${copies}`,
+      `${logPrefix} ${dryRun ? "[dry-run] " : ""}core: ${file} — ${rewritten} decision-answer row(s) renamed${copies}`,
     );
-  };
-  const here = fs.realpathSync(process.cwd());
-  for (const { file, rewritten, dropped } of migrateStatusLogs(process.cwd(), dryRun)) {
-    ws.writes.push({ path: file, action: "update" });
-    report("", file, rewritten, dropped);
-  }
-  for (const root of activeRoots(process.cwd())) {
-    if (root === here) continue;
-    for (const { file, rewritten, dropped } of migrateStatusLogs(root, dryRun))
-      report(`${root}${path.sep}`, file, rewritten, dropped);
   }
 }
 
diff --git a/.bkit/core/engine/ledgers/status.test.ts b/.bkit/core/engine/ledgers/status.test.ts
index e88258ff8..7185dddda 100644
--- a/.bkit/core/engine/ledgers/status.test.ts
+++ b/.bkit/core/engine/ledgers/status.test.ts
@@ -1035,7 +1035,7 @@ describe("directed status rows", () => {
   });
 
   it("directedRowProblems refuses an owner-answer by outside owner and manager", () => {
-    const problems = directedRowProblems("owner-answer", { by: "headless" });
+    const problems = directedRowProblems("owner-answer", { by: "worker" });
     expect(problems.length).toBeGreaterThan(0);
     expect(problems.join("\n")).toContain("by");
   });
diff --git a/DETAILS.md b/DETAILS.md
index 41d1aeb6b..4752ec901 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,9 +349,9 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
+    n_bkit_core_engine_commands["commands<br/>2768 symbols · 65 files"]
+    n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
@@ -373,12 +373,12 @@ flowchart LR
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|12| n_bkit_core_engine_shared
-  n_bkit_core_engine_install -->|11| n_bkit_core_engine_ledgers
   n_bkit_core_engine_tools -->|11| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|10| n_bkit_core_engine_cli
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index df7b28d86..35ddfcd7d 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -399,7 +399,7 @@ function canonicalPathWithAncestor(p) {
     }
     return { real: path.join(realHead, ...tail), ancestor };
 }
-export function activeRoots(root) {
+function activeRoots(root) {
     const primary = safeRealpath(root);
     const seen = new Set([primary]);
     const out = [primary];
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index a6cd6f38c..7b5354a09 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -22,7 +22,6 @@ import { CI_SCRIPT_UNITS } from "../../checks/after/ci-yml.js";
 import { getCoreRoot, getSharedRoot, getBkitDocsRoot, getTemplatesRoot, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
 import { getInstallManifest, BKIT_GATE_SCRIPTS, BKIT_OPTIONAL_GATES, BKIT_PUSH_GATES, BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../manifest.js";
 import { migrateLedgers, migrateStatusLogs } from "../../ledgers/migrate.js";
-import { activeRoots } from "../../commands/workflow/plans.js";
 export function listMdFiles(dir, prefix) {
     if (!fs.existsSync(dir))
         return [];
@@ -437,23 +436,13 @@ export function migrateLedgerSchema(dryRun, ws, logPrefix) {
 }
 // Migration (installs up to 6.3.x, `docs/migrations.md`): `decision-answer` rows in run
 // status logs carry `by` as who decided. `headless` becomes `worker`; `rerun` becomes
-// `owner` with `why: "rerun"`. This checkout's logs are recorded in the write set; the
-// logs of every other live worktree are rewritten and logged without being recorded.
+// `owner` with `why: "rerun"`. Only this checkout's logs are rewritten, and each is
+// recorded in the write set; another worktree migrates in its own upgrade.
 export function migrateDecisionAnswerBy(dryRun, ws, logPrefix) {
-    const report = (where, file, rewritten, dropped) => {
-        const copies = dropped > 0 ? `, ${dropped} old copy(ies) dropped` : "";
-        console.log(`${logPrefix} ${dryRun ? "[dry-run] " : ""}core: ${where}${file} — ${rewritten} decision-answer row(s) renamed${copies}`);
-    };
-    const here = fs.realpathSync(process.cwd());
     for (const { file, rewritten, dropped } of migrateStatusLogs(process.cwd(), dryRun)) {
         ws.writes.push({ path: file, action: "update" });
-        report("", file, rewritten, dropped);
-    }
-    for (const root of activeRoots(process.cwd())) {
-        if (root === here)
-            continue;
-        for (const { file, rewritten, dropped } of migrateStatusLogs(root, dryRun))
-            report(`${root}${path.sep}`, file, rewritten, dropped);
+        const copies = dropped > 0 ? `, ${dropped} old copy(ies) dropped` : "";
+        console.log(`${logPrefix} ${dryRun ? "[dry-run] " : ""}core: ${file} — ${rewritten} decision-answer row(s) renamed${copies}`);
     }
 }
 // ---------------------------------------------------------------------------
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a91802531..db331ab62 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,9 +127,9 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
+    n_bkit_core_engine_commands["commands<br/>2768 symbols · 65 files"]
+    n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
@@ -151,12 +151,12 @@ flowchart LR
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|12| n_bkit_core_engine_shared
-  n_bkit_core_engine_install -->|11| n_bkit_core_engine_ledgers
   n_bkit_core_engine_tools -->|11| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|10| n_bkit_core_engine_cli
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install
@@ -275,7 +275,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>12 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>110 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>111 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
@@ -328,7 +328,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_antigravity["antigravity<br/>7 symbols · 1 files"]
         n_bkit_core_engine_install_modules_claude["claude<br/>9 symbols · 1 files"]
         n_bkit_core_engine_install_modules_codex["codex<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_install_modules_core["core<br/>93 symbols · 1 files"]
+        n_bkit_core_engine_install_modules_core["core<br/>95 symbols · 1 files"]
         n_bkit_core_engine_install_modules_cursor["cursor<br/>3 symbols · 1 files"]
         n_bkit_core_engine_install_modules_opencode["opencode<br/>11 symbols · 1 files"]
       end
@@ -340,6 +340,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_migrate["migrate<br/>11 symbols · 1 files"]
       n_bkit_core_engine_ledgers_status["status<br/>114 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
@@ -400,6 +401,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
+  n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_opencode -->|23| n_bkit_core_engine_install_write
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
@@ -408,7 +410,6 @@ flowchart LR
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_counters -->|21| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_decisions -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
@@ -605,6 +606,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_network_allowlist -->|7| n_bkit_core_engine_install_cloud_env
+  n_bkit_core_engine_ledgers_migrate -->|7| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
@@ -760,6 +762,7 @@ flowchart LR
   style n_bkit_core_engine_install_template_copies stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_ledgers_compact stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_ledgers_journal stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_ledgers_migrate stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_ledgers_status stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_render_hosts stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_render_models stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -1062,6 +1065,7 @@ flowchart LR
   linkStyle 287 stroke:#59636e80,stroke-width:2px
   linkStyle 288 stroke:#59636e80,stroke-width:2px
   linkStyle 289 stroke:#59636e80,stroke-width:2px
+  linkStyle 290 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/migrations.md b/docs/migrations.md
index 508dd2b22..50409934e 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -35,7 +35,7 @@
 | Min-push list pruned to what bkit does not write | `.bkit/core/engine/install/modules/core.ts` (`pruneMinPushPaths`, `MIN_PUSH_FLOOR_ENTRIES`, called by `seedCorePackageJsonScripts` after `migrateBkitLayout`) | `package.json` `bkit.testing.minPushPaths` → minus `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` and any entry also in `bkit.testing.ciSkipPaths`, because `bkit ci min-push` always allows what bkit writes (ship's `pr` bookkeeping allow-list, `docs/plans/**`) and `ciSkipPaths`. Other entries keep their order; a list the prune cannot shorten, or a missing or non-array key, is left alone. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Verify limit lowered to 2 | `.bkit/core/engine/install/modules/core.ts` (`lowerVerifyMaxAttempts`, called by `seedCorePackageJsonScripts` after `pruneMinPushPaths`) | `package.json` `bkit.workflows.build.verify.maxAttempts` above 2 → 2, once, on the upgrade from an install whose recorded `.bkit/version` is missing or older than the release that ships this (6.1.x), because the holistic check now has one non-resetting allowance per run and every build limit is 2. A value of 2 or less, or a missing key, is left alone, and a value above 2 set after that upgrade is kept. | up to 6.1.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Ledger rows moved to `schema: 2` | `.bkit/core/engine/ledgers/migrate.ts` (`migrateLedgers`, `migrateLedgerText`); `.bkit/core/engine/install/modules/core.ts` (`migrateLedgerSchema`, called by `runBkitDocs`); `.bkit/core/engine/install/version-file.ts` (`isSchemaLedger` keeps ledgers out of `canonicalHashes`) | Every line without `schema` in `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `.bkit/issues.jsonl`, `docs/{decisions,deferrals,failures,knowledge}.jsonl` → rewritten in place through `normalize()` (`.bkit/jsonl.md` § Versioning: `bkitVersion` → `bkit.version`, `workflow` / `step` / `subagent` / `model` → `by.*`, `parentSha` → `run.parentSha`, stats run fields into their blocks). A `schema` line, a malformed line or a non-object line stays byte-for-byte; an old line whose rewrite the file already holds (a union merge of a pre-migration branch) is dropped; written via temp file + rename. Each rewritten ledger is a recorded write, so `bkit check` fails until upgrade runs. Readers still `normalize()`: a union merge can bring an old line back. | up to 5.5.x | `.bkit/core/engine/ledgers/migrate.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts` |
-| Old `decision-answer` `by` values renamed | `.bkit/core/engine/ledgers/migrate.ts` (`migrateStatusLogs`, `migrateStatusAnswerText`); `.bkit/core/engine/install/modules/core.ts` (`migrateDecisionAnswerBy`, called by `runBkitDocs` after `migrateLedgerSchema`); `.bkit/core/engine/install/version-file.ts` (`isStatusLog` keeps run status logs out of `canonicalHashes`) | `decision-answer` rows in `docs/plans/*/logs/*/status.jsonl` of this checkout and of every other live worktree (`activeRoots`): `by: "headless"` → `by: "worker"`; `by: "rerun"` → `by: "owner"` with `why: "rerun"`. Any other line stays byte-for-byte; an old row whose rewrite the file already holds is dropped; written via temp file + rename. This checkout's rewrites are recorded writes; other worktrees' are rewritten and logged only. | up to 6.3.x | `.bkit/core/engine/ledgers/migrate.test.ts`; `.bkit/core/engine/install/version-file.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts` |
+| Old `decision-answer` `by` values renamed | `.bkit/core/engine/ledgers/migrate.ts` (`migrateStatusLogs`, `migrateStatusAnswerText`); `.bkit/core/engine/install/modules/core.ts` (`migrateDecisionAnswerBy`, called by `runBkitDocs` after `migrateLedgerSchema`); `.bkit/core/engine/install/version-file.ts` (`isStatusLog` keeps run status logs out of `canonicalHashes`) | `decision-answer` rows in `docs/plans/*/logs/*/status.jsonl` of the checkout the upgrade runs in only: `by: "headless"` → `by: "worker"`; `by: "rerun"` → `by: "owner"` with `why: "rerun"`. Any other line stays byte-for-byte; an old row whose rewrite the file already holds is dropped; written via temp file + rename. The rewrites are recorded writes. Another worktree is migrated by its own upgrade after it merges the new engine. | up to 6.3.x | `.bkit/core/engine/ledgers/migrate.test.ts`; `.bkit/core/engine/install/version-file.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Jira key renamed to `BKIT_JIRA_API_KEY` | `.bkit/core/engine/install/modules/core.ts` (`migrateJiraKeyName`, called by `runBkitDocs`) | `.bkit/.env` lines naming `BKIT_JIRA_API_TOKEN` (assignment and comments) → `BKIT_JIRA_API_KEY`, value kept. A file already assigning `BKIT_JIRA_API_KEY` is left alone. Logged only, never a recorded write: a recorded write gets a `canonicalHashes` entry, and a secrets file is never hashed, so `bkit check` does not flag the old name. The `.mcp.json` / `.cursor/mcp.json` / `opencode.json` tracker entries are bkit-owned and re-render with the new name. | up to 5.5.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Template note moved inside the managed block | `.bkit/core/engine/install/template-notes.ts` (`migrateTemplateNotes`, `RETIRED_TEMPLATE_NOTE_HASHES`, called by `runBkitDocs`) | `docs/templates/bkit-*.md` with a `<!-- Note: … -->` line above `<!-- bkit:start -->` whose sha256 matches a note wording a bkit template carried there → that line removed, with the blank line after it, because the note now opens the managed block, where upgrade refreshes it. When nothing else is left above the block, every blank line there goes too. Every other line above the block stays, and a leading byte-order mark stays. A note that matches no shipped wording is kept; when it names `docs/audits/{YYYYMM}`, `docs/plans/{YYYYMM}` or `@bkit-`, install, upgrade and `bkit check` each print one line naming the file. A file with CRLF line endings throughout is left as it is. Recorded in ws, so `bkit check` fails until upgrade runs. | 5.0.0-6.0.x | `.bkit/core/engine/install/template-notes.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | CI run lookups read only the CI workflow | `.bkit/core/engine/install/context-ci-workflow.ts` (`migrateContextCiWorkflow`, `scopeCiRunLookups`, called by `runBkitDocs`) | `.agents/context.md` below `<!-- bkit:end -->`: each line byte-identical to the shipped `RUN_JSON=$(gh run list --branch "$(git branch --show-current)" --limit 1 \` (`bkit-github.md` `context=ci`) or its `RUN_ID=` twin (`bkit-playwright.md` / `bkit-maestro.md` `context=e2e`) → `CI_WORKFLOW="${CI_WORKFLOW:-<file>}"` above it and `--workflow "$CI_WORKFLOW"` in it, where `<file>` is `bkit.testing.ciWorkflow` (default `bkit-ci.yml`). Without it the block reads the newest run of any workflow, so a later passing workflow hides a failed CI run. A lookup naming a workflow on either line is left alone. An edited lookup, or a `ciWorkflow` that is not a plain file name, is left alone, and install, upgrade and `bkit check` print one line asking for `--workflow` by hand. CR line endings kept. Recorded as an update; the canonical hash covers the managed block only. | up to 6.0.x | `.bkit/core/engine/install/context-ci-workflow.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/audits/templates/context-templates.test.ts` |
