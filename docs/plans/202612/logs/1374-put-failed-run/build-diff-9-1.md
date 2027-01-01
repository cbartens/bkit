diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index 1c888fd46..668ccb13e 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -574,6 +574,34 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
     expect(ignoredWith(repo)).toContain("tracked by git");
   });
 
+  it("the listing for the shell starts no configured command", () => {
+    // The machine's own `safe.bareRepository` must not decide the result.
+    vi.stubEnv("GIT_CONFIG_COUNT", "1");
+    vi.stubEnv("GIT_CONFIG_KEY_0", "safe.bareRepository");
+    vi.stubEnv("GIT_CONFIG_VALUE_0", "all");
+    const repo = withBkitEnv(initRepo());
+    fs.writeFileSync(path.join(repo, "readme"), "x\n");
+    git(repo, "add", "-f", "readme");
+    const gitDir = path.join(repo, ".git");
+    for (const entry of fs.readdirSync(gitDir)) {
+      fs.renameSync(path.join(gitDir, entry), path.join(repo, entry));
+    }
+    fs.rmdirSync(gitDir);
+    git(repo, "config", "-f", "config", "core.worktree", ".");
+    // The command only creates one empty file.
+    const scratch = plainDir();
+    const marker = path.join(scratch, "marker");
+    const command = path.join(scratch, "command");
+    fs.writeFileSync(command, `#!/bin/sh\n: > '${marker}'\n`, { mode: 0o755 });
+    git(repo, "config", "-f", "config", "core.fsmonitor", command);
+    fs.rmSync(marker, { force: true });
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(fs.existsSync(marker), "loadBkitEnv ran the command").toBe(false);
+    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
+  });
+
   /** A main checkout with one empty commit, and a worktree of it made before anything else. */
   function mainWithWorktree(
     main = initRepo(),
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 26c7bf2ac..49d237a70 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -95,7 +95,10 @@ function findTracked(root: string, files: string[], forShell = false): false | T
   // One pattern per depth: git lists every entry as deep as each file, and the disk compares them.
   const globs = files.map((file) => `:(glob)${file.split(path.sep).fill("*").join("/")}`);
   const result = forShell
-    ? spawnGit(root, ["ls-files", "-z", "--", ":(icase).bkit"])
+    ? spawnGit(root, ["-c", "core.fsmonitor=false", "ls-files", "-z", "--", ":(icase).bkit"], {
+        ...process.env,
+        GIT_NO_LAZY_FETCH: "1",
+      })
     : runGit(root, ["ls-files", "-z", "--", ...globs]);
   const error: NodeJS.ErrnoException | undefined = result.error;
   if (error?.code === "ENOENT") return false;
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 4f8a56289..1a99a7b33 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -828,7 +828,7 @@ function resolvesInside(top: string, file: string): boolean {
     const real = path.join(fs.realpathSync(path.dirname(file)), path.basename(file));
     if (real !== realTop && !real.startsWith(realTop + path.sep)) return false;
     const owner = git(path.dirname(real), ["rev-parse", "--show-toplevel"]);
-    return owner === null || fs.realpathSync(owner) === realTop;
+    return owner !== null && fs.realpathSync(owner) === realTop;
   } catch {
     return false;
   }
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index ace89d188..84b2353b3 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2731,6 +2731,53 @@ describe("bkit status invocation", () => {
     expect(fs.readFileSync(statusFile, "utf-8")).toBe(after);
   });
 
+  /** Issues a build invocation for the run's status log, in the log folder as it is. */
+  const issueBuild = async (root: string) => {
+    const r = await run(
+      ["status", "invocation", "--workflow=build", "--step=build-branch-sync", `--file=${REL}`],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    return { id: String(r.json.invocation), receipt: String(r.json.receipt) };
+  };
+
+  /** Adds a Git folder's files to the log folder, with that folder as its own work tree. */
+  const addGitFolder = (root: string) => {
+    const folder = path.dirname(path.join(root, REL));
+    fs.writeFileSync(path.join(folder, "HEAD"), "ref: refs/heads/main\n");
+    // Git reads `worktree` only next to the format version.
+    fs.writeFileSync(
+      path.join(folder, "config"),
+      "[core]\n\trepositoryformatversion = 0\n\tbare = false\n\tworktree = .\n",
+    );
+    fs.mkdirSync(path.join(folder, "objects"));
+    fs.mkdirSync(path.join(folder, "refs"));
+  };
+
+  it("refuses an invocation whose log folder is a Git folder with its own work tree", async () => {
+    const root = runRepo();
+    const { id } = await issueBuild(root);
+    // The normal log folder passes the same check.
+    expect(resolveInvocation(root, id, {})).toMatchObject({ id });
+    addGitFolder(root);
+
+    expect(() => resolveInvocation(root, id, {})).toThrow("resolves outside this checkout");
+  });
+
+  it("rebuilds no receipt from a log folder that is a Git folder with its own work tree", async () => {
+    const root = runRepo();
+    const { id, receipt } = await issueBuild(root);
+    // The normal log folder passes the same check: the receipt is rebuilt.
+    fs.rmSync(receipt);
+    expect(resolveInvocation(root, id, {})).toMatchObject({ id });
+    expect(fs.existsSync(receipt)).toBe(true);
+    fs.rmSync(receipt);
+    addGitFolder(root);
+
+    expect(() => resolveInvocation(root, id, {})).toThrow("not issued in this repository");
+    expect(fs.existsSync(receipt)).toBe(false);
+  });
+
   it("binds group and attempt and registers setup, remediation and ship steps", async () => {
     const root = runRepo([
       started("build", "2026-11-09T10:00:00Z"),
diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index 12cd6dd0a..893879ebe 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -959,6 +959,29 @@ describe("cloud docs — the parts every host shares", () => {
     fs.closeSync(reader);
   });
 
+  it("the keys file is not written in a folder that is its own Git folder and does not ignore it", () => {
+    const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env;
+    const inTmp = { cwd: tmpDir, env };
+    expect(spawnSync("git", ["init", "-q"], inTmp).status).toBe(0);
+    const gitDir = path.join(tmpDir, ".git");
+    for (const entry of fs.readdirSync(gitDir)) {
+      fs.renameSync(path.join(gitDir, entry), path.join(tmpDir, entry));
+    }
+    fs.rmdirSync(gitDir);
+    const config = ["config", "-f", "config", "core.worktree", "."];
+    expect(spawnSync("git", config, inTmp).status).toBe(0);
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    write(".envrc", "dotenv_if_exists .bkit/.env");
+    write(".bkit/.env", "BKIT_GH_TOKEN=ghp_known_secret");
+
+    rendered(CLAUDE_CLOUD_RELPATH, writeClaudeCloudDoc);
+
+    expect(fs.existsSync(path.join(tmpDir, cloudKeysRelpath("claude")))).toBe(false);
+    expect(warn.mock.calls.flat().join("\n")).toContain(cloudKeysRelpath("claude"));
+    expect(warn.mock.calls.flat().join("\n")).not.toContain("ghp_known_secret");
+    warn.mockRestore();
+  });
+
   it.each(docs)("%s: no keys file where git would pick it up", (host, rel, render) => {
     const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env;
     expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir, env }).status).toBe(0);
diff --git a/.bkit/core/engine/install/cloud-env.ts b/.bkit/core/engine/install/cloud-env.ts
index 21fb3ad96..261e36fcc 100644
--- a/.bkit/core/engine/install/cloud-env.ts
+++ b/.bkit/core/engine/install/cloud-env.ts
@@ -17,7 +17,6 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { gitReadEnv } from "../ledgers/telemetry.js";
 import { readJsonFile } from "../shared/json.js";
 import { getSharedRoot } from "../shared/package-roots.js";
 import { readBkitConfig } from "../shared/settings.js";
@@ -377,8 +376,9 @@ export function renderCloudKeysFile(host: CloudHost, res: CloudEnvResolution): s
 function writeCloudKeysFile(cwd: string, host: CloudHost, res: CloudEnvResolution): void {
   const rel = cloudKeysRelpath(host);
   // 0 = ignored, 1 = not ignored or tracked; anything else = no git repo here.
-  const env = gitReadEnv(process.env);
-  if (spawnSync("git", ["check-ignore", "-q", rel], { cwd, env }).status === 1) {
+  const env = { ...process.env, GIT_NO_LAZY_FETCH: "1" };
+  const args = ["-c", "core.fsmonitor=false", "check-ignore", "-q", rel];
+  if (spawnSync("git", args, { cwd, env }).status === 1) {
     console.warn(
       `[bkit] ${rel} not written, because git does not ignore it. Repair the bkit block in .gitignore (one bkit:start and one bkit:end line), run \`git rm --cached ${rel}\` if git tracks the file, then run \`bkit upgrade\`.`,
     );
diff --git a/DETAILS.md b/DETAILS.md
index 214943802..4820122bc 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -378,8 +378,8 @@ flowchart LR
   nscripts_harvest -->|20| n_bkit_core_engine_commands
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
-  n_bkit_core_engine_install -->|18| n_bkit_core_engine_ledgers
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|15| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 5205aa78b..21f9d58f6 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -85,7 +85,10 @@ function findTracked(root, files, forShell = false) {
     // One pattern per depth: git lists every entry as deep as each file, and the disk compares them.
     const globs = files.map((file) => `:(glob)${file.split(path.sep).fill("*").join("/")}`);
     const result = forShell
-        ? spawnGit(root, ["ls-files", "-z", "--", ":(icase).bkit"])
+        ? spawnGit(root, ["-c", "core.fsmonitor=false", "ls-files", "-z", "--", ":(icase).bkit"], {
+            ...process.env,
+            GIT_NO_LAZY_FETCH: "1",
+        })
         : runGit(root, ["ls-files", "-z", "--", ...globs]);
     const error = result.error;
     if (error?.code === "ENOENT")
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 5eebd0523..c6c3b0f9a 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -594,7 +594,7 @@ function resolvesInside(top, file) {
         if (real !== realTop && !real.startsWith(realTop + path.sep))
             return false;
         const owner = git(path.dirname(real), ["rev-parse", "--show-toplevel"]);
-        return owner === null || fs.realpathSync(owner) === realTop;
+        return owner !== null && fs.realpathSync(owner) === realTop;
     }
     catch {
         return false;
diff --git a/dist/install/cloud-env.js b/dist/install/cloud-env.js
index 86f3c457b..c882501c4 100644
--- a/dist/install/cloud-env.js
+++ b/dist/install/cloud-env.js
@@ -16,7 +16,6 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { gitReadEnv } from "../ledgers/telemetry.js";
 import { readJsonFile } from "../shared/json.js";
 import { getSharedRoot } from "../shared/package-roots.js";
 import { readBkitConfig } from "../shared/settings.js";
@@ -319,8 +318,9 @@ export function renderCloudKeysFile(host, res) {
 function writeCloudKeysFile(cwd, host, res) {
     const rel = cloudKeysRelpath(host);
     // 0 = ignored, 1 = not ignored or tracked; anything else = no git repo here.
-    const env = gitReadEnv(process.env);
-    if (spawnSync("git", ["check-ignore", "-q", rel], { cwd, env }).status === 1) {
+    const env = { ...process.env, GIT_NO_LAZY_FETCH: "1" };
+    const args = ["-c", "core.fsmonitor=false", "check-ignore", "-q", rel];
+    if (spawnSync("git", args, { cwd, env }).status === 1) {
         console.warn(`[bkit] ${rel} not written, because git does not ignore it. Repair the bkit block in .gitignore (one bkit:start and one bkit:end line), run \`git rm --cached ${rel}\` if git tracks the file, then run \`bkit upgrade\`.`);
         return;
     }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 91d815d4b..b34d4fd6a 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -155,8 +155,8 @@ flowchart LR
   nscripts_harvest -->|20| n_bkit_core_engine_commands
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
-  n_bkit_core_engine_install -->|18| n_bkit_core_engine_ledgers
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|15| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
