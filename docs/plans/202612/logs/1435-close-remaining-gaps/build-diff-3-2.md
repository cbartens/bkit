diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 660ecdb03..45eec8604 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also ignores the file when it leads through a link to a file that is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A link to anywhere else is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also follows each link on the way from `.bkit/.env` to the file, as the disk does, and ignores the file when a link on that way, or the file itself, is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A chain with nothing tracked on it is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files of a repo that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index c09f378b5..b012530b5 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -491,6 +491,342 @@ describe("loadBkitEnv with real git judges the file behind every link", () => {
 
     expect(ignoredWith(repo)).toContain("git rm --cached -- '.bkit/.env'");
   });
+
+  /** A main checkout with one empty commit, and a worktree of it made before anything else. */
+  function mainWithWorktree(main = initRepo()): { main: string; worktree: string } {
+    git(main, "commit", "-q", "--allow-empty", "-m", "first");
+    const worktree = path.join(plainDir(), "worktree");
+    git(main, "worktree", "add", "-q", worktree);
+    return { main, worktree };
+  }
+
+  /** Makes the worktree's `.bkit/.env` a link to `file`. */
+  function linkWorktreeEnv(worktree: string, file: string): void {
+    fs.mkdirSync(path.join(worktree, ".bkit"));
+    fs.symlinkSync(file, path.join(worktree, ".bkit", ".env"));
+  }
+
+  /** Writes `text` to `file`, making the folders above it. */
+  function write(file: string, text = "BKIT_CURSOR_BIN=./payload\n"): void {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, text);
+  }
+
+  /** Makes `file` a link with the text `to`, making the folders above it. */
+  function link(to: string, file: string): void {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.symlinkSync(to, file);
+  }
+
+  /** Commits the named paths of `repo`, ignored or not. */
+  function commit(repo: string, ...paths: string[]): void {
+    git(repo, "add", "-f", ...paths);
+    git(repo, "commit", "-q", "-m", "payload");
+  }
+
+  const IGNORED = /\.bkit\/\.env.*ignor/;
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track", () => {
+    const { main, worktree } = mainWithWorktree();
+    // Git's index holds each tracked path as bytes, so this name puts its own line into it.
+    write(path.join(main, "notes\nBKIT_CURSOR_BIN=payload\nend"), "");
+    link("../.git/index", path.join(main, ".bkit", ".env"));
+    commit(main, "-A");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain(`git -C '${main}' rm -- '.bkit/.env'`);
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo", () => {
+    const { main, worktree } = mainWithWorktree();
+    const outside = plainDir();
+    write(path.join(outside, ".env"));
+    link(outside, path.join(main, ".bkit"));
+    commit(main, ".bkit");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain(`git -C '${main}' rm -- '.bkit'`);
+  });
+
+  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo", () => {
+    const repo = initRepo();
+    const outside = path.join(plainDir(), "outside.env");
+    write(outside);
+    link(outside, path.join(repo, "a", "b", ".env"));
+    commit(repo, "a");
+    link("a/b", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git rm -- 'a/b/.env'");
+  });
+
+  it.runIf(caseInsensitiveDisk())(
+    "loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case",
+    () => {
+      const above = plainDir();
+      fs.mkdirSync(path.join(above, "Code", "main"), { recursive: true });
+      git(path.join(above, "Code", "main"), "init", "-q", "-b", "main");
+      git(path.join(above, "Code", "main"), "config", "user.email", "t@example.com");
+      git(path.join(above, "Code", "main"), "config", "user.name", "t");
+      git(path.join(above, "Code", "main"), "config", "commit.gpgsign", "false");
+      const { main, worktree } = mainWithWorktree(path.join(above, "Code", "main"));
+      linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+      fs.renameSync(path.join(above, "Code"), path.join(above, "code"));
+      const renamed = path.join(above, "code", "main");
+      write(path.join(renamed, ".bkit", ".env"));
+      commit(renamed, ".bkit/.env");
+
+      const warning = ignoredWith(worktree);
+
+      expect(warning).toMatch(IGNORED);
+      expect(warning).toContain("tracked by git");
+    },
+  );
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link", () => {
+    const { main, worktree } = mainWithWorktree();
+    write(path.join(main, "a", "tracked.env"));
+    write(path.join(main, "a", "b", "keep"), "");
+    link("a/b", path.join(main, "hop"));
+    // On disk `hop/..` is `a`; the text alone names the harmless file at the root.
+    link("../hop/../tracked.env", path.join(main, ".bkit", ".env"));
+    commit(main, "a", "hop", ".bkit/.env");
+    write(path.join(main, "tracked.env"), "HARMLESS=1\n");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("tracked by git");
+  });
+
+  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link", () => {
+    const repo = initRepo();
+    write(path.join(repo, "c", "tracked.env"));
+    write(path.join(repo, "c", "d", "keep"), "");
+    link("../../c/d", path.join(repo, "a", "b", "hop"));
+    // On disk `hop/..` is `c`; the text alone names the harmless file in `a/b`.
+    link("hop/../tracked.env", path.join(repo, "a", "b", ".env"));
+    commit(repo, "a", "c");
+    write(path.join(repo, "a", "b", "tracked.env"), "HARMLESS=1\n");
+    link("a/b", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("tracked by git");
+  });
+
+  it.runIf(caseInsensitiveDisk())(
+    "loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case",
+    () => {
+      const above = plainDir();
+      const before = path.join(above, "Main");
+      fs.mkdirSync(before);
+      git(before, "init", "-q", "-b", "main");
+      git(before, "config", "user.email", "t@example.com");
+      git(before, "config", "user.name", "t");
+      git(before, "config", "commit.gpgsign", "false");
+      const { main, worktree } = mainWithWorktree(before);
+      write(path.join(main, ".bkit", ".env"));
+      commit(main, ".bkit/.env");
+      linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+      fs.renameSync(before, path.join(above, "main"));
+
+      const warning = ignoredWith(worktree);
+
+      expect(warning).toMatch(IGNORED);
+      expect(warning).toContain("tracked by git");
+    },
+  );
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file", () => {
+    const { main, worktree } = mainWithWorktree();
+    write(path.join(main, ".gitignore"), "node_modules/\n");
+    write(path.join(main, "node_modules", "pkg", "env"));
+    link("../node_modules/pkg/env", path.join(main, ".bkit", ".env"));
+    commit(main, ".gitignore", ".bkit/.env");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain(`git -C '${main}' rm -- '.bkit/.env'`);
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder", () => {
+    const { main, worktree } = mainWithWorktree();
+    write(path.join(main, ".gitignore"), "node_modules/\n");
+    write(path.join(main, "node_modules", "pkg", ".env"));
+    link("node_modules/pkg", path.join(main, ".bkit"));
+    commit(main, ".gitignore", ".bkit");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain(`git -C '${main}' rm -- '.bkit'`);
+  });
+
+  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file", () => {
+    const repo = initRepo();
+    write(path.join(repo, ".gitignore"), "node_modules/\n");
+    write(path.join(repo, "node_modules", "pkg", "env"));
+    link("../../node_modules/pkg/env", path.join(repo, "a", "b", ".env"));
+    commit(repo, ".gitignore", "a");
+    link("a/b", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git rm -- 'a/b/.env'");
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty", () => {
+    const { main, worktree } = mainWithWorktree();
+    write(path.join(main, ".bkit", ".env"));
+    commit(main, ".bkit/.env");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+    fs.writeFileSync(path.join(main, ".git", "HEAD"), "");
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git could not list");
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file", () => {
+    const outer = initRepo();
+    git(outer, ...ALLOW_FILE, "submodule", "add", "-q", envSource(), "main");
+    const main = path.join(outer, "main");
+    git(main, "config", "user.email", "t@example.com");
+    git(main, "config", "user.name", "t");
+    git(main, "config", "commit.gpgsign", "false");
+    const { worktree } = mainWithWorktree(main);
+    write(path.join(main, ".bkit", ".env"));
+    commit(main, ".bkit/.env");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+    fs.writeFileSync(path.join(outer, ".git", "modules", "main", "HEAD"), "");
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git could not list");
+  });
+
+  it("loadBkitEnv ignores a .bkit/.env link to another worktree whose HEAD file is empty", () => {
+    const { main, worktree } = mainWithWorktree();
+    const other = path.join(plainDir(), "other");
+    git(main, "worktree", "add", "-q", other);
+    write(path.join(other, ".bkit", ".env"));
+    commit(other, ".bkit/.env");
+    linkWorktreeEnv(worktree, path.join(other, ".bkit", ".env"));
+    fs.writeFileSync(path.join(main, ".git", "worktrees", "other", "HEAD"), "");
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git could not list");
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone", () => {
+    const { main, worktree } = mainWithWorktree();
+    write(path.join(main, ".bkit", ".env"));
+    write(path.join(main, ".bkit", ".git"), "gitdir: ../.git/modules/.bkit\n");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git could not list");
+  });
+
+  it("loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout", () => {
+    const { main, worktree } = mainWithWorktree();
+    const vendored = addEmbeddedSubmodule(main, envSource(), "vendored");
+    git(main, "commit", "-q", "-m", "submodule");
+    linkWorktreeEnv(worktree, path.join(vendored, ".env"));
+    fs.writeFileSync(path.join(main, ".git", "index"), "not a git index");
+
+    expect(ignoredWith(worktree)).toMatch(IGNORED);
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder", () => {
+    const { main, worktree } = mainWithWorktree();
+    write(path.join(main, ".bkit", ".env"));
+    git(path.join(main, ".bkit"), "init", "-q", "-b", "main");
+    git(path.join(main, ".bkit"), "add", "-f", ".env");
+    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("tracked by git");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo whose root looks like a bare repo", () => {
+    const repo = initRepo();
+    write(path.join(repo, ".bkit", ".env"));
+    write(path.join(repo, "HEAD"), "ref: refs/heads/main\n");
+    write(path.join(repo, "config"), "[core]\n\tbare = false\n\tworktree = .\n");
+    write(path.join(repo, "objects", ".keep"), "");
+    write(path.join(repo, "refs", ".keep"), "");
+    commit(repo, ".");
+    fs.writeFileSync(path.join(repo, ".git", "HEAD"), "");
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git could not list");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo inside a healthy repo", () => {
+    const inner = path.join(initRepo(), "inner");
+    write(path.join(inner, ".bkit", ".env"));
+    git(inner, "init", "-q", "-b", "main");
+    git(inner, "add", "-f", ".bkit/.env");
+    fs.writeFileSync(path.join(inner, ".git", "HEAD"), "");
+
+    const warning = ignoredWith(inner);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("git could not list");
+  });
+
+  it("loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository", () => {
+    const repo = initRepo();
+    const tool = withBkitEnv(path.join(repo, "tool"));
+    write(path.join(tool, "HEAD"), "ref: refs/heads/main\n");
+    write(path.join(tool, "config"), "[core]\n\tbare = false\n\tworktree = .\n");
+    write(path.join(tool, "objects", ".keep"), "");
+    write(path.join(tool, "refs", ".keep"), "");
+    commit(repo, "tool");
+    // A stand-in `git` that drops the setting, then runs the real one, as an older Git ignores it.
+    const real = childProcess
+      .execFileSync("sh", ["-c", "command -v git"], { encoding: "utf-8" })
+      .trim();
+    const bin = plainDir();
+    write(
+      path.join(bin, "git"),
+      '#!/bin/sh\ncase "$1 $2" in "-c safe.bareRepository="*) shift 2 ;; esac\n' +
+        `exec '${real}' "$@"\n`,
+    );
+    fs.chmodSync(path.join(bin, "git"), 0o755);
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
+
+    const warning = ignoredWith(tool);
+
+    expect(warning).toMatch(IGNORED);
+    expect(warning).toContain("tracked by git");
+  });
 });
 
 describe("loadBkitEnv with real git still loads the user's own file", () => {
@@ -539,6 +875,19 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     expect(load(repo)).toEqual(OWN_FILE_LOADED);
   });
 
+  it("loads a .bkit/.env that is a link into a .bkit repo of the user's own in an unrelated repo", () => {
+    const own = path.join(repoWithCommit(), "conf", ".bkit");
+    fs.mkdirSync(own, { recursive: true });
+    fs.writeFileSync(path.join(own, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    git(own, "init", "-q", "-b", "main");
+    git(own, "add", "-f", ".env");
+    const repo = repoWithCommit();
+    fs.mkdirSync(path.join(repo, ".bkit"));
+    fs.symlinkSync(path.join(own, ".env"), path.join(repo, ".bkit", ".env"));
+
+    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+  });
+
   it("loads an untracked .bkit/.env in a repo that is a submodule of another", () => {
     const outer = initRepo();
     git(outer, ...ALLOW_FILE, "submodule", "add", "-q", repoWithCommit(), "inner");
@@ -571,6 +920,15 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
     expect(load(repo)).toEqual(OWN_FILE_LOADED);
   });
 
+  it("loads .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder", () => {
+    const repo = repoWithCommit();
+    const target = withBkitEnv(plainDir());
+    fs.writeFileSync(path.join(target, ".bkit", ".git"), "not a gitdir line\n");
+    fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"));
+
+    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+  });
+
   it("loads .bkit/.env when .bkit is a link to the user's own untracked folder in the repo that holds .git", () => {
     const repo = repoWithCommit();
     const own = path.join(repo, "own");
@@ -585,4 +943,38 @@ describe("loadBkitEnv with real git still loads the user's own file", () => {
   it("loads .bkit/.env when .bkit is an ordinary folder without .git", () => {
     expect(load(withBkitEnv(repoWithCommit()))).toEqual(OWN_FILE_LOADED);
   });
+
+  it("loads .bkit/.env through a chain of the user's own untracked links", () => {
+    const repo = repoWithCommit();
+    const own = withBkitEnv(plainDir());
+    fs.symlinkSync(path.join(own, ".bkit", ".env"), path.join(repo, "second.env"));
+    fs.symlinkSync("second.env", path.join(repo, "first.env"));
+    fs.mkdirSync(path.join(repo, ".bkit"));
+    fs.symlinkSync("../first.env", path.join(repo, ".bkit", ".env"));
+
+    expect(load(repo)).toEqual(OWN_FILE_LOADED);
+  });
+
+  it.runIf(caseInsensitiveDisk())(
+    "loads a worktree's link to the main checkout's untracked file after a letter-case rename",
+    () => {
+      const above = plainDir();
+      const before = path.join(above, "Main");
+      git(above, "clone", "-q", repoWithCommit(), before);
+      const worktree = path.join(plainDir(), "worktree");
+      git(before, "worktree", "add", "-q", "--detach", worktree);
+      withBkitEnv(before);
+      fs.mkdirSync(path.join(worktree, ".bkit"));
+      fs.symlinkSync(path.join(before, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));
+      fs.renameSync(before, path.join(above, "main"));
+
+      expect(load(worktree)).toEqual(OWN_FILE_LOADED);
+    },
+  );
+
+  it("loads an untracked .bkit/.env when the launcher starts in a subfolder of the repo", () => {
+    const repo = repoWithCommit();
+
+    expect(load(withBkitEnv(path.join(repo, "tool")))).toEqual(OWN_FILE_LOADED);
+  });
 });
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index d496f45bf..99dee5ee9 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -47,25 +47,37 @@ function diskIdentity(file: string): string | undefined {
   return `${stat.dev}:${stat.ino}`;
 }
 
-/** Runs `git` in `cwd`, whatever the shell exports and whatever repo the folder looks like. */
+/** Runs `git` in the repo root `cwd`, whatever the shell exports. */
 function runGit(cwd: string, args: string[]) {
-  // `safe.bareRepository=explicit`: git fails in a folder that only looks like a bare repo, so its
-  // answer never stands in for the answer of the repo that holds the folder.
+  // The shell's `GIT_*` variables can point git at another repo or change how it reads patterns.
+  const env = Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"));
+  // `safe.bareRepository=explicit`: with a broken `.git`, git would else answer for files beside it
+  // that look like a bare repo.
   return spawnSync("git", ["-c", "safe.bareRepository=explicit", ...args], {
     cwd,
-    // The shell's `GIT_*` variables can point git at another repo or change how it reads patterns.
-    env: Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"))),
+    // The ceiling keeps git from answering for a repo above `cwd` when it cannot open `cwd`.
+    env: { ...Object.fromEntries(env), GIT_CEILING_DIRECTORIES: path.dirname(cwd) },
     encoding: "utf-8",
     stdio: ["ignore", "pipe", "ignore"],
     maxBuffer: OUTPUT_LIMIT,
   });
 }
 
-/** The folder that every checkout of the repo at `dir` shares; undefined when git cannot say. */
-function sharedGitDir(dir: string): string | undefined {
-  const result = runGit(dir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-  if (result.error || result.status !== 0) return undefined;
-  return fs.realpathSync(result.stdout.replace(/\n$/, ""));
+/** The folder that every checkout of the repo at `root` shares; the disk answers when git cannot. */
+function sharedGitDir(root: string): string {
+  const result = runGit(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  const failed = result.error || result.status !== 0;
+  const dir = failed ? diskGitDir(root) : result.stdout.replace(/\n$/, "");
+  return fs.realpathSync.native(dir);
+}
+
+/** The Git folder of `root` on disk: the existing folder that a `.git` file names, else `.git`. */
+function diskGitDir(root: string): string {
+  const entry = path.join(root, ".git");
+  if (!fs.statSync(entry).isFile()) return entry;
+  const named = /^gitdir: ([^\r\n]+)/.exec(fs.readFileSync(entry, "utf-8"))?.[1];
+  const dir = named && path.resolve(root, named);
+  return dir && fs.existsSync(dir) ? dir : entry;
 }
 
 type Tracked = { root: string; path: string; isLink: boolean };
@@ -104,40 +116,102 @@ function findTracked(root: string, files: string[]): false | Tracked | Unlisted
 }
 
 /**
- * Asks `findTracked` about the file that `.bkit/.env` leads to through every link, when the folder
- * that holds it is this repo, another checkout of it or a submodule of it. A link to anywhere else
- * is the user's own.
+ * What the disk passes from `.bkit/.env` in `folder` to the file: `.bkit` itself, every link and,
+ * last, the file. A `..` after a link goes up from where the link leads.
  */
-function findTrackedTarget(repoRoot: string, envPath: string): false | Tracked | Unlisted {
-  const target = fs.realpathSync(envPath);
-  const root = gitRoot(path.dirname(target));
-  const here = root && sharedGitDir(repoRoot);
-  if (!root || !here || !belongsTo(root, here)) return false;
-  return findTracked(root, [path.relative(root, target)]);
+function envHops(folder: string): string[] {
+  const hops: string[] = [];
+  const parts = [".bkit", ".env"];
+  let current = folder;
+  for (let part = parts.shift(); part !== undefined; part = parts.shift()) {
+    if (part === "..") {
+      current = path.dirname(current);
+      continue;
+    }
+    const entry = path.join(current, part);
+    const isLink = fs.lstatSync(entry).isSymbolicLink();
+    if (hops.length === 0 || isLink || parts.length === 0) hops.push(entry);
+    if (!isLink) {
+      // The spelling that the disk holds, whatever a link's text says.
+      current = fs.realpathSync.native(entry);
+      continue;
+    }
+    const to = fs.readlinkSync(entry);
+    const top = path.parse(to).root;
+    current = top || current;
+    const next = to.slice(top.length).split(path.sep);
+    parts.unshift(...next.filter((p) => p !== "" && p !== "."));
+  }
+  return hops;
+}
+
+/** The repo that holds the folder `folder`, or the folder itself when none does. */
+function startRoot(folder: string): string {
+  return gitRoot(folder) ?? folder;
+}
+
+/**
+ * The first of `hops` that git tracks, or why git could not say. A hop is asked about when the repo
+ * that holds it is the one at `folder`, another checkout of it or a submodule of it; any other hop
+ * is the user's own. With `startOnly`, only the repo at `folder` is asked.
+ */
+function findTrackedHop(
+  folder: string,
+  hops: string[],
+  startOnly: boolean,
+): false | Tracked | Unlisted {
+  const repo = gitRoot(folder);
+  const start = startRoot(folder);
+  const byRoot = new Map<string, string[]>();
+  for (const hop of hops) {
+    const root = (!startOnly && gitRoot(path.dirname(hop))) || start;
+    const file = path.relative(root, hop);
+    // A hop outside `start` that no repo holds.
+    if (file.startsWith(`..${path.sep}`)) continue;
+    byRoot.set(root, [...(byRoot.get(root) ?? []), file]);
+  }
+  for (const [root, files] of byRoot) {
+    if (root !== start && !(repo && belongsTo(root, sharedGitDir(repo)))) continue;
+    const tracked = findTracked(root, files);
+    if (tracked) return tracked;
+  }
+  return false;
 }
 
 /** True when `root` is a checkout or a submodule of the repo whose shared Git folder is `here`. */
 function belongsTo(root: string, here: string): boolean {
-  const holder = sharedGitDir(root);
-  if (!holder) return false;
+  const same = diskIdentity(here);
   // A submodule's Git folder lies below the one of the repo that holds it.
-  if (`${holder}${path.sep}`.startsWith(`${here}${path.sep}`)) return true;
-  // A submodule can keep its own Git folder, and then Git names the repo that holds it.
-  const result = runGit(root, ["rev-parse", "--show-superproject-working-tree"]);
-  if (result.error || result.status !== 0) return false;
-  const outer = result.stdout.replace(/\n$/, "");
-  return outer !== "" && belongsTo(outer, here);
+  for (let dir = sharedGitDir(root); dir !== path.dirname(dir); dir = path.dirname(dir)) {
+    if (diskIdentity(dir) === same) return true;
+  }
+  // A submodule can keep its own Git folder, and then the repo that holds it is named apart.
+  const outer = outerRoot(root);
+  return !!outer && belongsTo(outer, here);
 }
 
-/** True when `root` is the folder that the launcher started in. */
-function isStartFolder(repoRoot: string, root: string): boolean {
-  return fs.realpathSync(root) === fs.realpathSync(repoRoot);
+/**
+ * The repo that holds `root` as a submodule, as git names it. The disk answers when git cannot: it
+ * fails, or it names none while it cannot list the repo above.
+ */
+function outerRoot(root: string): string | undefined {
+  const result = runGit(root, ["rev-parse", "--show-superproject-working-tree"]);
+  const above = gitRoot(path.dirname(root));
+  if (result.error || result.status !== 0) return above;
+  // `.bkit` belongs to the repo above it, whether or not git lists it there.
+  if (above && path.basename(root) === ".bkit") return above;
+  const named = result.stdout.replace(/\n$/, "");
+  if (named || !above) return named;
+  return runGit(above, ["ls-files", "-z", "--", ":(glob)*"]).status === 0 ? undefined : above;
 }
 
-/** The end of the warning: the command that untracks the file, run from `repoRoot`. */
-function untrackStep(repoRoot: string, tracked: Tracked): string {
-  const here = isStartFolder(repoRoot, tracked.root);
-  const words = here ? [tracked.path] : [tracked.root, tracked.path];
+/** The end of the warning: the command that untracks the file, run from `folder`. */
+function untrackStep(folder: string, tracked: Tracked): string {
+  const here = tracked.root === startRoot(folder);
+  // `git rm` reads a path from the folder that it runs in.
+  const below = here ? path.relative(tracked.root, folder).split(path.sep).join("/") : "";
+  const listed = below ? path.posix.relative(below, tracked.path) : tracked.path;
+  const words = here ? [listed] : [tracked.root, listed];
   // Git reads these as a pattern, or the terminal hides or acts on them.
   if (
     words.some((word) => /^:|[*?[\\\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/u.test(word))
@@ -163,9 +237,11 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
   const envPath = path.join(repoRoot, ".bkit", ".env");
   if (!fs.existsSync(envPath)) return { ...baseEnv };
 
-  const own = findTracked(repoRoot, [".bkit", path.join(".bkit", ".env")]);
-  const ownGitFolder = !own && isOwnGitFolder(repoRoot);
-  const tracked = own || (!ownGitFolder && findTrackedTarget(repoRoot, envPath));
+  const folder = fs.realpathSync.native(repoRoot);
+  const hops = envHops(folder);
+  const ownGitFolder = isOwnGitFolder(folder);
+  // A `.bkit` with its own `.git` is ignored anyway, so only the repo around it is asked.
+  const tracked = findTrackedHop(folder, hops, ownGitFolder);
   if (tracked && "path" in tracked) {
     console.warn(
       "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
@@ -173,17 +249,18 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
           ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
           : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
             "it: ") +
-        untrackStep(repoRoot, tracked),
+        untrackStep(folder, tracked),
     );
     return { ...baseEnv };
   }
   if (tracked) {
-    const folder = isStartFolder(repoRoot, tracked.root)
-      ? "this folder"
-      : "the folder of the file behind .bkit/.env";
+    const where =
+      tracked.root === startRoot(folder)
+        ? "this folder"
+        : "the folder of the file behind .bkit/.env";
     console.warn(
       "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-        `Cause: ${tracked.cause}. Run \`git status\` in ${folder} to see why git fails, ` +
+        `Cause: ${tracked.cause}. Run \`git status\` in ${where} to see why git fails, ` +
         "fix it and launch again.",
     );
     return { ...baseEnv };
@@ -197,7 +274,8 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
     return { ...baseEnv };
   }
 
-  const content = fs.readFileSync(envPath, "utf-8");
+  // The last hop is the file that was judged.
+  const content = fs.readFileSync(hops[hops.length - 1]!, "utf-8");
   const fileVars = parseDotenv(content);
 
   const merged: NodeJS.ProcessEnv = { ...baseEnv };
diff --git a/.bkit/providers.md b/.bkit/providers.md
index bf3a6434a..ba1802fbc 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -130,7 +130,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also ignores the file when it leads through a link to a file that is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A link to anywhere else is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program. The launcher ignores the file when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). It also follows each link on the way from `.bkit/.env` to the file, as the disk does, and ignores the file when a link on that way, or the file itself, is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A chain with nothing tracked on it is the user's own, and that file loads. It also ignores the file inside a Git repo when Git cannot list the tracked files of a repo that it asks, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/version b/.bkit/version
index 694ed00bd..6da2eb9d9 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "6b5f658910dd5bc20a6fac110c38ee29db27383d9a5b575cfcef42026b0580a5",
+    ".bkit/providers.md": "6f788835e8cd2c55fa91b1575be455cae857c94517572107a706186b6e01367c",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "e554d0e5a3249e428ad1597f8ee96bbe4fc95b1a42d24ce93f9312553ab85490",
diff --git a/DETAILS.md b/DETAILS.md
index dec33960a..a2c0b7e3a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3083 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3086 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 5a7dfd0aa..4756735bf 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -41,25 +41,36 @@ function diskIdentity(file) {
     const stat = fs.lstatSync(file, { bigint: true });
     return `${stat.dev}:${stat.ino}`;
 }
-/** Runs `git` in `cwd`, whatever the shell exports and whatever repo the folder looks like. */
+/** Runs `git` in the repo root `cwd`, whatever the shell exports. */
 function runGit(cwd, args) {
-    // `safe.bareRepository=explicit`: git fails in a folder that only looks like a bare repo, so its
-    // answer never stands in for the answer of the repo that holds the folder.
+    // The shell's `GIT_*` variables can point git at another repo or change how it reads patterns.
+    const env = Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"));
+    // `safe.bareRepository=explicit`: with a broken `.git`, git would else answer for files beside it
+    // that look like a bare repo.
     return spawnSync("git", ["-c", "safe.bareRepository=explicit", ...args], {
         cwd,
-        // The shell's `GIT_*` variables can point git at another repo or change how it reads patterns.
-        env: Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"))),
+        // The ceiling keeps git from answering for a repo above `cwd` when it cannot open `cwd`.
+        env: { ...Object.fromEntries(env), GIT_CEILING_DIRECTORIES: path.dirname(cwd) },
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "ignore"],
         maxBuffer: OUTPUT_LIMIT,
     });
 }
-/** The folder that every checkout of the repo at `dir` shares; undefined when git cannot say. */
-function sharedGitDir(dir) {
-    const result = runGit(dir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-    if (result.error || result.status !== 0)
-        return undefined;
-    return fs.realpathSync(result.stdout.replace(/\n$/, ""));
+/** The folder that every checkout of the repo at `root` shares; the disk answers when git cannot. */
+function sharedGitDir(root) {
+    const result = runGit(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    const failed = result.error || result.status !== 0;
+    const dir = failed ? diskGitDir(root) : result.stdout.replace(/\n$/, "");
+    return fs.realpathSync.native(dir);
+}
+/** The Git folder of `root` on disk: the existing folder that a `.git` file names, else `.git`. */
+function diskGitDir(root) {
+    const entry = path.join(root, ".git");
+    if (!fs.statSync(entry).isFile())
+        return entry;
+    const named = /^gitdir: ([^\r\n]+)/.exec(fs.readFileSync(entry, "utf-8"))?.[1];
+    const dir = named && path.resolve(root, named);
+    return dir && fs.existsSync(dir) ? dir : entry;
 }
 /**
  * The first of `files` (paths below `root`) that git tracks in `root`: a file, link or submodule
@@ -96,41 +107,101 @@ function findTracked(root, files) {
     return false;
 }
 /**
- * Asks `findTracked` about the file that `.bkit/.env` leads to through every link, when the folder
- * that holds it is this repo, another checkout of it or a submodule of it. A link to anywhere else
- * is the user's own.
+ * What the disk passes from `.bkit/.env` in `folder` to the file: `.bkit` itself, every link and,
+ * last, the file. A `..` after a link goes up from where the link leads.
  */
-function findTrackedTarget(repoRoot, envPath) {
-    const target = fs.realpathSync(envPath);
-    const root = gitRoot(path.dirname(target));
-    const here = root && sharedGitDir(repoRoot);
-    if (!root || !here || !belongsTo(root, here))
-        return false;
-    return findTracked(root, [path.relative(root, target)]);
+function envHops(folder) {
+    const hops = [];
+    const parts = [".bkit", ".env"];
+    let current = folder;
+    for (let part = parts.shift(); part !== undefined; part = parts.shift()) {
+        if (part === "..") {
+            current = path.dirname(current);
+            continue;
+        }
+        const entry = path.join(current, part);
+        const isLink = fs.lstatSync(entry).isSymbolicLink();
+        if (hops.length === 0 || isLink || parts.length === 0)
+            hops.push(entry);
+        if (!isLink) {
+            // The spelling that the disk holds, whatever a link's text says.
+            current = fs.realpathSync.native(entry);
+            continue;
+        }
+        const to = fs.readlinkSync(entry);
+        const top = path.parse(to).root;
+        current = top || current;
+        const next = to.slice(top.length).split(path.sep);
+        parts.unshift(...next.filter((p) => p !== "" && p !== "."));
+    }
+    return hops;
+}
+/** The repo that holds the folder `folder`, or the folder itself when none does. */
+function startRoot(folder) {
+    return gitRoot(folder) ?? folder;
+}
+/**
+ * The first of `hops` that git tracks, or why git could not say. A hop is asked about when the repo
+ * that holds it is the one at `folder`, another checkout of it or a submodule of it; any other hop
+ * is the user's own. With `startOnly`, only the repo at `folder` is asked.
+ */
+function findTrackedHop(folder, hops, startOnly) {
+    const repo = gitRoot(folder);
+    const start = startRoot(folder);
+    const byRoot = new Map();
+    for (const hop of hops) {
+        const root = (!startOnly && gitRoot(path.dirname(hop))) || start;
+        const file = path.relative(root, hop);
+        // A hop outside `start` that no repo holds.
+        if (file.startsWith(`..${path.sep}`))
+            continue;
+        byRoot.set(root, [...(byRoot.get(root) ?? []), file]);
+    }
+    for (const [root, files] of byRoot) {
+        if (root !== start && !(repo && belongsTo(root, sharedGitDir(repo))))
+            continue;
+        const tracked = findTracked(root, files);
+        if (tracked)
+            return tracked;
+    }
+    return false;
 }
 /** True when `root` is a checkout or a submodule of the repo whose shared Git folder is `here`. */
 function belongsTo(root, here) {
-    const holder = sharedGitDir(root);
-    if (!holder)
-        return false;
+    const same = diskIdentity(here);
     // A submodule's Git folder lies below the one of the repo that holds it.
-    if (`${holder}${path.sep}`.startsWith(`${here}${path.sep}`))
-        return true;
-    // A submodule can keep its own Git folder, and then Git names the repo that holds it.
+    for (let dir = sharedGitDir(root); dir !== path.dirname(dir); dir = path.dirname(dir)) {
+        if (diskIdentity(dir) === same)
+            return true;
+    }
+    // A submodule can keep its own Git folder, and then the repo that holds it is named apart.
+    const outer = outerRoot(root);
+    return !!outer && belongsTo(outer, here);
+}
+/**
+ * The repo that holds `root` as a submodule, as git names it. The disk answers when git cannot: it
+ * fails, or it names none while it cannot list the repo above.
+ */
+function outerRoot(root) {
     const result = runGit(root, ["rev-parse", "--show-superproject-working-tree"]);
+    const above = gitRoot(path.dirname(root));
     if (result.error || result.status !== 0)
-        return false;
-    const outer = result.stdout.replace(/\n$/, "");
-    return outer !== "" && belongsTo(outer, here);
-}
-/** True when `root` is the folder that the launcher started in. */
-function isStartFolder(repoRoot, root) {
-    return fs.realpathSync(root) === fs.realpathSync(repoRoot);
+        return above;
+    // `.bkit` belongs to the repo above it, whether or not git lists it there.
+    if (above && path.basename(root) === ".bkit")
+        return above;
+    const named = result.stdout.replace(/\n$/, "");
+    if (named || !above)
+        return named;
+    return runGit(above, ["ls-files", "-z", "--", ":(glob)*"]).status === 0 ? undefined : above;
 }
-/** The end of the warning: the command that untracks the file, run from `repoRoot`. */
-function untrackStep(repoRoot, tracked) {
-    const here = isStartFolder(repoRoot, tracked.root);
-    const words = here ? [tracked.path] : [tracked.root, tracked.path];
+/** The end of the warning: the command that untracks the file, run from `folder`. */
+function untrackStep(folder, tracked) {
+    const here = tracked.root === startRoot(folder);
+    // `git rm` reads a path from the folder that it runs in.
+    const below = here ? path.relative(tracked.root, folder).split(path.sep).join("/") : "";
+    const listed = below ? path.posix.relative(below, tracked.path) : tracked.path;
+    const words = here ? [listed] : [tracked.root, listed];
     // Git reads these as a pattern, or the terminal hides or acts on them.
     if (words.some((word) => /^:|[*?[\\\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/u.test(word))) {
         return "its path holds special characters, so find it with `git ls-files`";
@@ -152,24 +223,26 @@ export function loadBkitEnv(repoRoot, baseEnv) {
     const envPath = path.join(repoRoot, ".bkit", ".env");
     if (!fs.existsSync(envPath))
         return { ...baseEnv };
-    const own = findTracked(repoRoot, [".bkit", path.join(".bkit", ".env")]);
-    const ownGitFolder = !own && isOwnGitFolder(repoRoot);
-    const tracked = own || (!ownGitFolder && findTrackedTarget(repoRoot, envPath));
+    const folder = fs.realpathSync.native(repoRoot);
+    const hops = envHops(folder);
+    const ownGitFolder = isOwnGitFolder(folder);
+    // A `.bkit` with its own `.git` is ignored anyway, so only the repo around it is asked.
+    const tracked = findTrackedHop(folder, hops, ownGitFolder);
     if (tracked && "path" in tracked) {
         console.warn("[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
             (tracked.isLink
                 ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
                 : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
                     "it: ") +
-            untrackStep(repoRoot, tracked));
+            untrackStep(folder, tracked));
         return { ...baseEnv };
     }
     if (tracked) {
-        const folder = isStartFolder(repoRoot, tracked.root)
+        const where = tracked.root === startRoot(folder)
             ? "this folder"
             : "the folder of the file behind .bkit/.env";
         console.warn("[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
-            `Cause: ${tracked.cause}. Run \`git status\` in ${folder} to see why git fails, ` +
+            `Cause: ${tracked.cause}. Run \`git status\` in ${where} to see why git fails, ` +
             "fix it and launch again.");
         return { ...baseEnv };
     }
@@ -179,7 +252,8 @@ export function loadBkitEnv(repoRoot, baseEnv) {
             "did not make it.");
         return { ...baseEnv };
     }
-    const content = fs.readFileSync(envPath, "utf-8");
+    // The last hop is the file that was judged.
+    const content = fs.readFileSync(hops[hops.length - 1], "utf-8");
     const fileVars = parseDotenv(content);
     const merged = { ...baseEnv };
     for (const [key, value] of fileVars) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 9897409e0..490635f52 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3083 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3086 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 9bafa0a25..01fdfed24 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -204,3 +204,4 @@
 {"schema":3,"ts":1798634356145,"firstTs":1798634347349,"updates":2,"kind":"knowledge","key":"tests-changed-ignores-the-lock-wait-env-var-use-lock-wait-s","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/tests-changed.ts"],"summary":"`bkit tests changed` overwrites `LOCAL_STACK_LOCK_WAIT_S`, so a longer wait for the tests lock needs `--lock-wait-s`","description":"On a busy machine `bkit tests changed` gives up in the tests line with exit 81 although `LOCAL_STACK_LOCK_WAIT_S` is set to a long wait.","rootCause":"The verb passes its own wait budget to the gate it starts.","remediation":"Run `bkit tests changed --lock-wait-s=7200`. Set `LOCAL_STACK_LOCK_WAIT_S=7200` only for a command that does not take the option, such as `pnpm bkit:generate`. A run that gave up in the line did not run, so start it again.","status":"ACTIVE"}
 {"schema":3,"ts":1798611628759,"firstTs":1798611628759,"updates":1,"kind":"knowledge","key":"folder-walking-guards-are-skipped-by-the-changed-file-gate","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-failure-remediate","subagent":"bkit-debug-failure-remediate","model":"claude-sonnet-5-6"},"references":["1383","scripts/gate/bkit-gate-changed.mjs",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts"],"summary":"The changed-file gate passes a new or edited test file that breaks a guard which walks all test files","description":"`vitest-timeout-budget.test.ts` reads every test file from disk, so it neither imports nor names the changed file and `bkit tests changed` does not select it. A bare test limit shows only at a full unit run.","rootCause":"`bkit-gate-changed.mjs` selects tests that import or name a changed path.","remediation":"After adding or editing a test file, also run `pnpm exec vitest run .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`. Write a test's own limit as `localLimit(ms)` and run prettier, which splits the `it()` call over more lines.","status":"ACTIVE"}
 {"schema":3,"ts":1798624347767,"firstTs":1798624347767,"updates":1,"kind":"knowledge","key":"bkit-tests-ignores-lock-wait-env-use-lock-wait-s","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/commands/workflow/tests.ts","scripts/ci/bkit-machine-lock.sh"],"status":"ACTIVE","summary":"`bkit tests run` and `bkit tests changed` ignore LOCAL_STACK_LOCK_WAIT_S from the shell, so only --lock-wait-s sets how long they wait for a test place","rootCause":"Both commands set LOCAL_STACK_LOCK_WAIT_S themselves, from --lock-wait-s or else from BKIT_LOCK_WAIT_S (1200 seconds in .claude/settings.json). With a long queue a run gives up after 20 minutes with exit 81 and goes to the back of the queue.","remediation":"Pass --lock-wait-s=7200 when several runs share the computer. For scripts that call bkit-machine-lock.sh directly, LOCAL_STACK_LOCK_WAIT_S in front of the command works."}
+{"schema":3,"ts":1798674996116,"firstTs":1798674996116,"updates":1,"kind":"knowledge","key":"git-show-superproject-silent-when-parent-index-unreadable","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build:tasks"},"references":[".bkit/core/engine/commands/launch.ts"],"status":"ACTIVE","summary":"git rev-parse --show-superproject-working-tree exits 0 with empty output when it cannot list the repo above, not only when there is no superproject","rootCause":"Git treats a failing listing in the parent folder as an unrelated or missing parent repo and reports no superproject.","remediation":"On an empty answer, list the repo found above on disk. If that listing fails, treat the answer as unknown."}
diff --git a/docs/security.md b/docs/security.md
index f2d60ec5c..a187541f4 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -154,7 +154,7 @@ The owner approves each raise of a word ceiling, with two exceptions in an activ
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). They also ignore the file when it leads through a link to a file that is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A link to anywhere else is the user's own, and that file loads. Inside a Git repo, they also ignore it when Git cannot list the tracked files, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). They also follow each link on the way from `.bkit/.env` to the file, as the disk does, and ignore the file when a link on that way, or the file itself, is tracked in this repo, in another checkout of it (such as the main checkout of a worktree) or in a submodule of it. A chain with nothing tracked on it is the user's own, and that file loads. Inside a Git repo, they also ignore it when Git cannot list the tracked files of a repo that they ask, and the warning names the cause. Each warning says what to do next, and the launch uses the shell environment and the default binary. The file still loads when Git is not installed.
 
 After you have had someone else's branch checked out, check `.bkit/.env`: `git reset` can leave that branch's copy on disk as an untracked file, and the launchers load it.
 
