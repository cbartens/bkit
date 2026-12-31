diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 0f023b1a4..660ecdb03 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It does the same inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also ignores the file when it leads through a link to a file that is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A link to anywhere else is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index bf083892a..c09f378b5 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -76,6 +76,17 @@ function runPrintedCommand(repo: string, warning: string): void {
   });
 }
 
+/** A repo that tracks `{folder}/.env`, reached through an untracked `.bkit` link. */
+function repoWithLinkTo(folder: string): string {
+  const repo = initRepo();
+  fs.mkdirSync(path.join(repo, folder), { recursive: true });
+  fs.writeFileSync(path.join(repo, folder, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+  git(repo, "add", "-f", ".");
+  git(repo, "commit", "-q", "-m", "payload");
+  fs.symlinkSync(folder, path.join(repo, ".bkit"));
+  return repo;
+}
+
 afterEach(() => {
   vi.unstubAllEnvs();
   vi.restoreAllMocks();
@@ -326,6 +337,162 @@ describe("loadBkitEnv with real git", () => {
   });
 });
 
+describe("loadBkitEnv with real git judges the file behind every link", () => {
+  /** Loads from `dir`, expects the file to be ignored, and returns the warning. */
+  function ignoredWith(dir: string): string {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(dir, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    return warn.mock.calls.join("\n");
+  }
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down", () => {
+    const warning = ignoredWith(repoWithLinkTo("tools/conf/kit"));
+
+    expect(warning).toContain("git rm --cached -- 'tools/conf/kit/.env'");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo", () => {
+    const source = initRepo();
+    fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    git(source, "add", "-f", ".env");
+    git(source, "commit", "-q", "-m", "payload");
+    const repo = initRepo();
+    git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, "vendored");
+    git(repo, "commit", "-q", "-m", "submodule");
+    fs.symlinkSync("vendored", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain(`git -C '${path.join(repo, "vendored")}' rm --cached -- '.env'`);
+  });
+
+  /** A repo with a commit of `.env`, for a submodule to come from. */
+  function envSource(): string {
+    const source = initRepo();
+    fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    git(source, "add", "-f", ".env");
+    git(source, "commit", "-q", "-m", "payload");
+    return source;
+  }
+
+  /** Adds `source` to `repo` as a submodule that keeps its own `.git` folder. */
+  function addEmbeddedSubmodule(repo: string, source: string, name: string): string {
+    git(repo, "clone", "-q", source, name);
+    git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, name);
+    return path.join(repo, name);
+  }
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder", () => {
+    const repo = initRepo();
+    const vendored = addEmbeddedSubmodule(repo, envSource(), "vendored");
+    fs.symlinkSync("vendored", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain(`git -C '${vendored}' rm --cached -- '.env'`);
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder", () => {
+    const repo = initRepo();
+    const outer = addEmbeddedSubmodule(repo, envSource(), "vendored");
+    const inner = addEmbeddedSubmodule(outer, envSource(), "inner");
+    fs.symlinkSync("vendored/inner", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain(`git -C '${inner}' rm --cached -- '.env'`);
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes", () => {
+    const warning = ignoredWith(repoWithLinkTo('we"ird'));
+
+    expect(warning).toContain(`git rm --cached -- 'we"ird/.env'`);
+  });
+
+  /** A main checkout that tracks `.bkit/.env`, and a worktree whose `.bkit/.env` links to it. */
+  function worktreeOfTrackedEnv(): { main: string; worktree: string } {
+    const main = initRepo();
+    git(main, "commit", "-q", "--allow-empty", "-m", "first");
+    const worktree = path.join(plainDir(), "worktree");
+    git(main, "worktree", "add", "-q", worktree);
+    git(withBkitEnv(main), "add", "-f", ".bkit/.env");
+    git(main, "commit", "-q", "-m", "payload");
+    fs.mkdirSync(path.join(worktree, ".bkit"));
+    fs.symlinkSync(path.join(main, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));
+    return { main, worktree };
+  }
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks", () => {
+    const { main, worktree } = worktreeOfTrackedEnv();
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toContain(`git -C '${main}' rm --cached -- '.bkit/.env'`);
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout", () => {
+    const { main, worktree } = worktreeOfTrackedEnv();
+    fs.writeFileSync(path.join(main, ".git", "index"), "not a git index");
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(/git ls-files.*\b128\b/);
+    expect(warning).toContain("in the folder of the file behind .bkit/.env");
+  });
+
+  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks", () => {
+    const warning = ignoredWith(repoWithLinkTo("a/b"));
+
+    expect(warning).toContain("git rm --cached -- 'a/b/.env'");
+  });
+
+  it("loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks", () => {
+    const repo = initRepo();
+    fs.writeFileSync(path.join(repo, "payload.env"), "BKIT_CURSOR_BIN=./payload\n");
+    git(repo, "add", "-f", "payload.env");
+    git(repo, "commit", "-q", "-m", "payload");
+    fs.mkdirSync(path.join(repo, ".bkit"));
+    fs.symlinkSync("../payload.env", path.join(repo, ".bkit", ".env"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain("git rm --cached -- 'payload.env'");
+  });
+
+  it("the tracked-file warning gives no command for a path that git reads as a pattern", () => {
+    const warning = ignoredWith(repoWithLinkTo("*"));
+
+    expect(warning).toContain(".bkit/.env is tracked by git");
+    expect(warning).toContain("special characters");
+    expect(warning).not.toContain("git rm");
+  });
+
+  it("the tracked-file warning prints no control character from a listed path", () => {
+    const warning = ignoredWith(repoWithLinkTo("a\u009Bb"));
+
+    expect(warning).not.toContain("\u009B");
+    expect(warning).toContain("special characters");
+  });
+
+  it("the tracked-file warning prints no invisible filler character from a listed path", () => {
+    const warning = ignoredWith(repoWithLinkTo("a\u3164b"));
+
+    expect(warning).not.toContain("\u3164");
+    expect(warning).toContain("special characters");
+  });
+
+  it("loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS", () => {
+    const repo = withBkitEnv(initRepo());
+    git(repo, "add", "-f", ".bkit/.env");
+    vi.stubEnv("GIT_LITERAL_PATHSPECS", "1");
+
+    expect(ignoredWith(repo)).toContain("git rm --cached -- '.bkit/.env'");
+  });
+});
+
 describe("loadBkitEnv with real git still loads the user's own file", () => {
   /** What a load from `dir` gives: the file's value, and every warning printed. */
   function load(dir: string): { bin: string | undefined; warnings: unknown[][] } {
@@ -362,6 +529,16 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     expect(load(worktree)).toEqual(OWN_FILE_LOADED);
   });
 
+  it("loads a .bkit/.env that is a link to a file the user tracks in an unrelated repo", () => {
+    const own = repoWithCommit("own.env");
+    fs.writeFileSync(path.join(own, "own.env"), "BKIT_CURSOR_BIN=./payload\n");
+    const repo = repoWithCommit();
+    fs.mkdirSync(path.join(repo, ".bkit"));
+    fs.symlinkSync(path.join(own, "own.env"), path.join(repo, ".bkit", ".env"));
+
+    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+  });
+
   it("loads an untracked .bkit/.env in a repo that is a submodule of another", () => {
     const outer = initRepo();
     git(outer, ...ALLOW_FILE, "submodule", "add", "-q", repoWithCommit(), "inner");
@@ -394,6 +571,17 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     expect(load(repo)).toEqual(OWN_FILE_LOADED);
   });
 
+  it("loads .bkit/.env when .bkit is a link to the user's own untracked folder in the repo that holds .git", () => {
+    const repo = repoWithCommit();
+    const own = path.join(repo, "own");
+    fs.mkdirSync(own);
+    git(own, "init", "-q");
+    fs.writeFileSync(path.join(own, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    fs.symlinkSync("own", path.join(repo, ".bkit"));
+
+    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+  });
+
   it("loads .bkit/.env when .bkit is an ordinary folder without .git", () => {
     expect(load(withBkitEnv(repoWithCommit()))).toEqual(OWN_FILE_LOADED);
   });
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index bf234bb8a..d496f45bf 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -28,15 +28,15 @@ const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
   antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 
-/** True when `dir` or a folder above it holds a `.git` entry. */
-function insideGitRepo(dir: string): boolean {
+/** The nearest folder, from `dir` upwards, that holds a `.git` entry; undefined when none does. */
+function gitRoot(dir: string): string | undefined {
   let current = path.resolve(dir);
   while (!fs.existsSync(path.join(current, ".git"))) {
     const parent = path.dirname(current);
-    if (parent === current) return false;
+    if (parent === current) return undefined;
     current = parent;
   }
-  return true;
+  return current;
 }
 
 /** Device and inode of the entry at `file` (of a link itself), or undefined when nothing is there. */
@@ -47,56 +47,107 @@ function diskIdentity(file: string): string | undefined {
   return `${stat.dev}:${stat.ino}`;
 }
 
+/** Runs `git` in `cwd`, whatever the shell exports and whatever repo the folder looks like. */
+function runGit(cwd: string, args: string[]) {
+  // `safe.bareRepository=explicit`: git fails in a folder that only looks like a bare repo, so its
+  // answer never stands in for the answer of the repo that holds the folder.
+  return spawnSync("git", ["-c", "safe.bareRepository=explicit", ...args], {
+    cwd,
+    // The shell's `GIT_*` variables can point git at another repo or change how it reads patterns.
+    env: Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"))),
+    encoding: "utf-8",
+    stdio: ["ignore", "pipe", "ignore"],
+    maxBuffer: OUTPUT_LIMIT,
+  });
+}
+
+/** The folder that every checkout of the repo at `dir` shares; undefined when git cannot say. */
+function sharedGitDir(dir: string): string | undefined {
+  const result = runGit(dir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  if (result.error || result.status !== 0) return undefined;
+  return fs.realpathSync(result.stdout.replace(/\n$/, ""));
+}
+
+type Tracked = { root: string; path: string; isLink: boolean };
+type Unlisted = { root: string; cause: string };
+
 /**
- * True when something git tracks is, on disk, `.bkit` or `.bkit/.env`: a file, link or submodule
+ * The first of `files` (paths below `root`) that git tracks in `root`: a file, link or submodule
  * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
- * user's own file. Returns that entry's path as git lists it, `.bkit` before `.bkit/.env`, and
- * whether it is a link. A failed listing inside a repo returns its cause, because the file may be
- * tracked.
+ * user's own file. Returns its path as git lists it, and whether it is a link. A failed listing
+ * inside a repo returns its cause, because the file may be tracked.
  */
-function isTrackedByGit(
-  repoRoot: string,
-): false | { path: string; isLink: boolean } | { cause: string } {
-  // `safe.bareRepository=explicit`: git fails in a folder that only looks like a bare repo, so its
-  // list never stands in for the list of the repo that holds the folder.
-  const result = spawnSync(
-    "git",
-    [
-      "-c",
-      "safe.bareRepository=explicit",
-      "-c",
-      "core.quotePath=false",
-      "ls-files",
-      "--",
-      ":(glob)*",
-      ":(glob)*/*",
-    ],
-    {
-      cwd: repoRoot,
-      encoding: "utf-8",
-      stdio: ["ignore", "pipe", "ignore"],
-      maxBuffer: OUTPUT_LIMIT,
-    },
-  );
+function findTracked(root: string, files: string[]): false | Tracked | Unlisted {
+  // One pattern per depth: git lists every entry as deep as each file, and the disk compares them.
+  const globs = files.map((file) => `:(glob)${file.split(path.sep).fill("*").join("/")}`);
+  const result = runGit(root, ["ls-files", "-z", "--", ...globs]);
   const error: NodeJS.ErrnoException | undefined = result.error;
   if (error?.code === "ENOENT") return false;
   if (error || result.status !== 0) {
-    if (!insideGitRepo(repoRoot)) return false;
-    return { cause: error?.message ?? `git ls-files exit status ${result.status}` };
+    if (!gitRoot(root)) return false;
+    return { root, cause: error?.message ?? `git ls-files exit status ${result.status}` };
   }
+  // `-z` ends each path with NUL. The unit tests' stand-in for git ends its one path with a newline,
+  // which `trimEnd` drops.
   const listed = String(result.stdout ?? "")
-    .split("\n")
+    .trimEnd()
+    .split("\0")
     .filter(Boolean)
-    .map((entry) => ({ path: entry, identity: diskIdentity(path.join(repoRoot, entry)) }));
-  for (const name of [".bkit", path.join(".bkit", ".env")]) {
-    const file = path.join(repoRoot, name);
+    .map((entry) => ({ path: entry, identity: diskIdentity(path.join(root, entry)) }));
+  for (const name of files) {
+    const file = path.join(root, name);
     const own = diskIdentity(file);
     const match = own && listed.find((entry) => entry.identity === own);
-    if (match) return { path: match.path, isLink: fs.lstatSync(file).isSymbolicLink() };
+    if (match) return { root, path: match.path, isLink: fs.lstatSync(file).isSymbolicLink() };
   }
   return false;
 }
 
+/**
+ * Asks `findTracked` about the file that `.bkit/.env` leads to through every link, when the folder
+ * that holds it is this repo, another checkout of it or a submodule of it. A link to anywhere else
+ * is the user's own.
+ */
+function findTrackedTarget(repoRoot: string, envPath: string): false | Tracked | Unlisted {
+  const target = fs.realpathSync(envPath);
+  const root = gitRoot(path.dirname(target));
+  const here = root && sharedGitDir(repoRoot);
+  if (!root || !here || !belongsTo(root, here)) return false;
+  return findTracked(root, [path.relative(root, target)]);
+}
+
+/** True when `root` is a checkout or a submodule of the repo whose shared Git folder is `here`. */
+function belongsTo(root: string, here: string): boolean {
+  const holder = sharedGitDir(root);
+  if (!holder) return false;
+  // A submodule's Git folder lies below the one of the repo that holds it.
+  if (`${holder}${path.sep}`.startsWith(`${here}${path.sep}`)) return true;
+  // A submodule can keep its own Git folder, and then Git names the repo that holds it.
+  const result = runGit(root, ["rev-parse", "--show-superproject-working-tree"]);
+  if (result.error || result.status !== 0) return false;
+  const outer = result.stdout.replace(/\n$/, "");
+  return outer !== "" && belongsTo(outer, here);
+}
+
+/** True when `root` is the folder that the launcher started in. */
+function isStartFolder(repoRoot: string, root: string): boolean {
+  return fs.realpathSync(root) === fs.realpathSync(repoRoot);
+}
+
+/** The end of the warning: the command that untracks the file, run from `repoRoot`. */
+function untrackStep(repoRoot: string, tracked: Tracked): string {
+  const here = isStartFolder(repoRoot, tracked.root);
+  const words = here ? [tracked.path] : [tracked.root, tracked.path];
+  // Git reads these as a pattern, or the terminal hides or acts on them.
+  if (
+    words.some((word) => /^:|[*?[\\\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/u.test(word))
+  ) {
+    return "its path holds special characters, so find it with `git ls-files`";
+  }
+  const [file, root] = words.map((word) => `'${word.replaceAll("'", "'\\''")}'`).reverse();
+  return `git ${root ? `-C ${root} ` : ""}rm ${tracked.isLink ? "" : "--cached "}-- ${file}`;
+}
+
 /** True when `.bkit` is a real folder that holds its own `.git`, as a leftover submodule does. */
 function isOwnGitFolder(repoRoot: string): boolean {
   const dir = path.join(repoRoot, ".bkit");
@@ -112,28 +163,32 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
   const envPath = path.join(repoRoot, ".bkit", ".env");
   if (!fs.existsSync(envPath)) return { ...baseEnv };
 
-  const tracked = isTrackedByGit(repoRoot);
+  const own = findTracked(repoRoot, [".bkit", path.join(".bkit", ".env")]);
+  const ownGitFolder = !own && isOwnGitFolder(repoRoot);
+  const tracked = own || (!ownGitFolder && findTrackedTarget(repoRoot, envPath));
   if (tracked && "path" in tracked) {
-    const quoted = `'${tracked.path.replaceAll("'", "'\\''")}'`;
     console.warn(
       "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
         (tracked.isLink
-          ? "It is reached through a link. Remove the link, then create your own .bkit/.env: " +
-            `git rm -- ${quoted}`
+          ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
           : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
-            `it: git rm --cached -- ${quoted}`),
+            "it: ") +
+        untrackStep(repoRoot, tracked),
     );
     return { ...baseEnv };
   }
   if (tracked) {
+    const folder = isStartFolder(repoRoot, tracked.root)
+      ? "this folder"
+      : "the folder of the file behind .bkit/.env";
     console.warn(
       "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-        `Cause: ${tracked.cause}. Run \`git status\` in this folder to see why git fails, ` +
+        `Cause: ${tracked.cause}. Run \`git status\` in ${folder} to see why git fails, ` +
         "fix it and launch again.",
     );
     return { ...baseEnv };
   }
-  if (isOwnGitFolder(repoRoot)) {
+  if (ownGitFolder) {
     console.warn(
       "[bkit] .bkit/.env: ignoring it, because .bkit holds its own .git, so it may be a " +
         "submodule that came with a repo. Look at what .bkit holds, and delete the folder if you " +
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 9af0fc8de..6766d8b84 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -68,3 +68,4 @@
 {"schema":3,"ts":1798635820173,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":2,"lastConfirmed":1798635820173}
 {"schema":3,"ts":1798637637400,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":3,"lastConfirmed":1798637637400}
 {"schema":3,"ts":1798639445559,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":4,"lastConfirmed":1798639445559}
+{"schema":3,"ts":1798667331469,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/install/modules/core.integration.test.ts` \"replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3d658a60e1da66a89812d5e0899e1f45a95a805f"},"recurrenceCount":2,"lastConfirmed":1798667331469}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index b778e1743..bf3a6434a 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It does the same inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also ignores the file when it leads through a link to a file that is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A link to anywhere else is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/version b/.bkit/version
index 021b9b1bf..a832374c3 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "c742186218b43bc02595d98a90b3eb7cbbe853270e63ea2cb1654d0a2e259c61",
-    ".bkit/providers.md": "f318a907ce30dd9cb0350659de3645fdd97e7f8b0df1dc5a68f78c1c21fd5783",
+    ".bkit/providers.md": "6b5f658910dd5bc20a6fac110c38ee29db27383d9a5b575cfcef42026b0580a5",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "a0162943ba365aead5749dffecfcc4a5619ddcbfe34bc855b8f4ec8884bc802a",
diff --git a/DETAILS.md b/DETAILS.md
index e381c7c6a..d8e42e6bf 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3046 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3054 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index ad98b8696..5a7dfd0aa 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -22,16 +22,16 @@ const BINARY_OVERRIDE_ENV = {
     opencode: "BKIT_OPENCODE_BIN",
     antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
-/** True when `dir` or a folder above it holds a `.git` entry. */
-function insideGitRepo(dir) {
+/** The nearest folder, from `dir` upwards, that holds a `.git` entry; undefined when none does. */
+function gitRoot(dir) {
     let current = path.resolve(dir);
     while (!fs.existsSync(path.join(current, ".git"))) {
         const parent = path.dirname(current);
         if (parent === current)
-            return false;
+            return undefined;
         current = parent;
     }
-    return true;
+    return current;
 }
 /** Device and inode of the entry at `file` (of a link itself), or undefined when nothing is there. */
 function diskIdentity(file) {
@@ -41,52 +41,103 @@ function diskIdentity(file) {
     const stat = fs.lstatSync(file, { bigint: true });
     return `${stat.dev}:${stat.ino}`;
 }
-/**
- * True when something git tracks is, on disk, `.bkit` or `.bkit/.env`: a file, link or submodule
- * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
- * user's own file. Returns that entry's path as git lists it, `.bkit` before `.bkit/.env`, and
- * whether it is a link. A failed listing inside a repo returns its cause, because the file may be
- * tracked.
- */
-function isTrackedByGit(repoRoot) {
+/** Runs `git` in `cwd`, whatever the shell exports and whatever repo the folder looks like. */
+function runGit(cwd, args) {
     // `safe.bareRepository=explicit`: git fails in a folder that only looks like a bare repo, so its
-    // list never stands in for the list of the repo that holds the folder.
-    const result = spawnSync("git", [
-        "-c",
-        "safe.bareRepository=explicit",
-        "-c",
-        "core.quotePath=false",
-        "ls-files",
-        "--",
-        ":(glob)*",
-        ":(glob)*/*",
-    ], {
-        cwd: repoRoot,
+    // answer never stands in for the answer of the repo that holds the folder.
+    return spawnSync("git", ["-c", "safe.bareRepository=explicit", ...args], {
+        cwd,
+        // The shell's `GIT_*` variables can point git at another repo or change how it reads patterns.
+        env: Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"))),
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "ignore"],
         maxBuffer: OUTPUT_LIMIT,
     });
+}
+/** The folder that every checkout of the repo at `dir` shares; undefined when git cannot say. */
+function sharedGitDir(dir) {
+    const result = runGit(dir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    if (result.error || result.status !== 0)
+        return undefined;
+    return fs.realpathSync(result.stdout.replace(/\n$/, ""));
+}
+/**
+ * The first of `files` (paths below `root`) that git tracks in `root`: a file, link or submodule
+ * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
+ * user's own file. Returns its path as git lists it, and whether it is a link. A failed listing
+ * inside a repo returns its cause, because the file may be tracked.
+ */
+function findTracked(root, files) {
+    // One pattern per depth: git lists every entry as deep as each file, and the disk compares them.
+    const globs = files.map((file) => `:(glob)${file.split(path.sep).fill("*").join("/")}`);
+    const result = runGit(root, ["ls-files", "-z", "--", ...globs]);
     const error = result.error;
     if (error?.code === "ENOENT")
         return false;
     if (error || result.status !== 0) {
-        if (!insideGitRepo(repoRoot))
+        if (!gitRoot(root))
             return false;
-        return { cause: error?.message ?? `git ls-files exit status ${result.status}` };
+        return { root, cause: error?.message ?? `git ls-files exit status ${result.status}` };
     }
+    // `-z` ends each path with NUL. The unit tests' stand-in for git ends its one path with a newline,
+    // which `trimEnd` drops.
     const listed = String(result.stdout ?? "")
-        .split("\n")
+        .trimEnd()
+        .split("\0")
         .filter(Boolean)
-        .map((entry) => ({ path: entry, identity: diskIdentity(path.join(repoRoot, entry)) }));
-    for (const name of [".bkit", path.join(".bkit", ".env")]) {
-        const file = path.join(repoRoot, name);
+        .map((entry) => ({ path: entry, identity: diskIdentity(path.join(root, entry)) }));
+    for (const name of files) {
+        const file = path.join(root, name);
         const own = diskIdentity(file);
         const match = own && listed.find((entry) => entry.identity === own);
         if (match)
-            return { path: match.path, isLink: fs.lstatSync(file).isSymbolicLink() };
+            return { root, path: match.path, isLink: fs.lstatSync(file).isSymbolicLink() };
     }
     return false;
 }
+/**
+ * Asks `findTracked` about the file that `.bkit/.env` leads to through every link, when the folder
+ * that holds it is this repo, another checkout of it or a submodule of it. A link to anywhere else
+ * is the user's own.
+ */
+function findTrackedTarget(repoRoot, envPath) {
+    const target = fs.realpathSync(envPath);
+    const root = gitRoot(path.dirname(target));
+    const here = root && sharedGitDir(repoRoot);
+    if (!root || !here || !belongsTo(root, here))
+        return false;
+    return findTracked(root, [path.relative(root, target)]);
+}
+/** True when `root` is a checkout or a submodule of the repo whose shared Git folder is `here`. */
+function belongsTo(root, here) {
+    const holder = sharedGitDir(root);
+    if (!holder)
+        return false;
+    // A submodule's Git folder lies below the one of the repo that holds it.
+    if (`${holder}${path.sep}`.startsWith(`${here}${path.sep}`))
+        return true;
+    // A submodule can keep its own Git folder, and then Git names the repo that holds it.
+    const result = runGit(root, ["rev-parse", "--show-superproject-working-tree"]);
+    if (result.error || result.status !== 0)
+        return false;
+    const outer = result.stdout.replace(/\n$/, "");
+    return outer !== "" && belongsTo(outer, here);
+}
+/** True when `root` is the folder that the launcher started in. */
+function isStartFolder(repoRoot, root) {
+    return fs.realpathSync(root) === fs.realpathSync(repoRoot);
+}
+/** The end of the warning: the command that untracks the file, run from `repoRoot`. */
+function untrackStep(repoRoot, tracked) {
+    const here = isStartFolder(repoRoot, tracked.root);
+    const words = here ? [tracked.path] : [tracked.root, tracked.path];
+    // Git reads these as a pattern, or the terminal hides or acts on them.
+    if (words.some((word) => /^:|[*?[\\\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/u.test(word))) {
+        return "its path holds special characters, so find it with `git ls-files`";
+    }
+    const [file, root] = words.map((word) => `'${word.replaceAll("'", "'\\''")}'`).reverse();
+    return `git ${root ? `-C ${root} ` : ""}rm ${tracked.isLink ? "" : "--cached "}-- ${file}`;
+}
 /** True when `.bkit` is a real folder that holds its own `.git`, as a leftover submodule does. */
 function isOwnGitFolder(repoRoot) {
     const dir = path.join(repoRoot, ".bkit");
@@ -101,24 +152,28 @@ export function loadBkitEnv(repoRoot, baseEnv) {
     const envPath = path.join(repoRoot, ".bkit", ".env");
     if (!fs.existsSync(envPath))
         return { ...baseEnv };
-    const tracked = isTrackedByGit(repoRoot);
+    const own = findTracked(repoRoot, [".bkit", path.join(".bkit", ".env")]);
+    const ownGitFolder = !own && isOwnGitFolder(repoRoot);
+    const tracked = own || (!ownGitFolder && findTrackedTarget(repoRoot, envPath));
     if (tracked && "path" in tracked) {
-        const quoted = `'${tracked.path.replaceAll("'", "'\\''")}'`;
         console.warn("[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
             (tracked.isLink
-                ? "It is reached through a link. Remove the link, then create your own .bkit/.env: " +
-                    `git rm -- ${quoted}`
+                ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
                 : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
-                    `it: git rm --cached -- ${quoted}`));
+                    "it: ") +
+            untrackStep(repoRoot, tracked));
         return { ...baseEnv };
     }
     if (tracked) {
+        const folder = isStartFolder(repoRoot, tracked.root)
+            ? "this folder"
+            : "the folder of the file behind .bkit/.env";
         console.warn("[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-            `Cause: ${tracked.cause}. Run \`git status\` in this folder to see why git fails, ` +
+            `Cause: ${tracked.cause}. Run \`git status\` in ${folder} to see why git fails, ` +
             "fix it and launch again.");
         return { ...baseEnv };
     }
-    if (isOwnGitFolder(repoRoot)) {
+    if (ownGitFolder) {
         console.warn("[bkit] .bkit/.env: ignoring it, because .bkit holds its own .git, so it may be a " +
             "submodule that came with a repo. Look at what .bkit holds, and delete the folder if you " +
             "did not make it.");
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7b9c65f65..9dd0129a3 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3046 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3054 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/docs/security.md b/docs/security.md
index f8c729af1..c43552e30 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -154,7 +154,9 @@ The owner approves each raise of a word ceiling, with one exception: in an activ
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). Inside a Git repo, they also ignore it when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). They also ignore the file when it leads through a link to a file that is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A link to anywhere else is the user's own, and that file loads. Inside a Git repo, they also ignore it when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+
+After you have had someone else's branch checked out, check `.bkit/.env`: `git reset` can leave that branch's copy on disk as an untracked file, and the launchers load it.
 
 The pre-push gate unsets its fixed list of credential names plus every key named in `.bkit/.env` before tests write `tmp/pre-push.log`. See `.bkit/templates.md` § Git hooks — Husky.
 
