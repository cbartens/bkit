diff --git a/.bkit/core/engine/checks/after/managed.ts b/.bkit/core/engine/checks/after/managed.ts
index 4fc26fa11..a862c6e30 100644
--- a/.bkit/core/engine/checks/after/managed.ts
+++ b/.bkit/core/engine/checks/after/managed.ts
@@ -19,7 +19,7 @@ import {
   stripManagedBlock,
 } from "../../install/managed-block.js";
 import { listStampedFiles } from "../../install/modules/index.js";
-import { gitEnv } from "../../ledgers/telemetry.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 
 // ---------------------------------------------------------------------------
 // Branch-scoped severity for the stale gates
@@ -46,7 +46,7 @@ function currentBranch(cwd: string): string | null {
   // not a thrown error needing a swallowing catch — null then means "undeterminable".
   const r = spawnSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], {
     cwd,
-    env: gitEnv(),
+    env: gitReadEnv(),
     encoding: "utf-8",
     stdio: ["ignore", "pipe", "ignore"],
   });
diff --git a/.bkit/core/engine/commands/ci/ci.ts b/.bkit/core/engine/commands/ci/ci.ts
index 9ae98a027..6f16aa7c5 100644
--- a/.bkit/core/engine/commands/ci/ci.ts
+++ b/.bkit/core/engine/commands/ci/ci.ts
@@ -35,7 +35,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { gitEnv } from "../../ledgers/telemetry.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { readBkitConfig, type BkitConfig } from "../../shared/settings.js";
 import {
   CommandError,
@@ -503,7 +503,7 @@ export function proseFiles(cwd: string, globs?: readonly string[]): string[] {
       {
         cwd,
         encoding: "utf-8",
-        env: gitEnv(),
+        env: gitReadEnv(),
         maxBuffer: OUTPUT_LIMIT,
       },
     );
diff --git a/.bkit/core/engine/commands/comply.ts b/.bkit/core/engine/commands/comply.ts
index 71dec571b..714555d6b 100644
--- a/.bkit/core/engine/commands/comply.ts
+++ b/.bkit/core/engine/commands/comply.ts
@@ -18,7 +18,7 @@ import { execFileSync } from "node:child_process";
 import * as path from "node:path";
 import { isMirrorPath } from "../shared/protected-paths.js";
 import {
-  gitEnv,
+  gitReadEnv,
   resolveGitSha,
   type TelemetryEnvelope,
   type CompliancePayload,
@@ -72,7 +72,7 @@ export const realGitAdapter: GitAdapter = {
     try {
       const output = execFileSync("git", ["diff", "--name-only", `${parentSha}..${head}`], {
         cwd,
-        env: gitEnv(),
+        env: gitReadEnv(),
         encoding: "utf8",
         stdio: ["ignore", "pipe", "ignore"],
         maxBuffer: OUTPUT_LIMIT,
@@ -92,7 +92,7 @@ export const realGitAdapter: GitAdapter = {
     try {
       return execFileSync("git", ["log", "-1", "--format=%s", head], {
         cwd,
-        env: gitEnv(),
+        env: gitReadEnv(),
         encoding: "utf8",
         stdio: ["ignore", "pipe", "ignore"],
       }).trim();
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 39539c045..691a2428c 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -9,6 +9,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { spawnSync, spawn } from "node:child_process";
 import { parseDotenv } from "../install/cloud-env.js";
+import { gitReadEnv } from "../ledgers/telemetry.js";
 import { OUTPUT_LIMIT } from "./lib.js";
 
 export type LaunchApp = "cursor" | "opencode" | "antigravity";
@@ -47,6 +48,7 @@ function insideGitRepo(dir: string): boolean {
 function isTrackedByGit(repoRoot: string): boolean | { cause: string } {
   const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
     cwd: repoRoot,
+    env: gitReadEnv(process.env),
     encoding: "utf-8",
     stdio: ["ignore", "pipe", "ignore"],
     maxBuffer: OUTPUT_LIMIT,
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index f91b080fa..91e0f048d 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -25,7 +25,7 @@ import {
   shouldRecordFriction,
 } from "../ledgers/journal.js";
 import { fold, isInvocationEvent, privateDir, type StatusEvent } from "../ledgers/status.js";
-import { gitEnv, resolveGitSha } from "../ledgers/telemetry.js";
+import { gitCallEnv, gitEnv, resolveGitSha } from "../ledgers/telemetry.js";
 import { parseJson } from "../shared/json.js";
 import { renderText } from "../shared/text.js";
 
@@ -1058,7 +1058,7 @@ export function runGit(
   const res = spawnSync("git", args, {
     cwd,
     encoding: "utf-8",
-    env: { ...gitEnv(), ...env },
+    env: gitCallEnv(args, { ...gitEnv(), ...env }),
     maxBuffer: OUTPUT_LIMIT,
   });
   const stderr = (res.stderr ?? "").trim();
@@ -1114,10 +1114,11 @@ export function runTool(
   cwd: string,
   opts: { input?: string; env?: Record<string, string>; timeoutMs?: number } = {},
 ): ToolResult {
+  const env = { ...gitEnv(), ...opts.env };
   const res = spawnSync(cmd, args, {
     cwd,
     encoding: "utf-8",
-    env: { ...gitEnv(), ...opts.env },
+    env: cmd === "git" ? gitCallEnv(args, env) : env,
     input: opts.input,
     maxBuffer: OUTPUT_LIMIT,
     ...(opts.timeoutMs === undefined
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 173ccc698..6694de1e3 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -3,7 +3,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 
 import * as prettier from "prettier";
-import { describe, expect, it, vi } from "vitest";
+import { describe, expect, it, onTestFinished, vi } from "vitest";
 import { useGateRunner } from "../../../../../vitest.gate-fixture";
 
 import { LOCKFILE_REGENERATE } from "../../shared/package-manager";
@@ -3286,6 +3286,83 @@ describe("branches scan-diff --since-step", { timeout: GIT_TIMEOUT }, () => {
     expect(logScan.code).toBe(1);
     expect(logScan.json).toEqual({ found: false, paths: [] });
   });
+
+  it("a step's base obeys no Git settings from the feature's log folder", async () => {
+    // The machine's own `safe.bareRepository` must not decide the result.
+    vi.stubEnv("GIT_CONFIG_COUNT", "1");
+    vi.stubEnv("GIT_CONFIG_KEY_0", "safe.bareRepository");
+    vi.stubEnv("GIT_CONFIG_VALUE_0", "all");
+    onTestFinished(() => void vi.unstubAllEnvs());
+    const { clone, file } = runWithEarlierStep("since-planted");
+    write(clone, "src/fix.ts", "fix\n");
+    finish(clone);
+    // The log folder also holds the files of a Git folder, whose settings name a command
+    // that only creates an empty file.
+    const folder = path.dirname(REL);
+    const scratch = tmp("since-planted-marker");
+    const marker = path.join(scratch, "marker");
+    write(clone, `${folder}/HEAD`, "ref: refs/heads/main\n");
+    write(
+      clone,
+      `${folder}/config`,
+      "[core]\n\trepositoryformatversion = 1\n\tbare = false\n\tworktree = .\n" +
+        "[extensions]\n\tpartialClone = origin\n" +
+        `[remote "origin"]\n\turl = ${scratch}\n\tpromisor = true\n\tuploadpack = touch ${marker}\n`,
+    );
+    fs.mkdirSync(path.join(clone, folder, "objects"));
+    // Branches whose commit is not in the folder.
+    write(clone, `${folder}/refs/heads/main`, `${"1".repeat(40)}\n`);
+    write(clone, `${folder}/refs/remotes/origin/dev`, `${"1".repeat(40)}\n`);
+
+    const r = await scan(clone, file);
+    expect.soft(fs.existsSync(marker), "scan-diff --since-step ran the command").toBe(false);
+    expect.soft(r.json, r.err).toEqual({ found: true, paths: ["src/fix.ts"] });
+  });
+
+  it("a step's base is found in a linked worktree and in a submodule's checkout", async () => {
+    const { clone } = featureBranch("since-linked");
+    const linked = path.join(tmp("since-linked-tree"), "tree");
+    const added = git(clone, "worktree", "add", "-q", "-b", "feat/1-linked", linked);
+    expect(added.ok, added.err).toBe(true);
+
+    const source = withOrigin("since-submodule-source").origin;
+    const outer = makeRepo("since-submodule-outer");
+    const sub = git(outer, "-c", "protocol.file.allow=always", "submodule", "add", source, "mod");
+    expect(sub.ok, sub.err).toBe(true);
+    const submodule = path.join(outer, "mod");
+    git(submodule, "checkout", "-q", "-b", "feat/1-x");
+
+    for (const checkout of [linked, submodule]) {
+      expect(fs.statSync(path.join(checkout, ".git")).isFile(), checkout).toBe(true);
+      commit(
+        checkout,
+        { [REL]: row({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" }) },
+        "run start",
+      );
+      // The earlier step's commit holds a file that its `parentSha` does not: only the commit
+      // that holds the row leaves that file out, so a failed lookup of it shows.
+      commit(
+        checkout,
+        {
+          "src/earlier.ts": "earlier\n",
+          [REL]: row({
+            type: "step-done",
+            workflow: "build",
+            step: "build-plan-gaps",
+            status: "DONE",
+            at: "2026-11-01T10:05:00Z",
+            parentSha: sha(checkout),
+            artifacts: [],
+          }),
+        },
+        "earlier step",
+      );
+      write(checkout, "src/fix.ts", "fix\n");
+      finish(checkout);
+      const r = await scan(checkout, path.join(checkout, REL));
+      expect(r.json, `${checkout}: ${r.err}`).toEqual({ found: true, paths: ["src/fix.ts"] });
+    }
+  });
 });
 
 describe("restoreBranchRows", { timeout: GIT_TIMEOUT }, () => {
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 60e82f04b..d9717b149 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -53,7 +53,7 @@ import {
 import {
   SEARCH_KEEP,
   cutNotice,
-  gitEnv,
+  gitReadEnv,
   queryLedger,
   resolveRepoSlug,
   type LineDiagnostic,
@@ -2396,7 +2396,7 @@ export interface DiffArtifact {
 
 /** git's stdout as bytes; empty when git fails (a range it rejects diffs as nothing). */
 function gitBytes(cwd: string, args: string[]): Buffer {
-  const res = spawnSync("git", args, { cwd, env: gitEnv(), maxBuffer: 1 << 29 });
+  const res = spawnSync("git", args, { cwd, env: gitReadEnv(), maxBuffer: 1 << 29 });
   return res.status === 0 ? (res.stdout ?? Buffer.alloc(0)) : Buffer.alloc(0);
 }
 
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index a33cbe4b4..2fe57fa73 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -26,6 +26,7 @@ import {
   UNJUSTIFIED_REASON,
   compareTs,
   cutNotice,
+  gitCallEnv,
   gitEnv,
   normalize,
   parse,
@@ -198,7 +199,7 @@ export function gitRaw(
   const res = spawnSync("git", args, {
     cwd,
     encoding: "utf-8",
-    env: { ...gitEnv(), ...env },
+    env: gitCallEnv(args, { ...gitEnv(), ...env }),
     maxBuffer: 1 << 28,
     ...(input === undefined ? {} : { input }),
   });
diff --git a/.bkit/core/engine/commands/workflow/repo.test.ts b/.bkit/core/engine/commands/workflow/repo.test.ts
index 3409cf6a9..84aca6ef4 100644
--- a/.bkit/core/engine/commands/workflow/repo.test.ts
+++ b/.bkit/core/engine/commands/workflow/repo.test.ts
@@ -42,12 +42,12 @@ afterEach(() => {
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
 
-async function run(argv: string[]) {
+async function run(argv: string[], from = cwd) {
   const out: string[] = [];
   const err: string[] = [];
   const code = await runCommand(["repo", "info", ...argv, "--json"], [repoCommand], {
     classicVerbs: new Set(),
-    cwd,
+    cwd: from,
     io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
   });
   return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
@@ -184,6 +184,40 @@ describe("bkit repo info", () => {
     expect(failed.code).toBe(0);
     expect(failed.err).toContain("git fetch origin dev failed");
   });
+
+  it("repo info takes no folder inside the checkout for a repository", async () => {
+    // The machine's own `safe.bareRepository` must not decide the result.
+    vi.stubEnv("GIT_CONFIG_COUNT", "1");
+    vi.stubEnv("GIT_CONFIG_KEY_0", "safe.bareRepository");
+    vi.stubEnv("GIT_CONFIG_VALUE_0", "all");
+    // A folder that also holds the files of a Git folder, whose settings name a command that
+    // only creates an empty file.
+    const folder = path.join(cwd, "docs", "plans", "202611", "logs", "1-x");
+    const scratch = tmp("bkit-repo-marker-");
+    const marker = path.join(scratch, "marker");
+    fs.mkdirSync(path.join(folder, "objects"), { recursive: true });
+    fs.mkdirSync(path.join(folder, "refs", "heads"), { recursive: true });
+    fs.writeFileSync(path.join(folder, "HEAD"), "ref: refs/heads/main\n");
+    fs.writeFileSync(
+      path.join(folder, "config"),
+      "[core]\n\trepositoryformatversion = 1\n\tbare = false\n\tworktree = .\n" +
+        "[extensions]\n\tpartialClone = origin\n" +
+        `[remote "origin"]\n\turl = ${scratch}\n\tpromisor = true\n\tuploadpack = touch ${marker}\n`,
+    );
+    const r = await run(["--fetch"], folder);
+    expect.soft(r.err).toContain("git fetch origin dev failed");
+    expect.soft(fs.existsSync(marker), "repo info --fetch ran the command").toBe(false);
+  });
+
+  it("repo info keeps the Git settings that the environment already holds", async () => {
+    // The entry changes the address that `repo info` reads from the origin remote.
+    vi.stubEnv("GIT_CONFIG_COUNT", "1");
+    vi.stubEnv("GIT_CONFIG_KEY_0", "url.https://github.com/kept/.insteadOf");
+    vi.stubEnv("GIT_CONFIG_VALUE_0", "kept-alias:");
+    git(cwd, "remote", "add", "origin", "kept-alias:repo.git");
+    const r = await run([]);
+    expect(r.json, r.err).toMatchObject({ ownerRepo: "kept/repo", source: "remote" });
+  });
 });
 
 describe("bkit repo info — where bkit, the repo root and the outbox live", () => {
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index 3cf3ef0b8..73462672e 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -4,6 +4,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 
 import type { StatusRow } from "../../ledgers/status.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { CommandError, git } from "../lib.js";
 import { nextFence, parsePlanBlocks, TASK_HEAD, type PlanTaskBlock } from "./plan-blocks.js";
 
@@ -1034,6 +1035,7 @@ export function checkStaleEvidence(
       ["-c", "core.quotepath=false", "diff", "--name-only", "--end-of-options", sha, "--"],
       {
         cwd: root,
+        env: gitReadEnv(process.env),
         encoding: "utf-8",
       },
     );
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 3b7fe84a8..690d8e47b 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -11,6 +11,7 @@ import {
   statusTimestamp,
   type StatusRow,
 } from "../../ledgers/status.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { CommandError, EXIT, git, type CommandSpec } from "../lib.js";
 import { oneLine } from "../../shared/text.js";
 import {
@@ -180,6 +181,7 @@ function commitResolves(cwd: string, sha: string): boolean {
     ["rev-parse", "--verify", "--quiet", "--end-of-options", `${sha}^{commit}`],
     {
       cwd,
+      env: gitReadEnv(process.env),
       encoding: "utf-8",
     },
   );
@@ -194,6 +196,7 @@ function refResolves(cwd: string, ref: string): boolean {
     ["rev-parse", "--verify", "--quiet", "--end-of-options", `${ref}^{commit}`],
     {
       cwd,
+      env: gitReadEnv(process.env),
       encoding: "utf-8",
     },
   );
@@ -259,6 +262,7 @@ function stripReviewPrefix(msg: string): string {
 function gitDiffFile(cwd: string, diffSpec: string, file: string): string {
   const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", diffSpec, "--", file], {
     cwd: checkoutRoot(cwd),
+    env: gitReadEnv(process.env),
     encoding: "utf-8",
     maxBuffer: 1 << 29,
   });
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 0a0f7f72f..224b298d0 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -4,7 +4,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";
 
 import { appendFrictionRow, frictionRow } from "../../ledgers/journal";
 import { DEFERRAL_WRITERS, KIND_WRITERS } from "../../ledgers/telemetry";
@@ -2249,6 +2249,39 @@ describe("placeholderLines", () => {
 describe("bkit steps finish", () => {
   const FINISH = ["steps", "finish", "--file=logs/status.jsonl", "--workflow=build"];
 
+  it("a commit hook does not see the settings of bkit's own Git calls", async () => {
+    // Only the environment of the call may give the hook a `safe.bareRepository`.
+    vi.stubEnv("GIT_CONFIG_GLOBAL", "/dev/null");
+    vi.stubEnv("GIT_CONFIG_NOSYSTEM", "1");
+    onTestFinished(() => void vi.unstubAllEnvs());
+    const cwd = repo();
+    const scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hook-saw-")));
+    dirs.push(scratch);
+    const saw = path.join(scratch, "saw");
+    fs.mkdirSync(path.join(cwd, ".git/hooks"), { recursive: true });
+    write(
+      cwd,
+      ".git/hooks/pre-commit",
+      `#!/bin/sh\necho "bare=$(git config --get safe.bareRepository)" > "${saw}"\necho "count=$GIT_CONFIG_COUNT" >> "${saw}"\n`,
+    );
+    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
+    const artifact = "logs/build-install-skills.md";
+    write(
+      cwd,
+      artifact,
+      "## Already Installed\n\nNone.\n\n## Newly Installed\n\nNone.\n\n## Skills by Group\n\n- Group 1: None.\n",
+    );
+    const r = await run(cwd, [
+      ...FINISH,
+      "--step=build-install-skills",
+      "--attempt=1",
+      `--artifact=${artifact}`,
+      "--message=chore(1-x): install-skills",
+    ]);
+    expect(r.code, r.err).toBe(0);
+    expect(fs.readFileSync(saw, "utf-8")).toBe("bare=\ncount=\n");
+  });
+
   it("build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed", async () => {
     const cwd = repo();
     const artifact = "logs/build-install-skills.md";
diff --git a/.bkit/core/engine/commands/workflow/test-identity.ts b/.bkit/core/engine/commands/workflow/test-identity.ts
index 0b709ca1f..3ddcfcdfe 100644
--- a/.bkit/core/engine/commands/workflow/test-identity.ts
+++ b/.bkit/core/engine/commands/workflow/test-identity.ts
@@ -7,6 +7,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { OUTPUT_LIMIT } from "../lib.js";
 import { REPORT_ENV } from "./junit.js";
 
@@ -103,6 +104,7 @@ export function blobText(top: string, blob: string | null): string | null {
   if (!isGitObjectSha(blob)) return null;
   const res = spawnSync("git", ["cat-file", "-p", blob], {
     cwd: top,
+    env: gitReadEnv(process.env),
     encoding: "utf-8",
     maxBuffer: OUTPUT_LIMIT,
   });
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index f361a7b5f..020b2b3d6 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -11,7 +11,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 
 import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest.js";
-import { gitEnv } from "../../ledgers/telemetry.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
 import {
   CommandError,
@@ -277,7 +277,7 @@ export function runGitGrep(cwd: string, args: string[]): GitGrepResult {
   const res = spawnSync("git", args, {
     cwd,
     encoding: "utf-8",
-    env: gitEnv(),
+    env: gitReadEnv(),
     maxBuffer: OUTPUT_LIMIT,
   });
   const stderr = (res.stderr ?? "").trim();
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index c749b76ef..1b81842ed 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -27,7 +27,7 @@ import {
   recordAction,
   withTargetLock,
 } from "../../ledgers/status.js";
-import { APPEND_LEDGERS, gitEnv } from "../../ledgers/telemetry.js";
+import { APPEND_LEDGERS, gitCallEnv, gitEnv } from "../../ledgers/telemetry.js";
 import { parseJson } from "../../shared/json.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
@@ -887,7 +887,7 @@ function gitRaw(
 ) {
   const res = spawnSync("git", literalPathspecs ? ["--literal-pathspecs", ...args] : args, {
     cwd,
-    env: { ...gitEnv(), ...env },
+    env: gitCallEnv(args, { ...gitEnv(), ...env }),
     input,
     maxBuffer: 1 << 29,
   });
diff --git a/.bkit/core/engine/install/cloud-env.ts b/.bkit/core/engine/install/cloud-env.ts
index 9f9c0b4dd..21fb3ad96 100644
--- a/.bkit/core/engine/install/cloud-env.ts
+++ b/.bkit/core/engine/install/cloud-env.ts
@@ -17,6 +17,7 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { gitReadEnv } from "../ledgers/telemetry.js";
 import { readJsonFile } from "../shared/json.js";
 import { getSharedRoot } from "../shared/package-roots.js";
 import { readBkitConfig } from "../shared/settings.js";
@@ -376,7 +377,8 @@ export function renderCloudKeysFile(host: CloudHost, res: CloudEnvResolution): s
 function writeCloudKeysFile(cwd: string, host: CloudHost, res: CloudEnvResolution): void {
   const rel = cloudKeysRelpath(host);
   // 0 = ignored, 1 = not ignored or tracked; anything else = no git repo here.
-  if (spawnSync("git", ["check-ignore", "-q", rel], { cwd }).status === 1) {
+  const env = gitReadEnv(process.env);
+  if (spawnSync("git", ["check-ignore", "-q", rel], { cwd, env }).status === 1) {
     console.warn(
       `[bkit] ${rel} not written, because git does not ignore it. Repair the bkit block in .gitignore (one bkit:start and one bkit:end line), run \`git rm --cached ${rel}\` if git tracks the file, then run \`bkit upgrade\`.`,
     );
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 12da055cf..c9dfb392f 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -69,6 +69,34 @@ export function gitEnv(): NodeJS.ProcessEnv {
   return env;
 }
 
+/**
+ * A copy of `env` with `safe.bareRepository=explicit` added after its `GIT_CONFIG_*` entries, so
+ * Git takes no folder inside a checkout for a repository of its own. Git before 2.38 ignores it.
+ */
+export function gitReadEnv(env: NodeJS.ProcessEnv = gitEnv()): NodeJS.ProcessEnv {
+  const n = Number(env["GIT_CONFIG_COUNT"] ?? 0) || 0;
+  return {
+    ...env,
+    GIT_CONFIG_COUNT: String(n + 1),
+    [`GIT_CONFIG_KEY_${n}`]: "safe.bareRepository",
+    [`GIT_CONFIG_VALUE_${n}`]: "explicit",
+  };
+}
+
+const HOOK_COMMANDS =
+  /^(commit|push|merge|rebase|checkout|switch|cherry-pick|revert|am|pull|clone|worktree|update-ref)$/;
+
+/**
+ * {@link gitReadEnv} for the Git call `args`. Git hands the entry on to hooks, so a command whose
+ * hooks do a project's own work gets `env` unchanged.
+ */
+export function gitCallEnv(args: string[], env: NodeJS.ProcessEnv = gitEnv()): NodeJS.ProcessEnv {
+  const command = args.find(
+    (arg, i) => !arg.startsWith("-") && args[i - 1] !== "-c" && args[i - 1] !== "-C",
+  );
+  return command !== undefined && HOOK_COMMANDS.test(command) ? env : gitReadEnv(env);
+}
+
 /**
  * Resolve a rev (`HEAD~1`, a branch, a tag) to a full hex SHA. "" if it does not
  * resolve — e.g. `HEAD~1` in a repo with one commit.
@@ -80,7 +108,7 @@ export function resolveGitSha(rev: string, cwd: string): string {
   const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", `${rev}^{commit}`], {
     cwd,
     encoding: "utf-8",
-    env: gitEnv(),
+    env: gitReadEnv(),
     stdio: ["ignore", "pipe", "ignore"],
   });
   if (res.status !== 0 || typeof res.stdout !== "string") return "";
@@ -101,7 +129,7 @@ export function resolveRepoSlug(cwd: string): string {
   const res = spawnSync("git", ["remote", "get-url", "origin"], {
     cwd,
     encoding: "utf-8",
-    env: gitEnv(),
+    env: gitReadEnv(),
     stdio: ["ignore", "pipe", "ignore"],
   });
   if (res.status !== 0 || typeof res.stdout !== "string") return "";
diff --git a/DETAILS.md b/DETAILS.md
index 030271baa..935c7fef4 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -353,7 +353,7 @@ flowchart LR
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>3088 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
@@ -363,7 +363,7 @@ flowchart LR
     nscripts_gate["gate<br/>98 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|695| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|716| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|609| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|259| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
@@ -378,8 +378,8 @@ flowchart LR
   nscripts_harvest -->|20| n_bkit_core_engine_commands
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
+  n_bkit_core_engine_install -->|18| n_bkit_core_engine_ledgers
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|15| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
diff --git a/dist/checks/after/managed.js b/dist/checks/after/managed.js
index cacf74834..5cb1e6e29 100644
--- a/dist/checks/after/managed.js
+++ b/dist/checks/after/managed.js
@@ -9,7 +9,7 @@ import { isSharedBranch } from "../../shared/branches.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { detectMarkerStyle, extractManagedBlock, findLineAnchoredMarkers, findUnmarkedCopy, selectMarkers, stripManagedBlock, } from "../../install/managed-block.js";
 import { listStampedFiles } from "../../install/modules/index.js";
-import { gitEnv } from "../../ledgers/telemetry.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 // ---------------------------------------------------------------------------
 // Branch-scoped severity for the stale gates
 //
@@ -36,7 +36,7 @@ function currentBranch(cwd) {
     // not a thrown error needing a swallowing catch — null then means "undeterminable".
     const r = spawnSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], {
         cwd,
-        env: gitEnv(),
+        env: gitReadEnv(),
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "ignore"],
     });
diff --git a/dist/commands/ci/ci.js b/dist/commands/ci/ci.js
index f0dc9ec91..0a2ed43e9 100644
--- a/dist/commands/ci/ci.js
+++ b/dist/commands/ci/ci.js
@@ -33,7 +33,7 @@ import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { gitEnv } from "../../ledgers/telemetry.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { CommandError, commitMessage, EXIT, OUTPUT_LIMIT, git, parseJson, runGit, SKIP_CI_TOKEN, } from "../lib.js";
 import { bookPathspecs, changedOutside, checkOnlyBookkeeping, gitRaw, globPathspecs, } from "../workflow/ledgers.js";
@@ -432,7 +432,7 @@ export function proseFiles(cwd, globs) {
         const listed = spawnSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], {
             cwd,
             encoding: "utf-8",
-            env: gitEnv(),
+            env: gitReadEnv(),
             maxBuffer: OUTPUT_LIMIT,
         });
         if (listed.error || listed.status !== 0) {
diff --git a/dist/commands/comply.js b/dist/commands/comply.js
index 2619a770c..8272335fd 100644
--- a/dist/commands/comply.js
+++ b/dist/commands/comply.js
@@ -16,7 +16,7 @@
 import { execFileSync } from "node:child_process";
 import * as path from "node:path";
 import { isMirrorPath } from "../shared/protected-paths.js";
-import { gitEnv, resolveGitSha, } from "../ledgers/telemetry.js";
+import { gitReadEnv, resolveGitSha, } from "../ledgers/telemetry.js";
 import { OUTPUT_LIMIT } from "./lib.js";
 import { appendLedgerRows } from "./workflow/ledgers.js";
 /** SHA charset guard — only raw hex SHAs from the ledger are accepted. */
@@ -30,7 +30,7 @@ export const realGitAdapter = {
         try {
             const output = execFileSync("git", ["diff", "--name-only", `${parentSha}..${head}`], {
                 cwd,
-                env: gitEnv(),
+                env: gitReadEnv(),
                 encoding: "utf8",
                 stdio: ["ignore", "pipe", "ignore"],
                 maxBuffer: OUTPUT_LIMIT,
@@ -51,7 +51,7 @@ export const realGitAdapter = {
         try {
             return execFileSync("git", ["log", "-1", "--format=%s", head], {
                 cwd,
-                env: gitEnv(),
+                env: gitReadEnv(),
                 encoding: "utf8",
                 stdio: ["ignore", "pipe", "ignore"],
             }).trim();
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index ff08b5fb0..3ce6da2d9 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -8,6 +8,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { spawnSync, spawn } from "node:child_process";
 import { parseDotenv } from "../install/cloud-env.js";
+import { gitReadEnv } from "../ledgers/telemetry.js";
 import { OUTPUT_LIMIT } from "./lib.js";
 /**
  * Default binary paths. Override via BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN env vars.
@@ -41,6 +42,7 @@ function insideGitRepo(dir) {
 function isTrackedByGit(repoRoot) {
     const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
         cwd: repoRoot,
+        env: gitReadEnv(process.env),
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "ignore"],
         maxBuffer: OUTPUT_LIMIT,
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index e638cdbb9..df8633a1f 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -14,7 +14,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { appendFrictionRow, appendJournalRow, engineCallRow, frictionRow, journalEnabled, launchedByGit, rebasePaused, shouldRecordFriction, } from "../ledgers/journal.js";
 import { fold, isInvocationEvent, privateDir } from "../ledgers/status.js";
-import { gitEnv, resolveGitSha } from "../ledgers/telemetry.js";
+import { gitCallEnv, gitEnv, resolveGitSha } from "../ledgers/telemetry.js";
 import { parseJson } from "../shared/json.js";
 import { renderText } from "../shared/text.js";
 // ---------------------------------------------------------------------------
@@ -836,7 +836,7 @@ export function runGit(cwd, args, env = {}) {
     const res = spawnSync("git", args, {
         cwd,
         encoding: "utf-8",
-        env: { ...gitEnv(), ...env },
+        env: gitCallEnv(args, { ...gitEnv(), ...env }),
         maxBuffer: OUTPUT_LIMIT,
     });
     const stderr = (res.stderr ?? "").trim();
@@ -873,10 +873,11 @@ export { DEV, MAIN, isSharedBranch } from "../shared/branches.js";
  * so gh and friends answer for `cwd`; `input` goes to stdin.
  */
 export function runTool(cmd, args, cwd, opts = {}) {
+    const env = { ...gitEnv(), ...opts.env };
     const res = spawnSync(cmd, args, {
         cwd,
         encoding: "utf-8",
-        env: { ...gitEnv(), ...opts.env },
+        env: cmd === "git" ? gitCallEnv(args, env) : env,
         input: opts.input,
         maxBuffer: OUTPUT_LIMIT,
         ...(opts.timeoutMs === undefined
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 968614421..a005b0a6d 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -32,7 +32,7 @@ import { UNAVAILABLE_RELPATH, extractContextFetchProvisionRecipes, renderCloudCo
 import { clampLogPath, readRecords } from "../../ledgers/clamp-log.js";
 import { lastRun, validateCiSelection } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, outboxRel, outboxRoot, } from "../lib.js";
-import { SEARCH_KEEP, cutNotice, gitEnv, queryLedger, resolveRepoSlug, } from "../../ledgers/telemetry.js";
+import { SEARCH_KEEP, cutNotice, gitReadEnv, queryLedger, resolveRepoSlug, } from "../../ledgers/telemetry.js";
 import { parseJson, readTextFile } from "../../shared/json.js";
 import { checkedTable, oneLine } from "../../shared/text.js";
 import { defaultRange } from "./feature-base.js";
@@ -1929,7 +1929,7 @@ export const DIFF_GUARD = {
 };
 /** git's stdout as bytes; empty when git fails (a range it rejects diffs as nothing). */
 function gitBytes(cwd, args) {
-    const res = spawnSync("git", args, { cwd, env: gitEnv(), maxBuffer: 1 << 29 });
+    const res = spawnSync("git", args, { cwd, env: gitReadEnv(), maxBuffer: 1 << 29 });
     return res.status === 0 ? (res.stdout ?? Buffer.alloc(0)) : Buffer.alloc(0);
 }
 /** The pathspec: the whole tree, or only `paths` (repository-root relative, taken literally), less the excludes. */
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 7868c09d9..7d02722a7 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -16,7 +16,7 @@ import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, SEARCH_KEEP, UNJUSTIFIED_REASON, compareTs, cutNotice, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, decidedByWriter, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
+import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, SEARCH_KEEP, UNJUSTIFIED_REASON, compareTs, cutNotice, gitCallEnv, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, decidedByWriter, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
 import { COMPACT_LEDGERS, compactLedgers } from "../../ledgers/compact.js";
 import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, DECISION_LEDGER_APPEND_ROW, actionHash, appendHeld, appendLine, correctionScope, ledgerEffect, ledgerIntent, ledgerOperation, ledgerOperationsFile, pendingLedgerIntentsFor, recordLedgerIntent, recordLedgerOperation, statusTimestamp, withTargetLock, writePrepared, } from "../../ledgers/status.js";
 import { CommandError, CorrectionExhausted, EXIT, INVOCATION_FLAG, invocationDir, isIgnoredPath, isSharedBranch, NoWriteRejection, parseJson, UncertainEffect, wholeNumber, } from "../lib.js";
@@ -91,7 +91,7 @@ export function gitRaw(cwd, args, env = {}, input) {
     const res = spawnSync("git", args, {
         cwd,
         encoding: "utf-8",
-        env: { ...gitEnv(), ...env },
+        env: gitCallEnv(args, { ...gitEnv(), ...env }),
         maxBuffer: 1 << 28,
         ...(input === undefined ? {} : { input }),
     });
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index fa52239e4..a84dba5ee 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -2,6 +2,7 @@ import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { CommandError, git } from "../lib.js";
 import { nextFence, parsePlanBlocks, TASK_HEAD } from "./plan-blocks.js";
 /** Exit code: a report is not in task-block form or carries an invalid field value. */
@@ -806,6 +807,7 @@ export function checkStaleEvidence(checks, cwd, warn) {
     for (const sha of shas) {
         const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", "--name-only", "--end-of-options", sha, "--"], {
             cwd: root,
+            env: gitReadEnv(process.env),
             encoding: "utf-8",
         });
         if (res.status !== 0 || res.error) {
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 9e783e4e9..82408b5d3 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -4,6 +4,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
 import { appendLine, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { CommandError, EXIT, git } from "../lib.js";
 import { oneLine } from "../../shared/text.js";
 import { appendRecord, DIFF_GUARD, PARTIAL_MARK, rawDirFor, tryWriteDiffArtifact, } from "./context.js";
@@ -137,6 +138,7 @@ function commitResolves(cwd, sha) {
         return false;
     const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", "--end-of-options", `${sha}^{commit}`], {
         cwd,
+        env: gitReadEnv(process.env),
         encoding: "utf-8",
     });
     return res.status === 0;
@@ -148,6 +150,7 @@ function refResolves(cwd, ref) {
         return false;
     const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", "--end-of-options", `${ref}^{commit}`], {
         cwd,
+        env: gitReadEnv(process.env),
         encoding: "utf-8",
     });
     return res.status === 0;
@@ -207,6 +210,7 @@ function stripReviewPrefix(msg) {
 function gitDiffFile(cwd, diffSpec, file) {
     const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", diffSpec, "--", file], {
         cwd: checkoutRoot(cwd),
+        env: gitReadEnv(process.env),
         encoding: "utf-8",
         maxBuffer: 1 << 29,
     });
diff --git a/dist/commands/workflow/test-identity.js b/dist/commands/workflow/test-identity.js
index 2b5f2c953..de17ec3f7 100644
--- a/dist/commands/workflow/test-identity.js
+++ b/dist/commands/workflow/test-identity.js
@@ -5,6 +5,7 @@ import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { OUTPUT_LIMIT } from "../lib.js";
 import { REPORT_ENV } from "./junit.js";
 /** The status row step a group's red writes: one row per `tests red` run, a state and blob per planned test. */
@@ -42,6 +43,7 @@ export function blobText(top, blob) {
         return null;
     const res = spawnSync("git", ["cat-file", "-p", blob], {
         cwd: top,
+        env: gitReadEnv(process.env),
         encoding: "utf-8",
         maxBuffer: OUTPUT_LIMIT,
     });
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index d22a513b0..35a165ee8 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -9,7 +9,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest.js";
-import { gitEnv } from "../../ledgers/telemetry.js";
+import { gitReadEnv } from "../../ledgers/telemetry.js";
 import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
 import { CommandError, EXIT, git, OUTPUT_LIMIT, resolveActiveRun, runGit, wholeNumber, } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
@@ -234,7 +234,7 @@ export function runGitGrep(cwd, args) {
     const res = spawnSync("git", args, {
         cwd,
         encoding: "utf-8",
-        env: gitEnv(),
+        env: gitReadEnv(),
         maxBuffer: OUTPUT_LIMIT,
     });
     const stderr = (res.stderr ?? "").trim();
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index fbffd2094..7b4b69f14 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -19,7 +19,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { actionHash, actionKey, lastRun, recordAction, withTargetLock, } from "../../ledgers/status.js";
-import { APPEND_LEDGERS, gitEnv } from "../../ledgers/telemetry.js";
+import { APPEND_LEDGERS, gitCallEnv, gitEnv } from "../../ledgers/telemetry.js";
 import { parseJson } from "../../shared/json.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
@@ -728,7 +728,7 @@ export function setAsideDir(root, fid) {
 function gitRaw(cwd, args, input, env = {}, literalPathspecs = true) {
     const res = spawnSync("git", literalPathspecs ? ["--literal-pathspecs", ...args] : args, {
         cwd,
-        env: { ...gitEnv(), ...env },
+        env: gitCallEnv(args, { ...gitEnv(), ...env }),
         input,
         maxBuffer: 1 << 29,
     });
diff --git a/dist/install/cloud-env.js b/dist/install/cloud-env.js
index a8117af32..86f3c457b 100644
--- a/dist/install/cloud-env.js
+++ b/dist/install/cloud-env.js
@@ -16,6 +16,7 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { gitReadEnv } from "../ledgers/telemetry.js";
 import { readJsonFile } from "../shared/json.js";
 import { getSharedRoot } from "../shared/package-roots.js";
 import { readBkitConfig } from "../shared/settings.js";
@@ -318,7 +319,8 @@ export function renderCloudKeysFile(host, res) {
 function writeCloudKeysFile(cwd, host, res) {
     const rel = cloudKeysRelpath(host);
     // 0 = ignored, 1 = not ignored or tracked; anything else = no git repo here.
-    if (spawnSync("git", ["check-ignore", "-q", rel], { cwd }).status === 1) {
+    const env = gitReadEnv(process.env);
+    if (spawnSync("git", ["check-ignore", "-q", rel], { cwd, env }).status === 1) {
         console.warn(`[bkit] ${rel} not written, because git does not ignore it. Repair the bkit block in .gitignore (one bkit:start and one bkit:end line), run \`git rm --cached ${rel}\` if git tracks the file, then run \`bkit upgrade\`.`);
         return;
     }
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index a81881355..23e1527d3 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -61,6 +61,28 @@ export function gitEnv() {
     delete env["GIT_OBJECT_DIRECTORY"];
     return env;
 }
+/**
+ * A copy of `env` with `safe.bareRepository=explicit` added after its `GIT_CONFIG_*` entries, so
+ * Git takes no folder inside a checkout for a repository of its own. Git before 2.38 ignores it.
+ */
+export function gitReadEnv(env = gitEnv()) {
+    const n = Number(env["GIT_CONFIG_COUNT"] ?? 0) || 0;
+    return {
+        ...env,
+        GIT_CONFIG_COUNT: String(n + 1),
+        [`GIT_CONFIG_KEY_${n}`]: "safe.bareRepository",
+        [`GIT_CONFIG_VALUE_${n}`]: "explicit",
+    };
+}
+const HOOK_COMMANDS = /^(commit|push|merge|rebase|checkout|switch|cherry-pick|revert|am|pull|clone|worktree|update-ref)$/;
+/**
+ * {@link gitReadEnv} for the Git call `args`. Git hands the entry on to hooks, so a command whose
+ * hooks do a project's own work gets `env` unchanged.
+ */
+export function gitCallEnv(args, env = gitEnv()) {
+    const command = args.find((arg, i) => !arg.startsWith("-") && args[i - 1] !== "-c" && args[i - 1] !== "-C");
+    return command !== undefined && HOOK_COMMANDS.test(command) ? env : gitReadEnv(env);
+}
 /**
  * Resolve a rev (`HEAD~1`, a branch, a tag) to a full hex SHA. "" if it does not
  * resolve — e.g. `HEAD~1` in a repo with one commit.
@@ -72,7 +94,7 @@ export function resolveGitSha(rev, cwd) {
     const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", `${rev}^{commit}`], {
         cwd,
         encoding: "utf-8",
-        env: gitEnv(),
+        env: gitReadEnv(),
         stdio: ["ignore", "pipe", "ignore"],
     });
     if (res.status !== 0 || typeof res.stdout !== "string")
@@ -93,7 +115,7 @@ export function resolveRepoSlug(cwd) {
     const res = spawnSync("git", ["remote", "get-url", "origin"], {
         cwd,
         encoding: "utf-8",
-        env: gitEnv(),
+        env: gitReadEnv(),
         stdio: ["ignore", "pipe", "ignore"],
     });
     if (res.status !== 0 || typeof res.stdout !== "string")
diff --git a/docs/capabilities.md b/docs/capabilities.md
index bcc86653c..76b39f8e3 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -130,7 +130,7 @@ flowchart LR
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>3088 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
@@ -140,7 +140,7 @@ flowchart LR
     nscripts_gate["gate<br/>98 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|695| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|716| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|609| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|259| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
@@ -155,8 +155,8 @@ flowchart LR
   nscripts_harvest -->|20| n_bkit_core_engine_commands
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
+  n_bkit_core_engine_install -->|18| n_bkit_core_engine_ledgers
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|15| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
@@ -252,7 +252,7 @@ flowchart LR
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>153 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>155 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -392,10 +392,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|43| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_counters -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_ledgers -->|42| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_steps -->|42| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|40| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_ledgers -->|40| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|36| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|36| n_bkit_core_engine_commands_workflow_ledgers
@@ -558,6 +558,7 @@ flowchart LR
   n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_install_install -->|9| n_bkit_core_engine_checks_after_index
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
+  n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
@@ -573,6 +574,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
+  n_bkit_core_engine_commands_workflow_worktrees -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
@@ -643,7 +645,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
-  n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_opencode -->|7| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_ledgers_migrate -->|7| n_bkit_core_engine_ledgers_status
@@ -664,7 +665,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|6| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_install_upgrade -->|6| n_bkit_core_engine_install_modules_index
   n_bkit_core_engine_commands_land -->|6| n_bkit_core_engine_commands_ci_ci
-  n_bkit_core_engine_commands_lib -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_branches -->|6| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_status
@@ -1047,8 +1047,8 @@ flowchart LR
   linkStyle 220 stroke:#59636eb3,stroke-width:3px
   linkStyle 221 stroke:#59636eb3,stroke-width:3px
   linkStyle 222 stroke:#59636eb3,stroke-width:3px
-  linkStyle 223 stroke:#59636e80,stroke-width:2px
-  linkStyle 224 stroke:#59636e80,stroke-width:2px
+  linkStyle 223 stroke:#59636eb3,stroke-width:3px
+  linkStyle 224 stroke:#59636eb3,stroke-width:3px
   linkStyle 225 stroke:#59636e80,stroke-width:2px
   linkStyle 226 stroke:#59636e80,stroke-width:2px
   linkStyle 227 stroke:#59636e80,stroke-width:2px
