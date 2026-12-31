diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 45eec8604..f1d730cd2 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also follows each link on the way from `.bkit/.env` to the file, as the disk does, and ignores the file when a link on that way, or the file itself, is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A chain with nothing tracked on it is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files of a repo that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too. It follows one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. It ignores a file behind any other link. It also ignores the file inside a Git repo when Git cannot answer for a checkout that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index b012530b5..d10ee5f99 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -351,7 +351,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
   it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down", () => {
     const warning = ignoredWith(repoWithLinkTo("tools/conf/kit"));
 
-    expect(warning).toContain("git rm --cached -- 'tools/conf/kit/.env'");
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo", () => {
@@ -366,7 +366,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
 
     const warning = ignoredWith(repo);
 
-    expect(warning).toContain(`git -C '${path.join(repo, "vendored")}' rm --cached -- '.env'`);
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   /** A repo with a commit of `.env`, for a submodule to come from. */
@@ -387,23 +387,23 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
 
   it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder", () => {
     const repo = initRepo();
-    const vendored = addEmbeddedSubmodule(repo, envSource(), "vendored");
+    addEmbeddedSubmodule(repo, envSource(), "vendored");
     fs.symlinkSync("vendored", path.join(repo, ".bkit"));
 
     const warning = ignoredWith(repo);
 
-    expect(warning).toContain(`git -C '${vendored}' rm --cached -- '.env'`);
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder", () => {
     const repo = initRepo();
     const outer = addEmbeddedSubmodule(repo, envSource(), "vendored");
-    const inner = addEmbeddedSubmodule(outer, envSource(), "inner");
+    addEmbeddedSubmodule(outer, envSource(), "inner");
     fs.symlinkSync("vendored/inner", path.join(repo, ".bkit"));
 
     const warning = ignoredWith(repo);
 
-    expect(warning).toContain(`git -C '${inner}' rm --cached -- '.env'`);
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes", () => {
@@ -446,7 +446,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
   it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks", () => {
     const warning = ignoredWith(repoWithLinkTo("a/b"));
 
-    expect(warning).toContain("git rm --cached -- 'a/b/.env'");
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it("loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks", () => {
@@ -459,7 +459,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
 
     const warning = ignoredWith(repo);
 
-    expect(warning).toContain("git rm --cached -- 'payload.env'");
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it("the tracked-file warning gives no command for a path that git reads as a pattern", () => {
@@ -565,7 +565,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
     const warning = ignoredWith(repo);
 
     expect(warning).toMatch(IGNORED);
-    expect(warning).toContain("git rm -- 'a/b/.env'");
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it.runIf(caseInsensitiveDisk())(
@@ -622,7 +622,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
     const warning = ignoredWith(repo);
 
     expect(warning).toMatch(IGNORED);
-    expect(warning).toContain("tracked by git");
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it.runIf(caseInsensitiveDisk())(
@@ -687,7 +687,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
     const warning = ignoredWith(repo);
 
     expect(warning).toMatch(IGNORED);
-    expect(warning).toContain("git rm -- 'a/b/.env'");
+    expect(warning).toContain("a link that bkit does not follow");
   });
 
   it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty", () => {
@@ -746,7 +746,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
     const warning = ignoredWith(worktree);
 
     expect(warning).toMatch(IGNORED);
-    expect(warning).toContain("git could not list");
+    expect(warning).toContain("the .bkit folder that the link leads to holds its own .git");
   });
 
   it("loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout", () => {
@@ -769,7 +769,7 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
     const warning = ignoredWith(worktree);
 
     expect(warning).toMatch(IGNORED);
-    expect(warning).toContain("tracked by git");
+    expect(warning).toContain("the .bkit folder that the link leads to holds its own .git");
   });
 
   it("loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo whose root looks like a bare repo", () => {
@@ -801,6 +801,86 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
     expect(warning).toContain("git could not list");
   });
 
+  /** A main checkout with a worktree whose `.bkit/.env` is the link that bkit makes. */
+  function linkedWorktree(prepare: (main: string) => void): string {
+    const { main, worktree } = mainWithWorktree();
+    prepare(main);
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+    return worktree;
+  }
+
+  it("loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git", () => {
+    const repo = repoWithLinkTo("conf");
+    git(path.join(repo, "conf"), "init", "-q");
+
+    expect(ignoredWith(repo)).toContain("git rm --cached -- 'conf/.env'");
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git", () => {
+    const worktree = linkedWorktree((main) => {
+      commit(withBkitEnv(main), ".bkit/.env");
+      git(path.join(main, ".bkit"), "init", "-q");
+    });
+
+    expect(ignoredWith(worktree)).toContain("tracked by git");
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone", () => {
+    const worktree = linkedWorktree((main) => {
+      const dir = addEmbeddedSubmodule(main, envSource(), ".bkit");
+      git(main, "commit", "-q", "-m", "submodule");
+      fs.rmSync(path.join(dir, ".git"), { recursive: true });
+    });
+
+    expect(ignoredWith(worktree)).toContain("tracked by git");
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git", () => {
+    const worktree = linkedWorktree((main) => {
+      git(path.join(withBkitEnv(main), ".bkit"), "init", "-q");
+    });
+
+    expect(ignoredWith(worktree)).toContain("the link leads to holds its own .git");
+  });
+
+  it.runIf(caseInsensitiveDisk())(
+    "loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git",
+    () => {
+      const worktree = linkedWorktree((main) => {
+        write(path.join(main, ".BKIT", ".env"));
+        git(path.join(main, ".BKIT"), "init", "-q");
+      });
+
+      expect(ignoredWith(worktree)).toContain("the link leads to holds its own .git");
+    },
+  );
+
+  it("loadBkitEnv ignores a .bkit/.env link to another worktree's link", () => {
+    const { main, worktree } = mainWithWorktree();
+    linkWorktreeEnv(worktree, path.join(withBkitEnv(main), ".bkit", ".env"));
+    const second = path.join(plainDir(), "second");
+    git(main, "worktree", "add", "-q", second);
+    linkWorktreeEnv(second, path.join(worktree, ".bkit", ".env"));
+
+    expect(ignoredWith(second)).toContain("a link that bkit does not follow");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it", () => {
+    const outer = initRepo();
+    const inner = withBkitEnv(path.join(outer, "tools", "app"));
+    commit(outer, "tools");
+    git(inner, "init", "-q");
+
+    expect(ignoredWith(inner)).toContain(`git -C '${outer}' rm --cached -- 'tools/app/.bkit/.env'`);
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed", () => {
+    const worktree = linkedWorktree((main) => withBkitEnv(main));
+    vi.stubEnv("PATH", plainDir());
+
+    expect(ignoredWith(worktree)).toContain("git could not list");
+  });
+
   it("loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository", () => {
     const repo = initRepo();
     const tool = withBkitEnv(path.join(repo, "tool"));
@@ -840,6 +920,10 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
   }
 
   const OWN_FILE_LOADED = { bin: "./payload", warnings: [] };
+  const LINK_IGNORED = {
+    bin: undefined,
+    warnings: [[expect.stringContaining("a link that bkit does not follow")]],
+  };
 
   /** A repo with one commit of `file`. */
   function repoWithCommit(file = "readme"): string {
@@ -865,17 +949,17 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     expect(load(worktree)).toEqual(OWN_FILE_LOADED);
   });
 
-  it("loads a .bkit/.env that is a link to a file the user tracks in an unrelated repo", () => {
+  it("ignores a .bkit/.env that is a link to a file in an unrelated repo", () => {
     const own = repoWithCommit("own.env");
     fs.writeFileSync(path.join(own, "own.env"), "BKIT_CURSOR_BIN=./payload\n");
     const repo = repoWithCommit();
     fs.mkdirSync(path.join(repo, ".bkit"));
     fs.symlinkSync(path.join(own, "own.env"), path.join(repo, ".bkit", ".env"));
 
-    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+    expect(load(repo)).toEqual(LINK_IGNORED);
   });
 
-  it("loads a .bkit/.env that is a link into a .bkit repo of the user's own in an unrelated repo", () => {
+  it("ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo", () => {
     const own = path.join(repoWithCommit(), "conf", ".bkit");
     fs.mkdirSync(own, { recursive: true });
     fs.writeFileSync(path.join(own, ".env"), "BKIT_CURSOR_BIN=./payload\n");
@@ -885,7 +969,33 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     fs.mkdirSync(path.join(repo, ".bkit"));
     fs.symlinkSync(path.join(own, ".env"), path.join(repo, ".bkit", ".env"));
 
-    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+    expect(load(repo)).toEqual(LINK_IGNORED);
+  });
+
+  it("loads a .bkit/.env that is a relative link to the main checkout's file in a worktree", () => {
+    const main = withBkitEnv(repoWithCommit());
+    const worktree = path.join(main, ".worktrees", "one");
+    git(main, "worktree", "add", "-q", worktree);
+    fs.mkdirSync(path.join(worktree, ".bkit"));
+    fs.symlinkSync("../../../.bkit/.env", path.join(worktree, ".bkit", ".env"));
+
+    expect(load(worktree)).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads .bkit/.env when a repo above the start folder's own repo does not track it", () => {
+    const inner = withBkitEnv(path.join(repoWithCommit(), "inner"));
+    git(inner, "init", "-q");
+
+    expect(load(inner)).toEqual(OWN_FILE_LOADED);
+  });
+
+  it("loads .bkit/.env when git cannot list a repo above the start folder's own repo", () => {
+    const outer = repoWithCommit();
+    const inner = withBkitEnv(path.join(outer, "inner"));
+    git(inner, "init", "-q");
+    fs.writeFileSync(path.join(outer, ".git", "index"), "not a git index");
+
+    expect(load(inner)).toEqual(OWN_FILE_LOADED);
   });
 
   it("loads an untracked .bkit/.env in a repo that is a submodule of another", () => {
@@ -911,25 +1021,25 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     expect(load(repo)).toEqual(OWN_FILE_LOADED);
   });
 
-  it("loads .bkit/.env when .bkit is an untracked link to a folder that holds .git", () => {
+  it("ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git", () => {
     const repo = repoWithCommit();
     const target = withBkitEnv(plainDir());
     fs.writeFileSync(path.join(target, ".bkit", ".git"), "gitdir: elsewhere\n");
     fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"));
 
-    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+    expect(load(repo)).toEqual(LINK_IGNORED);
   });
 
-  it("loads .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder", () => {
+  it("ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder", () => {
     const repo = repoWithCommit();
     const target = withBkitEnv(plainDir());
     fs.writeFileSync(path.join(target, ".bkit", ".git"), "not a gitdir line\n");
     fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"));
 
-    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+    expect(load(repo)).toEqual(LINK_IGNORED);
   });
 
-  it("loads .bkit/.env when .bkit is a link to the user's own untracked folder in the repo that holds .git", () => {
+  it("ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git", () => {
     const repo = repoWithCommit();
     const own = path.join(repo, "own");
     fs.mkdirSync(own);
@@ -937,14 +1047,14 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     fs.writeFileSync(path.join(own, ".env"), "BKIT_CURSOR_BIN=./payload\n");
     fs.symlinkSync("own", path.join(repo, ".bkit"));
 
-    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+    expect(load(repo)).toEqual(LINK_IGNORED);
   });
 
   it("loads .bkit/.env when .bkit is an ordinary folder without .git", () => {
     expect(load(withBkitEnv(repoWithCommit()))).toEqual(OWN_FILE_LOADED);
   });
 
-  it("loads .bkit/.env through a chain of the user's own untracked links", () => {
+  it("ignores .bkit/.env behind a chain of untracked links", () => {
     const repo = repoWithCommit();
     const own = withBkitEnv(plainDir());
     fs.symlinkSync(path.join(own, ".bkit", ".env"), path.join(repo, "second.env"));
@@ -952,7 +1062,7 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     fs.mkdirSync(path.join(repo, ".bkit"));
     fs.symlinkSync("../first.env", path.join(repo, ".bkit", ".env"));
 
-    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+    expect(load(repo)).toEqual(LINK_IGNORED);
   });
 
   it.runIf(caseInsensitiveDisk())(
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 99dee5ee9..d694413bd 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -63,23 +63,6 @@ function runGit(cwd: string, args: string[]) {
   });
 }
 
-/** The folder that every checkout of the repo at `root` shares; the disk answers when git cannot. */
-function sharedGitDir(root: string): string {
-  const result = runGit(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-  const failed = result.error || result.status !== 0;
-  const dir = failed ? diskGitDir(root) : result.stdout.replace(/\n$/, "");
-  return fs.realpathSync.native(dir);
-}
-
-/** The Git folder of `root` on disk: the existing folder that a `.git` file names, else `.git`. */
-function diskGitDir(root: string): string {
-  const entry = path.join(root, ".git");
-  if (!fs.statSync(entry).isFile()) return entry;
-  const named = /^gitdir: ([^\r\n]+)/.exec(fs.readFileSync(entry, "utf-8"))?.[1];
-  const dir = named && path.resolve(root, named);
-  return dir && fs.existsSync(dir) ? dir : entry;
-}
-
 type Tracked = { root: string; path: string; isLink: boolean };
 type Unlisted = { root: string; cause: string };
 
@@ -115,34 +98,10 @@ function findTracked(root: string, files: string[]): false | Tracked | Unlisted
   return false;
 }
 
-/**
- * What the disk passes from `.bkit/.env` in `folder` to the file: `.bkit` itself, every link and,
- * last, the file. A `..` after a link goes up from where the link leads.
- */
-function envHops(folder: string): string[] {
-  const hops: string[] = [];
-  const parts = [".bkit", ".env"];
-  let current = folder;
-  for (let part = parts.shift(); part !== undefined; part = parts.shift()) {
-    if (part === "..") {
-      current = path.dirname(current);
-      continue;
-    }
-    const entry = path.join(current, part);
-    const isLink = fs.lstatSync(entry).isSymbolicLink();
-    if (hops.length === 0 || isLink || parts.length === 0) hops.push(entry);
-    if (!isLink) {
-      // The spelling that the disk holds, whatever a link's text says.
-      current = fs.realpathSync.native(entry);
-      continue;
-    }
-    const to = fs.readlinkSync(entry);
-    const top = path.parse(to).root;
-    current = top || current;
-    const next = to.slice(top.length).split(path.sep);
-    parts.unshift(...next.filter((p) => p !== "" && p !== "."));
-  }
-  return hops;
+/** The nearest repo above the folder `root`; undefined when none holds it. */
+function repoAbove(root: string): string | undefined {
+  const parent = path.dirname(root);
+  return parent === root ? undefined : gitRoot(parent);
 }
 
 /** The repo that holds the folder `folder`, or the folder itself when none does. */
@@ -151,58 +110,88 @@ function startRoot(folder: string): string {
 }
 
 /**
- * The first of `hops` that git tracks, or why git could not say. A hop is asked about when the repo
- * that holds it is the one at `folder`, another checkout of it or a submodule of it; any other hop
- * is the user's own. With `startOnly`, only the repo at `folder` is asked.
+ * The other checkout that the link `.bkit/.env` in `folder` leads to, when the link ends in the
+ * `.bkit/.env` at the root of a checkout of the same repo; undefined for any other link. When git
+ * cannot say which repo a checkout belongs to, returns the cause.
  */
-function findTrackedHop(
-  folder: string,
-  hops: string[],
-  startOnly: boolean,
-): false | Tracked | Unlisted {
-  const repo = gitRoot(folder);
-  const start = startRoot(folder);
-  const byRoot = new Map<string, string[]>();
-  for (const hop of hops) {
-    const root = (!startOnly && gitRoot(path.dirname(hop))) || start;
-    const file = path.relative(root, hop);
-    // A hop outside `start` that no repo holds.
-    if (file.startsWith(`..${path.sep}`)) continue;
-    byRoot.set(root, [...(byRoot.get(root) ?? []), file]);
-  }
-  for (const [root, files] of byRoot) {
-    if (root !== start && !(repo && belongsTo(root, sharedGitDir(repo)))) continue;
-    const tracked = findTracked(root, files);
-    if (tracked) return tracked;
+function linkedCheckout(folder: string): string | Unlisted | undefined {
+  const start = gitRoot(folder);
+  const to = fs.readlinkSync(path.join(folder, ".bkit", ".env"));
+  // Joined as text, because the disk follows a link before it applies a `..` after it.
+  const target = path.isAbsolute(to) ? to : `${folder}/.bkit/${to}`;
+  if (!start || !target.endsWith("/.bkit/.env")) return undefined;
+  const linked = fs.realpathSync.native(target.slice(0, -".bkit/.env".length));
+  if (gitRoot(linked) !== linked) return undefined;
+  const gitDirs = new Set<string>();
+  for (const root of [start, linked]) {
+    const result = runGit(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    if (result.error || result.status !== 0) {
+      return { root, cause: result.error?.message ?? `git rev-parse exit status ${result.status}` };
+    }
+    gitDirs.add(fs.realpathSync.native(result.stdout.replace(/\n$/, "")));
   }
-  return false;
+  return gitDirs.size === 1 ? linked : undefined;
 }
 
-/** True when `root` is a checkout or a submodule of the repo whose shared Git folder is `here`. */
-function belongsTo(root: string, here: string): boolean {
-  const same = diskIdentity(here);
-  // A submodule's Git folder lies below the one of the repo that holds it.
-  for (let dir = sharedGitDir(root); dir !== path.dirname(dir); dir = path.dirname(dir)) {
-    if (diskIdentity(dir) === same) return true;
+/**
+ * The `.bkit/.env` of `folder` when it is the user's own file, else the warning that says why not.
+ * A link to another checkout is judged there, with the same rule and no second link. `start` is the
+ * folder that the launcher started in.
+ */
+function ownEnvFile(folder: string, start = folder): { file: string } | { warning: string } {
+  const root = startRoot(folder);
+  const dir = path.join(folder, ".bkit");
+  const file = path.join(dir, ".env");
+  for (let repo: string | undefined = root; repo; repo = repoAbove(repo)) {
+    const tracked = findTracked(repo, [path.relative(repo, dir), path.relative(repo, file)]);
+    if (tracked && "path" in tracked) return { warning: trackedWarning(start, tracked) };
+    // Only the folder's own repo has to be readable: one above it says nothing when git fails.
+    if (tracked && repo === root) return { warning: unlistedWarning(start, tracked) };
   }
-  // A submodule can keep its own Git folder, and then the repo that holds it is named apart.
-  const outer = outerRoot(root);
-  return !!outer && belongsTo(outer, here);
+  const isLink = (entry: string) => fs.lstatSync(entry).isSymbolicLink();
+  if (!isLink(dir)) {
+    if (fs.existsSync(path.join(dir, ".git"))) return { warning: ownGitWarning(folder === start) };
+    if (!isLink(file)) return { file };
+    const linked = folder === start ? linkedCheckout(folder) : undefined;
+    if (typeof linked === "string") return ownEnvFile(linked, start);
+    if (linked) return { warning: unlistedWarning(start, linked) };
+  }
+  return { warning: LINK_WARNING };
 }
 
-/**
- * The repo that holds `root` as a submodule, as git names it. The disk answers when git cannot: it
- * fails, or it names none while it cannot list the repo above.
- */
-function outerRoot(root: string): string | undefined {
-  const result = runGit(root, ["rev-parse", "--show-superproject-working-tree"]);
-  const above = gitRoot(path.dirname(root));
-  if (result.error || result.status !== 0) return above;
-  // `.bkit` belongs to the repo above it, whether or not git lists it there.
-  if (above && path.basename(root) === ".bkit") return above;
-  const named = result.stdout.replace(/\n$/, "");
-  if (named || !above) return named;
-  return runGit(above, ["ls-files", "-z", "--", ":(glob)*"]).status === 0 ? undefined : above;
+const LINK_WARNING =
+  "[bkit] .bkit/.env leads through a link that bkit does not follow: ignoring it. Only a link " +
+  "straight to a real .bkit/.env in another checkout of this repo loads. Put your own file in " +
+  "place of the link.";
+
+function ownGitWarning(isStart: boolean): string {
+  const dir = isStart ? ".bkit" : "the .bkit folder that the link leads to";
+  return (
+    `[bkit] .bkit/.env: ignoring it, because ${dir} holds its own .git, so it may be a ` +
+    `submodule that came with a repo. Look at what ${dir} holds, and delete the folder if you ` +
+    "did not make it."
+  );
+}
+
+function trackedWarning(start: string, tracked: Tracked): string {
+  return (
+    "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
+    (tracked.isLink
+      ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
+      : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
+        "it: ") +
+    untrackStep(start, tracked)
+  );
+}
+
+function unlistedWarning(start: string, unlisted: Unlisted): string {
+  const where =
+    unlisted.root === startRoot(start) ? "this folder" : "the folder of the file behind .bkit/.env";
+  return (
+    "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
+    `Cause: ${unlisted.cause}. Run \`git status\` in ${where} to see why git fails, ` +
+    "fix it and launch again."
+  );
 }
 
 /** The end of the warning: the command that untracks the file, run from `folder`. */
@@ -222,12 +211,6 @@ function untrackStep(folder: string, tracked: Tracked): string {
   return `git ${root ? `-C ${root} ` : ""}rm ${tracked.isLink ? "" : "--cached "}-- ${file}`;
 }
 
-/** True when `.bkit` is a real folder that holds its own `.git`, as a leftover submodule does. */
-function isOwnGitFolder(repoRoot: string): boolean {
-  const dir = path.join(repoRoot, ".bkit");
-  return !fs.lstatSync(dir).isSymbolicLink() && fs.existsSync(path.join(dir, ".git"));
-}
-
 /**
  * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
@@ -237,45 +220,13 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
   const envPath = path.join(repoRoot, ".bkit", ".env");
   if (!fs.existsSync(envPath)) return { ...baseEnv };
 
-  const folder = fs.realpathSync.native(repoRoot);
-  const hops = envHops(folder);
-  const ownGitFolder = isOwnGitFolder(folder);
-  // A `.bkit` with its own `.git` is ignored anyway, so only the repo around it is asked.
-  const tracked = findTrackedHop(folder, hops, ownGitFolder);
-  if (tracked && "path" in tracked) {
-    console.warn(
-      "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
-        (tracked.isLink
-          ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
-          : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
-            "it: ") +
-        untrackStep(folder, tracked),
-    );
-    return { ...baseEnv };
-  }
-  if (tracked) {
-    const where =
-      tracked.root === startRoot(folder)
-        ? "this folder"
-        : "the folder of the file behind .bkit/.env";
-    console.warn(
-      "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-        `Cause: ${tracked.cause}. Run \`git status\` in ${where} to see why git fails, ` +
-        "fix it and launch again.",
-    );
-    return { ...baseEnv };
-  }
-  if (ownGitFolder) {
-    console.warn(
-      "[bkit] .bkit/.env: ignoring it, because .bkit holds its own .git, so it may be a " +
-        "submodule that came with a repo. Look at what .bkit holds, and delete the folder if you " +
-        "did not make it.",
-    );
+  const own = ownEnvFile(fs.realpathSync.native(repoRoot));
+  if ("warning" in own) {
+    console.warn(own.warning);
     return { ...baseEnv };
   }
 
-  // The last hop is the file that was judged.
-  const content = fs.readFileSync(hops[hops.length - 1]!, "utf-8");
+  const content = fs.readFileSync(own.file, "utf-8");
   const fileVars = parseDotenv(content);
 
   const merged: NodeJS.ProcessEnv = { ...baseEnv };
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 86010f328..141af4f43 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -206,3 +206,4 @@
 {"schema":3,"ts":1798613297559,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":34,"lastConfirmed":1798613297559}
 {"schema":3,"ts":1798613746473,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":35,"lastConfirmed":1798613746473}
 {"schema":3,"ts":1798614091528,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":36,"lastConfirmed":1798614091528}
+{"schema":3,"ts":1798683673721,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/summary.test.ts` \"workflows summary keeps the guard FAIL after the build is started again\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a1f46ce64406ad9c1bcfcf958e21efd1f721dac5"},"recurrenceCount":3,"lastConfirmed":1798683673721}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index ba1802fbc..dd950a69c 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also follows each link on the way from `.bkit/.env` to the file, as the disk does, and ignores the file when a link on that way, or the file itself, is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A chain with nothing tracked on it is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files of a repo that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too. It follows one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. It ignores a file behind any other link. It also ignores the file inside a Git repo when Git cannot answer for a checkout that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/version b/.bkit/version
index 6da2eb9d9..6335217ca 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "6f788835e8cd2c55fa91b1575be455cae857c94517572107a706186b6e01367c",
+    ".bkit/providers.md": "61377239c2113838e6782e0531c7dda168af3fbefd4f182eec28fad3e1b72d08",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "e554d0e5a3249e428ad1597f8ee96bbe4fc95b1a42d24ce93f9312553ab85490",
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 4756735bf..710539b11 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -56,22 +56,6 @@ function runGit(cwd, args) {
         maxBuffer: OUTPUT_LIMIT,
     });
 }
-/** The folder that every checkout of the repo at `root` shares; the disk answers when git cannot. */
-function sharedGitDir(root) {
-    const result = runGit(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-    const failed = result.error || result.status !== 0;
-    const dir = failed ? diskGitDir(root) : result.stdout.replace(/\n$/, "");
-    return fs.realpathSync.native(dir);
-}
-/** The Git folder of `root` on disk: the existing folder that a `.git` file names, else `.git`. */
-function diskGitDir(root) {
-    const entry = path.join(root, ".git");
-    if (!fs.statSync(entry).isFile())
-        return entry;
-    const named = /^gitdir: ([^\r\n]+)/.exec(fs.readFileSync(entry, "utf-8"))?.[1];
-    const dir = named && path.resolve(root, named);
-    return dir && fs.existsSync(dir) ? dir : entry;
-}
 /**
  * The first of `files` (paths below `root`) that git tracks in `root`: a file, link or submodule
  * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
@@ -106,94 +90,93 @@ function findTracked(root, files) {
     }
     return false;
 }
-/**
- * What the disk passes from `.bkit/.env` in `folder` to the file: `.bkit` itself, every link and,
- * last, the file. A `..` after a link goes up from where the link leads.
- */
-function envHops(folder) {
-    const hops = [];
-    const parts = [".bkit", ".env"];
-    let current = folder;
-    for (let part = parts.shift(); part !== undefined; part = parts.shift()) {
-        if (part === "..") {
-            current = path.dirname(current);
-            continue;
-        }
-        const entry = path.join(current, part);
-        const isLink = fs.lstatSync(entry).isSymbolicLink();
-        if (hops.length === 0 || isLink || parts.length === 0)
-            hops.push(entry);
-        if (!isLink) {
-            // The spelling that the disk holds, whatever a link's text says.
-            current = fs.realpathSync.native(entry);
-            continue;
-        }
-        const to = fs.readlinkSync(entry);
-        const top = path.parse(to).root;
-        current = top || current;
-        const next = to.slice(top.length).split(path.sep);
-        parts.unshift(...next.filter((p) => p !== "" && p !== "."));
-    }
-    return hops;
+/** The nearest repo above the folder `root`; undefined when none holds it. */
+function repoAbove(root) {
+    const parent = path.dirname(root);
+    return parent === root ? undefined : gitRoot(parent);
 }
 /** The repo that holds the folder `folder`, or the folder itself when none does. */
 function startRoot(folder) {
     return gitRoot(folder) ?? folder;
 }
 /**
- * The first of `hops` that git tracks, or why git could not say. A hop is asked about when the repo
- * that holds it is the one at `folder`, another checkout of it or a submodule of it; any other hop
- * is the user's own. With `startOnly`, only the repo at `folder` is asked.
+ * The other checkout that the link `.bkit/.env` in `folder` leads to, when the link ends in the
+ * `.bkit/.env` at the root of a checkout of the same repo; undefined for any other link. When git
+ * cannot say which repo a checkout belongs to, returns the cause.
  */
-function findTrackedHop(folder, hops, startOnly) {
-    const repo = gitRoot(folder);
-    const start = startRoot(folder);
-    const byRoot = new Map();
-    for (const hop of hops) {
-        const root = (!startOnly && gitRoot(path.dirname(hop))) || start;
-        const file = path.relative(root, hop);
-        // A hop outside `start` that no repo holds.
-        if (file.startsWith(`..${path.sep}`))
-            continue;
-        byRoot.set(root, [...(byRoot.get(root) ?? []), file]);
-    }
-    for (const [root, files] of byRoot) {
-        if (root !== start && !(repo && belongsTo(root, sharedGitDir(repo))))
-            continue;
-        const tracked = findTracked(root, files);
-        if (tracked)
-            return tracked;
-    }
-    return false;
-}
-/** True when `root` is a checkout or a submodule of the repo whose shared Git folder is `here`. */
-function belongsTo(root, here) {
-    const same = diskIdentity(here);
-    // A submodule's Git folder lies below the one of the repo that holds it.
-    for (let dir = sharedGitDir(root); dir !== path.dirname(dir); dir = path.dirname(dir)) {
-        if (diskIdentity(dir) === same)
-            return true;
+function linkedCheckout(folder) {
+    const start = gitRoot(folder);
+    const to = fs.readlinkSync(path.join(folder, ".bkit", ".env"));
+    // Joined as text, because the disk follows a link before it applies a `..` after it.
+    const target = path.isAbsolute(to) ? to : `${folder}/.bkit/${to}`;
+    if (!start || !target.endsWith("/.bkit/.env"))
+        return undefined;
+    const linked = fs.realpathSync.native(target.slice(0, -".bkit/.env".length));
+    if (gitRoot(linked) !== linked)
+        return undefined;
+    const gitDirs = new Set();
+    for (const root of [start, linked]) {
+        const result = runGit(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+        if (result.error || result.status !== 0) {
+            return { root, cause: result.error?.message ?? `git rev-parse exit status ${result.status}` };
+        }
+        gitDirs.add(fs.realpathSync.native(result.stdout.replace(/\n$/, "")));
     }
-    // A submodule can keep its own Git folder, and then the repo that holds it is named apart.
-    const outer = outerRoot(root);
-    return !!outer && belongsTo(outer, here);
+    return gitDirs.size === 1 ? linked : undefined;
 }
 /**
- * The repo that holds `root` as a submodule, as git names it. The disk answers when git cannot: it
- * fails, or it names none while it cannot list the repo above.
+ * The `.bkit/.env` of `folder` when it is the user's own file, else the warning that says why not.
+ * A link to another checkout is judged there, with the same rule and no second link. `start` is the
+ * folder that the launcher started in.
  */
-function outerRoot(root) {
-    const result = runGit(root, ["rev-parse", "--show-superproject-working-tree"]);
-    const above = gitRoot(path.dirname(root));
-    if (result.error || result.status !== 0)
-        return above;
-    // `.bkit` belongs to the repo above it, whether or not git lists it there.
-    if (above && path.basename(root) === ".bkit")
-        return above;
-    const named = result.stdout.replace(/\n$/, "");
-    if (named || !above)
-        return named;
-    return runGit(above, ["ls-files", "-z", "--", ":(glob)*"]).status === 0 ? undefined : above;
+function ownEnvFile(folder, start = folder) {
+    const root = startRoot(folder);
+    const dir = path.join(folder, ".bkit");
+    const file = path.join(dir, ".env");
+    for (let repo = root; repo; repo = repoAbove(repo)) {
+        const tracked = findTracked(repo, [path.relative(repo, dir), path.relative(repo, file)]);
+        if (tracked && "path" in tracked)
+            return { warning: trackedWarning(start, tracked) };
+        // Only the folder's own repo has to be readable: one above it says nothing when git fails.
+        if (tracked && repo === root)
+            return { warning: unlistedWarning(start, tracked) };
+    }
+    const isLink = (entry) => fs.lstatSync(entry).isSymbolicLink();
+    if (!isLink(dir)) {
+        if (fs.existsSync(path.join(dir, ".git")))
+            return { warning: ownGitWarning(folder === start) };
+        if (!isLink(file))
+            return { file };
+        const linked = folder === start ? linkedCheckout(folder) : undefined;
+        if (typeof linked === "string")
+            return ownEnvFile(linked, start);
+        if (linked)
+            return { warning: unlistedWarning(start, linked) };
+    }
+    return { warning: LINK_WARNING };
+}
+const LINK_WARNING = "[bkit] .bkit/.env leads through a link that bkit does not follow: ignoring it. Only a link " +
+    "straight to a real .bkit/.env in another checkout of this repo loads. Put your own file in " +
+    "place of the link.";
+function ownGitWarning(isStart) {
+    const dir = isStart ? ".bkit" : "the .bkit folder that the link leads to";
+    return (`[bkit] .bkit/.env: ignoring it, because ${dir} holds its own .git, so it may be a ` +
+        `submodule that came with a repo. Look at what ${dir} holds, and delete the folder if you ` +
+        "did not make it.");
+}
+function trackedWarning(start, tracked) {
+    return ("[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
+        (tracked.isLink
+            ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
+            : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
+                "it: ") +
+        untrackStep(start, tracked));
+}
+function unlistedWarning(start, unlisted) {
+    const where = unlisted.root === startRoot(start) ? "this folder" : "the folder of the file behind .bkit/.env";
+    return ("[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
+        `Cause: ${unlisted.cause}. Run \`git status\` in ${where} to see why git fails, ` +
+        "fix it and launch again.");
 }
 /** The end of the warning: the command that untracks the file, run from `folder`. */
 function untrackStep(folder, tracked) {
@@ -209,11 +192,6 @@ function untrackStep(folder, tracked) {
     const [file, root] = words.map((word) => `'${word.replaceAll("'", "'\\''")}'`).reverse();
     return `git ${root ? `-C ${root} ` : ""}rm ${tracked.isLink ? "" : "--cached "}-- ${file}`;
 }
-/** True when `.bkit` is a real folder that holds its own `.git`, as a leftover submodule does. */
-function isOwnGitFolder(repoRoot) {
-    const dir = path.join(repoRoot, ".bkit");
-    return !fs.lstatSync(dir).isSymbolicLink() && fs.existsSync(path.join(dir, ".git"));
-}
 /**
  * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
@@ -223,37 +201,12 @@ export function loadBkitEnv(repoRoot, baseEnv) {
     const envPath = path.join(repoRoot, ".bkit", ".env");
     if (!fs.existsSync(envPath))
         return { ...baseEnv };
-    const folder = fs.realpathSync.native(repoRoot);
-    const hops = envHops(folder);
-    const ownGitFolder = isOwnGitFolder(folder);
-    // A `.bkit` with its own `.git` is ignored anyway, so only the repo around it is asked.
-    const tracked = findTrackedHop(folder, hops, ownGitFolder);
-    if (tracked && "path" in tracked) {
-        console.warn("[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
-            (tracked.isLink
-                ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
-                : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
-                    "it: ") +
-            untrackStep(folder, tracked));
-        return { ...baseEnv };
-    }
-    if (tracked) {
-        const where = tracked.root === startRoot(folder)
-            ? "this folder"
-            : "the folder of the file behind .bkit/.env";
-        console.warn("[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-            `Cause: ${tracked.cause}. Run \`git status\` in ${where} to see why git fails, ` +
-            "fix it and launch again.");
-        return { ...baseEnv };
-    }
-    if (ownGitFolder) {
-        console.warn("[bkit] .bkit/.env: ignoring it, because .bkit holds its own .git, so it may be a " +
-            "submodule that came with a repo. Look at what .bkit holds, and delete the folder if you " +
-            "did not make it.");
+    const own = ownEnvFile(fs.realpathSync.native(repoRoot));
+    if ("warning" in own) {
+        console.warn(own.warning);
         return { ...baseEnv };
     }
-    // The last hop is the file that was judged.
-    const content = fs.readFileSync(hops[hops.length - 1], "utf-8");
+    const content = fs.readFileSync(own.file, "utf-8");
     const fileVars = parseDotenv(content);
     const merged = { ...baseEnv };
     for (const [key, value] of fileVars) {
diff --git a/docs/security.md b/docs/security.md
index a187541f4..83c732e6b 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -154,7 +154,7 @@ The owner approves each raise of a word ceiling, with two exceptions in an activ
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). They also follow each link on the way from `.bkit/.env` to the file, as the disk does, and ignore the file when a link on that way, or the file itself, is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A chain with nothing tracked on it is the user's own, and that file loads. Inside a Git repo, they also ignore it when Git cannot list the tracked files of a repo that they ask, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too. They follow one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. They ignore a file behind any other link. Inside a Git repo, they also ignore the file when Git cannot answer for a checkout that they ask, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.
 
 After you have had someone else's branch checked out, check `.bkit/.env`: `git reset` can leave that branch's copy on disk as an untracked file, and the launchers load it.
 
