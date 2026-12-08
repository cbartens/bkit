diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index a6164adc6..0d2bc3dd5 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -1066,6 +1066,156 @@ describe("bkit worktrees setup — mint (resume)", () => {
     expect(snapshot()).toBe(statusBefore);
   });
 
+  it("build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "export const a = 1;\n" });
+    git(f.repo, "config", "diff.external", "/bin/echo");
+    git(f.repo, "config", "diff.noprefix", "true");
+    git(f.repo, "config", "color.diff", "always");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "export const a = 2;\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["src/app.ts"]);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe(
+      "export const a = 1;\n",
+    );
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/app.ts"), "utf-8")).toBe(
+      "export const a = 2;\n",
+    );
+  });
+
+  it("build: a leftover with a textconv diff driver is set aside byte for byte", async () => {
+    const f = await minted();
+    const driver = path.join(path.dirname(f.repo), "upper.sh");
+    fs.writeFileSync(driver, '#!/bin/sh\ntr a-z A-Z < "$1"\n');
+    fs.chmodSync(driver, 0o755);
+    commitTracked(f, {
+      ".gitattributes": "*.lockb diff=lockb\n",
+      "deps.lockb": "original lock\n",
+    });
+    git(f.repo, "config", "diff.lockb.textconv", driver);
+    const edited = "edited lock bytes\n";
+    fs.writeFileSync(path.join(wtOf(f), "deps.lockb"), edited);
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["deps.lockb"]);
+    expect(fs.readFileSync(path.join(wtOf(f), "deps.lockb"), "utf-8")).toBe("original lock\n");
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "deps.lockb"), "utf-8")).toBe(edited);
+  });
+
+  it("build: a staged leftover deleted from the tree never rides into the carry commit", async () => {
+    const f = await minted();
+    fs.mkdirSync(path.join(wtOf(f), "src"), { recursive: true });
+    fs.writeFileSync(path.join(wtOf(f), "src/staged.ts"), "staged\n");
+    git(wtOf(f), "add", "--", "src/staged.ts");
+    fs.rmSync(path.join(wtOf(f), "src/staged.ts"));
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(git(wtOf(f), "ls-files", "src/staged.ts")).toBe("");
+  });
+
+  it("build: a staged edit whose tree copy is back at HEAD is set aside, not committed", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    git(wtOf(f), "add", "--", "src/app.ts");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "one\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(git(wtOf(f), "show", "HEAD:src/app.ts")).toBe("one");
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(r.json.asidePatch).not.toBeNull();
+    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("+two");
+  });
+
+  it("build: a leftover nested git repository never crashes the resume and keeps its files", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    const nested = path.join(wtOf(f), "vendor/lib");
+    fs.mkdirSync(nested, { recursive: true });
+    expect(g(nested, "init", "-q").status).toBe(0);
+    fs.writeFileSync(path.join(nested, "kept.txt"), "kept\n");
+    expect(g(nested, "add", "kept.txt").status).toBe(0);
+    expect(g(nested, "commit", "-q", "-m", "inner").status).toBe(0);
+    fs.writeFileSync(path.join(nested, "wip.txt"), "work in progress\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(fs.readFileSync(path.join(nested, "wip.txt"), "utf-8")).toBe("work in progress\n");
+    expect(r.json.carriedAside).toEqual(["src/app.ts"]);
+    expect(r.err).toContain("vendor/lib/");
+  });
+
+  it("build: a failed HEAD listing stops the set-aside before any tracked file is touched", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const realGit = spawnSync("which", ["git"], { encoding: "utf-8" }).stdout.trim();
+    const shim = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-gitshim-")));
+    dirs.push(shim);
+    fs.writeFileSync(
+      path.join(shim, "git"),
+      `#!/bin/sh\ncase "$*" in\n  *"ls-tree -r -z --name-only HEAD"*) exit 1 ;;\nesac\nexec "${realGit}" "$@"\n`,
+    );
+    fs.chmodSync(path.join(shim, "git"), 0o755);
+    const head = git(wtOf(f), "rev-parse", "HEAD");
+    process.env.PATH = `${shim}${path.delimiter}${process.env.PATH}`;
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    process.env.PATH = savedPath;
+    expect(r.code).toBe(9);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe("two\n");
+    expect(git(wtOf(f), "ls-files", "src/app.ts")).not.toBe("");
+    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
+  });
+
+  it("build: a staged edit outside the record never rides into the carry commit", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    git(wtOf(f), "add", "--", "src/app.ts");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "one\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/new.ts"), "v1\n");
+    git(wtOf(f), "add", "--", "src/new.ts");
+    fs.writeFileSync(path.join(wtOf(f), "src/new.ts"), "v2\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(git(wtOf(f), "show", "HEAD:src/app.ts")).toBe("one");
+    expect(git(wtOf(f), "ls-files", "src/new.ts")).toBe("");
+  });
+
   it("keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one", async () => {
     const f = await minted();
     const rel = `docs/plans/${MONTH}/logs/${FID}`;
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 804a46f61..6bab50436 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -664,12 +664,24 @@ function isRunRecord(rel: string, fid: string): boolean {
  * tree is touched returns the reason and leaves the tree as found.
  */
 function setAside(wt: string, paths: string[], dir: string): { patch: string } | { error: string } {
-  const list = Buffer.from(paths.map((p) => `${p}\0`).join(""));
   const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-aside-"));
   const env = { GIT_INDEX_FILE: path.join(scratch, "index") };
   try {
     const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
     if (!read.ok) return { error: `could not read HEAD: ${read.stderr}` };
+    // A path in neither the tree nor HEAD (staged, then deleted) has nothing to add.
+    const held = new Set(
+      gitRaw(wt, ["ls-files", "-z"], undefined, env).stdout.toString().split("\0"),
+    );
+    const list = Buffer.from(
+      paths
+        .filter(
+          (p) =>
+            held.has(p) || fs.lstatSync(path.join(wt, p), { throwIfNoEntry: false }) !== undefined,
+        )
+        .map((p) => `${p}\0`)
+        .join(""),
+    );
     const added = gitRaw(
       wt,
       ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"],
@@ -677,9 +689,46 @@ function setAside(wt: string, paths: string[], dir: string): { patch: string } |
       env,
     );
     if (!added.ok) return { error: `could not stage the edits: ${added.stderr}` };
+    // Staged edits whose tree copy is back at HEAD (or gone) are not in the tree
+    // snapshot above: take their index entries into the scratch index, so the patch
+    // keeps them.
+    const wtChanged = new Set(
+      gitRaw(
+        wt,
+        ["diff-index", "--cached", "-z", "--name-only", "--no-renames", "HEAD"],
+        undefined,
+        env,
+      )
+        .stdout.toString()
+        .split("\0"),
+    );
+    const indexOnly = paths.filter((p) => !wtChanged.has(p));
+    if (indexOnly.length > 0) {
+      const staged = gitRaw(wt, ["ls-files", "-z", "-s", "--", ...indexOnly]);
+      if (!staged.ok) return { error: `could not read the index: ${staged.stderr}` };
+      const have = new Map<string, string>();
+      for (const e of staged.stdout.toString().split("\0")) {
+        const m = /^(\d+) ([0-9a-f]+) 0\t(.*)$/s.exec(e);
+        if (m) have.set(m[3] as string, `${m[1]} ${m[2]}\t${m[3]}\0`);
+      }
+      const zero = "0".repeat(40);
+      const info = indexOnly.map((p) => have.get(p) ?? `0 ${zero}\t${p}\0`).join("");
+      const upd = gitRaw(wt, ["update-index", "-z", "--index-info"], info, env);
+      if (!upd.ok) return { error: `could not read the staged edits: ${upd.stderr}` };
+    }
     const diff = gitRaw(
       wt,
-      ["diff", "--cached", "--binary", "--no-renames", "HEAD"],
+      [
+        "diff-index",
+        "--cached",
+        "--binary",
+        "-p",
+        "--no-renames",
+        "--no-ext-diff",
+        "--no-textconv",
+        "--no-color",
+        "HEAD",
+      ],
       undefined,
       env,
     );
@@ -695,14 +744,12 @@ function setAside(wt: string, paths: string[], dir: string): { patch: string } |
     }
     const reset = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
     const check = reset.ok
-      ? gitRaw(wt, ["apply", "--cached", "--check", patch], undefined, env)
+      ? gitRaw(wt, ["apply", "--cached", "--check", "--whitespace=nowarn", patch], undefined, env)
       : reset;
     if (!check.ok) return { error: `${patch} does not apply on HEAD: ${check.stderr}` };
-    const inHead = new Set(
-      gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD"], undefined, env)
-        .stdout.toString()
-        .split("\0"),
-    );
+    const listing = gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD"], undefined, env);
+    if (!listing.ok) return { error: `could not list HEAD: ${listing.stderr}` };
+    const inHead = new Set(listing.stdout.toString().split("\0"));
     const tracked = paths.filter((p) => inHead.has(p));
     if (tracked.length > 0) {
       const back = gitRaw(
@@ -720,17 +767,25 @@ function setAside(wt: string, paths: string[], dir: string): { patch: string } |
       if (!back.ok)
         return { error: `${patch} is written but the tree could not be restored: ${back.stderr}` };
     }
-    for (const rel of paths.filter((p) => !inHead.has(p))) {
-      gitRaw(wt, ["rm", "--cached", "-q", "--ignore-unmatch", "--", rel]);
-      fs.rmSync(path.join(wt, rel), { force: true });
-      for (
-        let d = path.dirname(path.join(wt, rel));
-        d !== wt && d.startsWith(wt);
-        d = path.dirname(d)
-      ) {
-        if (!fs.existsSync(d) || fs.readdirSync(d).length > 0) break;
-        fs.rmdirSync(d);
+    try {
+      for (const rel of paths.filter((p) => !inHead.has(p))) {
+        const drop = gitRaw(wt, ["rm", "--cached", "-q", "-f", "--ignore-unmatch", "--", rel]);
+        if (!drop.ok)
+          return { error: `${patch} is written but ${rel} could not be unstaged: ${drop.stderr}` };
+        fs.rmSync(path.join(wt, rel), { force: true });
+        for (
+          let d = path.dirname(path.join(wt, rel));
+          d !== wt && d.startsWith(wt);
+          d = path.dirname(d)
+        ) {
+          if (!fs.existsSync(d) || fs.readdirSync(d).length > 0) break;
+          fs.rmdirSync(d);
+        }
       }
+    } catch (e) {
+      return {
+        error: `${patch} is written but the tree could not be cleaned: ${(e as Error).message}`,
+      };
     }
     return { patch };
   } finally {
@@ -803,9 +858,15 @@ function carryLeftovers(
   const changed = [
     ...new Set([
       ...rawList(["diff", "-z", "--name-only", "--no-renames", "HEAD"]),
+      ...rawList(["diff", "--cached", "-z", "--name-only", "--no-renames", "HEAD"]),
       ...rawList(["ls-files", "-z", "--others", "--exclude-standard"]),
     ]),
   ];
+  // A folder entry is a nested git repository: it is left in place and never blocks a rebase.
+  const folders = changed.filter((f) => f.endsWith("/"));
+  if (folders.length > 0)
+    log(`left ${folders.join(", ")} in place: a nested git repository is never set aside`);
+  changed.splice(0, changed.length, ...changed.filter((f) => !f.endsWith("/")));
   const record = changed.filter((f) => isRunRecord(f, o.fid));
   const rest = changed.filter((f) => !isRunRecord(f, o.fid));
   let patch: string | null = null;
@@ -818,9 +879,20 @@ function carryLeftovers(
     patch = saved.patch;
     log(`set aside ${rest.join(", ")} in ${patch}`);
   }
-  if (record.length > 0) runGit(wt, ["--literal-pathspecs", "add", "-A", "--", ...record]);
   if (record.length === 0) return { sha: null, dropped, aside: rest, patch };
-  const made = runGit(wt, ["commit", "-m", `chore(${o.fid}): carry ${what} bkit`]);
+  const staged = runGit(wt, ["--literal-pathspecs", "add", "-A", "--", ...record]);
+  if (!staged.ok) {
+    log(`could not stage what an earlier run left in ${wt}: ${staged.stderr || staged.stdout}`);
+    return { sha: null, dropped, aside: rest, patch };
+  }
+  const made = runGit(wt, [
+    "--literal-pathspecs",
+    "commit",
+    "-m",
+    `chore(${o.fid}): carry ${what} bkit`,
+    "--",
+    ...record,
+  ]);
   if (!made.ok) {
     log(`could not commit what an earlier run left in ${wt}: ${made.stderr || made.stdout}`);
     return { sha: null, dropped, aside: rest, patch };
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f0cf0c459..7ee657d26 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -342,3 +342,5 @@
 {"schema":3,"ts":1795139643846,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":3,"lastConfirmed":1795139643846}
 {"schema":3,"ts":1795141684046,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":4,"lastConfirmed":1795141684046}
 {"schema":3,"ts":1795142580462,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":5,"lastConfirmed":1795142580462}
+{"schema":3,"ts":1795143086229,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":6,"lastConfirmed":1795143086229}
+{"schema":3,"ts":1795146158375,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":7,"lastConfirmed":1795146158375}
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index dd71e28fa..ab71bfc3c 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -522,17 +522,55 @@ function isRunRecord(rel, fid) {
  * tree is touched returns the reason and leaves the tree as found.
  */
 function setAside(wt, paths, dir) {
-    const list = Buffer.from(paths.map((p) => `${p}\0`).join(""));
     const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-aside-"));
     const env = { GIT_INDEX_FILE: path.join(scratch, "index") };
     try {
         const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
         if (!read.ok)
             return { error: `could not read HEAD: ${read.stderr}` };
+        // A path in neither the tree nor HEAD (staged, then deleted) has nothing to add.
+        const held = new Set(gitRaw(wt, ["ls-files", "-z"], undefined, env).stdout.toString().split("\0"));
+        const list = Buffer.from(paths
+            .filter((p) => held.has(p) || fs.lstatSync(path.join(wt, p), { throwIfNoEntry: false }) !== undefined)
+            .map((p) => `${p}\0`)
+            .join(""));
         const added = gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
         if (!added.ok)
             return { error: `could not stage the edits: ${added.stderr}` };
-        const diff = gitRaw(wt, ["diff", "--cached", "--binary", "--no-renames", "HEAD"], undefined, env);
+        // Staged edits whose tree copy is back at HEAD (or gone) are not in the tree
+        // snapshot above: take their index entries into the scratch index, so the patch
+        // keeps them.
+        const wtChanged = new Set(gitRaw(wt, ["diff-index", "--cached", "-z", "--name-only", "--no-renames", "HEAD"], undefined, env)
+            .stdout.toString()
+            .split("\0"));
+        const indexOnly = paths.filter((p) => !wtChanged.has(p));
+        if (indexOnly.length > 0) {
+            const staged = gitRaw(wt, ["ls-files", "-z", "-s", "--", ...indexOnly]);
+            if (!staged.ok)
+                return { error: `could not read the index: ${staged.stderr}` };
+            const have = new Map();
+            for (const e of staged.stdout.toString().split("\0")) {
+                const m = /^(\d+) ([0-9a-f]+) 0\t(.*)$/s.exec(e);
+                if (m)
+                    have.set(m[3], `${m[1]} ${m[2]}\t${m[3]}\0`);
+            }
+            const zero = "0".repeat(40);
+            const info = indexOnly.map((p) => have.get(p) ?? `0 ${zero}\t${p}\0`).join("");
+            const upd = gitRaw(wt, ["update-index", "-z", "--index-info"], info, env);
+            if (!upd.ok)
+                return { error: `could not read the staged edits: ${upd.stderr}` };
+        }
+        const diff = gitRaw(wt, [
+            "diff-index",
+            "--cached",
+            "--binary",
+            "-p",
+            "--no-renames",
+            "--no-ext-diff",
+            "--no-textconv",
+            "--no-color",
+            "HEAD",
+        ], undefined, env);
         if (!diff.ok)
             return { error: `could not build the patch: ${diff.stderr}` };
         const patch = path.join(dir, "leftovers.patch");
@@ -547,13 +585,14 @@ function setAside(wt, paths, dir) {
         }
         const reset = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
         const check = reset.ok
-            ? gitRaw(wt, ["apply", "--cached", "--check", patch], undefined, env)
+            ? gitRaw(wt, ["apply", "--cached", "--check", "--whitespace=nowarn", patch], undefined, env)
             : reset;
         if (!check.ok)
             return { error: `${patch} does not apply on HEAD: ${check.stderr}` };
-        const inHead = new Set(gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD"], undefined, env)
-            .stdout.toString()
-            .split("\0"));
+        const listing = gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD"], undefined, env);
+        if (!listing.ok)
+            return { error: `could not list HEAD: ${listing.stderr}` };
+        const inHead = new Set(listing.stdout.toString().split("\0"));
         const tracked = paths.filter((p) => inHead.has(p));
         if (tracked.length > 0) {
             const back = gitRaw(wt, [
@@ -567,15 +606,24 @@ function setAside(wt, paths, dir) {
             if (!back.ok)
                 return { error: `${patch} is written but the tree could not be restored: ${back.stderr}` };
         }
-        for (const rel of paths.filter((p) => !inHead.has(p))) {
-            gitRaw(wt, ["rm", "--cached", "-q", "--ignore-unmatch", "--", rel]);
-            fs.rmSync(path.join(wt, rel), { force: true });
-            for (let d = path.dirname(path.join(wt, rel)); d !== wt && d.startsWith(wt); d = path.dirname(d)) {
-                if (!fs.existsSync(d) || fs.readdirSync(d).length > 0)
-                    break;
-                fs.rmdirSync(d);
+        try {
+            for (const rel of paths.filter((p) => !inHead.has(p))) {
+                const drop = gitRaw(wt, ["rm", "--cached", "-q", "-f", "--ignore-unmatch", "--", rel]);
+                if (!drop.ok)
+                    return { error: `${patch} is written but ${rel} could not be unstaged: ${drop.stderr}` };
+                fs.rmSync(path.join(wt, rel), { force: true });
+                for (let d = path.dirname(path.join(wt, rel)); d !== wt && d.startsWith(wt); d = path.dirname(d)) {
+                    if (!fs.existsSync(d) || fs.readdirSync(d).length > 0)
+                        break;
+                    fs.rmdirSync(d);
+                }
             }
         }
+        catch (e) {
+            return {
+                error: `${patch} is written but the tree could not be cleaned: ${e.message}`,
+            };
+        }
         return { patch };
     }
     finally {
@@ -640,9 +688,15 @@ function carryLeftovers(wt, o, log) {
     const changed = [
         ...new Set([
             ...rawList(["diff", "-z", "--name-only", "--no-renames", "HEAD"]),
+            ...rawList(["diff", "--cached", "-z", "--name-only", "--no-renames", "HEAD"]),
             ...rawList(["ls-files", "-z", "--others", "--exclude-standard"]),
         ]),
     ];
+    // A folder entry is a nested git repository: it is left in place and never blocks a rebase.
+    const folders = changed.filter((f) => f.endsWith("/"));
+    if (folders.length > 0)
+        log(`left ${folders.join(", ")} in place: a nested git repository is never set aside`);
+    changed.splice(0, changed.length, ...changed.filter((f) => !f.endsWith("/")));
     const record = changed.filter((f) => isRunRecord(f, o.fid));
     const rest = changed.filter((f) => !isRunRecord(f, o.fid));
     let patch = null;
@@ -655,11 +709,21 @@ function carryLeftovers(wt, o, log) {
         patch = saved.patch;
         log(`set aside ${rest.join(", ")} in ${patch}`);
     }
-    if (record.length > 0)
-        runGit(wt, ["--literal-pathspecs", "add", "-A", "--", ...record]);
     if (record.length === 0)
         return { sha: null, dropped, aside: rest, patch };
-    const made = runGit(wt, ["commit", "-m", `chore(${o.fid}): carry ${what} bkit`]);
+    const staged = runGit(wt, ["--literal-pathspecs", "add", "-A", "--", ...record]);
+    if (!staged.ok) {
+        log(`could not stage what an earlier run left in ${wt}: ${staged.stderr || staged.stdout}`);
+        return { sha: null, dropped, aside: rest, patch };
+    }
+    const made = runGit(wt, [
+        "--literal-pathspecs",
+        "commit",
+        "-m",
+        `chore(${o.fid}): carry ${what} bkit`,
+        "--",
+        ...record,
+    ]);
     if (!made.ok) {
         log(`could not commit what an earlier run left in ${wt}: ${made.stderr || made.stdout}`);
         return { sha: null, dropped, aside: rest, patch };
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 9c45b7869..2f3c22a2e 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -583,3 +583,9 @@
 {"schema":3,"ts":1795105872014,"firstTs":1795096336120,"updates":2,"kind":"deferral","key":"985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-408","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["985-install-settings-merge","8359be639","https://github.com/cbartens/bkit/issues/985"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A list value the current template ships again is still pruned and reported as \"retired entries bkit removes\" on every run, against the plan's edge case \"Entry equals a string the current template ships: never removed or reported\"","description":"Closed by 8359be639: write.test.ts pins that no RETIRED_SETTINGS_ENTRIES value is in the shipped .bkit/shared/.claude/settings.json at its path, so a value the template ships is never retired and removed on every run.","source":".bkit/core/engine/install/write.ts:408","status":"CLOSED"}
 {"schema":3,"ts":1795105872015,"firstTs":1795096336121,"updates":2,"kind":"deferral","key":"985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-513","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["985-install-settings-merge","8359be639","https://github.com/cbartens/bkit/issues/985"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"After a real `bkit install` has already removed a retired grant, the post-install checklist still says \"retired entries bkit removes\" and \"Run bkit upgrade to remove a retired entry\", which describes nothing left to do","description":"Closed by 8359be639: a real bkit install prints that it removed the entry and adds no upgrade advisory; only a dry run (bkit check) asks to run bkit upgrade.","source":".bkit/core/engine/install/write.ts:513","status":"CLOSED"}
 {"schema":3,"ts":1795105872016,"firstTs":1795096336122,"updates":2,"kind":"deferral","key":"985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-516","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["985-install-settings-merge","8359be639","https://github.com/cbartens/bkit/issues/985"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit upgrade` and `bkit upgrade --dry-run` take back a permission entry while printing only `upgrade (merge): .claude/settings.json`, so the person gets no record of which grant or rule changed","description":"Closed by 8359be639: bkit upgrade prints one line per removed entry naming the file, the list and the exact value, and a dry run says it would remove it.","source":".bkit/core/engine/install/write.ts:516","status":"CLOSED"}
+{"schema":3,"ts":1795142600992,"firstTs":1795142600992,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-800","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A leftover whose name starts with a space (or holds bytes that are not UTF-8) is renamed in the leftover list, because `rawList` reads the `-z` output through `runGit`, which trims it and decodes it as UTF-8, so the set-aside `git add` fails and every resume stops at exit 9","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:800: A leftover whose name starts with a space (or holds bytes that are not UTF-8) is renamed in the leftover list, because `rawList` reads the `-z` output through `runGit`, which trims it and decodes it as UTF-8, so the set-aside `git add` fails and every resume stops at exit 9. Done when: the two `-z` listings in `carryLeftovers` and the `ls-tree` listing in `setAside` are read as untrimmed raw bytes (through `gitRaw`, split on `\\0`), and the paths go back to git as the same bytes, so a leftover named ` lead.ts` (or with a non-UTF-8 byte) is set aside and removed like any other path. Reproduced: `runGit`'s `.trim()` turns `git ls-files -z --others` output ` lead.ts\\0` into `lead.ts`, and `git add -A --pathspec-from-file` with literal pathspecs then exits 128 (\"pathspec 'lead.ts' did not match any files\"). Cross-ref: the plan's Security & Privacy row (\"a path with a space or a leading dash stays one path\").","source":".bkit/core/engine/commands/workflow/worktrees.ts:800","status":"OPEN"}
+{"schema":3,"ts":1795142601010,"firstTs":1795142601010,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-721","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A set-aside that fails after the patch is written (the check that it applies, or a `git restore` that stops part-way) prints `asidePatch: null` and `carriedAside: []` though the patch sits in the outbox and some paths may already be back at `HEAD`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:721: A set-aside that fails after the patch is written (the check that it applies, or a `git restore` that stops part-way) prints `asidePatch: null` and `carriedAside: []` though the patch sits in the outbox and some paths may already be back at `HEAD`. Done when: every `setAside` error returned after `leftovers.patch` is written carries the patch path (or deletes the patch when nothing in the tree was touched), and `carryLeftovers` passes it on, so the JSON names any patch left in the outbox and `carriedAside` names each path already restored or removed. Today the error branches at the `apply --check` and the `restore` return only `{ error }`, and `carryLeftovers` maps every error to `aside: []`, `patch: null`. Cross-ref: the plan's Success Criteria (\"Setup prints `carriedAside` (the set-aside paths) and `asidePatch` (the patch path, or null)\").","source":".bkit/core/engine/commands/workflow/worktrees.ts:721","status":"OPEN"}
+{"schema":3,"ts":1795142601014,"firstTs":1795142601014,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-652","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A design or plan close that fails after `bkit workflows promote` leaves the superseded canonical at `docs/plans/{month}/archive/{ts}-{FID}-{workflow}.md`; `isRunRecord` does not count it, so the resume commits the new canonical and sets the archive of the one it replaced aside, and the re-run's promote, finding the canonical unchanged, never writes it again","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:652: A design or plan close that fails after `bkit workflows promote` leaves the superseded canonical at `docs/plans/{month}/archive/{ts}-{FID}-{workflow}.md`; `isRunRecord` does not count it, so the resume commits the new canonical and sets the archive of the one it replaced aside, and the re-run's promote, finding the canonical unchanged, never writes it again. Done when: `isRunRecord` also matches `docs/plans/{month}/archive/{ts}-{FID}-(design|plan).md` (the name `promoteVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` writes), so a promote's archive is committed with the canonical it pairs with. The plan's Open Questions name this risk (\"ledger rows would be set aside and lost to the next run if the list were too narrow\"); the superseded text is still in git history, so nothing is lost outright, only the archive file the close meant to commit.","source":".bkit/core/engine/commands/workflow/worktrees.ts:652","status":"OPEN"}
+{"schema":3,"ts":1795142601015,"firstTs":1795142601015,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-815","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An unwritable set-aside patch fails open when every leftover is untracked: setup exits 0 and the refused files stay in the tree for the next step commit","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:815: An unwritable set-aside patch fails open when every leftover is untracked: setup exits 0 and the refused files stay in the tree for the next step commit. Done when: A set-aside error makes setup exit 9 with the tree, the index and `HEAD` as found, whether the leftovers are tracked or untracked, so no rebase runs after it and the error is named on stderr.","source":".bkit/core/engine/commands/workflow/worktrees.ts:815","status":"OPEN"}
+{"schema":3,"ts":1795142601020,"firstTs":1795142601020,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-799","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A leftover named with a leading space, or with bytes that are not UTF-8, is mis-parsed, so the set-aside errors on every resume or misses the file","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:799: A leftover named with a leading space, or with bytes that are not UTF-8, is mis-parsed, so the set-aside errors on every resume or misses the file. Done when: The `-z` path lists in `carryLeftovers` are read as raw, untrimmed bytes (as `gitRaw` returns them, per `docs/knowledge.jsonl` row `git-status-cleanup-reads-must-preserve-raw-output`), so every leftover reaches the patch, `carriedAside` and the removal under its exact name.","source":".bkit/core/engine/commands/workflow/worktrees.ts:799","status":"OPEN"}
+{"schema":3,"ts":1795142601021,"firstTs":1795142601021,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-819","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A leftover file name with a line break forges `[bkit-worktrees]` lines in setup's stderr","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:819: A leftover file name with a line break forges `[bkit-worktrees]` lines in setup's stderr. Done when: The set-aside log line prints each path escaped (for example with `JSON.stringify`), so a control character in a file name never starts a new stderr line, and the `carriedAside` JSON output is unchanged.","source":".bkit/core/engine/commands/workflow/worktrees.ts:819","status":"OPEN"}
