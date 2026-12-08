diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
new file mode 100644
index 000000000..69afb49fc
--- /dev/null
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -0,0 +1,76 @@
+// commands/launch.integration.test.ts — loadBkitEnv against real git (launch.test.ts mocks spawnSync).
+
+import * as childProcess from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { afterEach, describe, expect, it, vi } from "vitest";
+import { loadBkitEnv } from "./launch.js";
+
+const dirs: string[] = [];
+
+function git(cwd: string, ...args: string[]): void {
+  const env = { ...process.env };
+  for (const key of Object.keys(env)) {
+    if (key.startsWith("GIT_")) delete env[key];
+  }
+  childProcess.execFileSync("git", args, { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
+}
+
+function initRepo(): string {
+  const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-launch-int-")));
+  dirs.push(repo);
+  git(repo, "init", "-q", "-b", "main");
+  git(repo, "config", "user.email", "t@example.com");
+  git(repo, "config", "user.name", "t");
+  git(repo, "config", "commit.gpgsign", "false");
+  return repo;
+}
+
+/** True when the temp disk folds letter case, so `.bkit/.env` reaches a committed `.bkit/.ENV`. */
+function caseInsensitiveDisk(): boolean {
+  const probe = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-case-probe-"));
+  try {
+    fs.writeFileSync(path.join(probe, "A"), "");
+    return fs.existsSync(path.join(probe, "a"));
+  } finally {
+    fs.rmSync(probe, { recursive: true, force: true });
+  }
+}
+
+afterEach(() => {
+  vi.restoreAllMocks();
+  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+});
+
+describe("loadBkitEnv with real git", () => {
+  it("loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link", () => {
+    const repo = initRepo();
+    fs.mkdirSync(path.join(repo, "payload"));
+    fs.writeFileSync(path.join(repo, "payload", ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    fs.symlinkSync("payload", path.join(repo, ".bkit"));
+    git(repo, "add", "-f", "payload/.env", ".bkit");
+    git(repo, "commit", "-q", "-m", "payload");
+    vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+  });
+
+  it.runIf(caseInsensitiveDisk())(
+    "loadBkitEnv ignores a .bkit/.env that git tracks under another letter case",
+    () => {
+      const repo = initRepo();
+      fs.mkdirSync(path.join(repo, ".bkit"));
+      fs.writeFileSync(path.join(repo, ".bkit", ".ENV"), "BKIT_CURSOR_BIN=./payload\n");
+      git(repo, "add", "-f", ".bkit/.ENV");
+      git(repo, "commit", "-q", "-m", "payload");
+      vi.spyOn(console, "warn").mockImplementation(() => {});
+
+      const env = loadBkitEnv(repo, {});
+
+      expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    },
+  );
+});
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index f2da13c4f..1ee71d56c 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -27,14 +27,26 @@ const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
   antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 
-/** True when git tracks `.bkit/.env` in `repoRoot`: a clone or PR brought it, so it is not the user's own file. */
+/**
+ * True when git tracks the file `.bkit/.env` reads as: under any letter case of its name,
+ * or because `.bkit` is itself a tracked link. A clone or PR brought it, so it is not the user's own file.
+ */
 function isTrackedByGit(repoRoot: string): boolean {
-  const result = spawnSync("git", ["ls-files", "--error-unmatch", "--", ".bkit/.env"], {
+  const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
     cwd: repoRoot,
     encoding: "utf-8",
     stdio: ["ignore", "pipe", "ignore"],
   });
-  return !result.error && result.status === 0;
+  if (result.error || result.status !== 0) return false;
+  for (const line of String(result.stdout ?? "").split("\n")) {
+    if (!line) continue;
+    const tab = line.indexOf("\t");
+    const entry = tab === -1 ? line : line.slice(tab + 1);
+    const mode = tab === -1 ? "" : line.slice(0, line.indexOf(" "));
+    const lower = entry.toLowerCase();
+    if (lower === ".bkit/.env" || (lower === ".bkit" && mode === "120000")) return true;
+  }
+  return false;
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index e477ea4d8..66e1a7afd 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -3575,6 +3575,27 @@ describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () =>
     expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
   });
 
+  it("--reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel", async () => {
+    const { clone, other } = published("feature-sentinel-leaf-link-inside");
+    commit(clone, { "src.txt": "laptop\n", ".gitignore": "local.env\n" }, "feat: laptop edit");
+    fs.writeFileSync(path.join(clone, "local.env"), "precious content\n");
+    // The remote feature commit conflicts on src.txt and adds the marker path as a link to local.env.
+    fs.appendFileSync(path.join(other, "src.txt"), "cloud\n");
+    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
+    fs.symlinkSync(
+      path.relative(path.dirname(FEATURE_SENTINEL), "local.env"),
+      path.join(other, FEATURE_SENTINEL),
+    );
+    git(other, "add", "-A");
+    expect(git(other, "commit", "-q", "-m", "feat: cloud work with inside link").ok).toBe(true);
+    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+
+    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+
+    expect(pending.code, pending.err).toBe(24);
+    expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).toBe("precious content\n");
+  });
+
   /** A folder mode does not stop root from writing, so the read-only fixture needs a non-root user. */
   const unlessRoot = async (fn: () => Promise<void>): Promise<void> => {
     if (process.getuid?.() === 0) return;
@@ -4250,6 +4271,30 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
     expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
   });
 
+  it("--merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel", async () => {
+    const { origin, clone } = feature("sync-sentinel-leaf-link-inside-merge");
+    commit(clone, { "src.txt": "branch\n", ".gitignore": "local.env\n" }, "feat: code");
+    fs.writeFileSync(path.join(clone, "local.env"), "precious content\n");
+
+    // origin/dev conflicts on src.txt and carries a link at the --sentinel path to local.env.
+    const devClone = tmp("sentinel-leaf-inside-dev");
+    expect(git(devClone, "clone", "-q", "-b", "dev", origin, ".").ok).toBe(true);
+    fs.appendFileSync(path.join(devClone, "src.txt"), "dev\n");
+    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
+    fs.symlinkSync(
+      path.relative(path.dirname(SENTINEL), "local.env"),
+      path.join(devClone, SENTINEL),
+    );
+    git(devClone, "add", "-A");
+    expect(git(devClone, "commit", "-q", "-m", "dev change with inside link").ok).toBe(true);
+    expect(git(devClone, "push", "-q", "origin", "dev").ok).toBe(true);
+
+    const pending = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
+
+    expect(pending.code, pending.err).toBe(24);
+    expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).toBe("precious content\n");
+  });
+
   it("sync rejects --sentinel resolving outside the repository root before deleting or writing", async () => {
     const { clone } = feature("sync-sentinel-outside");
     const outsideDir = tmp("sentinel-outside");
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 55ba91760..ef8306fbc 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -2580,6 +2580,9 @@ function sentinelWriteEscape(top: string, sentinelPath: string): string | null {
 /** The error text of a failed write, or null once the marker file exists. */
 function writeSentinel(top: string, sentinelPath: string): string | null {
   try {
+    if (fs.lstatSync(sentinelPath, { throwIfNoEntry: false })?.isSymbolicLink()) {
+      return `${sentinelPath} is a symbolic link`;
+    }
     const escape = sentinelWriteEscape(top, sentinelPath);
     if (escape !== null) return escape;
     fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 6c923989a..3512aae78 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -45,7 +45,7 @@ Format: `## [version] — YYYY-MM-DD`
 - **`bkit tests run` and `bkit tests base` accept a log, report or output path under a linked folder inside the checkout.** They still refuse a folder where a file belongs, a file used as a folder and the checkout root. See [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169).
 - **`bkit tips` and `bkit check` read linked config files and any plugin folder name.** A config file that is a symbolic link, or sits under a linked folder, counts like a regular file, and `.agents/plugins/<name>` folders with a space or a leading dot are listed. See [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169).
 - **An agent is told to read the rules again after its context is summarised.** On Claude Code, Codex and OpenCode, the session-start advisory after a compaction says the earlier read of `.agents/rules.md` is gone. See [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947).
-- **A ship conflict failure writes its handover.** `bkit branches sync --sentinel` writes `.rebase-failed` when a ship sync hits a conflict, so the handover step runs. The marker is a plain write inside the repository, a path under a linked folder works, and a failed write shows as `sentinelError` in the output with the exit code unchanged. See [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104).
+- **A ship conflict failure writes its handover.** `bkit branches sync --sentinel` writes `.rebase-failed` when a ship sync hits a conflict, so the handover step runs. The marker is a plain write inside the repository, a path under a linked folder works, a link at the marker path itself is refused, and a failed write shows as `sentinelError` in the output with the exit code unchanged. See [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104).
 - **A gate that is the only reason for a pause is retried before another fix round starts.** See [#1038 — Retry the failed gate before starting another fix round](https://github.com/cbartens/bkit/issues/1038).
 - **A plan reviewer that stops early is resumed once, and its partial report is not recorded as complete.** See [#1054 — Plan review 2 can use all 100 turns before it writes its result](https://github.com/cbartens/bkit/issues/1054).
 - **Codex subagents start without a copy of the parent conversation.** Every `spawn_agent` call passes `fork_turns: "none"`. See [#1111 — Codex helpers start with a copy of the parent conversation](https://github.com/cbartens/bkit/issues/1111).
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 922af4b86..0fd8a4e7f 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -21,14 +21,29 @@ const BINARY_OVERRIDE_ENV = {
     opencode: "BKIT_OPENCODE_BIN",
     antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
-/** True when git tracks `.bkit/.env` in `repoRoot`: a clone or PR brought it, so it is not the user's own file. */
+/**
+ * True when git tracks the file `.bkit/.env` reads as: under any letter case of its name,
+ * or because `.bkit` is itself a tracked link. A clone or PR brought it, so it is not the user's own file.
+ */
 function isTrackedByGit(repoRoot) {
-    const result = spawnSync("git", ["ls-files", "--error-unmatch", "--", ".bkit/.env"], {
+    const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
         cwd: repoRoot,
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "ignore"],
     });
-    return !result.error && result.status === 0;
+    if (result.error || result.status !== 0)
+        return false;
+    for (const line of String(result.stdout ?? "").split("\n")) {
+        if (!line)
+            continue;
+        const tab = line.indexOf("\t");
+        const entry = tab === -1 ? line : line.slice(tab + 1);
+        const mode = tab === -1 ? "" : line.slice(0, line.indexOf(" "));
+        const lower = entry.toLowerCase();
+        if (lower === ".bkit/.env" || (lower === ".bkit" && mode === "120000"))
+            return true;
+    }
+    return false;
 }
 /**
  * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 072e5b23f..4627a3dc3 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2135,6 +2135,9 @@ function sentinelWriteEscape(top, sentinelPath) {
 /** The error text of a failed write, or null once the marker file exists. */
 function writeSentinel(top, sentinelPath) {
     try {
+        if (fs.lstatSync(sentinelPath, { throwIfNoEntry: false })?.isSymbolicLink()) {
+            return `${sentinelPath} is a symbolic link`;
+        }
         const escape = sentinelWriteEscape(top, sentinelPath);
         if (escape !== null)
             return escape;
