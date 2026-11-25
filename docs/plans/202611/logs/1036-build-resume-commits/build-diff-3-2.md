diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index 0d2bc3dd5..9f5c97e3f 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -1216,6 +1216,104 @@ describe("bkit worktrees setup — mint (resume)", () => {
     expect(git(wtOf(f), "ls-files", "src/new.ts")).toBe("");
   });
 
+  it("build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry", async () => {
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
+    expect(r.json.asidePatch).not.toBeNull();
+    const patch = fs.readFileSync(r.json.asidePatch, "utf-8");
+    expect(patch).toContain("src/staged.ts");
+    expect(patch).not.toContain("SECRET=1");
+    expect(patch).not.toContain("build-notes.md");
+  });
+
+  it("build: a failed index listing stops the set-aside before any unstaged edit is lost", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n", "src/b.ts": "B1\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/b.ts"), "B2\n");
+    git(wtOf(f), "add", "--", "src/b.ts");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const realGit = spawnSync("which", ["git"], { encoding: "utf-8" }).stdout.trim();
+    const shim = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-gitshim-")));
+    dirs.push(shim);
+    fs.writeFileSync(
+      path.join(shim, "git"),
+      `#!/bin/sh\ncase "$*" in\n  *"diff-index --cached -z --name-only --no-renames HEAD"*) exit 1 ;;\nesac\nexec "${realGit}" "$@"\n`,
+    );
+    fs.chmodSync(path.join(shim, "git"), 0o755);
+    const head = git(wtOf(f), "rev-parse", "HEAD");
+    process.env.PATH = `${shim}${path.delimiter}${process.env.PATH}`;
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    process.env.PATH = savedPath;
+    expect(r.code).toBe(9);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe("two\n");
+    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
+  });
+
+  it("build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended", async () => {
+    const f = await minted();
+    const status = path.join(wtOf(f), recordRel, "status.jsonl");
+    const started = { type: "workflow-started", workflow: "build", at: "2026-10-29T10:00:00Z" };
+    fs.writeFileSync(status, `${JSON.stringify(started)}\n`);
+    git(wtOf(f), "add", status);
+    git(wtOf(f), "commit", "-q", "-m", "record");
+    const row = {
+      type: "engine-call",
+      workflow: "build",
+      at: "2026-10-29T10:05:00Z",
+      noun: "disk",
+      verb: "prune",
+    };
+    const hooks = path.join(f.repo, "hooks");
+    fs.mkdirSync(hooks);
+    fs.writeFileSync(
+      path.join(hooks, "pre-commit"),
+      `#!/bin/sh\nprintf '%s\\n' '${JSON.stringify(row)}' >> "${status}"\n`,
+    );
+    fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
+    git(f.repo, "config", "core.hooksPath", hooks);
+    const nested = path.join(wtOf(f), "vendor/lib");
+    fs.mkdirSync(nested, { recursive: true });
+    expect(g(nested, "init", "-q").status).toBe(0);
+    fs.writeFileSync(path.join(nested, "kept.txt"), "kept\n");
+    expect(g(nested, "add", "kept.txt").status).toBe(0);
+    expect(g(nested, "commit", "-q", "-m", "inner", "--no-verify").status).toBe(0);
+    writeRecordPlan(wtOf(f), "uncommitted\n");
+    const tip = advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(g(wtOf(f), "merge-base", "--is-ancestor", tip, "HEAD").status).toBe(0);
+    const lines = fs.readFileSync(status, "utf-8").trim().split("\n");
+    expect(lines.map((l) => JSON.parse(l))).toContainEqual(row);
+    expect(fs.existsSync(path.join(nested, "kept.txt"))).toBe(true);
+  });
+
+  it("build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside", async () => {
+    const f = fixture();
+    fs.writeFileSync(path.join(f.repo, "a.txt"), "owner edit\n");
+    fs.mkdirSync(path.join(f.repo, ".worktrees"), { recursive: true });
+    fs.symlinkSync(f.repo, wtOf(f));
+    advanceDev(f, "b.txt", "new\n");
+    const head = git(f.repo, "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(10);
+    expect(fs.readFileSync(path.join(f.repo, "a.txt"), "utf-8")).toBe("owner edit\n");
+    expect(fs.existsSync(path.join(outboxOf(f), "set-aside"))).toBe(false);
+    expect(git(f.repo, "rev-parse", "HEAD")).toBe(head);
+  });
+
   it("keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one", async () => {
     const f = await minted();
     const rel = `docs/plans/${MONTH}/logs/${FID}`;
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 6bab50436..ca6c88334 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -520,9 +520,13 @@ export function addAllButCopied(tree: string, copied?: string[]): ReturnType<typ
 }
 
 /** Whether `wt` holds changes beyond the entries setup copies in (`copyExcludes`). */
-export const hasLeftovers = (wt: string) =>
-  (git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
-    "") !== "";
+export const hasLeftovers = (wt: string, ignoreFolders = false) =>
+  (
+    git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
+    ""
+  )
+    .split("\n")
+    .some((l) => l !== "" && !(ignoreFolders && l.startsWith("?? ") && l.endsWith("/")));
 
 /** A tracked file split into its committed text and the rows appended after it. */
 type Appended = { committed: string; rows: string };
@@ -543,7 +547,8 @@ function journalRowsAppended(wt: string, statusFile: string): Map<string, Append
     ""
   )
     .split("\n")
-    .filter((l) => l !== "");
+    // A nested git repository folder setup left in place is not a change here.
+    .filter((l) => l !== "" && !(l.startsWith("?? ") && l.endsWith("/")));
   if (changed.length === 0) return null;
   const out = new Map<string, Appended>();
   for (const line of changed) {
@@ -670,9 +675,9 @@ function setAside(wt: string, paths: string[], dir: string): { patch: string } |
     const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
     if (!read.ok) return { error: `could not read HEAD: ${read.stderr}` };
     // A path in neither the tree nor HEAD (staged, then deleted) has nothing to add.
-    const held = new Set(
-      gitRaw(wt, ["ls-files", "-z"], undefined, env).stdout.toString().split("\0"),
-    );
+    const heldList = gitRaw(wt, ["ls-files", "-z"], undefined, env);
+    if (!heldList.ok) return { error: `could not list HEAD's files: ${heldList.stderr}` };
+    const held = new Set(heldList.stdout.toString().split("\0"));
     const list = Buffer.from(
       paths
         .filter(
@@ -682,26 +687,23 @@ function setAside(wt: string, paths: string[], dir: string): { patch: string } |
         .map((p) => `${p}\0`)
         .join(""),
     );
-    const added = gitRaw(
-      wt,
-      ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"],
-      list,
-      env,
-    );
+    // An empty pathspec file under -A means "the whole tree": add only a non-empty list.
+    const added =
+      list.length === 0
+        ? { ok: true as const, stderr: "" }
+        : gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
     if (!added.ok) return { error: `could not stage the edits: ${added.stderr}` };
     // Staged edits whose tree copy is back at HEAD (or gone) are not in the tree
     // snapshot above: take their index entries into the scratch index, so the patch
     // keeps them.
-    const wtChanged = new Set(
-      gitRaw(
-        wt,
-        ["diff-index", "--cached", "-z", "--name-only", "--no-renames", "HEAD"],
-        undefined,
-        env,
-      )
-        .stdout.toString()
-        .split("\0"),
+    const changedList = gitRaw(
+      wt,
+      ["diff-index", "--cached", "-z", "--name-only", "--no-renames", "HEAD"],
+      undefined,
+      env,
     );
+    if (!changedList.ok) return { error: `could not list the edits: ${changedList.stderr}` };
+    const wtChanged = new Set(changedList.stdout.toString().split("\0"));
     const indexOnly = paths.filter((p) => !wtChanged.has(p));
     if (indexOnly.length > 0) {
       const staged = gitRaw(wt, ["ls-files", "-z", "-s", "--", ...indexOnly]);
@@ -816,7 +818,13 @@ function carryLeftovers(
   wt: string,
   o: { fid: string; onto: string; statusFile: string },
   log: (m: string) => void,
-): { sha: string | null; dropped: string[]; aside: string[]; patch: string | null } | null {
+): {
+  sha: string | null;
+  dropped: string[];
+  aside: string[];
+  patch: string | null;
+  error?: string;
+} | null {
   if (!hasLeftovers(wt)) return null;
   const logs = new RegExp(`^docs/plans/[^/]+/logs/${o.fid.replace(/\./g, "\\.")}/`);
   const dropped = (git(wt, ["ls-files", "--others", "--exclude-standard"]) ?? "")
@@ -851,10 +859,12 @@ function carryLeftovers(
   // Only the run's record is committed; every other leftover goes into one patch in the
   // outbox and out of the tree, so HEAD stays where the last finished step left it.
   const excludes = copyExcludes(wt);
-  const rawList = (args: string[]) =>
-    runGit(wt, [...args, "--", ".", ...excludes])
-      .stdout.split("\0")
-      .filter((x) => x !== "");
+  let listFailure: string | null = null;
+  const rawList = (args: string[]) => {
+    const r = runGit(wt, [...args, "--", ".", ...excludes]);
+    if (!r.ok) listFailure ??= r.stderr || r.stdout || `git ${args[0]} failed`;
+    return r.stdout.split("\0").filter((x) => x !== "");
+  };
   const changed = [
     ...new Set([
       ...rawList(["diff", "-z", "--name-only", "--no-renames", "HEAD"]),
@@ -862,6 +872,16 @@ function carryLeftovers(
       ...rawList(["ls-files", "-z", "--others", "--exclude-standard"]),
     ]),
   ];
+  if (listFailure !== null) {
+    log(`could not list the edits an earlier run left in ${wt}: ${listFailure}`);
+    return {
+      sha: null,
+      dropped,
+      aside: [],
+      patch: null,
+      error: `could not list the edits an earlier run left: ${listFailure}`,
+    };
+  }
   // A folder entry is a nested git repository: it is left in place and never blocks a rebase.
   const folders = changed.filter((f) => f.endsWith("/"));
   if (folders.length > 0)
@@ -874,7 +894,13 @@ function carryLeftovers(
     const saved = setAside(wt, rest, setAsideDir(wt, o.fid));
     if ("error" in saved) {
       log(`could not set aside the edits outside the run's record (set-aside): ${saved.error}`);
-      return { sha: null, dropped, aside: [], patch: null };
+      return {
+        sha: null,
+        dropped,
+        aside: [],
+        patch: null,
+        error: `could not set aside the edits outside the run's record: ${saved.error}`,
+      };
     }
     patch = saved.patch;
     log(`set aside ${rest.join(", ")} in ${patch}`);
@@ -1575,7 +1601,22 @@ export const worktreesCommand: CommandSpec = {
           if (fs.existsSync(wtDir)) {
             // A plain directory there would resolve to the main checkout's repo,
             // and the rebase below would rewrite the main checkout's branch.
-            if (real(git(wtDir, ["rev-parse", "--show-toplevel"]) ?? "") !== real(wtDir)) {
+            const gitDir = git(wtDir, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+            const common = git(wtDir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+            const rootCommon = git(root, [
+              "rev-parse",
+              "--path-format=absolute",
+              "--git-common-dir",
+            ]);
+            if (
+              fs.lstatSync(wtDir).isSymbolicLink() ||
+              real(git(wtDir, ["rev-parse", "--show-toplevel"]) ?? "") !== real(wtDir) ||
+              !gitDir ||
+              !common ||
+              !rootCommon ||
+              real(gitDir) === real(common) ||
+              real(common) !== real(rootCommon)
+            ) {
               throw new CommandError(
                 EXIT_NOT_A_WORKTREE,
                 `${wtDir} is not a registered git worktree`,
@@ -1701,15 +1742,24 @@ export const worktreesCommand: CommandSpec = {
             const onto = worktreeBase(wt, workflow, ctx.log);
             const statusFile = path.join(logDir, "status.jsonl");
             carried = carryLeftovers(wt, { fid, onto, statusFile }, ctx.log);
+            // A failed listing or set-aside leaves the tree as found: stop before the
+            // rebase, which untracked leftovers alone would not block.
+            if (carried?.error !== undefined) {
+              failure = { conflict: false, detail: carried.error, onto };
+            }
+          }
+          if (!failure && !rebaseInProgress(wt) && workflow !== "debug") {
+            const onto = worktreeBase(wt, workflow, ctx.log);
+            const statusFile = path.join(logDir, "status.jsonl");
             // Journal rows a hook appended after the carry commit go aside by hand and
             // back after the rebase, never through `--autostash`: a dev that appended to
             // the same file makes the autostash pop conflict, and git still exits 0.
-            const journal = hasLeftovers(wt) ? journalRowsAppended(wt, statusFile) : null;
+            const journal = hasLeftovers(wt, true) ? journalRowsAppended(wt, statusFile) : null;
             for (const [rel, a] of journal ?? []) fs.writeFileSync(path.join(wt, rel), a.committed);
             // A tracked copy entry setup copied over (a committed placeholder `.env`) is
             // never committed, so the rebase sets it aside and puts it back. Only when
             // nothing else is left: a refused carry commit still stops the rebase.
-            const aside = hasLeftovers(wt) ? [] : ["--autostash"];
+            const aside = hasLeftovers(wt, true) ? [] : ["--autostash"];
             const before = git(wt, ["rev-parse", "HEAD"]);
             const rb = runGit(wt, ["rebase", "--rebase-merges", ...aside, onto]);
             const unput = journal === null ? "" : putJournalRowsBack(wt, journal);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 111cf18f2..1c3548a98 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -352,3 +352,7 @@
 {"schema":3,"ts":1795151918573,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":12,"lastConfirmed":1795151918573}
 {"schema":3,"ts":1795153149703,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":13,"lastConfirmed":1795153149703}
 {"schema":3,"ts":1795154177007,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":14,"lastConfirmed":1795154177007}
+{"schema":3,"ts":1795154382510,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":15,"lastConfirmed":1795154382510}
+{"schema":3,"ts":1795155304136,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":16,"lastConfirmed":1795155304136}
+{"schema":3,"ts":1795155567437,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":17,"lastConfirmed":1795155567437}
+{"schema":3,"ts":1795156082119,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","recurrenceCount":18,"lastConfirmed":1795156082119}
diff --git a/DETAILS.md b/DETAILS.md
index fc65f648f..82cd645fe 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,14 +347,14 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2005 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2009 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>381 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>157 symbols · 13 files<br/>1 open finding"]
   end
   nscripts_harvest["scripts/harvest<br/>199 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|494| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|495| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|426| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index ab71bfc3c..081704cff 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -413,8 +413,10 @@ export function addAllButCopied(tree, copied) {
     return runGit(tree, ["add", "-A", "--", ".", ...copyExcludes(tree, copied)]);
 }
 /** Whether `wt` holds changes beyond the entries setup copies in (`copyExcludes`). */
-export const hasLeftovers = (wt) => (git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
-    "") !== "";
+export const hasLeftovers = (wt, ignoreFolders = false) => (git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
+    "")
+    .split("\n")
+    .some((l) => l !== "" && !(ignoreFolders && l.startsWith("?? ") && l.endsWith("/")));
 /**
  * The rows the dispatch seam appended after the last commit, by tracked path, when they
  * are the only changes in `wt`: `engine-call` rows at the end of `statusFile`, and
@@ -429,7 +431,8 @@ function journalRowsAppended(wt, statusFile) {
     const changed = (git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
         "")
         .split("\n")
-        .filter((l) => l !== "");
+        // A nested git repository folder setup left in place is not a change here.
+        .filter((l) => l !== "" && !(l.startsWith("?? ") && l.endsWith("/")));
     if (changed.length === 0)
         return null;
     const out = new Map();
@@ -529,20 +532,27 @@ function setAside(wt, paths, dir) {
         if (!read.ok)
             return { error: `could not read HEAD: ${read.stderr}` };
         // A path in neither the tree nor HEAD (staged, then deleted) has nothing to add.
-        const held = new Set(gitRaw(wt, ["ls-files", "-z"], undefined, env).stdout.toString().split("\0"));
+        const heldList = gitRaw(wt, ["ls-files", "-z"], undefined, env);
+        if (!heldList.ok)
+            return { error: `could not list HEAD's files: ${heldList.stderr}` };
+        const held = new Set(heldList.stdout.toString().split("\0"));
         const list = Buffer.from(paths
             .filter((p) => held.has(p) || fs.lstatSync(path.join(wt, p), { throwIfNoEntry: false }) !== undefined)
             .map((p) => `${p}\0`)
             .join(""));
-        const added = gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
+        // An empty pathspec file under -A means "the whole tree": add only a non-empty list.
+        const added = list.length === 0
+            ? { ok: true, stderr: "" }
+            : gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
         if (!added.ok)
             return { error: `could not stage the edits: ${added.stderr}` };
         // Staged edits whose tree copy is back at HEAD (or gone) are not in the tree
         // snapshot above: take their index entries into the scratch index, so the patch
         // keeps them.
-        const wtChanged = new Set(gitRaw(wt, ["diff-index", "--cached", "-z", "--name-only", "--no-renames", "HEAD"], undefined, env)
-            .stdout.toString()
-            .split("\0"));
+        const changedList = gitRaw(wt, ["diff-index", "--cached", "-z", "--name-only", "--no-renames", "HEAD"], undefined, env);
+        if (!changedList.ok)
+            return { error: `could not list the edits: ${changedList.stderr}` };
+        const wtChanged = new Set(changedList.stdout.toString().split("\0"));
         const indexOnly = paths.filter((p) => !wtChanged.has(p));
         if (indexOnly.length > 0) {
             const staged = gitRaw(wt, ["ls-files", "-z", "-s", "--", ...indexOnly]);
@@ -682,9 +692,13 @@ function carryLeftovers(wt, o, log) {
     // Only the run's record is committed; every other leftover goes into one patch in the
     // outbox and out of the tree, so HEAD stays where the last finished step left it.
     const excludes = copyExcludes(wt);
-    const rawList = (args) => runGit(wt, [...args, "--", ".", ...excludes])
-        .stdout.split("\0")
-        .filter((x) => x !== "");
+    let listFailure = null;
+    const rawList = (args) => {
+        const r = runGit(wt, [...args, "--", ".", ...excludes]);
+        if (!r.ok)
+            listFailure ??= r.stderr || r.stdout || `git ${args[0]} failed`;
+        return r.stdout.split("\0").filter((x) => x !== "");
+    };
     const changed = [
         ...new Set([
             ...rawList(["diff", "-z", "--name-only", "--no-renames", "HEAD"]),
@@ -692,6 +706,16 @@ function carryLeftovers(wt, o, log) {
             ...rawList(["ls-files", "-z", "--others", "--exclude-standard"]),
         ]),
     ];
+    if (listFailure !== null) {
+        log(`could not list the edits an earlier run left in ${wt}: ${listFailure}`);
+        return {
+            sha: null,
+            dropped,
+            aside: [],
+            patch: null,
+            error: `could not list the edits an earlier run left: ${listFailure}`,
+        };
+    }
     // A folder entry is a nested git repository: it is left in place and never blocks a rebase.
     const folders = changed.filter((f) => f.endsWith("/"));
     if (folders.length > 0)
@@ -704,7 +728,13 @@ function carryLeftovers(wt, o, log) {
         const saved = setAside(wt, rest, setAsideDir(wt, o.fid));
         if ("error" in saved) {
             log(`could not set aside the edits outside the run's record (set-aside): ${saved.error}`);
-            return { sha: null, dropped, aside: [], patch: null };
+            return {
+                sha: null,
+                dropped,
+                aside: [],
+                patch: null,
+                error: `could not set aside the edits outside the run's record: ${saved.error}`,
+            };
         }
         patch = saved.patch;
         log(`set aside ${rest.join(", ")} in ${patch}`);
@@ -1320,7 +1350,20 @@ export const worktreesCommand = {
                     if (fs.existsSync(wtDir)) {
                         // A plain directory there would resolve to the main checkout's repo,
                         // and the rebase below would rewrite the main checkout's branch.
-                        if (real(git(wtDir, ["rev-parse", "--show-toplevel"]) ?? "") !== real(wtDir)) {
+                        const gitDir = git(wtDir, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+                        const common = git(wtDir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+                        const rootCommon = git(root, [
+                            "rev-parse",
+                            "--path-format=absolute",
+                            "--git-common-dir",
+                        ]);
+                        if (fs.lstatSync(wtDir).isSymbolicLink() ||
+                            real(git(wtDir, ["rev-parse", "--show-toplevel"]) ?? "") !== real(wtDir) ||
+                            !gitDir ||
+                            !common ||
+                            !rootCommon ||
+                            real(gitDir) === real(common) ||
+                            real(common) !== real(rootCommon)) {
                             throw new CommandError(EXIT_NOT_A_WORKTREE, `${wtDir} is not a registered git worktree`);
                         }
                         if (workflow === "debug" &&
@@ -1414,16 +1457,25 @@ export const worktreesCommand = {
                         const onto = worktreeBase(wt, workflow, ctx.log);
                         const statusFile = path.join(logDir, "status.jsonl");
                         carried = carryLeftovers(wt, { fid, onto, statusFile }, ctx.log);
+                        // A failed listing or set-aside leaves the tree as found: stop before the
+                        // rebase, which untracked leftovers alone would not block.
+                        if (carried?.error !== undefined) {
+                            failure = { conflict: false, detail: carried.error, onto };
+                        }
+                    }
+                    if (!failure && !rebaseInProgress(wt) && workflow !== "debug") {
+                        const onto = worktreeBase(wt, workflow, ctx.log);
+                        const statusFile = path.join(logDir, "status.jsonl");
                         // Journal rows a hook appended after the carry commit go aside by hand and
                         // back after the rebase, never through `--autostash`: a dev that appended to
                         // the same file makes the autostash pop conflict, and git still exits 0.
-                        const journal = hasLeftovers(wt) ? journalRowsAppended(wt, statusFile) : null;
+                        const journal = hasLeftovers(wt, true) ? journalRowsAppended(wt, statusFile) : null;
                         for (const [rel, a] of journal ?? [])
                             fs.writeFileSync(path.join(wt, rel), a.committed);
                         // A tracked copy entry setup copied over (a committed placeholder `.env`) is
                         // never committed, so the rebase sets it aside and puts it back. Only when
                         // nothing else is left: a refused carry commit still stops the rebase.
-                        const aside = hasLeftovers(wt) ? [] : ["--autostash"];
+                        const aside = hasLeftovers(wt, true) ? [] : ["--autostash"];
                         const before = git(wt, ["rev-parse", "HEAD"]);
                         const rb = runGit(wt, ["rebase", "--rebase-merges", ...aside, onto]);
                         const unput = journal === null ? "" : putJournalRowsBack(wt, journal);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 656872b65..21d3d0031 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,14 +126,14 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2005 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2009 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>381 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>157 symbols · 13 files<br/>1 open finding"]
   end
   nscripts_harvest["scripts/harvest<br/>199 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|494| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|495| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|426| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
@@ -304,7 +304,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>10 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>87 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>70 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>74 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
@@ -535,6 +535,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
+  n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_core -->|7| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_render_hosts
@@ -569,7 +570,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
-  n_bkit_core_engine_commands_workflow_worktrees -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_cloud_env -->|6| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_cloud_env -->|6| n_bkit_core_engine_install_placeholders
   n_bkit_core_engine_install_modules_antigravity -->|6| n_bkit_core_engine_render_hosts
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 2f3c22a2e..13c267d43 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -589,3 +589,6 @@
 {"schema":3,"ts":1795142601015,"firstTs":1795142601015,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-815","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An unwritable set-aside patch fails open when every leftover is untracked: setup exits 0 and the refused files stay in the tree for the next step commit","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:815: An unwritable set-aside patch fails open when every leftover is untracked: setup exits 0 and the refused files stay in the tree for the next step commit. Done when: A set-aside error makes setup exit 9 with the tree, the index and `HEAD` as found, whether the leftovers are tracked or untracked, so no rebase runs after it and the error is named on stderr.","source":".bkit/core/engine/commands/workflow/worktrees.ts:815","status":"OPEN"}
 {"schema":3,"ts":1795142601020,"firstTs":1795142601020,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-799","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A leftover named with a leading space, or with bytes that are not UTF-8, is mis-parsed, so the set-aside errors on every resume or misses the file","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:799: A leftover named with a leading space, or with bytes that are not UTF-8, is mis-parsed, so the set-aside errors on every resume or misses the file. Done when: The `-z` path lists in `carryLeftovers` are read as raw, untrimmed bytes (as `gitRaw` returns them, per `docs/knowledge.jsonl` row `git-status-cleanup-reads-must-preserve-raw-output`), so every leftover reaches the patch, `carriedAside` and the removal under its exact name.","source":".bkit/core/engine/commands/workflow/worktrees.ts:799","status":"OPEN"}
 {"schema":3,"ts":1795142601021,"firstTs":1795142601021,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-819","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A leftover file name with a line break forges `[bkit-worktrees]` lines in setup's stderr","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:819: A leftover file name with a line break forges `[bkit-worktrees]` lines in setup's stderr. Done when: The set-aside log line prints each path escaped (for example with `JSON.stringify`), so a control character in a file name never starts a new stderr line, and the `carriedAside` JSON output is unchanged.","source":".bkit/core/engine/commands/workflow/worktrees.ts:819","status":"OPEN"}
+{"schema":3,"ts":1795154183981,"firstTs":1795154183981,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-888","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A record file the failed run staged and then deleted (`AD` in a log folder) makes the record-only carry commit fail with \"pathspec did not match any file(s) known to git\", so the resume exits 9 after the other leftovers were already set aside","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:888: A record file the failed run staged and then deleted (`AD` in a log folder) makes the record-only carry commit fail with \"pathspec did not match any file(s) known to git\", so the resume exits 9 after the other leftovers were already set aside. Done when: the carry commit's pathspec names only record paths that `HEAD` or the index still holds after the record `git add -A` (an `AD` record path, which that `add` drops from the index, is left out of the `git commit -- …` list and out of the commit), so a record holding one staged-then-deleted log still commits the rest and the resume exits 0. Today `rawList([\"diff\", \"--cached\", …])` lists the `AD` path, `isRunRecord` puts it in `record`, `git add -A -- …record` removes it from the index, and `git commit -- …record` then exits 1 because git checks each pathspec against the index overlaid with `HEAD` and neither holds it; the rebase refuses on the record files left staged and setup exits 9. The next resume finds nothing at that path and goes through, so one run is lost to the Failure Path. Cross-ref: the plan's Success Criteria (\"A build resume … commits only the record\"); `.agents/rules.md` § Project Goals (Runs finish unattended).","source":".bkit/core/engine/commands/workflow/worktrees.ts:888","status":"OPEN"}
+{"schema":3,"ts":1795154183982,"firstTs":1795154183982,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-883","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent-written `TEST EXCEPTION` left uncommitted in the plan counts as human-committed once a resume carries it, because the carry commit can hold the plan without the run's `status.jsonl`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:883: An agent-written `TEST EXCEPTION` left uncommitted in the plan counts as human-committed once a resume carries it, because the carry commit can hold the plan without the run's `status.jsonl`. Done when: Every carry commit `carryLeftovers` makes also changes the run's `status.jsonl` (for example one `engine-action` `carry` row written with `recordAction` and committed with the record), so `exceptionRefusal` in `.bkit/core/engine/commands/workflow/tests.ts` refuses any plan line that reaches `HEAD` through the carry commit, and `tests.ts` stays unchanged. Today `exceptionRefusal` honours a line whose last commit does not write the status file, on the premise that every engine commit writes it and agents never commit; the carry commit is an engine commit that writes it only when `status.jsonl` happens to be a leftover. The diff's own tests show the shape: `commits leftovers when a copy entry points outside the checkout` asserts the carry commit holds `RECORD_PLAN` alone. The gap is reached when the status file is clean at the resume (`BKIT_ENGINE_JOURNAL=off`, or a ship whose logs `dev` already holds are dropped first) while the plan holds an agent's edit. Cross-ref: the plan's Gate 2 (\"each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field\"); `.agents/rules.md` § Project Goals (Checks over instructions); `docs/security.md` § Untrusted Content & Prompt Injection (the structural control, not prose, is load-bearing).","source":".bkit/core/engine/commands/workflow/worktrees.ts:883","status":"OPEN"}
+{"schema":3,"ts":1795154183983,"firstTs":1795154183983,"updates":1,"kind":"deferral","key":"1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-868","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1036-build-resume-commits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A nested git repository folder named with a line break forges `[bkit-worktrees]` lines in setup's stderr through the new \"left … in place\" log line","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:868: A nested git repository folder named with a line break forges `[bkit-worktrees]` lines in setup's stderr through the new \"left … in place\" log line. Done when: The nested-repository log line prints each folder name escaped (for example with `JSON.stringify`), so a control character in a folder name never starts a new stderr line, and the line still names the folder. Today `rawList` splits `git ls-files -z --others` output on NUL, so a folder name keeps its raw line break, and `log` writes `[bkit-worktrees] left {names} in place…` with the names joined as they are; the text after the break reads to the orchestrating agent as a separate engine line. `docs/deferrals.jsonl` already records the same flaw for the `set aside … in …` line, now at `worktrees.ts:880`; this line came with the nested-repository change and is not named there. Cross-ref: `docs/security.md` § Untrusted Content & Prompt Injection (file names are attacker-controlled text an agent reads); `docs/observability.md` (a diagnostic identifies the subsystem and the event).","source":".bkit/core/engine/commands/workflow/worktrees.ts:868","status":"OPEN"}
