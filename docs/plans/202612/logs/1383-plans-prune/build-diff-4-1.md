diff --git a/.bkit/core/engine/commands/workflow/plans.integration.test.ts b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
index 4f4f6e681..0de12a263 100644
--- a/.bkit/core/engine/commands/workflow/plans.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
@@ -2,6 +2,7 @@
 // The command deletes files, so every checkout here is a throwaway one under the temp folder.
 
 import { spawn, spawnSync } from "node:child_process";
+import { randomBytes } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -432,6 +433,63 @@ function uncommittedDeletions(root: string): string[] {
   return result.stdout.split("\n").filter((line) => /^( D|D )/.test(line));
 }
 
+/** The folders that prunes hold, or left behind, in the checkout's Git folder. */
+const pruneFolders = (root: string) =>
+  fs.readdirSync(path.join(root, ".git")).filter((name) => name.startsWith("bkit-prune-"));
+
+/**
+ * The environment that makes the CLI run `body` before each `fs.renameSync(from, to)`.
+ * `held` matches a path inside a prune's folder in the Git folder.
+ */
+function onRename(c: Consumer, body: string): Record<string, string> {
+  const file = path.join(c.base, "on-rename.mjs");
+  fs.writeFileSync(
+    file,
+    [
+      'import fs from "node:fs";',
+      'import { syncBuiltinESMExports } from "node:module";',
+      "const rename = fs.renameSync;",
+      "const held = /[/][.]git[/]bkit-prune-/;",
+      "fs.renameSync = (from, to) => {",
+      body,
+      "  return rename(from, to);",
+      "};",
+      "syncBuiltinESMExports();",
+    ].join("\n"),
+  );
+  return { NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ""} --import=${pathToFileURL(file).href}` };
+}
+
+/** Writes `taken` just before the CLI first moves another file back out of its prune folder. */
+function fillOnMoveBack(c: Consumer, taken: string): Record<string, string> {
+  const file = JSON.stringify(path.join(c.root, taken));
+  return onRename(
+    c,
+    [
+      `  if (held.test(String(from)) && String(to) !== ${file} && !globalThis.filled) {`,
+      "    globalThis.filled = true;",
+      `    fs.writeFileSync(${file}, "written by another run\\n");`,
+      "  }",
+    ].join("\n"),
+  );
+}
+
+/**
+ * `body` is shell that moves the log folder of `fid` aside and puts a file where it was, so no
+ * file can go back there; `undo` puts the folder back.
+ */
+function blockLogFolder(c: Consumer, fid: string) {
+  const folder = path.join(c.root, PLANS, "logs", fid);
+  const aside = path.join(c.base, "aside");
+  return {
+    body: `mv '${folder}' '${aside}'; : > '${folder}'`,
+    undo: () => {
+      fs.rmSync(folder);
+      fs.renameSync(aside, folder);
+    },
+  };
+}
+
 /** Every run file of `fid` is on disk with the content it was committed with. */
 function expectRunFiles(root: string, fid: string): void {
   expect(runFilesLeft(root, fid), fid).toEqual(RUN_FILES);
@@ -556,13 +614,11 @@ describe("bkit plans prune that cannot finish", () => {
     commitAll(c.root);
     write(c.root, logRel("11-done", "edited.log"), "edited\n");
     write(c.root, logRel("11-done", "status.jsonl"), "edited\n");
-    fakeGit(
-      c,
-      "commit|checkout|checkout-index|restore|reset|read-tree",
-      'echo "refused by the fake" >&2; exit 1',
-    );
+    const block = blockLogFolder(c, "11-done");
+    fakeGit(c, "commit", `${block.body}; echo "refused by the fake" >&2; exit 1`);
 
     const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+    block.undo();
 
     expect(result.code, result.text).not.toBe(0);
     expect(runFilesLeft(c.root, "11-done"), result.text).toEqual([]);
@@ -673,7 +729,12 @@ async function until(ready: () => boolean, ms: number, what: string): Promise<vo
  * put its own signal relay between the test and the CLI. The group is the CLI's own, so the
  * signal reaches the CLI, Git and the hook as a terminal's Ctrl-C does.
  */
-async function interrupt(c: Consumer, args: string[], marker: string): Promise<string> {
+async function interrupt(
+  c: Consumer,
+  args: string[],
+  marker: string,
+  then: () => boolean = () => true,
+): Promise<string> {
   requireTsx();
   const loader = pathToFileURL(path.resolve("node_modules/tsx/dist/loader.mjs")).href;
   const child = spawn(process.execPath, ["--import", loader, CLI, ...args, "--json"], {
@@ -689,6 +750,9 @@ async function interrupt(c: Consumer, args: string[], marker: string): Promise<s
   try {
     await until(() => fs.existsSync(marker) || closed, 30_000, "the pre-commit hook");
     expect(fs.existsSync(marker), output).toBe(true);
+    // No timer between the checks: the signal has to follow what `then` waits for at once.
+    const deadline = Date.now() + 30_000;
+    while (!then()) if (Date.now() > deadline) throw new Error("timed out before the signal");
     process.kill(-child.pid!, "SIGINT");
     await until(() => closed, 30_000, "the CLI to end");
   } finally {
@@ -865,17 +929,16 @@ describe("bkit plans prune that hits a second failure", () => {
     feature(c.root, "11-done");
     commitAll(c.root);
     const before = git(c.root, "rev-parse", "HEAD");
-    const temp = path.join(c.base, "temp");
-    // The source CLI's loader keeps its own folder here; with it in place only new ones fail.
-    fs.mkdirSync(path.join(temp, `tsx-${process.getuid!()}`), { recursive: true });
-    fs.chmodSync(temp, 0o555);
-    const wrapper = enforcingModes(temp);
+    // The prune makes its folder in the Git folder.
+    const gitDir = path.join(c.root, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    const wrapper = enforcingModes(gitDir);
 
     let result: ReturnType<typeof cli>;
     try {
-      result = cli(c, ["plans", "prune", "--fid=11-done"], { TMPDIR: temp }, wrapper);
+      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
     } finally {
-      fs.chmodSync(temp, 0o755);
+      fs.chmodSync(gitDir, 0o755);
     }
 
     expect(result.code, result.text).not.toBe(0);
@@ -890,19 +953,31 @@ describe("bkit plans prune that hits a second failure", () => {
     feature(c.root, "11-closed");
     feature(c.root, "12-closed");
     commitAll(c.root);
-    fakeGit(c, "commit|read-tree|checkout-index", 'echo "refused by the fake" >&2; exit 1');
+    const before = git(c.root, "rev-parse", "HEAD");
+    const block = blockLogFolder(c, "11-closed");
+    // The log folder of 11-closed is blocked as the move in 12-closed that fails starts.
+    const env = onRename(
+      c,
+      [
+        '  if (String(from).endsWith("12-closed/build-run-1/test.log") && held.test(String(to)))',
+        `    process.getBuiltinModule("node:child_process").execSync(${JSON.stringify(block.body)});`,
+      ].join("\n"),
+    );
     const locked = path.join(c.root, logRel("12-closed", "build-run-1"));
     fs.chmodSync(locked, 0o555);
     const wrapper = enforcingModes(locked);
 
     let result: ReturnType<typeof cli>;
     try {
-      result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" }, wrapper);
+      const args = ["plans", "prune", "--all"];
+      result = cli(c, args, { ...env, FAKE_GH_CLOSED: "11,12" }, wrapper);
     } finally {
       fs.chmodSync(locked, 0o755);
     }
+    block.undo();
 
     expect(result.code, result.text).not.toBe(0);
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
     runPrinted(c.root, restoreCommands(result));
     expectRunFiles(c.root, "11-closed");
     expectRunFiles(c.root, "12-closed");
@@ -913,13 +988,9 @@ describe("bkit plans prune that hits a second failure", () => {
     feature(c.root, "11-done");
     commitAll(c.root);
     const taken = logRel("11-done", "build-diff.patch");
-    fakeGit(
-      c,
-      "commit|checkout-index",
-      `if [ "$sub" = commit ]; then exit 1; fi; echo 'written by another run' > '${c.root}/${taken}'`,
-    );
+    fakeGit(c, "commit", "exit 1");
 
-    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], fillOnMoveBack(c, taken));
 
     expect(result.code, result.text).not.toBe(0);
     expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
@@ -932,14 +1003,14 @@ describe("bkit plans prune that hits a second failure", () => {
     feature(c.root, "11-done");
     commitAll(c.root);
     const taken = logRel("11-done", "build-diff.patch");
-    fakeGit(c, "read-tree", `echo 'written by another run' > '${c.root}/${taken}'`);
+    const env = fillOnMoveBack(c, taken);
     const locked = path.join(c.root, logRel("11-done", "build-run-1"));
     fs.chmodSync(locked, 0o555);
     const wrapper = enforcingModes(locked);
 
     let result: ReturnType<typeof cli>;
     try {
-      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
+      result = cli(c, ["plans", "prune", "--fid=11-done"], env, wrapper);
     } finally {
       fs.chmodSync(locked, 0o755);
     }
@@ -994,3 +1065,129 @@ describe("bkit plans prune that hits a second failure", () => {
     expect(git(c.root, "status", "--porcelain"), result.text).toBe("A  src/staged.txt");
   });
 });
+
+/** The paths of `files` that are missing under `root` or hold other bytes than given. */
+function incomplete(root: string, files: Map<string, string>): string[] {
+  return [...files]
+    .filter(([f, body]) => !exists(root, f) || fs.readFileSync(path.join(root, f), "utf8") !== body)
+    .map(([f]) => f);
+}
+
+const holdsFiles = (dir: string) => fs.existsSync(dir) && fs.readdirSync(dir).length > 0;
+
+describe("bkit plans prune that moves files aside", () => {
+  it("a stop while the files are put back leaves every file complete", async () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    const big = new Map<string, string>();
+    for (let i = 0; i < 400; i++)
+      big.set(logRel("11-done", `big/${i}.log`), randomBytes(45_000).toString("base64"));
+    for (const [file, body] of big) write(c.root, file, body);
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const marker = path.join(c.base, "hook-started");
+    // The sleep lets the test start to watch before any file comes back.
+    hook(c.root, "pre-commit", `: > '${marker}'\nsleep 1\nexit 1`);
+    const folder = path.join(c.root, logRel("11-done", "big"));
+
+    const args = ["plans", "prune", "--fid=11-done"];
+    const output = await interrupt(c, args, marker, () => holdsFiles(folder));
+
+    expect(incomplete(c.root, big), output).toEqual([]);
+    expectRunFiles(c.root, "11-done");
+    expect(git(c.root, "status", "--porcelain"), output).toBe("");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+  }, 90_000);
+
+  it("a failed prune brings back a file with a tab in its name", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    const tabbed = logRel("11-done", "with\ttab.log");
+    write(c.root, tabbed, "tabbed\n");
+    commitAll(c.root);
+    hook(c.root, "pre-commit", "exit 1");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, tabbed), "utf8"), result.text).toBe("tabbed\n");
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+    expect(printedLines(result).join("\n")).not.toMatch(/left alone|something else|tab\.log/i);
+  });
+
+  it("a failed prune leaves the status clean under core.autocrlf", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    git(c.root, "config", "core.autocrlf", "true");
+    hook(c.root, "pre-commit", "exit 1");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+    expectRunFiles(c.root, "11-done");
+  });
+
+  it("prune changes nothing and says so when the first file cannot be moved", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    // As when the Git folder is on another disk than the checkout.
+    const env = onRename(
+      c,
+      '  if (held.test(String(to))) throw Object.assign(new Error("EXDEV: cross-device link not permitted, rename"), { code: "EXDEV" });',
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(result.text).toMatch(/nothing\b[^.\n]*\bchanged/i);
+    expectRunFiles(c.root, "11-done");
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+  });
+
+  it("a file that cannot go back stays in the prune folder and is named with it", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const taken = logRel("11-done", "build-diff.patch");
+    hook(c.root, "pre-commit", `echo 'written by another run' > '${c.root}/${taken}'\nexit 1`);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+    const [folder, ...others] = pruneFolders(c.root);
+    expect(folder, result.text).toBeDefined();
+    expect(others).toEqual([]);
+    expect(result.text).toContain(taken);
+    expect(result.text).toContain(folder);
+    const held = path.join(c.root, ".git", folder!);
+    const bodies = fs
+      .readdirSync(held, { recursive: true, encoding: "utf8" })
+      .map((name) => path.join(held, name))
+      .filter((file) => fs.statSync(file).isFile())
+      .map((file) => fs.readFileSync(file, "utf8"));
+    expect(bodies).toContain("build-diff.patch\n");
+    expect(restoreCommands(result), result.text).not.toEqual([]);
+  });
+
+  it("prune names the folder of an earlier killed run and leaves it", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const left = `.git/bkit-prune-killed/${logRel("11-done", "build-diff.patch")}`;
+    write(c.root, left, "held by a killed run\n");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(printedLines(result).join("\n")).toContain("bkit-prune-killed");
+    expect(fs.readFileSync(path.join(c.root, left), "utf8")).toBe("held by a killed run\n");
+    // The folder of this run is gone once its commit has landed.
+    expect(pruneFolders(c.root)).toEqual(["bkit-prune-killed"]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 3e5123709..a8f408740 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -9,7 +9,6 @@
 // write itself stays an MCP call in the workflow; this prepares its body.
 
 import * as fs from "node:fs";
-import * as os from "node:os";
 import * as path from "node:path";
 
 import {
@@ -706,55 +705,58 @@ export interface PrunedFiles {
   bytes: number;
 }
 
-/**
- * A temporary folder for `restore`. Make it before the first deletion, so that a run which
- * cannot have one deletes nothing.
- */
-const makeScratch = () => fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
+/** The start of the name of a folder that holds moved files, inside the Git folder. */
+const HELD_PREFIX = "bkit-prune-";
+
+/** Files moved out of a checkout into the folder `dir`, at the same paths below it. */
+export interface Held {
+  dir: string;
+  files: string[];
+}
 
-/** Removes `scratch`. A folder that stays is logged, so it hides no error. */
-function dropScratch(scratch: string, log: (message: string) => void): void {
+function gitDirOf(checkout: string): string {
+  const dir = git(checkout, ["rev-parse", "--absolute-git-dir"]);
+  if (dir === null) throw new CommandError(EXIT.NO, "git rev-parse --absolute-git-dir failed");
+  return dir;
+}
+
+/** Make it before the first move, so that a run which cannot have one moves nothing. */
+const makeHeld = (checkout: string): Held => ({
+  dir: fs.mkdtempSync(path.join(gitDirOf(checkout), HELD_PREFIX)),
+  files: [],
+});
+
+/** Removes the folder `dir`. One that stays is logged, so it changes no outcome. */
+function dropHeld(dir: string, log: (message: string) => void): void {
   try {
-    fs.rmSync(scratch, { recursive: true, force: true });
+    fs.rmSync(dir, { recursive: true, force: true });
   } catch (err) {
-    log(`kept the temporary folder ${scratch}: ${errorText(err)}`);
+    log(`could not delete ${dir}: ${errorText(err)}`);
   }
 }
 
 const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));
 
-/** One error with all that `parts` say, so that none hides the files another names. */
-const allOf = (...parts: unknown[]) =>
-  new CommandError(
-    EXIT.NO,
-    parts
-      .filter((p) => p !== undefined && p !== "")
-      .map(errorText)
-      .join("\n"),
-  );
+/** The error `err` followed by what happened to the moved files. */
+const withOutcome = (err: unknown, outcome: string) =>
+  new CommandError(EXIT.NO, `${errorText(err)}\n${outcome}`);
 
-/** What is at `file`: nothing, a plain file reached through real folders, or something else. */
-function standsAt(checkout: string, file: string): "nothing" | "file" | "other" {
+/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
+function isFree(checkout: string, file: string): boolean {
   let at = checkout;
-  const parts = file.split("/");
-  for (const [i, part] of parts.entries()) {
+  for (const part of file.split("/")) {
     at = path.join(at, part);
-    let stat: fs.Stats | undefined;
     try {
-      stat = fs.lstatSync(at, { throwIfNoEntry: false });
+      const stat = fs.lstatSync(at, { throwIfNoEntry: false });
+      if (stat === undefined) return true;
+      if (!stat.isDirectory()) return false;
     } catch {
-      return "other"; // A path that cannot be inspected is not written to.
+      return false; // A path that cannot be inspected is not written to.
     }
-    if (stat === undefined) return "nothing";
-    if (i === parts.length - 1) return stat.isFile() ? "file" : "other";
-    if (!stat.isDirectory()) return "other";
   }
-  return "other";
+  return false;
 }
 
-/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
-const isFree = (checkout: string, file: string) => standsAt(checkout, file) === "nothing";
-
 /** The log folders, `docs/plans/{YYYYMM}/logs/{FID}`, that hold `files`. */
 const logFoldersOf = (files: string[]) => [
   ...new Set(files.map((f) => f.split("/").slice(0, 5).join("/"))),
@@ -778,77 +780,31 @@ function recoveryCommand(checkout: string, folders: string[]): string {
   ].join("; ");
 }
 
-const RESTORE_ATTEMPTS = 5;
-const RESTORE_WAIT_MS = 200;
-
-const HASH_BATCH = 500;
-
-/** The `files` whose path does not hold, as a plain file, what commit `base` has there. */
-function notAsIn(checkout: string, base: string, files: string[]): string[] {
-  if (files.length === 0) return [];
-  const listing = ["--literal-pathspecs", "ls-tree", "-r", "-z", base, "--"];
-  const held = new Map(
-    nulList(gitRaw(checkout, [...listing, ...logFoldersOf(files)]).stdout).map((entry) => {
-      const [meta, file] = entry.split("\t");
-      return [file!, meta!.split(" ")[2]!];
-    }),
-  );
-  const plain = files.filter((f) => standsAt(checkout, f) === "file");
-  const same = new Set<string>();
-  for (let at = 0; at < plain.length; at += HASH_BATCH) {
-    const batch = plain.slice(at, at + HASH_BATCH);
-    const res = gitRaw(checkout, ["hash-object", "--", ...batch]);
-    const hashes = res.status === 0 ? res.stdout.split("\n") : [];
-    for (const [i, file] of batch.entries()) if (hashes[i] === held.get(file)) same.add(file);
-  }
-  return files.filter((f) => !same.has(f));
-}
-
-/** Deleted files, grouped by the commit they were listed from, earliest listing first. */
-type Listed = ReadonlyMap<string, string[]>;
-
 /**
- * Writes the `listed` files back, each as its own commit has it, through an index of its own
- * in `scratch`, so a held index lock does not stop it. It never writes over what now stands
- * at a path. Returns a sentence on what happened; throws with the recovery command when files
- * stay missing.
+ * Moves the files of `held` back, each only to a path that is free, and removes its folder
+ * when all are back. A file that cannot go back stays in the folder. Returns what happened,
+ * naming every such file with the command that brings it back.
  */
-function restore(scratch: string, checkout: string, listed: Listed): string {
-  const files = [...listed.values()].flat();
-  if (files.length === 0) return "";
-  let missing = files.filter((f) => isFree(checkout, f));
-  for (let attempt = 0; attempt < RESTORE_ATTEMPTS && missing.length > 0; attempt++) {
-    if (attempt > 0) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, RESTORE_WAIT_MS);
-    for (const [i, [base, from]] of [...listed].entries()) {
-      const wanted = from.filter((f) => isFree(checkout, f));
-      const env = { GIT_INDEX_FILE: path.join(scratch, `index-${attempt}-${i}`) };
-      if (wanted.length > 0 && gitRaw(checkout, ["read-tree", base], env).status === 0) {
-        const list = wanted.map((f) => `${f}\0`).join("");
-        gitRaw(checkout, ["checkout-index", "-z", "--stdin"], env, list);
-      }
+function putBack(checkout: string, held: Held, log: (message: string) => void): string {
+  const stuck = held.files.filter((file) => {
+    // `renameSync` replaces a file, so the path is checked right before each move.
+    if (!isFree(checkout, file)) return true;
+    try {
+      fs.mkdirSync(path.join(checkout, path.dirname(file)), { recursive: true });
+      fs.renameSync(path.join(held.dir, file), path.join(checkout, file));
+      return false;
+    } catch (err) {
+      log(`could not move back ${file}: ${errorText(err)}`);
+      return true;
     }
-    missing = missing.filter((f) => isFree(checkout, f));
-  }
-  // Read after the last attempt, so a path that another run filled meanwhile is named too.
-  const taken = [...listed].flatMap(([base, from]) =>
-    notAsIn(
-      checkout,
-      base,
-      from.filter((f) => !missing.includes(f)),
-    ),
-  );
-  const left =
-    taken.length === 0
-      ? ""
-      : `\nLeft alone, because something else is there now:\n${taken.join("\n")}`;
-  if (missing.length > 0) {
-    const command = recoveryCommand(checkout, logFoldersOf(missing));
-    throw new CommandError(
-      EXIT.NO,
-      `could not restore ${missing.length} deleted files. Bring them back with:\n${command}${left}`,
-    );
+  });
+  if (stuck.length === 0) {
+    dropHeld(held.dir, log);
+    return held.files.length === 0 ? "Nothing was changed." : "The moved files are restored.";
   }
-  return `The ${taken.length === 0 ? "" : "other "}deleted files are restored.${left}`;
+  const others = stuck.length < held.files.length ? "The other moved files are restored.\n" : "";
+  const command = recoveryCommand(checkout, logFoldersOf(stuck));
+  return `${others}could not restore ${stuck.length} files, which stay in ${held.dir}:\n${stuck.join("\n")}\nBring them back with:\n${command}`;
 }
 
 /** Removes `dir` when it is empty. Returns whether it did, or why it could not. */
@@ -882,14 +838,16 @@ function removeEmptied(
 /**
  * Deletes the run files of one feature's log folder in `checkout`: each regular file
  * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
- * through no symbolic link, so Git can bring every one back. A failed deletion puts
- * the others back. It commits nothing and checks no lock or worktree: the caller owns both.
+ * through no symbolic link, so Git can bring every one back. A failed deletion leaves
+ * no file moved. It commits nothing and checks no lock or worktree: the caller owns both.
+ * With `held`, the files are moved there and recorded, and the caller deletes that folder
+ * or moves them back, after a failure too.
  */
 export function pruneFeature(
   checkout: string,
   fid: string,
   month: string,
-  opts: { dryRun?: boolean; log?: (message: string) => void } = {},
+  opts: { dryRun?: boolean; held?: Held; log?: (message: string) => void } = {},
 ): PrunedFiles {
   const folder = `docs/plans/${month}/logs/${fid}`;
   const list = (args: string[]) => {
@@ -926,62 +884,61 @@ export function pruneFeature(
   }
   if (opts.dryRun === true) return found;
   const log = opts.log ?? (() => {});
-  const scratch = makeScratch();
-  const removed: string[] = [];
+  const held = opts.held ?? makeHeld(checkout);
   try {
     for (const file of found.files) {
-      fs.unlinkSync(path.join(root, file));
-      removed.push(file);
+      const to = path.join(held.dir, file);
+      fs.mkdirSync(path.dirname(to), { recursive: true });
+      fs.renameSync(path.join(root, file), to);
+      held.files.push(file);
     }
   } catch (err) {
-    let outcome: unknown;
-    try {
-      outcome = restore(scratch, checkout, new Map([[base, removed]]));
-    } catch (failed) {
-      outcome = failed;
-    }
-    throw allOf(err, outcome);
-  } finally {
-    dropScratch(scratch, log);
+    if (opts.held !== undefined) throw err;
+    throw withOutcome(err, putBack(checkout, held, log));
   }
-  for (const file of removed) removeEmptied(root, file, folder, log);
+  for (const file of found.files) removeEmptied(root, file, folder, log);
+  if (opts.held === undefined) dropHeld(held.dir, log);
   return found;
 }
 
 /**
- * Commits the deletion of the `listed` files and nothing else. A path where a file stands
- * again is left out. A commit that did not land puts the files back.
+ * Commits the deletion of the files of `held` and nothing else, then deletes its folder. A
+ * path where a file stands again is left out, and the folder stays. When no commit since
+ * `base` holds the deletions, the files are moved back and it throws.
  */
 function commitDeletions(
-  scratch: string,
   checkout: string,
-  listed: Listed,
+  base: string,
+  held: Held,
   subject: string,
   log: (message: string) => void,
 ): string | null {
-  const files = [...listed.values()].flat();
-  const gone = files.filter((f) => isFree(checkout, f));
-  const taken = files.filter((f) => !gone.includes(f));
-  if (taken.length > 0)
-    log(`left out of the commit, because something else is there now: ${taken.join(", ")}`);
-  if (gone.length === 0) return null;
-  const commit = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
-  const res = gitRaw(
-    checkout,
-    [...commit, "--pathspec-from-file=-", "--pathspec-file-nul"],
-    {},
-    gone.map((p) => `${p}\0`).join(""),
-  );
-  if (res.status === 0) return git(checkout, ["rev-parse", "HEAD"]);
-  // The range from the earliest listing holds every commit since any of them.
-  const [since] = listed.keys();
-  const landed = landedCommit(checkout, since!, gone);
-  if (landed !== null) return landed;
-  const outcome = restore(scratch, checkout, listed);
-  throw new CommandError(
-    EXIT.NO,
-    `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${outcome}`,
-  );
+  const gone: string[] = [];
+  const taken: string[] = [];
+  for (const file of held.files) (isFree(checkout, file) ? gone : taken).push(file);
+  let commit: string | null = null;
+  if (gone.length > 0) {
+    const args = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
+    const res = gitRaw(
+      checkout,
+      [...args, "--pathspec-from-file=-", "--pathspec-file-nul"],
+      {},
+      gone.map((p) => `${p}\0`).join(""),
+    );
+    commit =
+      res.status === 0 ? git(checkout, ["rev-parse", "HEAD"]) : landedCommit(checkout, base, gone);
+    if (res.status !== 0 && commit === null)
+      throw new CommandError(
+        EXIT.NO,
+        `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${putBack(checkout, held, log)}`,
+      );
+  }
+  if (taken.length === 0) dropHeld(held.dir, (m) => log(`the prune succeeded, but ${m}`));
+  else
+    log(
+      `left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`,
+    );
+  return commit;
 }
 
 /** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
@@ -1291,7 +1248,6 @@ export const plansCommand: CommandSpec = {
         const dryRun = ctx.flags.dryRun === true;
         const features: { fid: string; month: string; files: number; bytes: number }[] = [];
         const skipped: { fid: string; month: string; reason: string }[] = [];
-        const deleted = new Map<string, string[]>();
         const ready: (LogFolder & { files: number })[] = [];
         let unread = false;
         let commit: string | null = null;
@@ -1321,18 +1277,23 @@ export const plansCommand: CommandSpec = {
           ctx.log(
             `deleted earlier and not committed:\n${names.join("\n")}\nBring them back with:\n${leftover.restore}`,
           );
+        const gitDir = gitDirOf(checkout);
+        for (const name of fs.readdirSync(gitDir).filter((n) => n.startsWith(HELD_PREFIX)))
+          ctx.log(`left in place, from an earlier prune: ${path.join(gitDir, name)}`);
         if (!dryRun && ready.some((f) => f.files > 0)) requireFreeIndex(checkout);
-        const remove = () => {
+        const remove = (held?: Held) => {
           for (const { fid: id, month } of ready) {
             const reason = inUse(root, id);
             if (reason !== null) {
               skipped.push({ fid: id, month, reason });
               continue;
             }
-            const found = pruneFeature(checkout, id, month, { dryRun, log: ctx.log });
-            const { base, files, bytes } = found;
+            const { files, bytes } = pruneFeature(checkout, id, month, {
+              dryRun,
+              held,
+              log: ctx.log,
+            });
             if (all && files.length === 0) continue;
-            if (files.length > 0) deleted.set(base, [...(deleted.get(base) ?? []), ...files]);
             features.push({ fid: id, month, files: files.length, bytes });
           }
         };
@@ -1341,33 +1302,28 @@ export const plansCommand: CommandSpec = {
           remove();
           report();
         } else {
-          // SIGINT and SIGTERM wait for this. What is already deleted is committed or
-          // restored, even when a later feature fails.
-          const scratch = makeScratch();
+          // Read before the first move: a commit that landed is one after this.
+          const base = git(checkout, ["rev-parse", "HEAD"]);
+          if (base === null) throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+          const held = makeHeld(checkout);
+          // SIGINT and SIGTERM wait for this: every moved file is committed or moved back.
           let failure: unknown;
           await withCleanup(
             () => {
               try {
-                remove();
+                remove(held);
               } catch (err) {
                 failure = err;
               }
             },
             () => {
-              try {
-                if (deleted.size > 0) {
-                  const pruned = features.filter((f) => f.files > 0);
-                  const what = pruned.length === 1 ? pruned[0]!.fid : `${pruned.length} features`;
-                  const subject = `docs(plans): prune run files of ${what}`;
-                  commit = commitDeletions(scratch, checkout, deleted, subject, ctx.log);
-                }
-              } catch (err) {
-                throw allOf(failure, err);
-              } finally {
-                dropScratch(scratch, ctx.log);
-              }
+              if (failure !== undefined)
+                throw withOutcome(failure, putBack(checkout, held, ctx.log));
+              const pruned = features.filter((f) => f.files > 0);
+              const what = pruned.length === 1 ? pruned[0]!.fid : `${pruned.length} features`;
+              const subject = `docs(plans): prune run files of ${what}`;
+              commit = commitDeletions(checkout, base, held, subject, ctx.log);
               report();
-              if (failure !== undefined) throw failure;
             },
           );
         }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 999236c06..22e70b540 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -20,3 +20,5 @@
 {"schema":3,"ts":1798590703759,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":20,"lastConfirmed":1798590703759}
 {"schema":3,"ts":1798590895498,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":21,"lastConfirmed":1798590895498}
 {"schema":3,"ts":1798591581647,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":22,"lastConfirmed":1798591581647}
+{"schema":3,"ts":1798591931179,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":23,"lastConfirmed":1798591931179}
+{"schema":3,"ts":1798592585357,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":24,"lastConfirmed":1798592585357}
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 0c6fd31f9..c9f840fa1 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -8,7 +8,6 @@
 // so nothing here matches plans to issues or builds blocked-by bodies. The tracker
 // write itself stays an MCP call in the workflow; this prepares its body.
 import * as fs from "node:fs";
-import * as os from "node:os";
 import * as path from "node:path";
 import { CommandError, EXIT, git, parseWorktreeHolding, repoRoot, runGit, sessionCheckout, } from "../lib.js";
 import { fidShipped } from "../../checks/before/repo.js";
@@ -582,50 +581,49 @@ function read(ctx) {
 }
 /** Log files a prune keeps, by name, at any depth. Plans and designs sit outside the log folders. */
 const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
-/**
- * A temporary folder for `restore`. Make it before the first deletion, so that a run which
- * cannot have one deletes nothing.
- */
-const makeScratch = () => fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
-/** Removes `scratch`. A folder that stays is logged, so it hides no error. */
-function dropScratch(scratch, log) {
+/** The start of the name of a folder that holds moved files, inside the Git folder. */
+const HELD_PREFIX = "bkit-prune-";
+function gitDirOf(checkout) {
+    const dir = git(checkout, ["rev-parse", "--absolute-git-dir"]);
+    if (dir === null)
+        throw new CommandError(EXIT.NO, "git rev-parse --absolute-git-dir failed");
+    return dir;
+}
+/** Make it before the first move, so that a run which cannot have one moves nothing. */
+const makeHeld = (checkout) => ({
+    dir: fs.mkdtempSync(path.join(gitDirOf(checkout), HELD_PREFIX)),
+    files: [],
+});
+/** Removes the folder `dir`. One that stays is logged, so it changes no outcome. */
+function dropHeld(dir, log) {
     try {
-        fs.rmSync(scratch, { recursive: true, force: true });
+        fs.rmSync(dir, { recursive: true, force: true });
     }
     catch (err) {
-        log(`kept the temporary folder ${scratch}: ${errorText(err)}`);
+        log(`could not delete ${dir}: ${errorText(err)}`);
     }
 }
 const errorText = (err) => (err instanceof Error ? err.message : String(err));
-/** One error with all that `parts` say, so that none hides the files another names. */
-const allOf = (...parts) => new CommandError(EXIT.NO, parts
-    .filter((p) => p !== undefined && p !== "")
-    .map(errorText)
-    .join("\n"));
-/** What is at `file`: nothing, a plain file reached through real folders, or something else. */
-function standsAt(checkout, file) {
+/** The error `err` followed by what happened to the moved files. */
+const withOutcome = (err, outcome) => new CommandError(EXIT.NO, `${errorText(err)}\n${outcome}`);
+/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
+function isFree(checkout, file) {
     let at = checkout;
-    const parts = file.split("/");
-    for (const [i, part] of parts.entries()) {
+    for (const part of file.split("/")) {
         at = path.join(at, part);
-        let stat;
         try {
-            stat = fs.lstatSync(at, { throwIfNoEntry: false });
+            const stat = fs.lstatSync(at, { throwIfNoEntry: false });
+            if (stat === undefined)
+                return true;
+            if (!stat.isDirectory())
+                return false;
         }
         catch {
-            return "other"; // A path that cannot be inspected is not written to.
+            return false; // A path that cannot be inspected is not written to.
         }
-        if (stat === undefined)
-            return "nothing";
-        if (i === parts.length - 1)
-            return stat.isFile() ? "file" : "other";
-        if (!stat.isDirectory())
-            return "other";
     }
-    return "other";
+    return false;
 }
-/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
-const isFree = (checkout, file) => standsAt(checkout, file) === "nothing";
 /** The log folders, `docs/plans/{YYYYMM}/logs/{FID}`, that hold `files`. */
 const logFoldersOf = (files) => [
     ...new Set(files.map((f) => f.split("/").slice(0, 5).join("/"))),
@@ -646,64 +644,33 @@ function recoveryCommand(checkout, folders) {
         `${run} ls-files -z --deleted -- ${on} | ${run} checkout-index -z --stdin`,
     ].join("; ");
 }
-const RESTORE_ATTEMPTS = 5;
-const RESTORE_WAIT_MS = 200;
-const HASH_BATCH = 500;
-/** The `files` whose path does not hold, as a plain file, what commit `base` has there. */
-function notAsIn(checkout, base, files) {
-    if (files.length === 0)
-        return [];
-    const listing = ["--literal-pathspecs", "ls-tree", "-r", "-z", base, "--"];
-    const held = new Map(nulList(gitRaw(checkout, [...listing, ...logFoldersOf(files)]).stdout).map((entry) => {
-        const [meta, file] = entry.split("\t");
-        return [file, meta.split(" ")[2]];
-    }));
-    const plain = files.filter((f) => standsAt(checkout, f) === "file");
-    const same = new Set();
-    for (let at = 0; at < plain.length; at += HASH_BATCH) {
-        const batch = plain.slice(at, at + HASH_BATCH);
-        const res = gitRaw(checkout, ["hash-object", "--", ...batch]);
-        const hashes = res.status === 0 ? res.stdout.split("\n") : [];
-        for (const [i, file] of batch.entries())
-            if (hashes[i] === held.get(file))
-                same.add(file);
-    }
-    return files.filter((f) => !same.has(f));
-}
 /**
- * Writes the `listed` files back, each as its own commit has it, through an index of its own
- * in `scratch`, so a held index lock does not stop it. It never writes over what now stands
- * at a path. Returns a sentence on what happened; throws with the recovery command when files
- * stay missing.
+ * Moves the files of `held` back, each only to a path that is free, and removes its folder
+ * when all are back. A file that cannot go back stays in the folder. Returns what happened,
+ * naming every such file with the command that brings it back.
  */
-function restore(scratch, checkout, listed) {
-    const files = [...listed.values()].flat();
-    if (files.length === 0)
-        return "";
-    let missing = files.filter((f) => isFree(checkout, f));
-    for (let attempt = 0; attempt < RESTORE_ATTEMPTS && missing.length > 0; attempt++) {
-        if (attempt > 0)
-            Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, RESTORE_WAIT_MS);
-        for (const [i, [base, from]] of [...listed].entries()) {
-            const wanted = from.filter((f) => isFree(checkout, f));
-            const env = { GIT_INDEX_FILE: path.join(scratch, `index-${attempt}-${i}`) };
-            if (wanted.length > 0 && gitRaw(checkout, ["read-tree", base], env).status === 0) {
-                const list = wanted.map((f) => `${f}\0`).join("");
-                gitRaw(checkout, ["checkout-index", "-z", "--stdin"], env, list);
-            }
+function putBack(checkout, held, log) {
+    const stuck = held.files.filter((file) => {
+        // `renameSync` replaces a file, so the path is checked right before each move.
+        if (!isFree(checkout, file))
+            return true;
+        try {
+            fs.mkdirSync(path.join(checkout, path.dirname(file)), { recursive: true });
+            fs.renameSync(path.join(held.dir, file), path.join(checkout, file));
+            return false;
         }
-        missing = missing.filter((f) => isFree(checkout, f));
-    }
-    // Read after the last attempt, so a path that another run filled meanwhile is named too.
-    const taken = [...listed].flatMap(([base, from]) => notAsIn(checkout, base, from.filter((f) => !missing.includes(f))));
-    const left = taken.length === 0
-        ? ""
-        : `\nLeft alone, because something else is there now:\n${taken.join("\n")}`;
-    if (missing.length > 0) {
-        const command = recoveryCommand(checkout, logFoldersOf(missing));
-        throw new CommandError(EXIT.NO, `could not restore ${missing.length} deleted files. Bring them back with:\n${command}${left}`);
+        catch (err) {
+            log(`could not move back ${file}: ${errorText(err)}`);
+            return true;
+        }
+    });
+    if (stuck.length === 0) {
+        dropHeld(held.dir, log);
+        return held.files.length === 0 ? "Nothing was changed." : "The moved files are restored.";
     }
-    return `The ${taken.length === 0 ? "" : "other "}deleted files are restored.${left}`;
+    const others = stuck.length < held.files.length ? "The other moved files are restored.\n" : "";
+    const command = recoveryCommand(checkout, logFoldersOf(stuck));
+    return `${others}could not restore ${stuck.length} files, which stay in ${held.dir}:\n${stuck.join("\n")}\nBring them back with:\n${command}`;
 }
 /** Removes `dir` when it is empty. Returns whether it did, or why it could not. */
 function removeIfEmpty(dir) {
@@ -733,8 +700,10 @@ function removeEmptied(checkout, file, top, log) {
 /**
  * Deletes the run files of one feature's log folder in `checkout`: each regular file
  * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
- * through no symbolic link, so Git can bring every one back. A failed deletion puts
- * the others back. It commits nothing and checks no lock or worktree: the caller owns both.
+ * through no symbolic link, so Git can bring every one back. A failed deletion leaves
+ * no file moved. It commits nothing and checks no lock or worktree: the caller owns both.
+ * With `held`, the files are moved there and recorded, and the caller deletes that folder
+ * or moves them back, after a failure too.
  */
 export function pruneFeature(checkout, fid, month, opts = {}) {
     const folder = `docs/plans/${month}/logs/${fid}`;
@@ -773,54 +742,50 @@ export function pruneFeature(checkout, fid, month, opts = {}) {
     if (opts.dryRun === true)
         return found;
     const log = opts.log ?? (() => { });
-    const scratch = makeScratch();
-    const removed = [];
+    const held = opts.held ?? makeHeld(checkout);
     try {
         for (const file of found.files) {
-            fs.unlinkSync(path.join(root, file));
-            removed.push(file);
+            const to = path.join(held.dir, file);
+            fs.mkdirSync(path.dirname(to), { recursive: true });
+            fs.renameSync(path.join(root, file), to);
+            held.files.push(file);
         }
     }
     catch (err) {
-        let outcome;
-        try {
-            outcome = restore(scratch, checkout, new Map([[base, removed]]));
-        }
-        catch (failed) {
-            outcome = failed;
-        }
-        throw allOf(err, outcome);
-    }
-    finally {
-        dropScratch(scratch, log);
+        if (opts.held !== undefined)
+            throw err;
+        throw withOutcome(err, putBack(checkout, held, log));
     }
-    for (const file of removed)
+    for (const file of found.files)
         removeEmptied(root, file, folder, log);
+    if (opts.held === undefined)
+        dropHeld(held.dir, log);
     return found;
 }
 /**
- * Commits the deletion of the `listed` files and nothing else. A path where a file stands
- * again is left out. A commit that did not land puts the files back.
+ * Commits the deletion of the files of `held` and nothing else, then deletes its folder. A
+ * path where a file stands again is left out, and the folder stays. When no commit since
+ * `base` holds the deletions, the files are moved back and it throws.
  */
-function commitDeletions(scratch, checkout, listed, subject, log) {
-    const files = [...listed.values()].flat();
-    const gone = files.filter((f) => isFree(checkout, f));
-    const taken = files.filter((f) => !gone.includes(f));
-    if (taken.length > 0)
-        log(`left out of the commit, because something else is there now: ${taken.join(", ")}`);
-    if (gone.length === 0)
-        return null;
-    const commit = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
-    const res = gitRaw(checkout, [...commit, "--pathspec-from-file=-", "--pathspec-file-nul"], {}, gone.map((p) => `${p}\0`).join(""));
-    if (res.status === 0)
-        return git(checkout, ["rev-parse", "HEAD"]);
-    // The range from the earliest listing holds every commit since any of them.
-    const [since] = listed.keys();
-    const landed = landedCommit(checkout, since, gone);
-    if (landed !== null)
-        return landed;
-    const outcome = restore(scratch, checkout, listed);
-    throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${outcome}`);
+function commitDeletions(checkout, base, held, subject, log) {
+    const gone = [];
+    const taken = [];
+    for (const file of held.files)
+        (isFree(checkout, file) ? gone : taken).push(file);
+    let commit = null;
+    if (gone.length > 0) {
+        const args = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
+        const res = gitRaw(checkout, [...args, "--pathspec-from-file=-", "--pathspec-file-nul"], {}, gone.map((p) => `${p}\0`).join(""));
+        commit =
+            res.status === 0 ? git(checkout, ["rev-parse", "HEAD"]) : landedCommit(checkout, base, gone);
+        if (res.status !== 0 && commit === null)
+            throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${putBack(checkout, held, log)}`);
+    }
+    if (taken.length === 0)
+        dropHeld(held.dir, (m) => log(`the prune succeeded, but ${m}`));
+    else
+        log(`left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`);
+    return commit;
 }
 /** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
 function landedCommit(checkout, since, files) {
@@ -1100,7 +1065,6 @@ export const plansCommand = {
                 const dryRun = ctx.flags.dryRun === true;
                 const features = [];
                 const skipped = [];
-                const deleted = new Map();
                 const ready = [];
                 let unread = false;
                 let commit = null;
@@ -1131,21 +1095,25 @@ export const plansCommand = {
                 // Logged as well as reported, so that a run that fails below still names them.
                 if (leftover !== null)
                     ctx.log(`deleted earlier and not committed:\n${names.join("\n")}\nBring them back with:\n${leftover.restore}`);
+                const gitDir = gitDirOf(checkout);
+                for (const name of fs.readdirSync(gitDir).filter((n) => n.startsWith(HELD_PREFIX)))
+                    ctx.log(`left in place, from an earlier prune: ${path.join(gitDir, name)}`);
                 if (!dryRun && ready.some((f) => f.files > 0))
                     requireFreeIndex(checkout);
-                const remove = () => {
+                const remove = (held) => {
                     for (const { fid: id, month } of ready) {
                         const reason = inUse(root, id);
                         if (reason !== null) {
                             skipped.push({ fid: id, month, reason });
                             continue;
                         }
-                        const found = pruneFeature(checkout, id, month, { dryRun, log: ctx.log });
-                        const { base, files, bytes } = found;
+                        const { files, bytes } = pruneFeature(checkout, id, month, {
+                            dryRun,
+                            held,
+                            log: ctx.log,
+                        });
                         if (all && files.length === 0)
                             continue;
-                        if (files.length > 0)
-                            deleted.set(base, [...(deleted.get(base) ?? []), ...files]);
                         features.push({ fid: id, month, files: files.length, bytes });
                     }
                 };
@@ -1155,35 +1123,28 @@ export const plansCommand = {
                     report();
                 }
                 else {
-                    // SIGINT and SIGTERM wait for this. What is already deleted is committed or
-                    // restored, even when a later feature fails.
-                    const scratch = makeScratch();
+                    // Read before the first move: a commit that landed is one after this.
+                    const base = git(checkout, ["rev-parse", "HEAD"]);
+                    if (base === null)
+                        throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+                    const held = makeHeld(checkout);
+                    // SIGINT and SIGTERM wait for this: every moved file is committed or moved back.
                     let failure;
                     await withCleanup(() => {
                         try {
-                            remove();
+                            remove(held);
                         }
                         catch (err) {
                             failure = err;
                         }
                     }, () => {
-                        try {
-                            if (deleted.size > 0) {
-                                const pruned = features.filter((f) => f.files > 0);
-                                const what = pruned.length === 1 ? pruned[0].fid : `${pruned.length} features`;
-                                const subject = `docs(plans): prune run files of ${what}`;
-                                commit = commitDeletions(scratch, checkout, deleted, subject, ctx.log);
-                            }
-                        }
-                        catch (err) {
-                            throw allOf(failure, err);
-                        }
-                        finally {
-                            dropScratch(scratch, ctx.log);
-                        }
-                        report();
                         if (failure !== undefined)
-                            throw failure;
+                            throw withOutcome(failure, putBack(checkout, held, ctx.log));
+                        const pruned = features.filter((f) => f.files > 0);
+                        const what = pruned.length === 1 ? pruned[0].fid : `${pruned.length} features`;
+                        const subject = `docs(plans): prune run files of ${what}`;
+                        commit = commitDeletions(checkout, base, held, subject, ctx.log);
+                        report();
                     });
                 }
                 return unread ? EXIT.USE_MCP : EXIT.OK;
