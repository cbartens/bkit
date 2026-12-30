diff --git a/.bkit/core/engine/commands/workflow/plans.integration.test.ts b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
index 0de12a263..317fadb99 100644
--- a/.bkit/core/engine/commands/workflow/plans.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
@@ -1191,3 +1191,82 @@ describe("bkit plans prune that moves files aside", () => {
     expect(pruneFolders(c.root)).toEqual(["bkit-prune-killed"]);
   });
 });
+
+/**
+ * The commit of `11-done` landed with all its run files, and `target`, which got `added` during
+ * the run, stays with that text in the one prune folder; the output names the file and the folder.
+ */
+function expectChangedFileKept(
+  c: Consumer,
+  before: string,
+  result: ReturnType<typeof cli>,
+  target: string,
+  added: string,
+): void {
+  expect(git(c.root, "rev-list", "--count", `${before}..HEAD`), result.text).toBe("1");
+  expect(git(c.root, "show", "--name-status", "--format=", "HEAD").split("\n").sort()).toEqual(
+    RUN_FILES.map((file) => `D\t${logRel("11-done", file)}`).sort(),
+  );
+  const [folder, ...others] = pruneFolders(c.root);
+  expect(folder, result.text).toBeDefined();
+  expect(others).toEqual([]);
+  expect(fs.readFileSync(path.join(c.root, ".git", folder!, target), "utf8")).toBe(
+    `build-diff.patch\n${added}`,
+  );
+  const printed = printedLines(result).join("\n");
+  expect(printed).toContain(target);
+  expect(printed).toContain(folder);
+}
+
+describe("bkit plans prune of a file that changes during the run", () => {
+  it("prune keeps and names a file that gets new text between the listing and the move", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const target = logRel("11-done", "build-diff.patch");
+    // The listing is over by the first move, and the file has not moved yet.
+    const env = onRename(
+      c,
+      [
+        `  if (held.test(String(to)) && String(from) === ${JSON.stringify(path.join(c.root, target))})`,
+        '    fs.appendFileSync(from, "added before the move\\n");',
+      ].join("\n"),
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);
+
+    expect(result.code, result.text).toBe(0);
+    expectChangedFileKept(c, before, result, target, "added before the move\n");
+  });
+
+  it("prune keeps and names a file written through an open handle after the move", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const target = logRel("11-done", "build-diff.patch");
+    // The handle is opened before the file moves, and written as the commit starts.
+    const env = onRename(
+      c,
+      [
+        `  if (held.test(String(to)) && String(from) === ${JSON.stringify(path.join(c.root, target))}) {`,
+        '    const handle = fs.openSync(from, "a");',
+        '    const children = process.getBuiltinModule("node:child_process");',
+        "    const spawnSync = children.spawnSync;",
+        "    children.spawnSync = (command, args, options) => {",
+        '      if (command === "git" && args.includes("commit"))',
+        '        fs.writeSync(handle, "added after the move\\n");',
+        "      return spawnSync(command, args, options);",
+        "    };",
+        "    syncBuiltinESMExports();",
+        "  }",
+      ].join("\n"),
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);
+
+    expect(result.code, result.text).toBe(0);
+    expectChangedFileKept(c, before, result, target, "added after the move\n");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index a8f408740..07c119fc1 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -712,6 +712,18 @@ const HELD_PREFIX = "bkit-prune-";
 export interface Held {
   dir: string;
   files: string[];
+  /** The stamp of each moved file from before `git status`. */
+  read: Map<string, string>;
+}
+
+/** The size and modification time of `file`, or undefined when they cannot be read. */
+function stampOf(file: string): string | undefined {
+  try {
+    const { size, mtimeNs } = fs.lstatSync(file, { bigint: true });
+    return `${size} ${mtimeNs}`;
+  } catch {
+    return undefined;
+  }
 }
 
 function gitDirOf(checkout: string): string {
@@ -724,6 +736,7 @@ function gitDirOf(checkout: string): string {
 const makeHeld = (checkout: string): Held => ({
   dir: fs.mkdtempSync(path.join(gitDirOf(checkout), HELD_PREFIX)),
   files: [],
+  read: new Map(),
 });
 
 /** Removes the folder `dir`. One that stays is logged, so it changes no outcome. */
@@ -735,6 +748,30 @@ function dropHeld(dir: string, log: (message: string) => void): void {
   }
 }
 
+/**
+ * Removes the folder of `held` once its files count as deleted. It stays, and the log names
+ * it, while a path of `taken` or a file that changed since its stamp was read needs it.
+ */
+function settleHeld(
+  held: Held,
+  log: (message: string) => void,
+  taken: string[] = [],
+  dropLog = log,
+): void {
+  const changed = held.files.filter(
+    (file) => stampOf(path.join(held.dir, file)) !== held.read.get(file),
+  );
+  if (taken.length > 0)
+    log(
+      `left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`,
+    );
+  if (changed.length > 0)
+    log(
+      `changed during the prune: ${changed.join(", ")}\nTheir newest content stays in ${held.dir}`,
+    );
+  if (taken.length === 0 && changed.length === 0) dropHeld(held.dir, dropLog);
+}
+
 const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));
 
 /** The error `err` followed by what happened to the moved files. */
@@ -855,11 +892,6 @@ export function pruneFeature(
     if (res.status !== 0) throw new CommandError(EXIT.NO, `git ${args[0]} failed: ${res.stderr}`);
     return nulList(res.stdout);
   };
-  const changed = new Set(
-    list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) =>
-      e.slice(3),
-    ),
-  );
   // `H` only: an assume-unchanged or skip-worktree file can hide an edit from `status`.
   const plain = new Set(
     list(["ls-files", "-v", "-z"])
@@ -867,6 +899,13 @@ export function pruneFeature(
       .map((e) => e.slice(2)),
   );
   const root = fs.realpathSync(checkout);
+  // Read before `status`, so that a write after its answer changes the stamp.
+  const read = new Map([...plain].map((file) => [file, stampOf(path.join(root, file))]));
+  const changed = new Set(
+    list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) =>
+      e.slice(3),
+    ),
+  );
   const base = git(checkout, ["rev-parse", "HEAD"]);
   if (base === null) throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
   const found: PrunedFiles = { base, files: [], bytes: 0 };
@@ -891,20 +930,23 @@ export function pruneFeature(
       fs.mkdirSync(path.dirname(to), { recursive: true });
       fs.renameSync(path.join(root, file), to);
       held.files.push(file);
+      const stamp = read.get(file);
+      if (stamp !== undefined) held.read.set(file, stamp);
     }
   } catch (err) {
     if (opts.held !== undefined) throw err;
     throw withOutcome(err, putBack(checkout, held, log));
   }
   for (const file of found.files) removeEmptied(root, file, folder, log);
-  if (opts.held === undefined) dropHeld(held.dir, log);
+  if (opts.held === undefined) settleHeld(held, log);
   return found;
 }
 
 /**
  * Commits the deletion of the files of `held` and nothing else, then deletes its folder. A
- * path where a file stands again is left out, and the folder stays. When no commit since
- * `base` holds the deletions, the files are moved back and it throws.
+ * path where a file stands again is left out of the commit. The folder stays for such a path
+ * and for a file that changed. When no commit since `base` holds the deletions, the files
+ * are moved back and it throws.
  */
 function commitDeletions(
   checkout: string,
@@ -933,11 +975,7 @@ function commitDeletions(
         `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${putBack(checkout, held, log)}`,
       );
   }
-  if (taken.length === 0) dropHeld(held.dir, (m) => log(`the prune succeeded, but ${m}`));
-  else
-    log(
-      `left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`,
-    );
+  settleHeld(held, log, taken, (m) => log(`the prune succeeded, but ${m}`));
   return commit;
 }
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 9bb17db28..8eb01abbc 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -26,3 +26,4 @@
 {"schema":3,"ts":1798593078299,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":26,"lastConfirmed":1798593078299}
 {"schema":3,"ts":1798593588981,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":27,"lastConfirmed":1798593588981}
 {"schema":3,"ts":1798594138057,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":28,"lastConfirmed":1798594138057}
+{"schema":3,"ts":1798595536720,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":29,"lastConfirmed":1798595536720}
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index c9f840fa1..a50d25f61 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -583,6 +583,16 @@ function read(ctx) {
 const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
 /** The start of the name of a folder that holds moved files, inside the Git folder. */
 const HELD_PREFIX = "bkit-prune-";
+/** The size and modification time of `file`, or undefined when they cannot be read. */
+function stampOf(file) {
+    try {
+        const { size, mtimeNs } = fs.lstatSync(file, { bigint: true });
+        return `${size} ${mtimeNs}`;
+    }
+    catch {
+        return undefined;
+    }
+}
 function gitDirOf(checkout) {
     const dir = git(checkout, ["rev-parse", "--absolute-git-dir"]);
     if (dir === null)
@@ -593,6 +603,7 @@ function gitDirOf(checkout) {
 const makeHeld = (checkout) => ({
     dir: fs.mkdtempSync(path.join(gitDirOf(checkout), HELD_PREFIX)),
     files: [],
+    read: new Map(),
 });
 /** Removes the folder `dir`. One that stays is logged, so it changes no outcome. */
 function dropHeld(dir, log) {
@@ -603,6 +614,19 @@ function dropHeld(dir, log) {
         log(`could not delete ${dir}: ${errorText(err)}`);
     }
 }
+/**
+ * Removes the folder of `held` once its files count as deleted. It stays, and the log names
+ * it, while a path of `taken` or a file that changed since its stamp was read needs it.
+ */
+function settleHeld(held, log, taken = [], dropLog = log) {
+    const changed = held.files.filter((file) => stampOf(path.join(held.dir, file)) !== held.read.get(file));
+    if (taken.length > 0)
+        log(`left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`);
+    if (changed.length > 0)
+        log(`changed during the prune: ${changed.join(", ")}\nTheir newest content stays in ${held.dir}`);
+    if (taken.length === 0 && changed.length === 0)
+        dropHeld(held.dir, dropLog);
+}
 const errorText = (err) => (err instanceof Error ? err.message : String(err));
 /** The error `err` followed by what happened to the moved files. */
 const withOutcome = (err, outcome) => new CommandError(EXIT.NO, `${errorText(err)}\n${outcome}`);
@@ -713,12 +737,14 @@ export function pruneFeature(checkout, fid, month, opts = {}) {
             throw new CommandError(EXIT.NO, `git ${args[0]} failed: ${res.stderr}`);
         return nulList(res.stdout);
     };
-    const changed = new Set(list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) => e.slice(3)));
     // `H` only: an assume-unchanged or skip-worktree file can hide an edit from `status`.
     const plain = new Set(list(["ls-files", "-v", "-z"])
         .filter((e) => e.startsWith("H "))
         .map((e) => e.slice(2)));
     const root = fs.realpathSync(checkout);
+    // Read before `status`, so that a write after its answer changes the stamp.
+    const read = new Map([...plain].map((file) => [file, stampOf(path.join(root, file))]));
+    const changed = new Set(list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) => e.slice(3)));
     const base = git(checkout, ["rev-parse", "HEAD"]);
     if (base === null)
         throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
@@ -749,6 +775,9 @@ export function pruneFeature(checkout, fid, month, opts = {}) {
             fs.mkdirSync(path.dirname(to), { recursive: true });
             fs.renameSync(path.join(root, file), to);
             held.files.push(file);
+            const stamp = read.get(file);
+            if (stamp !== undefined)
+                held.read.set(file, stamp);
         }
     }
     catch (err) {
@@ -759,13 +788,14 @@ export function pruneFeature(checkout, fid, month, opts = {}) {
     for (const file of found.files)
         removeEmptied(root, file, folder, log);
     if (opts.held === undefined)
-        dropHeld(held.dir, log);
+        settleHeld(held, log);
     return found;
 }
 /**
  * Commits the deletion of the files of `held` and nothing else, then deletes its folder. A
- * path where a file stands again is left out, and the folder stays. When no commit since
- * `base` holds the deletions, the files are moved back and it throws.
+ * path where a file stands again is left out of the commit. The folder stays for such a path
+ * and for a file that changed. When no commit since `base` holds the deletions, the files
+ * are moved back and it throws.
  */
 function commitDeletions(checkout, base, held, subject, log) {
     const gone = [];
@@ -781,10 +811,7 @@ function commitDeletions(checkout, base, held, subject, log) {
         if (res.status !== 0 && commit === null)
             throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${putBack(checkout, held, log)}`);
     }
-    if (taken.length === 0)
-        dropHeld(held.dir, (m) => log(`the prune succeeded, but ${m}`));
-    else
-        log(`left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`);
+    settleHeld(held, log, taken, (m) => log(`the prune succeeded, but ${m}`));
     return commit;
 }
 /** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
diff --git a/docs/testing.md b/docs/testing.md
index 9a33833c7..0cf766ddb 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1023,7 +1023,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/ledgers/compact.test.ts` | Unit | Keyed-ledger compaction: superseded rows dropped, winner kept in place (equal `ts` → later line); fold unchanged apart from `firstTs` / `updates`; winners stamped `firstTs` / `updates` right after `ts`, stale values corrected; idempotent; malformed, non-object, blank, keyless and other-kind lines kept byte-for-byte; CRLF and missing final newline kept; union-resurrected rows dropped again with the count kept; parallel same-key updates both counted; same-`ts` copies counted once; old-shape rows folded by identity; `compactLedgers` writes via temp file, dry run counts only, an already-compact or missing ledger untouched. |
 | `.bkit/core/engine/ledgers/clamp-log.test.ts` | Unit | Clamp record log path (checkout `tmp/`, attempt suffix, non-git fallback) and reading (never drained, malformed line reported, missing log empty). |
 | `commands/workflow/plans.test.ts` | Unit | `bkit plans parse / comment`: `WS-N` and `P-N` blocks with `Covers` and `Requires`, one implicit plan per workstream when no `## Suggested Plans`, none → exit 3, comment body lists each plan with its covered workstreams. |
-| `commands/workflow/plans.integration.test.ts` | Integration | `bkit plans prune` through the CLI on throwaway checkouts: one commit of its own deletions, `--dry-run`, untracked and changed files and symbolic links left alone, in-use features skipped, `--all` by issue state or finished ship run, exit 80 on an unreadable issue, a held index lock, a failed or signalled run that commits or restores the files, leftover deletions named, and `fids find`, `skills recommend` and `plans unreviewed` unchanged. |
+| `commands/workflow/plans.integration.test.ts` | Integration | `bkit plans prune` through the CLI on throwaway checkouts: one commit of its own deletions, `--dry-run`, untracked and changed files and symbolic links left alone, in-use features skipped, `--all` by issue state or finished ship run, exit 80 on an unreadable issue, a held index lock, a failed or signalled run that commits or restores the files, leftover deletions named, and `fids find`, `skills recommend` and `plans unreviewed` unchanged. A file that changes during the prune stays in the prune folder, and text written after the last check is still lost. |
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts`, `decision-order.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktrees.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); decision-step check (`isDecisionStep` true for whole numbers from 1 to `LAST_DECISION_STEP` only, false for a fraction, `NaN` and a value that is not a number); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
