diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index fe9619a5d..2a7e92733 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. It follows one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. It ignores a file behind any other link. It also ignores the file inside a Git repo when Git cannot answer for a checkout that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. It follows one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. It ignores a file behind any other link. It also ignores the file inside a Git repo when Git cannot answer for a checkout that it asks, and the warning names the cause. It ignores it too when such a checkout has a commit but no Git index, or when the listing of a repo further up passes the output limit. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index dc6aa8625..cbe590481 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -532,9 +532,11 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
   );
 
   /** A main checkout with one empty commit, and a worktree of it made before anything else. */
-  function mainWithWorktree(main = initRepo()): { main: string; worktree: string } {
+  function mainWithWorktree(
+    main = initRepo(),
+    worktree = path.join(plainDir(), "worktree"),
+  ): { main: string; worktree: string } {
     git(main, "commit", "-q", "--allow-empty", "-m", "first");
-    const worktree = path.join(plainDir(), "worktree");
     git(main, "worktree", "add", "-q", worktree);
     return { main, worktree };
   }
@@ -1039,6 +1041,61 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
 
     expect(ignoredWith(inner)).toContain("tracked by git");
   });
+
+  it("loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index", () => {
+    const repo = withBkitEnv(initRepo());
+    commit(repo, ".bkit/.env");
+    // A clone whose checkout fails leaves the commit and the files written so far, and no index.
+    fs.rmSync(path.join(repo, ".git", "index"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toMatch(/\bindex\b/);
+    expect(warning).toContain("git reset");
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index", () => {
+    const { main, worktree } = mainWithWorktree();
+    write(path.join(main, ".bkit", ".env"));
+    commit(main, ".bkit/.env");
+    fs.rmSync(path.join(main, ".git", "index"));
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toMatch(/\bindex\b/);
+    expect(warning).toContain("git reset");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit", () => {
+    const main = initRepo();
+    const { worktree } = mainWithWorktree(main, path.join(main, ".worktrees", "one"));
+    withBkitEnv(worktree);
+    const blob = childProcess
+      .execFileSync("git", ["hash-object", "-w", ".worktrees/one/.bkit/.env"], {
+        cwd: main,
+        encoding: "utf-8",
+      })
+      .trim();
+    // Index-only entries that git lists before `.worktrees/`, over 64 MiB of names together.
+    const long = Array.from(
+      { length: 1100 },
+      (_, i) => `100644 ${blob}\t.a/a/${String(i).padStart(4, "0")}-${"n".repeat(62_000)}\n`,
+    ).join("");
+    childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
+      cwd: main,
+      input: `${long}100644 ${blob}\t.worktrees/one/.bkit/.env\n`,
+    });
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git could not list");
+    expect(warning).toMatch(/Cause: .*ENOBUFS/);
+    expect(warning).toContain(main);
+  });
 });
 
 describe("loadBkitEnv with real git still loads the user's own file", () => {
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 234f4e492..2c4086acf 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -78,6 +78,7 @@ function runGit(cwd: string, args: string[]) {
 
 type Tracked = { root: string; path: string; isLink: boolean };
 type Unlisted = { root: string; cause: string };
+const NO_INDEX = "git has no index, so it cannot tell which files are tracked";
 
 /**
  * The first of `files` (paths below `root`) that git tracks in `root`: a file, link or submodule
@@ -109,7 +110,11 @@ function findTracked(root: string, files: string[]): false | Tracked | Unlisted
     if (!gitRoot(root)) return false;
     return { root, cause: error?.message ?? `git ls-files exit status ${result.status}` };
   }
-  return false;
+  // Without an index git lists nothing with exit 0, as after a clone whose checkout failed.
+  if (listed.length) return false;
+  const index = String(runGit(root, ["rev-parse", "--git-path", "index"]).stdout).trimEnd();
+  if (fs.existsSync(path.resolve(root, index))) return false;
+  return runGit(root, ["ls-tree", "HEAD"]).stdout ? { root, cause: NO_INDEX } : false;
 }
 
 /** The nearest repo above the folder `root`; undefined when none holds it. */
@@ -159,8 +164,9 @@ function ownEnvFile(folder: string, start = folder): { file: string } | { warnin
   for (let repo: string | undefined = root; repo; repo = repoAbove(repo)) {
     const tracked = findTracked(repo, [path.relative(repo, dir), path.relative(repo, file)]);
     if (tracked && "path" in tracked) return { warning: trackedWarning(start, tracked) };
-    // Only the folder's own repo has to be readable: one above it says nothing when git fails.
-    if (tracked && repo === root) return { warning: unlistedWarning(start, tracked) };
+    // A repo above counts only at the output limit, which its content alone can reach.
+    if (tracked && (repo === root || tracked.cause.includes("ENOBUFS")))
+      return { warning: unlistedWarning(start, tracked, repo !== root) };
   }
   const isLink = (entry: string) => fs.lstatSync(entry).isSymbolicLink();
   if (!isLink(dir)) {
@@ -207,13 +213,16 @@ function trackedWarning(start: string, tracked: Tracked): string {
   );
 }
 
-function unlistedWarning(start: string, unlisted: Unlisted): string {
-  const where =
-    unlisted.root === startRoot(start) ? "this folder" : "the folder of the file behind .bkit/.env";
+function unlistedWarning(start: string, unlisted: Unlisted, above = false): string {
+  const behind = above ? unlisted.root : "the folder of the file behind .bkit/.env";
+  const where = unlisted.root === startRoot(start) ? "this folder" : behind;
+  const step =
+    unlisted.cause === NO_INDEX
+      ? `\`git reset\` in ${where} to rebuild the index, then launch again.`
+      : `\`git status\` in ${where} to see why git fails, fix it and launch again.`;
   return (
     "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-    `Cause: ${unlisted.cause}. Run \`git status\` in ${where} to see why git fails, ` +
-    "fix it and launch again."
+    `Cause: ${unlisted.cause}. Run ${step}`
   );
 }
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 15f46c6b0..84aa127e1 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. It follows one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. It ignores a file behind any other link. It also ignores the file inside a Git repo when Git cannot answer for a checkout that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. It follows one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. It ignores a file behind any other link. It also ignores the file inside a Git repo when Git cannot answer for a checkout that it asks, and the warning names the cause. It ignores it too when such a checkout has a commit but no Git index, or when the listing of a repo further up passes the output limit. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/version b/.bkit/version
index d7edebee4..2e6d3ea31 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "06e2de4403dc06642da2da0ba61c73702a69e54932b781bc3a8a474a71efb214",
+    ".bkit/providers.md": "a399a9f6fa1f68f8e8643ef9e48ca909ad3845305ab1f2dda390ff5408075b17",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "bfa0a77ee3910a3b1f8b07057713ee6f686b3711273c18f2595721a77dab7ff1",
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 2b4103842..f17ea9809 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -68,6 +68,7 @@ function runGit(cwd, args) {
         return result;
     return { ...result, error: new Error("git did not answer for the repo root it was asked about") };
 }
+const NO_INDEX = "git has no index, so it cannot tell which files are tracked";
 /**
  * The first of `files` (paths below `root`) that git tracks in `root`: a file, link or submodule
  * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
@@ -101,7 +102,13 @@ function findTracked(root, files) {
             return false;
         return { root, cause: error?.message ?? `git ls-files exit status ${result.status}` };
     }
-    return false;
+    // Without an index git lists nothing with exit 0, as after a clone whose checkout failed.
+    if (listed.length)
+        return false;
+    const index = String(runGit(root, ["rev-parse", "--git-path", "index"]).stdout).trimEnd();
+    if (fs.existsSync(path.resolve(root, index)))
+        return false;
+    return runGit(root, ["ls-tree", "HEAD"]).stdout ? { root, cause: NO_INDEX } : false;
 }
 /** The nearest repo above the folder `root`; undefined when none holds it. */
 function repoAbove(root) {
@@ -150,9 +157,9 @@ function ownEnvFile(folder, start = folder) {
         const tracked = findTracked(repo, [path.relative(repo, dir), path.relative(repo, file)]);
         if (tracked && "path" in tracked)
             return { warning: trackedWarning(start, tracked) };
-        // Only the folder's own repo has to be readable: one above it says nothing when git fails.
-        if (tracked && repo === root)
-            return { warning: unlistedWarning(start, tracked) };
+        // A repo above counts only at the output limit, which its content alone can reach.
+        if (tracked && (repo === root || tracked.cause.includes("ENOBUFS")))
+            return { warning: unlistedWarning(start, tracked, repo !== root) };
     }
     const isLink = (entry) => fs.lstatSync(entry).isSymbolicLink();
     if (!isLink(dir)) {
@@ -193,11 +200,14 @@ function trackedWarning(start, tracked) {
                 "it: ") +
         untrackStep(start, tracked));
 }
-function unlistedWarning(start, unlisted) {
-    const where = unlisted.root === startRoot(start) ? "this folder" : "the folder of the file behind .bkit/.env";
+function unlistedWarning(start, unlisted, above = false) {
+    const behind = above ? unlisted.root : "the folder of the file behind .bkit/.env";
+    const where = unlisted.root === startRoot(start) ? "this folder" : behind;
+    const step = unlisted.cause === NO_INDEX
+        ? `\`git reset\` in ${where} to rebuild the index, then launch again.`
+        : `\`git status\` in ${where} to see why git fails, fix it and launch again.`;
     return ("[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-        `Cause: ${unlisted.cause}. Run \`git status\` in ${where} to see why git fails, ` +
-        "fix it and launch again.");
+        `Cause: ${unlisted.cause}. Run ${step}`);
 }
 /** The end of the warning: the command that untracks the file, run from `folder`. */
 function untrackStep(folder, tracked) {
diff --git a/docs/security.md b/docs/security.md
index 0f54e9243..371dc911f 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -154,7 +154,7 @@ The owner approves each raise of a word ceiling, with two exceptions in an activ
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. They follow one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. They ignore a file behind any other link. Inside a Git repo, they also ignore the file when Git cannot answer for a checkout that they ask, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. They follow one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. They ignore a file behind any other link. Inside a Git repo, they also ignore the file when Git cannot answer for a checkout that they ask, and the warning names the cause. They ignore it too when such a checkout has a commit but no Git index, or when the listing of a repo further up passes the output limit. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
 
 After you have had someone else's branch checked out, check `.bkit/.env`: `git reset` can leave that branch's copy on disk as an untracked file, and the launchers load it.
 
