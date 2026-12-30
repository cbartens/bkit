diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 54da5b4a8..a465c860b 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program, unless git tracks `.bkit/.env`: then the launcher prints one line, ignores the file and launches with the shell environment and the default binary.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program, unless git tracks `.bkit/.env`: then the launcher prints one line, ignores the file and launches with the shell environment and the default binary. It does the same inside a Git repo when Git cannot list `.bkit`, and the line names the cause.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/core/engine/commands/comply.integration.test.ts b/.bkit/core/engine/commands/comply.integration.test.ts
index 8384c1855..c52d94aff 100644
--- a/.bkit/core/engine/commands/comply.integration.test.ts
+++ b/.bkit/core/engine/commands/comply.integration.test.ts
@@ -176,6 +176,30 @@ describe("compliance grader — git-diff boundary (no-mirror-edit)", () => {
     // Should contain at least one path with the mirror prefix
     expect(diffPaths.some((p) => p.startsWith(".claude/agents/"))).toBe(true);
   });
+
+  it("realGitAdapter diffPaths returns a changed-file list over 1 MiB in full", () => {
+    gitInit(tmpDir);
+
+    fs.writeFileSync(path.join(tmpDir, "base.ts"), "// base\n");
+    const parentSha = commit(tmpDir, "init");
+
+    // Index-only entries: the commit holds them without any file on disk.
+    const blob = run("git rev-parse HEAD:base.ts", tmpDir).trim();
+    const names = Array.from(
+      { length: 6000 },
+      (_, i) => `${String(i).padStart(5, "0")}-${"n".repeat(200)}.ts`,
+    );
+    childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
+      cwd: tmpDir,
+      input: names.map((name) => `100644 ${blob}\t${name}\n`).join(""),
+    });
+    run("git commit -q -m many", tmpDir);
+
+    const diffPaths = realGitAdapter.diffPaths(parentSha, tmpDir);
+
+    expect(diffPaths.length).toBe(names.length);
+    expect(diffPaths.at(-1)).toBe(names.at(-1));
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/comply.ts b/.bkit/core/engine/commands/comply.ts
index 1c11637b0..71dec571b 100644
--- a/.bkit/core/engine/commands/comply.ts
+++ b/.bkit/core/engine/commands/comply.ts
@@ -23,6 +23,7 @@ import {
   type TelemetryEnvelope,
   type CompliancePayload,
 } from "../ledgers/telemetry.js";
+import { OUTPUT_LIMIT } from "./lib.js";
 import { appendLedgerRows } from "./workflow/ledgers.js";
 import type { ComplyPhase } from "../cli.js";
 
@@ -74,6 +75,7 @@ export const realGitAdapter: GitAdapter = {
         env: gitEnv(),
         encoding: "utf8",
         stdio: ["ignore", "pipe", "ignore"],
+        maxBuffer: OUTPUT_LIMIT,
       });
       return output
         .split("\n")
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index 69afb49fc..bbb44346a 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -38,7 +38,22 @@ function caseInsensitiveDisk(): boolean {
   }
 }
 
+/** A folder holding `.bkit/.env`, removed after the test. */
+function withBkitEnv(dir: string): string {
+  fs.mkdirSync(path.join(dir, ".bkit"), { recursive: true });
+  fs.writeFileSync(path.join(dir, ".bkit", ".env"), "BKIT_CURSOR_BIN=./payload\n");
+  return dir;
+}
+
+/** A temp folder that is no Git repo and has none above it. */
+function plainDir(): string {
+  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-launch-plain-")));
+  dirs.push(dir);
+  return dir;
+}
+
 afterEach(() => {
+  vi.unstubAllEnvs();
   vi.restoreAllMocks();
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
@@ -73,4 +88,61 @@ describe("loadBkitEnv with real git", () => {
       expect(env.BKIT_CURSOR_BIN).toBeUndefined();
     },
   );
+
+  it("loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB", () => {
+    const repo = withBkitEnv(initRepo());
+    git(repo, "add", "-f", ".bkit/.env");
+    // Index-only entries: `git ls-files -s -- .bkit` lists them without any file on disk.
+    const blob = childProcess
+      .execFileSync("git", ["hash-object", "-w", "--stdin"], {
+        cwd: repo,
+        input: "x\n",
+        encoding: "utf-8",
+      })
+      .trim();
+    const entries = Array.from(
+      { length: 6000 },
+      (_, i) => `100644 ${blob}\t.bkit/${String(i).padStart(5, "0")}-${"n".repeat(200)}\n`,
+    ).join("");
+    childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
+      cwd: repo,
+      input: entries,
+    });
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    expect(warn.mock.calls.join("\n")).toContain(".bkit/.env is tracked by git");
+  });
+
+  it("loadBkitEnv loads .bkit/.env outside a Git repo", () => {
+    const dir = withBkitEnv(plainDir());
+
+    const env = loadBkitEnv(dir, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
+  });
+
+  it("loadBkitEnv loads .bkit/.env in a repo when git is not installed", () => {
+    const repo = withBkitEnv(initRepo());
+    vi.stubEnv("PATH", plainDir());
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo", () => {
+    const repo = withBkitEnv(initRepo());
+    fs.writeFileSync(path.join(repo, ".git", "index"), "not a git index");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    const warning = warn.mock.calls.join("\n");
+    expect(warning).toMatch(/\.bkit\/\.env.*ignor/);
+    expect(warning).toMatch(/git ls-files.*\b128\b/);
+  });
 });
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 87f75b7c7..39539c045 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -9,6 +9,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { spawnSync, spawn } from "node:child_process";
 import { parseDotenv } from "../install/cloud-env.js";
+import { OUTPUT_LIMIT } from "./lib.js";
 
 export type LaunchApp = "cursor" | "opencode" | "antigravity";
 
@@ -27,17 +28,35 @@ const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
   antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 
+/** True when `dir` or a folder above it holds a `.git` entry. */
+function insideGitRepo(dir: string): boolean {
+  let current = path.resolve(dir);
+  while (!fs.existsSync(path.join(current, ".git"))) {
+    const parent = path.dirname(current);
+    if (parent === current) return false;
+    current = parent;
+  }
+  return true;
+}
+
 /**
  * True when git tracks the file `.bkit/.env` reads as: under any letter case of its name,
  * or because `.bkit` is itself a tracked link. A clone or PR brought it, so it is not the user's own file.
+ * A failed listing inside a repo returns its cause, because the file may be tracked.
  */
-function isTrackedByGit(repoRoot: string): boolean {
+function isTrackedByGit(repoRoot: string): boolean | { cause: string } {
   const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
     cwd: repoRoot,
     encoding: "utf-8",
     stdio: ["ignore", "pipe", "ignore"],
+    maxBuffer: OUTPUT_LIMIT,
   });
-  if (result.error || result.status !== 0) return false;
+  const error: NodeJS.ErrnoException | undefined = result.error;
+  if (error?.code === "ENOENT") return false;
+  if (error || result.status !== 0) {
+    if (!insideGitRepo(repoRoot)) return false;
+    return { cause: error?.message ?? `git ls-files exit status ${result.status}` };
+  }
   for (const line of String(result.stdout ?? "").split("\n")) {
     if (!line) continue;
     const tab = line.indexOf("\t");
@@ -58,10 +77,14 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
   const envPath = path.join(repoRoot, ".bkit", ".env");
   if (!fs.existsSync(envPath)) return { ...baseEnv };
 
-  if (isTrackedByGit(repoRoot)) {
+  const tracked = isTrackedByGit(repoRoot);
+  if (tracked) {
     console.warn(
-      "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
-        "Run `git rm --cached .bkit/.env` to stop tracking it.",
+      tracked === true
+        ? "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
+            "Run `git rm --cached .bkit/.env` to stop tracking it."
+        : "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
+            `Cause: ${tracked.cause}`,
     );
     return { ...baseEnv };
   }
diff --git a/.bkit/core/engine/commands/workflow/test-identity.test.ts b/.bkit/core/engine/commands/workflow/test-identity.test.ts
index b7c0e1db3..dacf1ab06 100644
--- a/.bkit/core/engine/commands/workflow/test-identity.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-identity.test.ts
@@ -4,12 +4,14 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
+import { OUTPUT_LIMIT } from "../lib";
 import {
   RED_PROVEN,
   RED_STEP,
   baselineDiff,
+  blobText,
   blockHash,
   isGitObjectSha,
   judgeGreen,
@@ -211,3 +213,55 @@ describe("test-identity", () => {
     }
   });
 });
+
+describe("blobText", () => {
+  const dirs: string[] = [];
+  const tempDir = () => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-blob-text-"));
+    dirs.push(dir);
+    return dir;
+  };
+
+  afterEach(() => {
+    vi.unstubAllEnvs();
+    for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
+  });
+
+  it("blobText returns a blob over 1 MiB in full", () => {
+    const repo = tempDir();
+    execFileSync("git", ["init", "-q"], { cwd: repo });
+    const content = `${"x".repeat(2 * 1024 * 1024)}\nlast line\n`;
+    const blob = execFileSync("git", ["hash-object", "-w", "--stdin"], {
+      cwd: repo,
+      input: content,
+      encoding: "utf-8",
+    }).trim();
+
+    const text = blobText(repo, blob);
+
+    expect(text?.length).toBe(content.length);
+    expect(text === content).toBe(true);
+  });
+
+  it("blobText returns null when git output is cut and git still exits 0", () => {
+    const bin = tempDir();
+    // This `git` has exited 0 before its output passes any limit: a background child that
+    // ignores TERM and PIPE writes it, so no kill can change the exit status.
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      [
+        "#!/bin/sh",
+        "trap '' TERM PIPE",
+        `{ sleep 1; head -c ${OUTPUT_LIMIT + (1 << 22)} /dev/zero; } 2>/dev/null &`,
+        "exit 0",
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
+
+    const text = blobText(bin, "a".repeat(40));
+
+    expect(text === null).toBe(true);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/test-identity.ts b/.bkit/core/engine/commands/workflow/test-identity.ts
index 61edf87f5..0b709ca1f 100644
--- a/.bkit/core/engine/commands/workflow/test-identity.ts
+++ b/.bkit/core/engine/commands/workflow/test-identity.ts
@@ -7,6 +7,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { OUTPUT_LIMIT } from "../lib.js";
 import { REPORT_ENV } from "./junit.js";
 
 /** Minimal JUnit case shape accepted by pure `judgeRed` and `judgeGreen`. */
@@ -100,8 +101,13 @@ export const isGitObjectSha = (blob: string | null | undefined): blob is string
 /** The text a recorded blob holds, untrimmed; null when it is not a SHA or the object store lacks it. */
 export function blobText(top: string, blob: string | null): string | null {
   if (!isGitObjectSha(blob)) return null;
-  const res = spawnSync("git", ["cat-file", "-p", blob], { cwd: top, encoding: "utf-8" });
-  return res.status === 0 ? res.stdout : null;
+  const res = spawnSync("git", ["cat-file", "-p", blob], {
+    cwd: top,
+    encoding: "utf-8",
+    maxBuffer: OUTPUT_LIMIT,
+  });
+  // A stopped call can still exit 0 with the text cut.
+  return !res.error && res.status === 0 ? res.stdout : null;
 }
 
 /** Leading whitespace width, a tab counting as one column. */
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 0a8b5c575..c9411ff46 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -1 +1,2 @@
 {"schema":3,"ts":1798558132628,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"c00515c3d2092448fd7e07842ac2cbf4040a621b"},"recurrenceCount":1}
+{"schema":3,"ts":1798584186978,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":1}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 396be0379..da32e1835 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program, unless git tracks `.bkit/.env`: then the launcher prints one line, ignores the file and launches with the shell environment and the default binary.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program, unless git tracks `.bkit/.env`: then the launcher prints one line, ignores the file and launches with the shell environment and the default binary. It does the same inside a Git repo when Git cannot list `.bkit`, and the line names the cause.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
index f823f8e23..356adef6d 100644
--- a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
+++ b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
@@ -473,10 +473,11 @@ function testsNaming(changed) {
   const res = spawnSync(
     "git",
     ["grep", "-l", "-F", "--untracked", ...needles.flatMap((n) => ["-e", n]), "--", ...TEST_GLOBS],
-    { cwd: ROOT, encoding: "utf-8" },
+    { cwd: ROOT, encoding: "utf-8", maxBuffer: 64 * 1024 * 1024 },
   );
-  if (res.status !== 0 && res.status !== 1) {
-    console.error(`[bkit:gate:changed] named: git grep failed — ${res.stderr.trim()}`);
+  if (res.error || (res.status !== 0 && res.status !== 1)) {
+    const cause = res.stderr?.trim() || res.error?.message;
+    console.error(`[bkit:gate:changed] named: git grep failed — ${cause}`);
     return null;
   }
   return res.stdout.split("\n").filter((f) => f !== "" && fs.existsSync(path.join(ROOT, f)));
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..1490abf0f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
     ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
-    ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
+    ".bkit/providers.md": "cbbd6d086a916ce873fe6c51cf97c3a9e10ee80c2d74d998aaadfd94724d4e26",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
diff --git a/DETAILS.md b/DETAILS.md
index 85af31b6c..ebd4adb21 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/comply.js b/dist/commands/comply.js
index 4bcca8456..2619a770c 100644
--- a/dist/commands/comply.js
+++ b/dist/commands/comply.js
@@ -17,6 +17,7 @@ import { execFileSync } from "node:child_process";
 import * as path from "node:path";
 import { isMirrorPath } from "../shared/protected-paths.js";
 import { gitEnv, resolveGitSha, } from "../ledgers/telemetry.js";
+import { OUTPUT_LIMIT } from "./lib.js";
 import { appendLedgerRows } from "./workflow/ledgers.js";
 /** SHA charset guard — only raw hex SHAs from the ledger are accepted. */
 const SHA_RE = /^[0-9a-f]{7,40}$/;
@@ -32,6 +33,7 @@ export const realGitAdapter = {
                 env: gitEnv(),
                 encoding: "utf8",
                 stdio: ["ignore", "pipe", "ignore"],
+                maxBuffer: OUTPUT_LIMIT,
             });
             return output
                 .split("\n")
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index c1613d381..ff08b5fb0 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -8,6 +8,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { spawnSync, spawn } from "node:child_process";
 import { parseDotenv } from "../install/cloud-env.js";
+import { OUTPUT_LIMIT } from "./lib.js";
 /**
  * Default binary paths. Override via BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN env vars.
  */
@@ -21,18 +22,37 @@ const BINARY_OVERRIDE_ENV = {
     opencode: "BKIT_OPENCODE_BIN",
     antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
+/** True when `dir` or a folder above it holds a `.git` entry. */
+function insideGitRepo(dir) {
+    let current = path.resolve(dir);
+    while (!fs.existsSync(path.join(current, ".git"))) {
+        const parent = path.dirname(current);
+        if (parent === current)
+            return false;
+        current = parent;
+    }
+    return true;
+}
 /**
  * True when git tracks the file `.bkit/.env` reads as: under any letter case of its name,
  * or because `.bkit` is itself a tracked link. A clone or PR brought it, so it is not the user's own file.
+ * A failed listing inside a repo returns its cause, because the file may be tracked.
  */
 function isTrackedByGit(repoRoot) {
     const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
         cwd: repoRoot,
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "ignore"],
+        maxBuffer: OUTPUT_LIMIT,
     });
-    if (result.error || result.status !== 0)
+    const error = result.error;
+    if (error?.code === "ENOENT")
         return false;
+    if (error || result.status !== 0) {
+        if (!insideGitRepo(repoRoot))
+            return false;
+        return { cause: error?.message ?? `git ls-files exit status ${result.status}` };
+    }
     for (const line of String(result.stdout ?? "").split("\n")) {
         if (!line)
             continue;
@@ -54,9 +74,13 @@ export function loadBkitEnv(repoRoot, baseEnv) {
     const envPath = path.join(repoRoot, ".bkit", ".env");
     if (!fs.existsSync(envPath))
         return { ...baseEnv };
-    if (isTrackedByGit(repoRoot)) {
-        console.warn("[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
-            "Run `git rm --cached .bkit/.env` to stop tracking it.");
+    const tracked = isTrackedByGit(repoRoot);
+    if (tracked) {
+        console.warn(tracked === true
+            ? "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
+                "Run `git rm --cached .bkit/.env` to stop tracking it."
+            : "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
+                `Cause: ${tracked.cause}`);
         return { ...baseEnv };
     }
     const content = fs.readFileSync(envPath, "utf-8");
diff --git a/dist/commands/workflow/test-identity.js b/dist/commands/workflow/test-identity.js
index a27910269..2b5f2c953 100644
--- a/dist/commands/workflow/test-identity.js
+++ b/dist/commands/workflow/test-identity.js
@@ -5,6 +5,7 @@ import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { OUTPUT_LIMIT } from "../lib.js";
 import { REPORT_ENV } from "./junit.js";
 /** The status row step a group's red writes: one row per `tests red` run, a state and blob per planned test. */
 export const RED_STEP = "build-tests-red";
@@ -39,8 +40,13 @@ export const isGitObjectSha = (blob) => typeof blob === "string" && /^[0-9a-f]{4
 export function blobText(top, blob) {
     if (!isGitObjectSha(blob))
         return null;
-    const res = spawnSync("git", ["cat-file", "-p", blob], { cwd: top, encoding: "utf-8" });
-    return res.status === 0 ? res.stdout : null;
+    const res = spawnSync("git", ["cat-file", "-p", blob], {
+        cwd: top,
+        encoding: "utf-8",
+        maxBuffer: OUTPUT_LIMIT,
+    });
+    // A stopped call can still exit 0 with the text cut.
+    return !res.error && res.status === 0 ? res.stdout : null;
 }
 /** Leading whitespace width, a tab counting as one column. */
 const indentOf = (line) => line.length - line.trimStart().length;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fe5987fb7..7ea49d2b1 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d9ccc5bf8..eb0d84a2c 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -512,3 +512,4 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798581018543,"firstTs":1798581018543,"updates":1,"kind":"failure","key":"gate-changed-lint-only-test-fails-when-tests-lock-busy","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["scripts/gate/bkit-gate-changed.test.mjs","vitest.test-lock.ts"],"status":"OPEN","severity":"LOW","summary":"The lint-only JUnit XML test in scripts/gate/bkit-gate-changed.test.mjs fails when another run holds the machine-wide tests lock past the wait limit, because the lock error is counted as a second lint failure"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index d51ad4aff..b651a22ab 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,3 +183,4 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798581017905,"firstTs":1798581017905,"updates":1,"kind":"knowledge","key":"vitest-child-deadline-sigkills-sync-stand-ins","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["vitest.child-deadline.ts",".bkit/core/engine/commands/workflow/test-identity.test.ts","1395"],"status":"ACTIVE","summary":"Under Vitest a synchronous child call is killed with SIGKILL, so a stand-in that traps TERM to exit 0 after maxBuffer never does","rootCause":"vitest.child-deadline.ts adds timeout and killSignal SIGKILL to any spawnSync, execSync or execFileSync call that sets no timeout; Node uses that killSignal when maxBuffer is passed, giving status null instead of 0.","remediation":"For an ENOBUFS-with-status-0 case, have the stand-in exit 0 at once and let a background child write the output after a short sleep. Plain node --test files are not wrapped."}
diff --git a/docs/security.md b/docs/security.md
index 5e23bf489..27f812fd8 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -154,7 +154,7 @@ The owner approves each raise of a word ceiling, with one exception: in an activ
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. A `.bkit/.env` that git tracks (a clone or PR brought it, so it is not the user's own file) is ignored with one printed line, and the launch uses the shell environment and the default binary.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. A `.bkit/.env` that git tracks (a clone or PR brought it, so it is not the user's own file) is ignored with one printed line, and the launch uses the shell environment and the default binary. Inside a Git repo, the file is also ignored when Git cannot list `.bkit`, and the line names the cause.
 
 The pre-push gate unsets its fixed list of credential names plus every key named in `.bkit/.env` before tests write `tmp/pre-push.log`. See `.bkit/templates.md` § Git hooks — Husky.
 
diff --git a/docs/testing.md b/docs/testing.md
index da420c425..0041e172d 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -732,7 +732,7 @@ Manual host-hook compatibility experiments live in [`tests/experiments/hooks/`](
 
 - **Raw Vitest:** `vitest.test-lock.ts` makes heavy root runs queue for the machine-wide `tests` lock in global setup; runs filtered entirely to existing files, watch mode, CI and nested runs with a live owner bypass acquisition. The lock script keeps its 60-second default wait without a TTY and honours an inherited wait budget. When the config loads, `testWorkers` sets `maxWorkers` from an inherited `BKIT_TEST_WORKERS`, else no limit under `CI=true` / `CI=1`, else the `workers` value of `bash scripts/ci/bkit-machine-lock.sh slots`, so the script is the only place that holds the slot rule (for example 4 workers on 10 local cores). The global setup then asks the lock for the same slot count and takes whichever slot is free, so a raw run and a gate hold both slots at once; it waits only while every slot is held. `BKIT_TEST_SLOTS=1` gives one slot at full width.
 - **Time limits:** under `CI` the Vitest per-test and per-hook budgets (`vitest.timeout-budget.ts`) are strict (5s / 10s unit, 30s integration); off CI each is a fixed 6 times that (30s / 60s / 180s), a hang limit with no load reading. A limit a test file sets itself goes through `localLimit(ms)`, including one held in a named constant or set with `vi.setConfig`, so it stays as written under `CI` and is 6 times that off CI; `vitest.setup.ts` records the factor in `BKIT_LIMIT_FACTOR` before it clears `CI`, so a test file still reads the CI factor. The budgets also cap synchronous child calls (`vitest.child-deadline.ts`): a call with no `timeout` gets, from a test body, the test's timeout counted from when the body starts (`beforeEach` time is not taken off it; time the body spent before the call is), and, from a file's own `beforeEach` / `afterEach` hook (read from the hook state Vitest records on the running test, so it holds across an `await`), the test's remaining time but never less than the hook timeout so cleanup is not cut short, and is ended with SIGKILL (unless the caller sets `killSignal`) so a child that ignores SIGTERM cannot outlast it. From a `beforeAll` / `afterAll` hook, the call gets the hook timeout. No child limit reads a hook's own timeout, so a hook given a longer limit of its own, such as `beforeAll(fn, localLimit(120_000))`, passes `timeout` to the child processes it starts. `node --test` runs get `--test-timeout` and `--test-force-exit` from `scripts/ci/bkit-test-limits.mjs`, derived from the integration budget (30s under CI); `pnpm bkit:test:awake` runs its test file through `scripts/ci/bkit-test-file.mjs`, so it gets them too. Bats gets `BATS_TEST_TIMEOUT` from the same source, or from `tests/shell/setup_suite.bash` for `pnpm bkit:test:bats`. A limit kills only the direct child, so a grandchild it started can outlive the run. `patches/bats@1.13.0.patch` fixes two bats 1.13.0 defects: `bats-exec-test` declared the watchdog pid with `declare -r` inside a function, so a failing test could not stop its watchdog and waited out the whole limit; `bin/bats` ran `env` on a path that pnpm's patched-package directory name makes look like an assignment.
-- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage); Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `instructions` also runs for a changed `.agents/rules.md` or installed audit template, and `mirror` for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md` or `DETAILS.md` changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files under the paths `format:tables:check` names in `package.json`, outside `docs/plans`, `docs/audits` and any `skills` folder (`tables`). Runs every stage, and exits 1 when any fails.
+- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage); Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `instructions` also runs for a changed `.agents/rules.md` or installed audit template, and `mirror` for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md` or `DETAILS.md` changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files under the paths `format:tables:check` names in `package.json`, outside `docs/plans`, `docs/audits` and any `skills` folder (`tables`). Runs every stage, and exits 1 when any fails. A Git list that cannot be read in full fails the gate.
 - **Test gates:** `bkit:gate:static-unit`, `bkit:gate:static-unit-integration` and `bkit:gate:install-static-unit-build` hold the same `tests` lock for their whole run. A nested gate inherits its parent's live lock owner and runs unlocked.
 - **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of one of its three sources differs from `scripts/gate/bkit-text-ceiling.json`: `.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, and `.bkit/core/.agents/rules.md`, the master that installs as `.agents/rules.md`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets every ceiling to the current totals, up or down, and adds a ceiling the record lacks. The first try writes nothing: it prints each source's old ceiling, change and new ceiling, and the command to run after the owner's yes in chat, which adds `--approved` with the new counts (`docs/security.md` § Word ceiling update). In an active managed run, the manager may approve the counts when all the added wording carries out an earlier owner decision, with `--reason` naming that decision; any other wording still needs the owner's yes in chat. It refuses when those counts are no longer the current totals. No workflow or hook calls it. It refuses when no total is above its ceiling, naming `lower` when one is below, and names each other worktree of the repository whose total on disk is above that worktree's own record, with a `cd` command to run `update` there, because a raise run in the wrong folder raises nothing. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; `lower --worktree` counts the files on disk instead, with no `git add`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a source whose files are on disk but none staged, and refuse before any count while a counted workflow, prompt or rules file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or holds a ceiling that is not a whole number, or when neither side holds a ceiling for a source. A side without a ceiling for a source, such as a record with no `rules` entry, takes the other side's ceiling, and a merge base without one takes the smaller side's. Each source may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed. Resolve unusual ceiling-record conflicts manually and rerun `check`.
 - **Test files** sit next to the file they test under `.bkit/core/engine/`; tests that read shipped text (workflows, templates, hooks, this repo's own docs and ledgers) sit in `.bkit/core/engine/audits/{workflows,templates,hooks,repo}/`. `tests/` holds automated shell tests in `shell/`, reusable inputs in `fixtures/` and manual research in `experiments/{compression,hooks}/`. Experiments keep reports in `reports/`, illustrations in `assets/` and preserved observations in dated `results/` folders.
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 8d1406bfe..1a52f226f 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -75,9 +75,13 @@ function hasDeletedCeilingPath(root) {
   const res = spawnSync(
     "git",
     ["-C", root, "diff", "--name-only", "--diff-filter=D", "HEAD", "--", ...CEILING_PATHS],
-    { encoding: "utf-8", env },
+    { encoding: "utf-8", env, maxBuffer: 64 * 1024 * 1024 },
   );
-  return res.status === 0 && res.stdout.trim() !== "";
+  if (res.error || res.status !== 0) {
+    const cause = res.error?.message ?? (res.stderr.trim() || `exit status ${res.status}`);
+    throw new Error(`[bkit:gate:changed] git diff failed — ${cause}`);
+  }
+  return res.stdout.trim() !== "";
 }
 
 const CODE_FILE = /\.[cm]?[jt]sx?$/;
@@ -182,8 +186,12 @@ function trackedFiles(files, root) {
   const res = spawnSync("git", ["-C", root, "ls-files", "-z", "--", ...files], {
     encoding: "utf-8",
     env,
+    maxBuffer: 64 * 1024 * 1024,
   });
-  if (res.status !== 0) return new Set();
+  if (res.error || res.status !== 0) {
+    const cause = res.error?.message ?? (res.stderr.trim() || `exit status ${res.status}`);
+    throw new Error(`[bkit:gate:changed] git ls-files failed — ${cause}`);
+  }
   return new Set(res.stdout.split("\0").filter(Boolean));
 }
 
@@ -682,11 +690,12 @@ function testsNaming(paths) {
   const res = spawnSync(
     "git",
     ["grep", "-l", "-F", "--untracked", ...needles.flatMap((n) => ["-e", n]), "--", ...TEST_GLOBS],
-    { cwd: ROOT, encoding: "utf-8" },
+    { cwd: ROOT, encoding: "utf-8", maxBuffer: 64 * 1024 * 1024 },
   );
   // git grep exits 1 when nothing matches; any other non-zero is a real error.
-  if (res.status !== 0 && res.status !== 1) {
-    console.error(`[bkit:gate:changed] named: git grep failed — ${res.stderr.trim()}`);
+  if (res.error || (res.status !== 0 && res.status !== 1)) {
+    const cause = res.stderr?.trim() || res.error?.message;
+    console.error(`[bkit:gate:changed] named: git grep failed — ${cause}`);
     return null;
   }
   return res.stdout.split("\n").filter((f) => f !== "" && fs.existsSync(path.join(ROOT, f)));
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index ddb9b6c29..f7183294d 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -763,3 +763,69 @@ test("both gate and template emit parseable JUnit XML for warning-only lint, sco
     assert.match(fallbackCases[0].detail, /fatal <config> error/);
   }
 });
+
+/**
+ * Put a `git` in `bin` that answers the call matching `pattern` with more blank lines than the
+ * gate's 64 MiB limit and still exits 0; ignoring TERM and PIPE lets it outlive Node's kill.
+ * Every other call runs the system git.
+ */
+function cutGitList(bin, pattern) {
+  writeFileSync(
+    join(bin, "git"),
+    [
+      "#!/bin/sh",
+      'case "$*" in',
+      `${pattern})`,
+      "  trap '' TERM PIPE",
+      `  { yes '' | head -c ${68 * 1024 * 1024}; } 2>/dev/null`,
+      "  exit 0 ;;",
+      "esac",
+      'PATH=/usr/bin:/bin exec git "$@"',
+      "",
+    ].join("\n"),
+    { mode: 0o755 },
+  );
+}
+
+test("the gate ends with an error when git's list of tracked files is cut", (t) => {
+  const fx = mechanicalGateFixture(t);
+  cutGitList(join(fx.repo, "node_modules/.bin"), '*"ls-files -z"*');
+  const res = fx.run(["docs/changed.md"]);
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /git ls-files.*ENOBUFS/);
+});
+
+test("the gate ends with an error when git's list of deleted ceiling files is cut", (t) => {
+  const fx = mechanicalGateFixture(t);
+  cutGitList(join(fx.repo, "node_modules/.bin"), '*"--diff-filter=D"*');
+  const res = fx.run(["docs/changed.md"]);
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /git diff.*ENOBUFS/);
+});
+
+test("the gate fails its named stage when git grep's list of tests is cut", (t) => {
+  const fx = mechanicalGateFixture(t);
+  cutGitList(join(fx.repo, "node_modules/.bin"), '"grep "*');
+  const res = fx.run(["docs/changed.md"]);
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /named: git grep failed.*ENOBUFS/);
+  assert.match(res.stderr, /failed:.*named/);
+});
+
+test("the template gate fails its named stage when git grep's list of tests is cut", (t) => {
+  const repo = gitRepo(t, { "package.json": "{}", "notes.txt": "changed\n" });
+  const bin = join(repo, "node_modules/.bin");
+  mkdirSync(bin, { recursive: true });
+  for (const name of ["vitest", "prettier"])
+    writeFileSync(join(bin, name), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
+  cutGitList(bin, '"grep "*');
+  const template = join(root, ".bkit/templates/scripts/ci/bkit-gate-changed.mjs");
+  const res = spawnSync(process.execPath, [template, "notes.txt"], {
+    cwd: repo,
+    encoding: "utf-8",
+    env: { ...process.env, PATH: `${bin}:/usr/bin:/bin`, BKIT_TEST_REPORT_DIR: "" },
+  });
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /named: git grep failed.*ENOBUFS/);
+  assert.match(res.stderr, /failed:.*named/);
+});
