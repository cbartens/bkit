diff --git a/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts b/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
index 410788f0a..25e1ca93e 100644
--- a/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
@@ -254,4 +254,115 @@ describe("ledger selection boundaries", () => {
     }
     expect(git(root, "diff", "--cached", "--name-only")).toBe("staged.md");
   });
+
+  it("subdirectory root refuses tracked or staged file ancestors at or above root", async () => {
+    const { EXIT_STAGE } = await import("./ledgers");
+
+    const stagedDeleted = repo();
+    put(stagedDeleted, "sub", "tracked ancestor\n");
+    git(stagedDeleted, "add", "--", "sub");
+    git(stagedDeleted, "commit", "-q", "-m", "tracked sub");
+    git(stagedDeleted, "rm", "-q", "--", "sub");
+    put(stagedDeleted, "sub/file.md", "replacement file\n");
+    put(stagedDeleted, "sub/deeper/leaf.md", "replacement leaf\n");
+
+    const unstagedDeleted = repo();
+    put(unstagedDeleted, "sub", "tracked ancestor\n");
+    git(unstagedDeleted, "add", "--", "sub");
+    git(unstagedDeleted, "commit", "-q", "-m", "tracked sub");
+    fs.unlinkSync(path.join(unstagedDeleted, "sub"));
+    put(unstagedDeleted, "sub/file.md", "replacement file\n");
+    put(unstagedDeleted, "sub/deeper/leaf.md", "replacement leaf\n");
+
+    const trackedSymlink = repo();
+    fs.symlinkSync("tracked.md", path.join(trackedSymlink, "sub"));
+    git(trackedSymlink, "add", "--", "sub");
+    git(trackedSymlink, "commit", "-q", "-m", "tracked symlink");
+    git(trackedSymlink, "rm", "-q", "--", "sub");
+    put(trackedSymlink, "sub/file.md", "replacement file\n");
+    put(trackedSymlink, "sub/deeper/leaf.md", "replacement leaf\n");
+
+    const stagedNew = repo();
+    put(stagedNew, "sub", "staged new ancestor\n");
+    put(stagedNew, "literal[ab]", "staged glob ancestor\n");
+    git(stagedNew, "--literal-pathspecs", "add", "--", "sub", "literal[ab]");
+    fs.unlinkSync(path.join(stagedNew, "sub"));
+    fs.unlinkSync(path.join(stagedNew, "literal[ab]"));
+    put(stagedNew, "sub/file.md", "replacement file\n");
+    put(stagedNew, "sub/deeper/leaf.md", "replacement leaf\n");
+    put(stagedNew, "literal[ab]/file.md", "replacement glob file\n");
+
+    for (const root of [stagedDeleted, unstagedDeleted, trackedSymlink, stagedNew]) {
+      const beforeHead = git(root, "rev-parse", "HEAD");
+      const index = path.join(root, ".git/index");
+      const beforeIndex = fs.readFileSync(index);
+      const cases: Array<[string, string]> = [
+        [path.join(root, "sub"), "file.md"],
+        [path.join(root, "sub"), "deeper/leaf.md"],
+        [path.join(root, "sub/deeper"), "leaf.md"],
+      ];
+      for (const [subRoot, name] of cases) {
+        let thrown: unknown;
+        try {
+          commitPath(subRoot, name);
+        } catch (err) {
+          thrown = err;
+        }
+        expect(thrown).toBeInstanceOf(CommandError);
+        expect(thrown).toMatchObject({
+          code: EXIT_STAGE,
+          message: expect.stringMatching(/ancestor/),
+        });
+        expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);
+        expect(fs.readFileSync(index)).toEqual(beforeIndex);
+      }
+    }
+    const beforeGlobHead = git(stagedNew, "rev-parse", "HEAD");
+    const stagedNewIndex = path.join(stagedNew, ".git/index");
+    const beforeGlobIndex = fs.readFileSync(stagedNewIndex);
+    let globThrown: unknown;
+    try {
+      commitPath(path.join(stagedNew, "literal[ab]"), "file.md");
+    } catch (err) {
+      globThrown = err;
+    }
+    expect(globThrown).toBeInstanceOf(CommandError);
+    expect(globThrown).toMatchObject({
+      code: EXIT_STAGE,
+      message: expect.stringMatching(/ancestor/),
+    });
+    expect(git(stagedNew, "rev-parse", "HEAD")).toBe(beforeGlobHead);
+    expect(fs.readFileSync(stagedNewIndex)).toEqual(beforeGlobIndex);
+    expect(git(stagedDeleted, "diff", "--cached", "--name-status")).toBe("D\tsub");
+    expect(git(unstagedDeleted, "ls-files", "--", "sub")).toBe("sub");
+    expect(git(trackedSymlink, "diff", "--cached", "--name-status")).toBe("D\tsub");
+    expect(git(stagedNew, "diff", "--cached", "--name-status")).toBe("A\tliteral[ab]\nA\tsub");
+
+    const validRoot = repo();
+    put(validRoot, "deeper", "top-level blob\n");
+    put(validRoot, "sub/deeper/leaf.md", "initial leaf\n");
+    put(validRoot, ":(top)/file.md", "initial magic\n");
+    git(
+      validRoot,
+      "--literal-pathspecs",
+      "add",
+      "--",
+      "deeper",
+      "sub/deeper/leaf.md",
+      ":(top)/file.md",
+    );
+    git(validRoot, "commit", "-q", "-m", "valid nested");
+    changes(validRoot);
+    put(validRoot, "sub/deeper/leaf.md", "updated leaf\n");
+    put(validRoot, ":(top)/file.md", "updated magic\n");
+    expect(commitPath(path.join(validRoot, "sub/deeper"), "leaf.md").outcome).toBe("committed");
+    expect(git(validRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
+      "sub/deeper/leaf.md",
+    );
+    expect(commitPath(path.join(validRoot, ":(top)"), "file.md").outcome).toBe("committed");
+    expect(git(validRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
+      ":(top)/file.md",
+    );
+    expect(git(validRoot, "diff", "--cached", "--name-only")).toBe("staged.md");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index c100d670f..94b848326 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -1247,10 +1247,24 @@ function commitOnePath(o: BookkeepingCommit, log: (m: string) => void): Bookkeep
   ) {
     throw new CommandError(EXIT_STAGE, `--path must name one file: ${inside}`);
   }
-  for (let parent = path.dirname(inside); parent !== "."; parent = path.dirname(parent)) {
-    const indexedParent = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
+  const top = gitRaw(root, ["rev-parse", "--show-toplevel"]);
+  const prefixRes = gitRaw(root, ["rev-parse", "--show-prefix"]);
+  const topRoot = top.stdout.replace(/\r?\n$/, "");
+  const prefix = prefixRes.stdout.replace(/\r?\n$/, "");
+  if (top.status !== 0 || topRoot === "" || prefixRes.status !== 0) {
+    throw new CommandError(EXIT_STAGE, `--path requires a git worktree: ${inside}`);
+  }
+  const posixInside = path.sep === "/" ? inside : inside.split(path.sep).join("/");
+  const normalizedPrefix = prefix === "" || prefix.endsWith("/") ? prefix : `${prefix}/`;
+  const repoInside = `${normalizedPrefix}${posixInside}`;
+  for (
+    let parent = path.posix.dirname(repoInside);
+    parent !== "." && parent !== "/";
+    parent = path.posix.dirname(parent)
+  ) {
+    const indexedParent = gitRaw(topRoot, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
     const headParent = hasHead
-      ? gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])
+      ? gitRaw(topRoot, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])
       : undefined;
     if (
       indexedParent.status !== 0 ||
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 59a53938c..e9c63d27d 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -990,10 +990,20 @@ function commitOnePath(o, log) {
         (stat === undefined && tracked.stdout !== `${inside}\0`)) {
         throw new CommandError(EXIT_STAGE, `--path must name one file: ${inside}`);
     }
-    for (let parent = path.dirname(inside); parent !== "."; parent = path.dirname(parent)) {
-        const indexedParent = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
+    const top = gitRaw(root, ["rev-parse", "--show-toplevel"]);
+    const prefixRes = gitRaw(root, ["rev-parse", "--show-prefix"]);
+    const topRoot = top.stdout.replace(/\r?\n$/, "");
+    const prefix = prefixRes.stdout.replace(/\r?\n$/, "");
+    if (top.status !== 0 || topRoot === "" || prefixRes.status !== 0) {
+        throw new CommandError(EXIT_STAGE, `--path requires a git worktree: ${inside}`);
+    }
+    const posixInside = path.sep === "/" ? inside : inside.split(path.sep).join("/");
+    const normalizedPrefix = prefix === "" || prefix.endsWith("/") ? prefix : `${prefix}/`;
+    const repoInside = `${normalizedPrefix}${posixInside}`;
+    for (let parent = path.posix.dirname(repoInside); parent !== "." && parent !== "/"; parent = path.posix.dirname(parent)) {
+        const indexedParent = gitRaw(topRoot, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
         const headParent = hasHead
-            ? gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])
+            ? gitRaw(topRoot, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])
             : undefined;
         if (indexedParent.status !== 0 ||
             indexedParent.stdout.split("\0").includes(parent) ||
