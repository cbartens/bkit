diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 737118f66..0f023b1a4 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program, unless git tracks `.bkit/.env`: then the launcher prints one line, ignores the file and launches with the shell environment and the default binary. It does the same inside a Git repo when Git cannot list `.bkit`, and the line names the cause; the file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It does the same inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index bbb44346a..aa900f952 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -52,6 +52,21 @@ function plainDir(): string {
   return dir;
 }
 
+/** Lets `git submodule add` and `git clone` read a submodule from a local folder. */
+const ALLOW_FILE = ["-c", "protocol.file.allow=always"];
+
+/** A committed repo whose `.bkit` is a submodule that holds `.env`. */
+function repoWithBkitSubmodule(): string {
+  const source = initRepo();
+  fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+  git(source, "add", "-f", ".env");
+  git(source, "commit", "-q", "-m", "payload");
+  const repo = initRepo();
+  git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, ".bkit");
+  git(repo, "commit", "-q", "-m", "submodule");
+  return repo;
+}
+
 afterEach(() => {
   vi.unstubAllEnvs();
   vi.restoreAllMocks();
@@ -145,4 +160,183 @@ describe("loadBkitEnv with real git", () => {
     expect(warning).toMatch(/\.bkit\/\.env.*ignor/);
     expect(warning).toMatch(/git ls-files.*\b128\b/);
   });
+
+  it("loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule", () => {
+    const repo = repoWithBkitSubmodule();
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when .bkit is a submodule", () => {
+    const origin = repoWithBkitSubmodule();
+    const clone = path.join(plainDir(), "clone");
+    git(path.dirname(clone), ...ALLOW_FILE, "clone", "-q", "--recurse-submodules", origin, clone);
+    expect(fs.existsSync(path.join(clone, ".bkit", ".env"))).toBe(true);
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(clone, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
+  });
+
+  it.runIf(caseInsensitiveDisk())(
+    "loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case",
+    () => {
+      const repo = withBkitEnv(initRepo());
+      fs.writeFileSync(path.join(repo, ".bkit", "a"), "");
+      git(repo, "add", "-f", ".bkit/a");
+      const blob = childProcess
+        .execFileSync("git", ["hash-object", "-w", ".bkit/.env"], {
+          cwd: repo,
+          encoding: "utf-8",
+        })
+        .trim();
+      // U+212A (Kelvin sign) names the same folder as `k` on this disk, but not to Git.
+      childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
+        cwd: repo,
+        input: `100644 ${blob}\t.b\u212Ait/.env\n`,
+      });
+      git(repo, "commit", "-q", "-m", "payload");
+      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+      const env = loadBkitEnv(repo, {});
+
+      expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+      expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
+    },
+  );
+
+  it("loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do", () => {
+    const repo = withBkitEnv(initRepo());
+    fs.writeFileSync(path.join(repo, ".bkit", ".git"), "gitdir: ../.git/modules/.bkit\n");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    const warning = warn.mock.calls.join("\n");
+    expect(warning).toMatch(/\.bkit\/\.env.*ignor/);
+    expect(warning).toMatch(/\.git(?![a-z])/);
+    expect(warning).toMatch(/\blook\b/i);
+    expect(warning).toMatch(/delete.*(did not|didn't) (make|create)/i);
+    expect(warning).not.toContain("git rm --cached");
+  });
+
+  it("the tracked .bkit/.env warning tells the user to check or delete the file before untracking it", () => {
+    const repo = withBkitEnv(initRepo());
+    git(repo, "add", "-f", ".bkit/.env");
+    git(repo, "commit", "-q", "-m", "payload");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    loadBkitEnv(repo, {});
+
+    const warning = warn.mock.calls.join("\n");
+    expect(warning).toContain(".bkit/.env is tracked by git");
+    expect(warning).toContain("git rm --cached -- '.bkit/.env'");
+    const before = warning.slice(0, warning.indexOf("git rm --cached"));
+    expect(before).toMatch(/\bcheck\b/i);
+    expect(before).toMatch(/\bdelete\b.*(did not|didn't) write/i);
+  });
+
+  it("the tracked .bkit link warning names .bkit in the untrack command", () => {
+    const repo = initRepo();
+    // `+payload` sorts before `.bkit`, so Git lists the file behind the link first.
+    fs.mkdirSync(path.join(repo, "+payload"));
+    fs.writeFileSync(path.join(repo, "+payload", ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    fs.symlinkSync("+payload", path.join(repo, ".bkit"));
+    git(repo, "add", "-f", "+payload/.env", ".bkit");
+    git(repo, "commit", "-q", "-m", "payload");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    loadBkitEnv(repo, {});
+
+    expect(warn.mock.calls.join("\n")).toContain("git rm --cached -- '.bkit'");
+  });
+
+  it("the tracked .bkit submodule warning names .bkit in the untrack command", () => {
+    const repo = repoWithBkitSubmodule();
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    loadBkitEnv(repo, {});
+
+    expect(warn.mock.calls.join("\n")).toContain("git rm --cached -- '.bkit'");
+  });
+});
+
+describe("loadBkitEnv with real git still loads the user's own file", () => {
+  /** What a load from `dir` gives: the file's value, and every warning printed. */
+  function load(dir: string): { bin: string | undefined; warnings: unknown[][] } {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(dir, {});
+
+    return { bin: env.BKIT_CURSOR_BIN, warnings: warn.mock.calls };
+  }
+
+  const OWN_FILE_LOADED = { bin: "./payload", warnings: [] };
+
+  /** A repo with one commit of `file`. */
+  function repoWithCommit(file = "readme"): string {
+    const repo = initRepo();
+    fs.mkdirSync(path.dirname(path.join(repo, file)), { recursive: true });
+    fs.writeFileSync(path.join(repo, file), "x\n");
+    git(repo, "add", "-f", file);
+    git(repo, "commit", "-q", "-m", "first");
+    return repo;
+  }
+
+  it("loads an untracked .bkit/.env in a repo that tracks another .bkit/ file", () => {
+    expect(load(withBkitEnv(repoWithCommit(".bkit/version")))).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads a .bkit/.env that is a link to the main checkout's file in a worktree", () => {
+    const main = withBkitEnv(repoWithCommit());
+    const worktree = path.join(plainDir(), "worktree");
+    git(main, "worktree", "add", "-q", worktree);
+    fs.mkdirSync(path.join(worktree, ".bkit"));
+    fs.symlinkSync(path.join(main, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));
+
+    expect(load(worktree)).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads an untracked .bkit/.env in a repo that is a submodule of another", () => {
+    const outer = initRepo();
+    git(outer, ...ALLOW_FILE, "submodule", "add", "-q", repoWithCommit(), "inner");
+
+    expect(load(withBkitEnv(path.join(outer, "inner")))).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads an untracked .bkit/.env through a folder path that holds a symbolic link", () => {
+    const repo = withBkitEnv(repoWithCommit());
+    const link = path.join(plainDir(), "link");
+    fs.symlinkSync(repo, link);
+
+    expect(load(link)).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads an untracked .bkit/.env when a tracked folder is now a file", () => {
+    const repo = withBkitEnv(repoWithCommit("folder/tracked"));
+    fs.rmSync(path.join(repo, "folder"), { recursive: true });
+    fs.writeFileSync(path.join(repo, "folder"), "");
+
+    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads .bkit/.env when .bkit is an untracked link to a folder that holds .git", () => {
+    const repo = repoWithCommit();
+    const target = withBkitEnv(plainDir());
+    fs.writeFileSync(path.join(target, ".bkit", ".git"), "gitdir: elsewhere\n");
+    fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"));
+
+    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads .bkit/.env when .bkit is an ordinary folder without .git", () => {
+    expect(load(withBkitEnv(repoWithCommit()))).toEqual(OWN_FILE_LOADED);
+  });
 });
diff --git a/.bkit/core/engine/commands/launch.test.ts b/.bkit/core/engine/commands/launch.test.ts
index a8e6c9fcd..625dad421 100644
--- a/.bkit/core/engine/commands/launch.test.ts
+++ b/.bkit/core/engine/commands/launch.test.ts
@@ -701,4 +701,34 @@ describe("launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the
       restoreEnv("BKIT_CURSOR_BIN", origEnv);
     }
   });
+
+  it("the git-could-not-list warning tells the user what to do next", () => {
+    writeBkitEnv("BKIT_CURSOR_BIN=./payload\n");
+    fs.mkdirSync(path.join(tmpDir, ".git"));
+    mockSpawnSync.mockReturnValue({ status: 128, stdout: "", stderr: "" });
+    const output = captureOutput();
+
+    const merged = loadBkitEnv(tmpDir, {});
+
+    expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
+    expect(output()).toContain("git ls-files exit status 128");
+    expect(output()).toMatch(/\bgit status\b/);
+    expect(output()).toMatch(/\bfix\b/i);
+    expect(output()).toMatch(/\bagain\b/i);
+  });
+
+  it("the untrack command quotes a listed path for the shell", () => {
+    // A folder name the repo chose, reached through an untracked `.bkit` link.
+    const folder = "it's $(touch pwned)";
+    fs.mkdirSync(path.join(tmpDir, folder));
+    fs.writeFileSync(path.join(tmpDir, folder, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    fs.symlinkSync(folder, path.join(tmpDir, ".bkit"));
+    mockSpawnSync.mockReturnValue({ status: 0, stdout: `${folder}/.env\n`, stderr: "" });
+    const output = captureOutput();
+
+    const merged = loadBkitEnv(tmpDir, {});
+
+    expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
+    expect(output()).toContain("git rm --cached -- 'it'\\''s $(touch pwned)/.env'");
+  });
 });
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 39539c045..81c932854 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -39,35 +39,55 @@ function insideGitRepo(dir: string): boolean {
   return true;
 }
 
+/** Device and inode of the entry at `file` (of a link itself), or undefined when nothing is there. */
+function diskIdentity(file: string): string | undefined {
+  // `lstatSync` throws ENOTDIR for a path under a file, so test existence first.
+  if (!fs.existsSync(file)) return undefined;
+  const stat = fs.lstatSync(file, { bigint: true });
+  return `${stat.dev}:${stat.ino}`;
+}
+
 /**
- * True when git tracks the file `.bkit/.env` reads as: under any letter case of its name,
- * or because `.bkit` is itself a tracked link. A clone or PR brought it, so it is not the user's own file.
+ * True when something git tracks is, on disk, `.bkit` or `.bkit/.env`: a file, link or submodule
+ * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
+ * user's own file. Returns that entry's path as git lists it, `.bkit` before `.bkit/.env`.
  * A failed listing inside a repo returns its cause, because the file may be tracked.
  */
-function isTrackedByGit(repoRoot: string): boolean | { cause: string } {
-  const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
-    cwd: repoRoot,
-    encoding: "utf-8",
-    stdio: ["ignore", "pipe", "ignore"],
-    maxBuffer: OUTPUT_LIMIT,
-  });
+function isTrackedByGit(repoRoot: string): false | { path: string } | { cause: string } {
+  const result = spawnSync(
+    "git",
+    ["-c", "core.quotePath=false", "ls-files", "--", ":(glob)*", ":(glob)*/*"],
+    {
+      cwd: repoRoot,
+      encoding: "utf-8",
+      stdio: ["ignore", "pipe", "ignore"],
+      maxBuffer: OUTPUT_LIMIT,
+    },
+  );
   const error: NodeJS.ErrnoException | undefined = result.error;
   if (error?.code === "ENOENT") return false;
   if (error || result.status !== 0) {
     if (!insideGitRepo(repoRoot)) return false;
     return { cause: error?.message ?? `git ls-files exit status ${result.status}` };
   }
-  for (const line of String(result.stdout ?? "").split("\n")) {
-    if (!line) continue;
-    const tab = line.indexOf("\t");
-    const entry = tab === -1 ? line : line.slice(tab + 1);
-    const mode = tab === -1 ? "" : line.slice(0, line.indexOf(" "));
-    const lower = entry.toLowerCase();
-    if (lower === ".bkit/.env" || (lower === ".bkit" && mode === "120000")) return true;
+  const listed = String(result.stdout ?? "")
+    .split("\n")
+    .filter(Boolean)
+    .map((entry) => ({ path: entry, identity: diskIdentity(path.join(repoRoot, entry)) }));
+  for (const name of [".bkit", path.join(".bkit", ".env")]) {
+    const own = diskIdentity(path.join(repoRoot, name));
+    const match = own && listed.find((entry) => entry.identity === own);
+    if (match) return { path: match.path };
   }
   return false;
 }
 
+/** True when `.bkit` is a real folder that holds its own `.git`, as a leftover submodule does. */
+function isOwnGitFolder(repoRoot: string): boolean {
+  const dir = path.join(repoRoot, ".bkit");
+  return !fs.lstatSync(dir).isSymbolicLink() && fs.existsSync(path.join(dir, ".git"));
+}
+
 /**
  * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
@@ -80,11 +100,21 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
   const tracked = isTrackedByGit(repoRoot);
   if (tracked) {
     console.warn(
-      tracked === true
+      "path" in tracked
         ? "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
-            "Run `git rm --cached .bkit/.env` to stop tracking it."
+            "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
+            `it: git rm --cached -- '${tracked.path.replaceAll("'", "'\\''")}'`
         : "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-            `Cause: ${tracked.cause}`,
+            `Cause: ${tracked.cause}. Run \`git status\` in this folder to see why git fails, ` +
+            "fix it and launch again.",
+    );
+    return { ...baseEnv };
+  }
+  if (isOwnGitFolder(repoRoot)) {
+    console.warn(
+      "[bkit] .bkit/.env: ignoring it, because .bkit holds its own .git, so it may be a " +
+        "submodule that came with a repo. Look at what .bkit holds, and delete the folder if you " +
+        "did not make it.",
     );
     return { ...baseEnv };
   }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 4f7c48fe1..bce20bc29 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -6,3 +6,6 @@
 {"schema":3,"ts":1798597761732,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":7,"lastConfirmed":1798597761732}
 {"schema":3,"ts":1798598168928,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":8,"lastConfirmed":1798598168928}
 {"schema":3,"ts":1798598184067,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":9,"lastConfirmed":1798598184067}
+{"schema":3,"ts":1798635820173,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":2,"lastConfirmed":1798635820173}
+{"schema":3,"ts":1798637637400,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":3,"lastConfirmed":1798637637400}
+{"schema":3,"ts":1798639445559,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":4,"lastConfirmed":1798639445559}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index f94c0b353..b778e1743 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program, unless git tracks `.bkit/.env`: then the launcher prints one line, ignores the file and launches with the shell environment and the default binary. It does the same inside a Git repo when Git cannot list `.bkit`, and the line names the cause; the file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It does the same inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/version b/.bkit/version
index a7e7a44f9..65c364151 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "bfccfe62e663f606bb99e8be76216396d29346edb54101c40791f5ef5a8de0f5",
-    ".bkit/providers.md": "92ea560de59326645977248f8cf0bb8486a2351140f6f49ed32f466433349292",
+    ".bkit/providers.md": "f318a907ce30dd9cb0350659de3645fdd97e7f8b0df1dc5a68f78c1c21fd5783",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "57217d6605e846a462b4766e860a4877fec77e893a1fb82cbc479cdf7e4b0e0b",
diff --git a/DETAILS.md b/DETAILS.md
index 50ce0eba0..8f02060c3 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3016 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index ff08b5fb0..bb333c8b7 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -33,13 +33,22 @@ function insideGitRepo(dir) {
     }
     return true;
 }
+/** Device and inode of the entry at `file` (of a link itself), or undefined when nothing is there. */
+function diskIdentity(file) {
+    // `lstatSync` throws ENOTDIR for a path under a file, so test existence first.
+    if (!fs.existsSync(file))
+        return undefined;
+    const stat = fs.lstatSync(file, { bigint: true });
+    return `${stat.dev}:${stat.ino}`;
+}
 /**
- * True when git tracks the file `.bkit/.env` reads as: under any letter case of its name,
- * or because `.bkit` is itself a tracked link. A clone or PR brought it, so it is not the user's own file.
+ * True when something git tracks is, on disk, `.bkit` or `.bkit/.env`: a file, link or submodule
+ * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
+ * user's own file. Returns that entry's path as git lists it, `.bkit` before `.bkit/.env`.
  * A failed listing inside a repo returns its cause, because the file may be tracked.
  */
 function isTrackedByGit(repoRoot) {
-    const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
+    const result = spawnSync("git", ["-c", "core.quotePath=false", "ls-files", "--", ":(glob)*", ":(glob)*/*"], {
         cwd: repoRoot,
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "ignore"],
@@ -53,18 +62,23 @@ function isTrackedByGit(repoRoot) {
             return false;
         return { cause: error?.message ?? `git ls-files exit status ${result.status}` };
     }
-    for (const line of String(result.stdout ?? "").split("\n")) {
-        if (!line)
-            continue;
-        const tab = line.indexOf("\t");
-        const entry = tab === -1 ? line : line.slice(tab + 1);
-        const mode = tab === -1 ? "" : line.slice(0, line.indexOf(" "));
-        const lower = entry.toLowerCase();
-        if (lower === ".bkit/.env" || (lower === ".bkit" && mode === "120000"))
-            return true;
+    const listed = String(result.stdout ?? "")
+        .split("\n")
+        .filter(Boolean)
+        .map((entry) => ({ path: entry, identity: diskIdentity(path.join(repoRoot, entry)) }));
+    for (const name of [".bkit", path.join(".bkit", ".env")]) {
+        const own = diskIdentity(path.join(repoRoot, name));
+        const match = own && listed.find((entry) => entry.identity === own);
+        if (match)
+            return { path: match.path };
     }
     return false;
 }
+/** True when `.bkit` is a real folder that holds its own `.git`, as a leftover submodule does. */
+function isOwnGitFolder(repoRoot) {
+    const dir = path.join(repoRoot, ".bkit");
+    return !fs.lstatSync(dir).isSymbolicLink() && fs.existsSync(path.join(dir, ".git"));
+}
 /**
  * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
@@ -76,11 +90,19 @@ export function loadBkitEnv(repoRoot, baseEnv) {
         return { ...baseEnv };
     const tracked = isTrackedByGit(repoRoot);
     if (tracked) {
-        console.warn(tracked === true
+        console.warn("path" in tracked
             ? "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
-                "Run `git rm --cached .bkit/.env` to stop tracking it."
+                "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
+                `it: git rm --cached -- '${tracked.path.replaceAll("'", "'\\''")}'`
             : "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-                `Cause: ${tracked.cause}`);
+                `Cause: ${tracked.cause}. Run \`git status\` in this folder to see why git fails, ` +
+                "fix it and launch again.");
+        return { ...baseEnv };
+    }
+    if (isOwnGitFolder(repoRoot)) {
+        console.warn("[bkit] .bkit/.env: ignoring it, because .bkit holds its own .git, so it may be a " +
+            "submodule that came with a repo. Look at what .bkit holds, and delete the folder if you " +
+            "did not make it.");
         return { ...baseEnv };
     }
     const content = fs.readFileSync(envPath, "utf-8");
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 539d4bea3..9429459d5 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3016 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index a05cd462a..a30114eaf 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -185,3 +185,5 @@
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
 {"schema":3,"ts":1798581017905,"firstTs":1798581017905,"updates":1,"kind":"knowledge","key":"vitest-child-deadline-sigkills-sync-stand-ins","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["vitest.child-deadline.ts",".bkit/core/engine/commands/workflow/test-identity.test.ts","1395"],"status":"ACTIVE","summary":"Under Vitest a synchronous child call is killed with SIGKILL, so a stand-in that traps TERM to exit 0 after maxBuffer never does","rootCause":"vitest.child-deadline.ts adds timeout and killSignal SIGKILL to any spawnSync, execSync or execFileSync call that sets no timeout; Node uses that killSignal when maxBuffer is passed, giving status null instead of 0.","remediation":"For an ENOBUFS-with-status-0 case, have the stand-in exit 0 at once and let a background child write the output after a short sleep. Plain node --test files are not wrapped."}
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
+{"schema":3,"ts":1798634347349,"firstTs":1798634347349,"updates":1,"kind":"knowledge","key":"tests-changed-ignores-the-lock-wait-env-var-use-lock-wait-s","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/tests.ts"],"summary":"`bkit tests changed` overwrites `LOCAL_STACK_LOCK_WAIT_S`, so a longer wait for the tests lock needs `--lock-wait-s`","description":"On a busy machine `bkit tests changed` gives up in the tests line with exit 81 although `LOCAL_STACK_LOCK_WAIT_S` is set to a long wait.","rootCause":"The verb passes its own wait budget to the gate it starts.","remediation":"Run `bkit tests changed --lock-wait-s=7200`. Set `LOCAL_STACK_LOCK_WAIT_S=7200` only for a command that does not take the option, such as `pnpm bkit:generate`. A run that gave up in the line did not run, so start it again.","status":"ACTIVE"}
+{"schema":3,"ts":1798634356145,"firstTs":1798634347349,"updates":2,"kind":"knowledge","key":"tests-changed-ignores-the-lock-wait-env-var-use-lock-wait-s","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/tests-changed.ts"],"summary":"`bkit tests changed` overwrites `LOCAL_STACK_LOCK_WAIT_S`, so a longer wait for the tests lock needs `--lock-wait-s`","description":"On a busy machine `bkit tests changed` gives up in the tests line with exit 81 although `LOCAL_STACK_LOCK_WAIT_S` is set to a long wait.","rootCause":"The verb passes its own wait budget to the gate it starts.","remediation":"Run `bkit tests changed --lock-wait-s=7200`. Set `LOCAL_STACK_LOCK_WAIT_S=7200` only for a command that does not take the option, such as `pnpm bkit:generate`. A run that gave up in the line did not run, so start it again.","status":"ACTIVE"}
diff --git a/docs/security.md b/docs/security.md
index 6642d2294..f8c729af1 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -154,7 +154,7 @@ The owner approves each raise of a word ceiling, with one exception: in an activ
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. A `.bkit/.env` that git tracks (a clone or PR brought it, so it is not the user's own file) is ignored with one printed line, and the launch uses the shell environment and the default binary. Inside a Git repo, the file is also ignored when Git cannot list `.bkit`, and the line names the cause; it still loads when Git is not installed.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). Inside a Git repo, they also ignore it when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 
 The pre-push gate unsets its fixed list of credential names plus every key named in `.bkit/.env` before tests write `tmp/pre-push.log`. See `.bkit/templates.md` § Git hooks — Husky.
 
