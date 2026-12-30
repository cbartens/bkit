diff --git a/.bkit/core/engine/commands/workflow/plans.integration.test.ts b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
index 60ae970e0..4f4f6e681 100644
--- a/.bkit/core/engine/commands/workflow/plans.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
@@ -1,10 +1,11 @@
 // `bkit plans prune` through the source CLI, against real temporary Git checkouts.
 // The command deletes files, so every checkout here is a throwaway one under the temp folder.
 
-import { spawnSync } from "node:child_process";
+import { spawn, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { pathToFileURL } from "node:url";
 
 import { afterEach, describe, expect, it } from "vitest";
 
@@ -41,6 +42,9 @@ const n = /issues\\/(\\d+)/.exec(line)?.[1]
   ?? /(?:^| )(?:number|n|issue)=(\\d+)/.exec(line)?.[1]
   ?? (args[0] === "issue" && args[1] === "view" ? /(\\d+)$/.exec(args[2])?.[1] : undefined);
 if (!n) { console.error("unexpected gh call: " + line); process.exit(1); }
+// A test acts in the middle of a run by naming a shell script here: it runs at each issue read.
+if (process.env.FAKE_GH_ON_READ)
+  require("node:child_process").execFileSync("sh", [process.env.FAKE_GH_ON_READ, n], { stdio: "ignore" });
 const listed = (key) => (process.env[key] ?? "").split(",").includes(n);
 if (listed("FAKE_GH_BROKEN")) { console.error("HTTP 502: Bad Gateway"); process.exit(1); }
 const state = listed("FAKE_GH_CLOSED") ? "closed" : "open";
@@ -102,18 +106,33 @@ function feature(root: string, fid: string): void {
   for (const file of [...RUN_FILES, ...KEPT_FILES]) write(root, logRel(fid, file), `${file}\n`);
 }
 
-function cli(c: Consumer, args: string[], env: Record<string, string> = {}) {
-  const result = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
+/** The environment of a CLI run: the fake tools of `c` come first on `PATH`. */
+const cliEnv = (c: Consumer, env: Record<string, string>) => ({
+  ...process.env,
+  PATH: `${path.join(c.base, "bin")}${path.delimiter}${process.env.PATH ?? ""}`,
+  FAKE_GH_LOG: c.ghLog,
+  ...env,
+});
+
+/** Runs the CLI; `wrapper` is a command that starts it, such as a capability drop. */
+function cli(
+  c: Consumer,
+  args: string[],
+  env: Record<string, string> = {},
+  wrapper: string[] = [],
+) {
+  const [command, ...rest] = [...wrapper, requireTsx(), CLI, ...args, "--json"];
+  const result = spawnSync(command!, rest, {
     cwd: c.root,
     encoding: "utf8",
-    env: {
-      ...process.env,
-      PATH: `${path.join(c.base, "bin")}${path.delimiter}${process.env.PATH ?? ""}`,
-      FAKE_GH_LOG: c.ghLog,
-      ...env,
-    },
+    env: cliEnv(c, env),
   });
-  return { code: result.status, stdout: result.stdout, text: `${result.stdout}${result.stderr}` };
+  return {
+    code: result.status,
+    stdout: result.stdout,
+    stderr: result.stderr,
+    text: `${result.stdout}${result.stderr}`,
+  };
 }
 
 /** The run files of `fid` still on disk. */
@@ -405,3 +424,573 @@ describe("bkit plans prune --all", () => {
     expect(reportAbout(result.stdout, "15-unreadable"), result.text).not.toEqual([]);
   });
 });
+
+/** The `git status` lines of files that are deleted and not committed, staged or not. */
+function uncommittedDeletions(root: string): string[] {
+  const result = spawnSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" });
+  expect(result.status, result.stderr).toBe(0);
+  return result.stdout.split("\n").filter((line) => /^( D|D )/.test(line));
+}
+
+/** Every run file of `fid` is on disk with the content it was committed with. */
+function expectRunFiles(root: string, fid: string): void {
+  expect(runFilesLeft(root, fid), fid).toEqual(RUN_FILES);
+  for (const file of RUN_FILES)
+    expect(fs.readFileSync(path.join(root, logRel(fid, file)), "utf8")).toBe(`${file}\n`);
+}
+
+/** Writes an executable shell script. */
+function script(file: string, body: string): string {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, `#!/bin/sh\n${body}\n`);
+  fs.chmodSync(file, 0o755);
+  return file;
+}
+
+const hook = (root: string, name: string, body: string) =>
+  script(path.join(root, ".git/hooks", name), body);
+
+/**
+ * Puts a `git` first on the CLI's `PATH` that runs `body` for the subcommands in `pattern`
+ * (a shell `case` pattern) and hands every other call to the real Git.
+ */
+function fakeGit(c: Consumer, pattern: string, body: string): void {
+  const found = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf8" });
+  expect(found.status, found.stderr).toBe(0);
+  script(
+    path.join(c.base, "bin/git"),
+    [
+      "sub=",
+      "skip=",
+      'for a in "$@"; do',
+      '  if [ -n "$skip" ]; then skip=; continue; fi',
+      '  case "$a" in -C|-c) skip=1 ;; -*) ;; *) sub=$a; break ;; esac',
+      "done",
+      'case "$sub" in',
+      `  ${pattern}) ${body} ;;`,
+      "esac",
+      `exec '${found.stdout.trim()}' "$@"`,
+    ].join("\n"),
+  );
+}
+
+/**
+ * The wrapper the CLI needs so the read-only mode of `dir` holds for it. Root ignores the mode
+ * while it holds these two capabilities, so the CLI then starts without them.
+ */
+function enforcingModes(dir: string): string[] {
+  if (spawnSync("sh", ["-c", 'test -w "$1"', "sh", dir]).status !== 0) return [];
+  const drop = "-dac_override,-dac_read_search";
+  return ["setpriv", `--inh-caps=${drop}`, `--bounding-set=${drop}`];
+}
+
+/** Every line a run printed,with the strings of its JSON report unescaped. */
+function printedLines(result: { stdout: string; stderr: string }): string[] {
+  const strings = (value: unknown): string[] => {
+    if (typeof value === "string") return [value];
+    if (value === null || typeof value !== "object") return [];
+    return Object.values(value).flatMap(strings);
+  };
+  const out = result.stdout.trim();
+  const report = out.startsWith("{") ? strings(JSON.parse(out)) : [out];
+  return [...report, result.stderr].flatMap((text) => text.split("\n"));
+}
+
+/** The Git commands a run printed for bringing files back, each to the end of its line. */
+function restoreCommands(result: { stdout: string; stderr: string }): string[] {
+  return printedLines(result).flatMap((line) => {
+    const start = line.search(/\bgit (?:-C |--|ls-files |checkout|restore )/);
+    if (start < 0) return [];
+    const command = line
+      .slice(start)
+      .split("`")[0]!
+      .trim()
+      .replace(/(?<=\S)\.$/, "");
+    return /\b(checkout|checkout-index|restore)\b/.test(command) ? [command] : [];
+  });
+}
+
+/** Runs the printed commands in a shell, with the real Git. */
+function runPrinted(root: string, commands: string[]): void {
+  for (const command of commands) spawnSync("sh", ["-c", command], { cwd: root });
+}
+
+describe("bkit plans prune that cannot finish", () => {
+  it("prune deletes nothing or restores everything while the index lock is held", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    write(c.root, ".git/index.lock", "");
+
+    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" });
+
+    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expectRunFiles(c.root, "11-closed");
+    expectRunFiles(c.root, "12-closed");
+  });
+
+  it("a failing commit restores the files even when the index lock is left behind", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    fakeGit(c, "commit", `: > '${c.root}/.git/index.lock'; exit 1`);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expectRunFiles(c.root, "11-done");
+  });
+
+  it("prune prints the command that brings the files back when it cannot restore them", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    write(c.root, logRel("11-done", "edited.log"), "committed\n");
+    commitAll(c.root);
+    write(c.root, logRel("11-done", "edited.log"), "edited\n");
+    write(c.root, logRel("11-done", "status.jsonl"), "edited\n");
+    fakeGit(
+      c,
+      "commit|checkout|checkout-index|restore|reset|read-tree",
+      'echo "refused by the fake" >&2; exit 1',
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(runFilesLeft(c.root, "11-done"), result.text).toEqual([]);
+    const commands = restoreCommands(result);
+    expect(commands, result.text).not.toEqual([]);
+    // `HEAD` moves before anyone gets to run the command.
+    write(c.root, "src/later.txt", "later\n");
+    git(c.root, "add", "src/later.txt");
+    git(c.root, "commit", "-q", "-m", "later");
+    runPrinted(c.root, commands);
+    expectRunFiles(c.root, "11-done");
+    expect(uncommittedDeletions(c.root)).toEqual([]);
+    for (const file of ["edited.log", "status.jsonl"])
+      expect(fs.readFileSync(path.join(c.root, logRel("11-done", file)), "utf8"), file).toBe(
+        "edited\n",
+      );
+  });
+
+  it("a folder that cannot be removed leaves no uncommitted deletion", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    const nested = logRel("11-done", "nested/inner/test.log");
+    write(c.root, nested, "nested\n");
+    commitAll(c.root);
+    // `inner` stays writable, so its file can be deleted, but the read-only `nested` holds it.
+    const parent = path.join(c.root, logRel("11-done", "nested"));
+    fs.chmodSync(parent, 0o555);
+    const wrapper = enforcingModes(parent);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
+    } finally {
+      fs.chmodSync(parent, 0o755);
+    }
+
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expect(exists(c.root, nested)).toBe(false);
+    expect(git(c.root, "show", "--name-status", "--format=", "HEAD")).toContain(`D\t${nested}`);
+  });
+
+  it("prune reports a commit that landed although git ended with an error", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    // The hook's parent is the `git commit` of the prune; the commit is already written.
+    hook(c.root, "post-commit", 'kill -KILL "$PPID"');
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(result.text).not.toContain("could not restore");
+    const head = git(c.root, "rev-parse", "HEAD");
+    expect(head).not.toBe(before);
+    expect(JSON.parse(result.stdout)).toMatchObject({ commit: head });
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expect(uncommittedDeletions(c.root)).toEqual([]);
+  });
+
+  it("a failed prune commit does not overwrite a file written after the deletion", () => {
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
+    expect(result.text).toContain(taken);
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(runFilesLeft(c.root, "11-done")).toEqual(RUN_FILES);
+  });
+
+  it("prune leaves every file in place while the index lock is held", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    write(c.root, ".git/index.lock", "");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(runFilesLeft(c.root, "11-done"), result.text).toEqual(RUN_FILES);
+    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
+    expectRunFiles(c.root, "11-done");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expect(git(c.root, "status", "--porcelain")).toBe("");
+  });
+});
+
+/** Waits until `ready` holds, at most `ms`. */
+async function until(ready: () => boolean, ms: number, what: string): Promise<void> {
+  const deadline = Date.now() + ms;
+  while (!ready()) {
+    if (Date.now() > deadline) throw new Error(`timed out waiting for ${what}`);
+    await new Promise((resolve) => setTimeout(resolve, 20));
+  }
+}
+
+/**
+ * Starts the CLI, sends SIGINT to its process group once `marker` exists, and returns what it
+ * printed. It runs as one Node process with the `tsx` loader, because the `tsx` command would
+ * put its own signal relay between the test and the CLI. The group is the CLI's own, so the
+ * signal reaches the CLI, Git and the hook as a terminal's Ctrl-C does.
+ */
+async function interrupt(c: Consumer, args: string[], marker: string): Promise<string> {
+  requireTsx();
+  const loader = pathToFileURL(path.resolve("node_modules/tsx/dist/loader.mjs")).href;
+  const child = spawn(process.execPath, ["--import", loader, CLI, ...args, "--json"], {
+    cwd: c.root,
+    env: cliEnv(c, {}),
+    detached: true,
+  });
+  let output = "";
+  child.stdout.on("data", (chunk) => (output += String(chunk)));
+  child.stderr.on("data", (chunk) => (output += String(chunk)));
+  let closed = false;
+  child.on("close", () => (closed = true));
+  try {
+    await until(() => fs.existsSync(marker) || closed, 30_000, "the pre-commit hook");
+    expect(fs.existsSync(marker), output).toBe(true);
+    process.kill(-child.pid!, "SIGINT");
+    await until(() => closed, 30_000, "the CLI to end");
+  } finally {
+    if (!closed) process.kill(-child.pid!, "SIGKILL");
+  }
+  return output;
+}
+
+/** The run files are committed as deleted or all back, and `output` says which. */
+function expectCommittedOrRestored(root: string, fid: string, before: string, output: string) {
+  const committed = git(root, "rev-parse", "HEAD") !== before;
+  expect(runFilesLeft(root, fid)).toEqual(committed ? [] : RUN_FILES);
+  expect(git(root, "status", "--porcelain")).toBe("");
+  expect(output).toMatch(committed ? /commit/i : /restor/i);
+}
+
+describe("bkit plans prune while the run goes on", () => {
+  it("prune --all deletes no file before the last issue state is read", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const seen = path.join(c.base, "seen.log");
+    const onRead = script(
+      path.join(c.base, "on-read.sh"),
+      `echo "read $1" >> '${seen}'\ngit -C '${c.root}' status --porcelain >> '${seen}'`,
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,12",
+      FAKE_GH_ON_READ: onRead,
+    });
+
+    expect(result.code, result.text).toBe(0);
+    const recorded = fs.readFileSync(seen, "utf8").split("\n");
+    expect(recorded.filter((line) => line.startsWith("read ")).length).toBeGreaterThanOrEqual(2);
+    expect(recorded.filter((line) => /^( D|D )/.test(line))).toEqual([]);
+    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
+    expect(runFilesLeft(c.root, "12-closed")).toEqual([]);
+  });
+
+  it("a stop during the commit hook leaves no uncommitted deletion", async () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const marker = path.join(c.base, "hook-started");
+    hook(c.root, "pre-commit", `: > '${marker}'\nsleep 5`);
+
+    const output = await interrupt(c, ["plans", "prune", "--fid=11-done"], marker);
+
+    expect(uncommittedDeletions(c.root), output).toEqual([]);
+    expectCommittedOrRestored(c.root, "11-done", before, output);
+  }, 90_000);
+
+  it("prune --all skips a feature whose lock is taken while the issues are read", () => {
+    const c = consumer();
+    feature(c.root, "11-alpha");
+    feature(c.root, "12-beta");
+    commitAll(c.root);
+    const lock = path.join(c.root, logRel("11-alpha", ".lock"));
+    const onRead = script(
+      path.join(c.base, "on-read.sh"),
+      `if [ "$1" = 11 ]; then echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) build 11-alpha deadbeef" > '${lock}'; fi`,
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,12",
+      FAKE_GH_ON_READ: onRead,
+    });
+
+    expect(fs.existsSync(lock), result.text).toBe(true);
+    expectRunFiles(c.root, "11-alpha");
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "12-beta")).toEqual([]);
+    const { skipped } = JSON.parse(result.stdout) as { skipped: unknown[] };
+    expect(skipped).toContainEqual(
+      expect.objectContaining({ fid: "11-alpha", reason: expect.stringMatching(/lock/i) }),
+    );
+  });
+
+  it("the prune commit holds deletions only", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const taken = logRel("11-closed", "build-diff.patch");
+    const onRead = script(
+      path.join(c.base, "on-read.sh"),
+      `if [ "$1" = 12 ]; then echo 'written by another run' > '${c.root}/${taken}'; fi`,
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,12",
+      FAKE_GH_ON_READ: onRead,
+    });
+
+    expect(result.code, result.text).toBe(0);
+    expect(git(c.root, "rev-parse", "HEAD")).not.toBe(before);
+    const changes = git(c.root, "log", "--name-status", "--format=", `${before}..HEAD`)
+      .split("\n")
+      .filter((line) => line !== "");
+    expect(changes.filter((line) => !line.startsWith("D\t"))).toEqual([]);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+  });
+});
+
+describe("bkit plans prune after a stopped run", () => {
+  it("prune --fid names leftover uncommitted deletions and does not commit them", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const unstaged = logRel("11-done", "build-diff.patch");
+    const staged = logRel("11-done", "build-brief-1-1.md");
+    fs.unlinkSync(path.join(c.root, unstaged));
+    git(c.root, "rm", "-q", staged);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.stdout).toContain(unstaged);
+    expect(result.stdout).toContain(staged);
+    const committed = git(c.root, "log", "--name-status", "--format=", "-1");
+    expect(committed).not.toContain(unstaged);
+    expect(committed).not.toContain(staged);
+    expect(uncommittedDeletions(c.root).sort()).toEqual([` D ${unstaged}`, `D  ${staged}`]);
+    runPrinted(c.root, restoreCommands(result));
+    expect(exists(c.root, unstaged), result.text).toBe(true);
+    expect(exists(c.root, staged), result.text).toBe(true);
+  });
+
+  it("prune --all names leftover uncommitted deletions of a feature with nothing else to delete", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    for (const file of RUN_FILES) fs.unlinkSync(path.join(c.root, logRel("11-closed", file)));
+    const left = uncommittedDeletions(c.root);
+
+    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11" });
+
+    for (const file of RUN_FILES)
+      expect(result.stdout, result.text).toContain(logRel("11-closed", file));
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expect(uncommittedDeletions(c.root)).toEqual(left);
+    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
+  });
+
+  it("prune names leftover uncommitted deletions", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const left = logRel("11-done", "build-diff.patch");
+    fs.unlinkSync(path.join(c.root, left));
+
+    for (const args of [["--fid=11-done", "--dry-run"], ["--all"], ["--fid=11-done"]]) {
+      const run = args.join(" ");
+      const result = cli(c, ["plans", "prune", ...args], { FAKE_GH_CLOSED: "11" });
+      expect(result.stdout, run).toContain(left);
+      expect(restoreCommands(result), `${run}\n${result.text}`).not.toEqual([]);
+      expect(exists(c.root, left), run).toBe(false);
+    }
+
+    const last = cli(c, ["plans", "prune", "--fid=11-done"]);
+    runPrinted(c.root, restoreCommands(last));
+    expect(fs.readFileSync(path.join(c.root, left), "utf8")).toBe("build-diff.patch\n");
+    expect(uncommittedDeletions(c.root)).toEqual([]);
+  });
+});
+
+describe("bkit plans prune that hits a second failure", () => {
+  it("prune deletes nothing when the temporary folder cannot be made", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const temp = path.join(c.base, "temp");
+    // The source CLI's loader keeps its own folder here; with it in place only new ones fail.
+    fs.mkdirSync(path.join(temp, `tsx-${process.getuid!()}`), { recursive: true });
+    fs.chmodSync(temp, 0o555);
+    const wrapper = enforcingModes(temp);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      result = cli(c, ["plans", "prune", "--fid=11-done"], { TMPDIR: temp }, wrapper);
+    } finally {
+      fs.chmodSync(temp, 0o755);
+    }
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(result.text).toContain("mkdtemp");
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expectRunFiles(c.root, "11-done");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+  });
+
+  it("prune --all names the files of both failures when the commit fails after a later deletion", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    fakeGit(c, "commit|read-tree|checkout-index", 'echo "refused by the fake" >&2; exit 1');
+    const locked = path.join(c.root, logRel("12-closed", "build-run-1"));
+    fs.chmodSync(locked, 0o555);
+    const wrapper = enforcingModes(locked);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" }, wrapper);
+    } finally {
+      fs.chmodSync(locked, 0o755);
+    }
+
+    expect(result.code, result.text).not.toBe(0);
+    runPrinted(c.root, restoreCommands(result));
+    expectRunFiles(c.root, "11-closed");
+    expectRunFiles(c.root, "12-closed");
+  });
+
+  it("prune names a path that is filled while the files are restored", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const taken = logRel("11-done", "build-diff.patch");
+    fakeGit(
+      c,
+      "commit|checkout-index",
+      `if [ "$sub" = commit ]; then exit 1; fi; echo 'written by another run' > '${c.root}/${taken}'`,
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+    expect(result.text).toContain(taken);
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+  });
+
+  it("prune names a path left alone after a failed deletion", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const taken = logRel("11-done", "build-diff.patch");
+    fakeGit(c, "read-tree", `echo 'written by another run' > '${c.root}/${taken}'`);
+    const locked = path.join(c.root, logRel("11-done", "build-run-1"));
+    fs.chmodSync(locked, 0o555);
+    const wrapper = enforcingModes(locked);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
+    } finally {
+      fs.chmodSync(locked, 0o755);
+    }
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+    expect(result.text).toContain(taken);
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+  });
+
+  it("prune --all restores each feature from its own listing when HEAD moves between two", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf8" }).stdout.trim();
+    const newer = logRel("12-closed", "build-diff.patch");
+    const first = path.join(c.root, logRel("11-closed", "build-diff.patch"));
+    // Another run commits once the first feature is deleted, before the second is listed.
+    fakeGit(
+      c,
+      "status|commit",
+      [
+        'if [ "$sub" = commit ]; then exit 1; fi',
+        `case "$*" in *logs/12-closed) if [ ! -e '${first}' ]; then`,
+        `  echo newer > '${c.root}/${newer}'`,
+        `  '${real}' -C '${c.root}' commit -q -m other -- '${newer}'`,
+        "fi ;; esac",
+      ].join("\n"),
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" });
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(git(c.root, "log", "-1", "--format=%s"), result.text).toBe("other");
+    expect(fs.readFileSync(path.join(c.root, newer), "utf8"), result.text).toBe("newer\n");
+    expectRunFiles(c.root, "11-closed");
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+  });
+
+  it("the printed command leaves the index alone when no deletion is staged", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    fs.unlinkSync(path.join(c.root, logRel("11-done", "build-diff.patch")));
+    write(c.root, "src/staged.txt", "staged by someone else\n");
+    git(c.root, "add", "src/staged.txt");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done", "--dry-run"]);
+    runPrinted(c.root, restoreCommands(result));
+
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("A  src/staged.txt");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 57d0865c9..3e5123709 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -25,6 +25,7 @@ import {
   type RunContext,
 } from "../lib.js";
 import { fidShipped } from "../../checks/before/repo.js";
+import { withCleanup } from "../ci/ci.js";
 import {
   extractSensitiveChanges,
   isBreakingChangesConfirmed,
@@ -698,57 +699,197 @@ function read(ctx: RunContext): { workstreams: Workstream[]; plans: Plan[] } {
 const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
 
 export interface PrunedFiles {
+  /** The commit the files were listed from. */
+  base: string;
   /** Paths from the checkout root. */
   files: string[];
   bytes: number;
 }
 
-/** Runs git on `paths`, passed through a pathspec file and taken literally. */
-function gitOnPaths(checkout: string, args: string[], paths: string[]) {
-  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
+/**
+ * A temporary folder for `restore`. Make it before the first deletion, so that a run which
+ * cannot have one deletes nothing.
+ */
+const makeScratch = () => fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
+
+/** Removes `scratch`. A folder that stays is logged, so it hides no error. */
+function dropScratch(scratch: string, log: (message: string) => void): void {
   try {
-    const list = path.join(tmp, "paths");
-    fs.writeFileSync(list, paths.map((p) => `${p}\0`).join(""));
-    return gitRaw(checkout, [
-      "--literal-pathspecs",
-      ...args,
-      `--pathspec-from-file=${list}`,
-      "--pathspec-file-nul",
-    ]);
-  } finally {
-    fs.rmSync(tmp, { recursive: true, force: true });
+    fs.rmSync(scratch, { recursive: true, force: true });
+  } catch (err) {
+    log(`kept the temporary folder ${scratch}: ${errorText(err)}`);
+  }
+}
+
+const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));
+
+/** One error with all that `parts` say, so that none hides the files another names. */
+const allOf = (...parts: unknown[]) =>
+  new CommandError(
+    EXIT.NO,
+    parts
+      .filter((p) => p !== undefined && p !== "")
+      .map(errorText)
+      .join("\n"),
+  );
+
+/** What is at `file`: nothing, a plain file reached through real folders, or something else. */
+function standsAt(checkout: string, file: string): "nothing" | "file" | "other" {
+  let at = checkout;
+  const parts = file.split("/");
+  for (const [i, part] of parts.entries()) {
+    at = path.join(at, part);
+    let stat: fs.Stats | undefined;
+    try {
+      stat = fs.lstatSync(at, { throwIfNoEntry: false });
+    } catch {
+      return "other"; // A path that cannot be inspected is not written to.
+    }
+    if (stat === undefined) return "nothing";
+    if (i === parts.length - 1) return stat.isFile() ? "file" : "other";
+    if (!stat.isDirectory()) return "other";
+  }
+  return "other";
+}
+
+/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
+const isFree = (checkout: string, file: string) => standsAt(checkout, file) === "nothing";
+
+/** The log folders, `docs/plans/{YYYYMM}/logs/{FID}`, that hold `files`. */
+const logFoldersOf = (files: string[]) => [
+  ...new Set(files.map((f) => f.split("/").slice(0, 5).join("/"))),
+];
+
+const shellQuote = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;
+
+/**
+ * One shell line that brings back the deleted tracked files of `folders`, staged or not.
+ * It writes only files that are missing, so it never overwrites one.
+ */
+function recoveryCommand(checkout: string, folders: string[]): string {
+  const run = `git -C ${shellQuote(checkout)}`;
+  const on = folders.map(shellQuote).join(" ");
+  // `git reset` given no path resets the whole index, so the list always holds one that
+  // matches nothing.
+  const none = shellQuote(`${folders[0]}/.no-such-file`);
+  return [
+    `${run} diff --cached -z --name-only --no-renames --diff-filter=D -- ${on} | { cat; printf '%s\\0' ${none}; } | ${run} --literal-pathspecs reset -q HEAD --pathspec-from-file=- --pathspec-file-nul`,
+    `${run} ls-files -z --deleted -- ${on} | ${run} checkout-index -z --stdin`,
+  ].join("; ");
+}
+
+const RESTORE_ATTEMPTS = 5;
+const RESTORE_WAIT_MS = 200;
+
+const HASH_BATCH = 500;
+
+/** The `files` whose path does not hold, as a plain file, what commit `base` has there. */
+function notAsIn(checkout: string, base: string, files: string[]): string[] {
+  if (files.length === 0) return [];
+  const listing = ["--literal-pathspecs", "ls-tree", "-r", "-z", base, "--"];
+  const held = new Map(
+    nulList(gitRaw(checkout, [...listing, ...logFoldersOf(files)]).stdout).map((entry) => {
+      const [meta, file] = entry.split("\t");
+      return [file!, meta!.split(" ")[2]!];
+    }),
+  );
+  const plain = files.filter((f) => standsAt(checkout, f) === "file");
+  const same = new Set<string>();
+  for (let at = 0; at < plain.length; at += HASH_BATCH) {
+    const batch = plain.slice(at, at + HASH_BATCH);
+    const res = gitRaw(checkout, ["hash-object", "--", ...batch]);
+    const hashes = res.status === 0 ? res.stdout.split("\n") : [];
+    for (const [i, file] of batch.entries()) if (hashes[i] === held.get(file)) same.add(file);
+  }
+  return files.filter((f) => !same.has(f));
+}
+
+/** Deleted files, grouped by the commit they were listed from, earliest listing first. */
+type Listed = ReadonlyMap<string, string[]>;
+
+/**
+ * Writes the `listed` files back, each as its own commit has it, through an index of its own
+ * in `scratch`, so a held index lock does not stop it. It never writes over what now stands
+ * at a path. Returns a sentence on what happened; throws with the recovery command when files
+ * stay missing.
+ */
+function restore(scratch: string, checkout: string, listed: Listed): string {
+  const files = [...listed.values()].flat();
+  if (files.length === 0) return "";
+  let missing = files.filter((f) => isFree(checkout, f));
+  for (let attempt = 0; attempt < RESTORE_ATTEMPTS && missing.length > 0; attempt++) {
+    if (attempt > 0) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, RESTORE_WAIT_MS);
+    for (const [i, [base, from]] of [...listed].entries()) {
+      const wanted = from.filter((f) => isFree(checkout, f));
+      const env = { GIT_INDEX_FILE: path.join(scratch, `index-${attempt}-${i}`) };
+      if (wanted.length > 0 && gitRaw(checkout, ["read-tree", base], env).status === 0) {
+        const list = wanted.map((f) => `${f}\0`).join("");
+        gitRaw(checkout, ["checkout-index", "-z", "--stdin"], env, list);
+      }
+    }
+    missing = missing.filter((f) => isFree(checkout, f));
+  }
+  // Read after the last attempt, so a path that another run filled meanwhile is named too.
+  const taken = [...listed].flatMap(([base, from]) =>
+    notAsIn(
+      checkout,
+      base,
+      from.filter((f) => !missing.includes(f)),
+    ),
+  );
+  const left =
+    taken.length === 0
+      ? ""
+      : `\nLeft alone, because something else is there now:\n${taken.join("\n")}`;
+  if (missing.length > 0) {
+    const command = recoveryCommand(checkout, logFoldersOf(missing));
+    throw new CommandError(
+      EXIT.NO,
+      `could not restore ${missing.length} deleted files. Bring them back with:\n${command}${left}`,
+    );
   }
+  return `The ${taken.length === 0 ? "" : "other "}deleted files are restored.${left}`;
 }
 
-/** Puts deleted files back from `HEAD`. */
-function restore(checkout: string, files: string[]): void {
-  if (files.length === 0) return;
-  const res = gitOnPaths(checkout, ["checkout", "HEAD"], files);
-  if (res.status !== 0) {
-    throw new CommandError(EXIT.NO, `could not restore the deleted files from HEAD: ${res.stderr}`);
+/** Removes `dir` when it is empty. Returns whether it did, or why it could not. */
+function removeIfEmpty(dir: string): boolean | string {
+  try {
+    if (!fs.existsSync(dir) || fs.readdirSync(dir).length > 0) return false;
+    fs.rmdirSync(dir);
+    return true;
+  } catch (err) {
+    return err instanceof Error ? err.message : String(err);
   }
 }
 
-/** Removes the folders that deleting `file` left empty, up to and including `top`. */
-function removeEmptied(checkout: string, file: string, top: string): void {
+/**
+ * Removes the folders that deleting `file` left empty, up to and including `top`. Git
+ * tracks no folders, so one that cannot be removed is logged and changes no commit.
+ */
+function removeEmptied(
+  checkout: string,
+  file: string,
+  top: string,
+  log: (message: string) => void,
+): void {
   for (let dir = path.posix.dirname(file); dir.startsWith(top); dir = path.posix.dirname(dir)) {
-    const abs = path.join(checkout, dir);
-    if (!fs.existsSync(abs) || fs.readdirSync(abs).length > 0) return;
-    fs.rmdirSync(abs);
+    const done = removeIfEmpty(path.join(checkout, dir));
+    if (typeof done === "string") log(`kept the folder ${dir}: ${done}`);
+    if (done !== true) return;
   }
 }
 
 /**
  * Deletes the run files of one feature's log folder in `checkout`: each regular file
  * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
- * through no symbolic link, so Git can bring every one back. It commits nothing and
- * checks no lock or worktree: the caller owns both.
+ * through no symbolic link, so Git can bring every one back. A failed deletion puts
+ * the others back. It commits nothing and checks no lock or worktree: the caller owns both.
  */
 export function pruneFeature(
   checkout: string,
   fid: string,
   month: string,
-  opts: { dryRun?: boolean } = {},
+  opts: { dryRun?: boolean; log?: (message: string) => void } = {},
 ): PrunedFiles {
   const folder = `docs/plans/${month}/logs/${fid}`;
   const list = (args: string[]) => {
@@ -768,8 +909,10 @@ export function pruneFeature(
       .map((e) => e.slice(2)),
   );
   const root = fs.realpathSync(checkout);
-  const found: PrunedFiles = { files: [], bytes: 0 };
-  for (const entry of list(["ls-tree", "-r", "-l", "-z", "HEAD"])) {
+  const base = git(checkout, ["rev-parse", "HEAD"]);
+  if (base === null) throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+  const found: PrunedFiles = { base, files: [], bytes: 0 };
+  for (const entry of list(["ls-tree", "-r", "-l", "-z", base])) {
     const tab = entry.indexOf("\t");
     const [mode, , , size] = entry.slice(0, tab).split(/ +/);
     const file = entry.slice(tab + 1);
@@ -782,6 +925,8 @@ export function pruneFeature(
     found.bytes += Number(size);
   }
   if (opts.dryRun === true) return found;
+  const log = opts.log ?? (() => {});
+  const scratch = makeScratch();
   const removed: string[] = [];
   try {
     for (const file of found.files) {
@@ -789,21 +934,96 @@ export function pruneFeature(
       removed.push(file);
     }
   } catch (err) {
-    restore(checkout, removed);
-    throw err;
+    let outcome: unknown;
+    try {
+      outcome = restore(scratch, checkout, new Map([[base, removed]]));
+    } catch (failed) {
+      outcome = failed;
+    }
+    throw allOf(err, outcome);
+  } finally {
+    dropScratch(scratch, log);
   }
-  for (const file of removed) removeEmptied(root, file, folder);
+  for (const file of removed) removeEmptied(root, file, folder, log);
   return found;
 }
 
-/** Commits the deletion of `files` and nothing else; a failed commit puts them back. */
-function commitDeletions(checkout: string, files: string[], subject: string): string {
-  const res = gitOnPaths(checkout, ["commit", "-m", `${subject} bkit [skip ci]`], files);
-  if (res.status !== 0) {
-    restore(checkout, files);
-    throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr}`);
-  }
-  return git(checkout, ["rev-parse", "HEAD"])!;
+/**
+ * Commits the deletion of the `listed` files and nothing else. A path where a file stands
+ * again is left out. A commit that did not land puts the files back.
+ */
+function commitDeletions(
+  scratch: string,
+  checkout: string,
+  listed: Listed,
+  subject: string,
+  log: (message: string) => void,
+): string | null {
+  const files = [...listed.values()].flat();
+  const gone = files.filter((f) => isFree(checkout, f));
+  const taken = files.filter((f) => !gone.includes(f));
+  if (taken.length > 0)
+    log(`left out of the commit, because something else is there now: ${taken.join(", ")}`);
+  if (gone.length === 0) return null;
+  const commit = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
+  const res = gitRaw(
+    checkout,
+    [...commit, "--pathspec-from-file=-", "--pathspec-file-nul"],
+    {},
+    gone.map((p) => `${p}\0`).join(""),
+  );
+  if (res.status === 0) return git(checkout, ["rev-parse", "HEAD"]);
+  // The range from the earliest listing holds every commit since any of them.
+  const [since] = listed.keys();
+  const landed = landedCommit(checkout, since!, gone);
+  if (landed !== null) return landed;
+  const outcome = restore(scratch, checkout, listed);
+  throw new CommandError(
+    EXIT.NO,
+    `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${outcome}`,
+  );
+}
+
+/** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
+function landedCommit(checkout: string, since: string, files: string[]): string | null {
+  const folders = logFoldersOf(files);
+  const held = gitRaw(checkout, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...folders]);
+  if (held.status !== 0) return null;
+  const inHead = new Set(nulList(held.stdout));
+  if (files.some((f) => inHead.has(f))) return null;
+  const log = ["log", "-1", "--format=%H", "--no-renames", "--diff-filter=D", `${since}..HEAD`];
+  return git(checkout, [...log, "--", ...folders]) || null;
+}
+
+/** Tracked files of the log folders that are deleted and not committed, staged or not. */
+function uncommittedDeletions(checkout: string, month?: string, fid?: string): string[] {
+  const res = gitRaw(checkout, [
+    "status",
+    "--porcelain",
+    "-z",
+    "--no-renames",
+    "--untracked-files=no",
+    "--",
+    "docs/plans",
+  ]);
+  if (res.status !== 0) throw new CommandError(EXIT.NO, `git status failed: ${res.stderr}`);
+  return nulList(res.stdout)
+    .filter((e) => e[0] !== "A" && (e[0] === "D" || e[1] === "D"))
+    .map((e) => e.slice(3))
+    .filter((file) => {
+      const at = /^docs\/plans\/(\d{6})\/logs\/([^/]+)\//.exec(file);
+      return at !== null && (month ?? at[1]) === at[1] && (fid ?? at[2]) === at[2];
+    });
+}
+
+/** Throws while another Git process holds the index, because no commit could follow. */
+function requireFreeIndex(checkout: string): void {
+  const at = git(checkout, ["rev-parse", "--git-path", "index.lock"]);
+  if (at !== null && !fs.existsSync(path.resolve(checkout, at))) return;
+  throw new CommandError(
+    EXIT.NO,
+    `Git's index lock ${at ?? "could not be located"} is held, so nothing was deleted. Run again when it is gone.`,
+  );
 }
 
 /** Why `fid` is in use, or null: a held workflow lock, or a checkout on its branch. */
@@ -1048,6 +1268,8 @@ export const plansCommand: CommandSpec = {
         features: "[{fid, month, files, bytes}] pruned, or to prune with --dry-run",
         skipped: "[{fid, month, reason}] left untouched",
         commit: "sha of the commit holding the deletions, or null",
+        leftover:
+          "{files, restore} naming tracked log files that are deleted and uncommitted, with the command that brings them back, or null",
       },
       exitCodes: {
         [EXIT_SPLIT_BUCKET]: "the feature has logs in more than one month bucket: pass --month",
@@ -1069,41 +1291,86 @@ export const plansCommand: CommandSpec = {
         const dryRun = ctx.flags.dryRun === true;
         const features: { fid: string; month: string; files: number; bytes: number }[] = [];
         const skipped: { fid: string; month: string; reason: string }[] = [];
-        const deleted: string[] = [];
+        const deleted = new Map<string, string[]>();
+        const ready: (LogFolder & { files: number })[] = [];
         let unread = false;
         let commit: string | null = null;
-        try {
-          for (const folder of folders) {
-            const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
-            if (all && found.files.length === 0) continue;
-            let reason = inUse(root, folder.fid);
-            if (reason === null && folder.fid !== fid) {
-              try {
-                reason = await unfinished(checkout, folder);
-              } catch (err) {
-                unread = true;
-                reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
-              }
+        // Every issue is read before the first file is deleted.
+        for (const folder of folders) {
+          const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
+          if (all && found.files.length === 0) continue;
+          let reason = inUse(root, folder.fid);
+          if (reason === null && folder.fid !== fid) {
+            try {
+              reason = await unfinished(checkout, folder);
+            } catch (err) {
+              unread = true;
+              reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
             }
+          }
+          if (reason === null) ready.push({ ...folder, files: found.files.length });
+          else skipped.push({ ...folder, reason });
+        }
+        const names = uncommittedDeletions(checkout, given, all ? undefined : fid);
+        const leftover =
+          names.length === 0
+            ? null
+            : { files: names, restore: recoveryCommand(checkout, logFoldersOf(names)) };
+        // Logged as well as reported, so that a run that fails below still names them.
+        if (leftover !== null)
+          ctx.log(
+            `deleted earlier and not committed:\n${names.join("\n")}\nBring them back with:\n${leftover.restore}`,
+          );
+        if (!dryRun && ready.some((f) => f.files > 0)) requireFreeIndex(checkout);
+        const remove = () => {
+          for (const { fid: id, month } of ready) {
+            const reason = inUse(root, id);
             if (reason !== null) {
-              skipped.push({ ...folder, reason });
+              skipped.push({ fid: id, month, reason });
               continue;
             }
-            const { files, bytes } = dryRun
-              ? found
-              : pruneFeature(checkout, folder.fid, folder.month);
-            deleted.push(...files);
-            features.push({ ...folder, files: files.length, bytes });
-          }
-        } finally {
-          // What is already deleted is committed, even when a later feature fails.
-          if (!dryRun && deleted.length > 0) {
-            const pruned = features.filter((f) => f.files > 0);
-            const what = pruned.length === 1 ? pruned[0]!.fid : `${pruned.length} features`;
-            commit = commitDeletions(checkout, deleted, `docs(plans): prune run files of ${what}`);
+            const found = pruneFeature(checkout, id, month, { dryRun, log: ctx.log });
+            const { base, files, bytes } = found;
+            if (all && files.length === 0) continue;
+            if (files.length > 0) deleted.set(base, [...(deleted.get(base) ?? []), ...files]);
+            features.push({ fid: id, month, files: files.length, bytes });
           }
+        };
+        const report = () => ctx.emit({ dryRun, features, skipped, commit, leftover });
+        if (dryRun) {
+          remove();
+          report();
+        } else {
+          // SIGINT and SIGTERM wait for this. What is already deleted is committed or
+          // restored, even when a later feature fails.
+          const scratch = makeScratch();
+          let failure: unknown;
+          await withCleanup(
+            () => {
+              try {
+                remove();
+              } catch (err) {
+                failure = err;
+              }
+            },
+            () => {
+              try {
+                if (deleted.size > 0) {
+                  const pruned = features.filter((f) => f.files > 0);
+                  const what = pruned.length === 1 ? pruned[0]!.fid : `${pruned.length} features`;
+                  const subject = `docs(plans): prune run files of ${what}`;
+                  commit = commitDeletions(scratch, checkout, deleted, subject, ctx.log);
+                }
+              } catch (err) {
+                throw allOf(failure, err);
+              } finally {
+                dropScratch(scratch, ctx.log);
+              }
+              report();
+              if (failure !== undefined) throw failure;
+            },
+          );
         }
-        ctx.emit({ dryRun, features, skipped, commit });
         return unread ? EXIT.USE_MCP : EXIT.OK;
       },
     },
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 24d2267c2..d63aa01c4 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -8,3 +8,9 @@
 {"schema":3,"ts":1798583064114,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":8,"lastConfirmed":1798583064114}
 {"schema":3,"ts":1798583440545,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":9,"lastConfirmed":1798583440545}
 {"schema":3,"ts":1798583913664,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":10,"lastConfirmed":1798583913664}
+{"schema":3,"ts":1798584310012,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":11,"lastConfirmed":1798584310012}
+{"schema":3,"ts":1798586694275,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":12,"lastConfirmed":1798586694275}
+{"schema":3,"ts":1798586937591,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":13,"lastConfirmed":1798586937591}
+{"schema":3,"ts":1798588314928,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":14,"lastConfirmed":1798588314928}
+{"schema":3,"ts":1798588632266,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":15,"lastConfirmed":1798588632266}
+{"schema":3,"ts":1798589331066,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":16,"lastConfirmed":1798589331066}
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 3bdc25841..0c6fd31f9 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -12,6 +12,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { CommandError, EXIT, git, parseWorktreeHolding, repoRoot, runGit, sessionCheckout, } from "../lib.js";
 import { fidShipped } from "../../checks/before/repo.js";
+import { withCleanup } from "../ci/ci.js";
 import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitiveLines, } from "./plan-blocks.js";
 import { FID_PATTERNS } from "./fids.js";
 import { gitRaw, nulList } from "./ledgers.js";
@@ -581,46 +582,159 @@ function read(ctx) {
 }
 /** Log files a prune keeps, by name, at any depth. Plans and designs sit outside the log folders. */
 const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
-/** Runs git on `paths`, passed through a pathspec file and taken literally. */
-function gitOnPaths(checkout, args, paths) {
-    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
+/**
+ * A temporary folder for `restore`. Make it before the first deletion, so that a run which
+ * cannot have one deletes nothing.
+ */
+const makeScratch = () => fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
+/** Removes `scratch`. A folder that stays is logged, so it hides no error. */
+function dropScratch(scratch, log) {
     try {
-        const list = path.join(tmp, "paths");
-        fs.writeFileSync(list, paths.map((p) => `${p}\0`).join(""));
-        return gitRaw(checkout, [
-            "--literal-pathspecs",
-            ...args,
-            `--pathspec-from-file=${list}`,
-            "--pathspec-file-nul",
-        ]);
+        fs.rmSync(scratch, { recursive: true, force: true });
     }
-    finally {
-        fs.rmSync(tmp, { recursive: true, force: true });
+    catch (err) {
+        log(`kept the temporary folder ${scratch}: ${errorText(err)}`);
     }
 }
-/** Puts deleted files back from `HEAD`. */
-function restore(checkout, files) {
+const errorText = (err) => (err instanceof Error ? err.message : String(err));
+/** One error with all that `parts` say, so that none hides the files another names. */
+const allOf = (...parts) => new CommandError(EXIT.NO, parts
+    .filter((p) => p !== undefined && p !== "")
+    .map(errorText)
+    .join("\n"));
+/** What is at `file`: nothing, a plain file reached through real folders, or something else. */
+function standsAt(checkout, file) {
+    let at = checkout;
+    const parts = file.split("/");
+    for (const [i, part] of parts.entries()) {
+        at = path.join(at, part);
+        let stat;
+        try {
+            stat = fs.lstatSync(at, { throwIfNoEntry: false });
+        }
+        catch {
+            return "other"; // A path that cannot be inspected is not written to.
+        }
+        if (stat === undefined)
+            return "nothing";
+        if (i === parts.length - 1)
+            return stat.isFile() ? "file" : "other";
+        if (!stat.isDirectory())
+            return "other";
+    }
+    return "other";
+}
+/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
+const isFree = (checkout, file) => standsAt(checkout, file) === "nothing";
+/** The log folders, `docs/plans/{YYYYMM}/logs/{FID}`, that hold `files`. */
+const logFoldersOf = (files) => [
+    ...new Set(files.map((f) => f.split("/").slice(0, 5).join("/"))),
+];
+const shellQuote = (value) => `'${value.replaceAll("'", `'\\''`)}'`;
+/**
+ * One shell line that brings back the deleted tracked files of `folders`, staged or not.
+ * It writes only files that are missing, so it never overwrites one.
+ */
+function recoveryCommand(checkout, folders) {
+    const run = `git -C ${shellQuote(checkout)}`;
+    const on = folders.map(shellQuote).join(" ");
+    // `git reset` given no path resets the whole index, so the list always holds one that
+    // matches nothing.
+    const none = shellQuote(`${folders[0]}/.no-such-file`);
+    return [
+        `${run} diff --cached -z --name-only --no-renames --diff-filter=D -- ${on} | { cat; printf '%s\\0' ${none}; } | ${run} --literal-pathspecs reset -q HEAD --pathspec-from-file=- --pathspec-file-nul`,
+        `${run} ls-files -z --deleted -- ${on} | ${run} checkout-index -z --stdin`,
+    ].join("; ");
+}
+const RESTORE_ATTEMPTS = 5;
+const RESTORE_WAIT_MS = 200;
+const HASH_BATCH = 500;
+/** The `files` whose path does not hold, as a plain file, what commit `base` has there. */
+function notAsIn(checkout, base, files) {
     if (files.length === 0)
-        return;
-    const res = gitOnPaths(checkout, ["checkout", "HEAD"], files);
-    if (res.status !== 0) {
-        throw new CommandError(EXIT.NO, `could not restore the deleted files from HEAD: ${res.stderr}`);
+        return [];
+    const listing = ["--literal-pathspecs", "ls-tree", "-r", "-z", base, "--"];
+    const held = new Map(nulList(gitRaw(checkout, [...listing, ...logFoldersOf(files)]).stdout).map((entry) => {
+        const [meta, file] = entry.split("\t");
+        return [file, meta.split(" ")[2]];
+    }));
+    const plain = files.filter((f) => standsAt(checkout, f) === "file");
+    const same = new Set();
+    for (let at = 0; at < plain.length; at += HASH_BATCH) {
+        const batch = plain.slice(at, at + HASH_BATCH);
+        const res = gitRaw(checkout, ["hash-object", "--", ...batch]);
+        const hashes = res.status === 0 ? res.stdout.split("\n") : [];
+        for (const [i, file] of batch.entries())
+            if (hashes[i] === held.get(file))
+                same.add(file);
     }
+    return files.filter((f) => !same.has(f));
 }
-/** Removes the folders that deleting `file` left empty, up to and including `top`. */
-function removeEmptied(checkout, file, top) {
+/**
+ * Writes the `listed` files back, each as its own commit has it, through an index of its own
+ * in `scratch`, so a held index lock does not stop it. It never writes over what now stands
+ * at a path. Returns a sentence on what happened; throws with the recovery command when files
+ * stay missing.
+ */
+function restore(scratch, checkout, listed) {
+    const files = [...listed.values()].flat();
+    if (files.length === 0)
+        return "";
+    let missing = files.filter((f) => isFree(checkout, f));
+    for (let attempt = 0; attempt < RESTORE_ATTEMPTS && missing.length > 0; attempt++) {
+        if (attempt > 0)
+            Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, RESTORE_WAIT_MS);
+        for (const [i, [base, from]] of [...listed].entries()) {
+            const wanted = from.filter((f) => isFree(checkout, f));
+            const env = { GIT_INDEX_FILE: path.join(scratch, `index-${attempt}-${i}`) };
+            if (wanted.length > 0 && gitRaw(checkout, ["read-tree", base], env).status === 0) {
+                const list = wanted.map((f) => `${f}\0`).join("");
+                gitRaw(checkout, ["checkout-index", "-z", "--stdin"], env, list);
+            }
+        }
+        missing = missing.filter((f) => isFree(checkout, f));
+    }
+    // Read after the last attempt, so a path that another run filled meanwhile is named too.
+    const taken = [...listed].flatMap(([base, from]) => notAsIn(checkout, base, from.filter((f) => !missing.includes(f))));
+    const left = taken.length === 0
+        ? ""
+        : `\nLeft alone, because something else is there now:\n${taken.join("\n")}`;
+    if (missing.length > 0) {
+        const command = recoveryCommand(checkout, logFoldersOf(missing));
+        throw new CommandError(EXIT.NO, `could not restore ${missing.length} deleted files. Bring them back with:\n${command}${left}`);
+    }
+    return `The ${taken.length === 0 ? "" : "other "}deleted files are restored.${left}`;
+}
+/** Removes `dir` when it is empty. Returns whether it did, or why it could not. */
+function removeIfEmpty(dir) {
+    try {
+        if (!fs.existsSync(dir) || fs.readdirSync(dir).length > 0)
+            return false;
+        fs.rmdirSync(dir);
+        return true;
+    }
+    catch (err) {
+        return err instanceof Error ? err.message : String(err);
+    }
+}
+/**
+ * Removes the folders that deleting `file` left empty, up to and including `top`. Git
+ * tracks no folders, so one that cannot be removed is logged and changes no commit.
+ */
+function removeEmptied(checkout, file, top, log) {
     for (let dir = path.posix.dirname(file); dir.startsWith(top); dir = path.posix.dirname(dir)) {
-        const abs = path.join(checkout, dir);
-        if (!fs.existsSync(abs) || fs.readdirSync(abs).length > 0)
+        const done = removeIfEmpty(path.join(checkout, dir));
+        if (typeof done === "string")
+            log(`kept the folder ${dir}: ${done}`);
+        if (done !== true)
             return;
-        fs.rmdirSync(abs);
     }
 }
 /**
  * Deletes the run files of one feature's log folder in `checkout`: each regular file
  * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
- * through no symbolic link, so Git can bring every one back. It commits nothing and
- * checks no lock or worktree: the caller owns both.
+ * through no symbolic link, so Git can bring every one back. A failed deletion puts
+ * the others back. It commits nothing and checks no lock or worktree: the caller owns both.
  */
 export function pruneFeature(checkout, fid, month, opts = {}) {
     const folder = `docs/plans/${month}/logs/${fid}`;
@@ -636,8 +750,11 @@ export function pruneFeature(checkout, fid, month, opts = {}) {
         .filter((e) => e.startsWith("H "))
         .map((e) => e.slice(2)));
     const root = fs.realpathSync(checkout);
-    const found = { files: [], bytes: 0 };
-    for (const entry of list(["ls-tree", "-r", "-l", "-z", "HEAD"])) {
+    const base = git(checkout, ["rev-parse", "HEAD"]);
+    if (base === null)
+        throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+    const found = { base, files: [], bytes: 0 };
+    for (const entry of list(["ls-tree", "-r", "-l", "-z", base])) {
         const tab = entry.indexOf("\t");
         const [mode, , , size] = entry.slice(0, tab).split(/ +/);
         const file = entry.slice(tab + 1);
@@ -655,6 +772,8 @@ export function pruneFeature(checkout, fid, month, opts = {}) {
     }
     if (opts.dryRun === true)
         return found;
+    const log = opts.log ?? (() => { });
+    const scratch = makeScratch();
     const removed = [];
     try {
         for (const file of found.files) {
@@ -663,21 +782,85 @@ export function pruneFeature(checkout, fid, month, opts = {}) {
         }
     }
     catch (err) {
-        restore(checkout, removed);
-        throw err;
+        let outcome;
+        try {
+            outcome = restore(scratch, checkout, new Map([[base, removed]]));
+        }
+        catch (failed) {
+            outcome = failed;
+        }
+        throw allOf(err, outcome);
+    }
+    finally {
+        dropScratch(scratch, log);
     }
     for (const file of removed)
-        removeEmptied(root, file, folder);
+        removeEmptied(root, file, folder, log);
     return found;
 }
-/** Commits the deletion of `files` and nothing else; a failed commit puts them back. */
-function commitDeletions(checkout, files, subject) {
-    const res = gitOnPaths(checkout, ["commit", "-m", `${subject} bkit [skip ci]`], files);
-    if (res.status !== 0) {
-        restore(checkout, files);
-        throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr}`);
-    }
-    return git(checkout, ["rev-parse", "HEAD"]);
+/**
+ * Commits the deletion of the `listed` files and nothing else. A path where a file stands
+ * again is left out. A commit that did not land puts the files back.
+ */
+function commitDeletions(scratch, checkout, listed, subject, log) {
+    const files = [...listed.values()].flat();
+    const gone = files.filter((f) => isFree(checkout, f));
+    const taken = files.filter((f) => !gone.includes(f));
+    if (taken.length > 0)
+        log(`left out of the commit, because something else is there now: ${taken.join(", ")}`);
+    if (gone.length === 0)
+        return null;
+    const commit = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
+    const res = gitRaw(checkout, [...commit, "--pathspec-from-file=-", "--pathspec-file-nul"], {}, gone.map((p) => `${p}\0`).join(""));
+    if (res.status === 0)
+        return git(checkout, ["rev-parse", "HEAD"]);
+    // The range from the earliest listing holds every commit since any of them.
+    const [since] = listed.keys();
+    const landed = landedCommit(checkout, since, gone);
+    if (landed !== null)
+        return landed;
+    const outcome = restore(scratch, checkout, listed);
+    throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${outcome}`);
+}
+/** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
+function landedCommit(checkout, since, files) {
+    const folders = logFoldersOf(files);
+    const held = gitRaw(checkout, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...folders]);
+    if (held.status !== 0)
+        return null;
+    const inHead = new Set(nulList(held.stdout));
+    if (files.some((f) => inHead.has(f)))
+        return null;
+    const log = ["log", "-1", "--format=%H", "--no-renames", "--diff-filter=D", `${since}..HEAD`];
+    return git(checkout, [...log, "--", ...folders]) || null;
+}
+/** Tracked files of the log folders that are deleted and not committed, staged or not. */
+function uncommittedDeletions(checkout, month, fid) {
+    const res = gitRaw(checkout, [
+        "status",
+        "--porcelain",
+        "-z",
+        "--no-renames",
+        "--untracked-files=no",
+        "--",
+        "docs/plans",
+    ]);
+    if (res.status !== 0)
+        throw new CommandError(EXIT.NO, `git status failed: ${res.stderr}`);
+    return nulList(res.stdout)
+        .filter((e) => e[0] !== "A" && (e[0] === "D" || e[1] === "D"))
+        .map((e) => e.slice(3))
+        .filter((file) => {
+        const at = /^docs\/plans\/(\d{6})\/logs\/([^/]+)\//.exec(file);
+        return at !== null && (month ?? at[1]) === at[1] && (fid ?? at[2]) === at[2];
+    });
+}
+/** Throws while another Git process holds the index, because no commit could follow. */
+function requireFreeIndex(checkout) {
+    const at = git(checkout, ["rev-parse", "--git-path", "index.lock"]);
+    if (at !== null && !fs.existsSync(path.resolve(checkout, at)))
+        return;
+    throw new CommandError(EXIT.NO, `Git's index lock ${at ?? "could not be located"} is held, so nothing was deleted. Run again when it is gone.`);
 }
 /** Why `fid` is in use, or null: a held workflow lock, or a checkout on its branch. */
 function inUse(root, fid) {
@@ -894,6 +1077,7 @@ export const plansCommand = {
                 features: "[{fid, month, files, bytes}] pruned, or to prune with --dry-run",
                 skipped: "[{fid, month, reason}] left untouched",
                 commit: "sha of the commit holding the deletions, or null",
+                leftover: "{files, restore} naming tracked log files that are deleted and uncommitted, with the command that brings them back, or null",
             },
             exitCodes: {
                 [EXIT_SPLIT_BUCKET]: "the feature has logs in more than one month bucket: pass --month",
@@ -916,44 +1100,92 @@ export const plansCommand = {
                 const dryRun = ctx.flags.dryRun === true;
                 const features = [];
                 const skipped = [];
-                const deleted = [];
+                const deleted = new Map();
+                const ready = [];
                 let unread = false;
                 let commit = null;
-                try {
-                    for (const folder of folders) {
-                        const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
-                        if (all && found.files.length === 0)
-                            continue;
-                        let reason = inUse(root, folder.fid);
-                        if (reason === null && folder.fid !== fid) {
-                            try {
-                                reason = await unfinished(checkout, folder);
-                            }
-                            catch (err) {
-                                unread = true;
-                                reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
-                            }
+                // Every issue is read before the first file is deleted.
+                for (const folder of folders) {
+                    const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
+                    if (all && found.files.length === 0)
+                        continue;
+                    let reason = inUse(root, folder.fid);
+                    if (reason === null && folder.fid !== fid) {
+                        try {
+                            reason = await unfinished(checkout, folder);
+                        }
+                        catch (err) {
+                            unread = true;
+                            reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
                         }
+                    }
+                    if (reason === null)
+                        ready.push({ ...folder, files: found.files.length });
+                    else
+                        skipped.push({ ...folder, reason });
+                }
+                const names = uncommittedDeletions(checkout, given, all ? undefined : fid);
+                const leftover = names.length === 0
+                    ? null
+                    : { files: names, restore: recoveryCommand(checkout, logFoldersOf(names)) };
+                // Logged as well as reported, so that a run that fails below still names them.
+                if (leftover !== null)
+                    ctx.log(`deleted earlier and not committed:\n${names.join("\n")}\nBring them back with:\n${leftover.restore}`);
+                if (!dryRun && ready.some((f) => f.files > 0))
+                    requireFreeIndex(checkout);
+                const remove = () => {
+                    for (const { fid: id, month } of ready) {
+                        const reason = inUse(root, id);
                         if (reason !== null) {
-                            skipped.push({ ...folder, reason });
+                            skipped.push({ fid: id, month, reason });
                             continue;
                         }
-                        const { files, bytes } = dryRun
-                            ? found
-                            : pruneFeature(checkout, folder.fid, folder.month);
-                        deleted.push(...files);
-                        features.push({ ...folder, files: files.length, bytes });
+                        const found = pruneFeature(checkout, id, month, { dryRun, log: ctx.log });
+                        const { base, files, bytes } = found;
+                        if (all && files.length === 0)
+                            continue;
+                        if (files.length > 0)
+                            deleted.set(base, [...(deleted.get(base) ?? []), ...files]);
+                        features.push({ fid: id, month, files: files.length, bytes });
                     }
+                };
+                const report = () => ctx.emit({ dryRun, features, skipped, commit, leftover });
+                if (dryRun) {
+                    remove();
+                    report();
                 }
-                finally {
-                    // What is already deleted is committed, even when a later feature fails.
-                    if (!dryRun && deleted.length > 0) {
-                        const pruned = features.filter((f) => f.files > 0);
-                        const what = pruned.length === 1 ? pruned[0].fid : `${pruned.length} features`;
-                        commit = commitDeletions(checkout, deleted, `docs(plans): prune run files of ${what}`);
-                    }
+                else {
+                    // SIGINT and SIGTERM wait for this. What is already deleted is committed or
+                    // restored, even when a later feature fails.
+                    const scratch = makeScratch();
+                    let failure;
+                    await withCleanup(() => {
+                        try {
+                            remove();
+                        }
+                        catch (err) {
+                            failure = err;
+                        }
+                    }, () => {
+                        try {
+                            if (deleted.size > 0) {
+                                const pruned = features.filter((f) => f.files > 0);
+                                const what = pruned.length === 1 ? pruned[0].fid : `${pruned.length} features`;
+                                const subject = `docs(plans): prune run files of ${what}`;
+                                commit = commitDeletions(scratch, checkout, deleted, subject, ctx.log);
+                            }
+                        }
+                        catch (err) {
+                            throw allOf(failure, err);
+                        }
+                        finally {
+                            dropScratch(scratch, ctx.log);
+                        }
+                        report();
+                        if (failure !== undefined)
+                            throw failure;
+                    });
                 }
-                ctx.emit({ dryRun, features, skipped, commit });
                 return unread ? EXIT.USE_MCP : EXIT.OK;
             },
         },
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index c60f87700..a83d93cf5 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -513,3 +513,5 @@
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
 {"schema":3,"ts":1798582418208,"firstTs":1798582418208,"updates":1,"kind":"failure","key":"husky-pre-push-no-direnv-cases-exit-127-on-cloud-machine","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["#1383","#1399",".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts"],"category":"testing","severity":"LOW","summary":"Two no-direnv cases of husky-pre-push.integration.test.ts exit 127 on a cloud machine","description":"The cases `direnv not on PATH` and `BKIT_GH_TOKEN exported by the pushing shell` expect exit 0 from the template pre-push hook and get 127, with the hook templates unchanged from HEAD. Both run with a symlink copy of PATH that leaves out direnv. The cause is not diagnosed.","status":"OPEN"}
+{"schema":3,"ts":1798589246182,"firstTs":1798589246182,"updates":1,"kind":"failure","key":"plans-prune-crlf-file-named-left-alone","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts"],"category":"correctness","severity":"LOW","status":"TRIAGED","summary":"A failed prune can name a correctly restored CRLF file as left alone","description":"Reported by build plan-verify group 2 attempt 2, not reproduced again. A file committed with CRLF line ends before `* text=auto` was added: notAsIn compares `git hash-object` output, which converts the line ends first. The file itself is restored correctly.","remediation":"Compare without the line-end filters."}
+{"schema":3,"ts":1798589246184,"firstTs":1798589246184,"updates":1,"kind":"failure","key":"plans-prune-no-command-for-path-below-file-that-replaced-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts"],"category":"correctness","severity":"LOW","status":"TRIAGED","summary":"A failed prune prints no recovery command for a path below a file that replaced a log subfolder","description":"Reported by build plan-verify group 2 attempt 2. The path is named as left alone, but no command is printed, and the command could not write there while the file stands.","remediation":"Print the command with a note to move the file first."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index d51ad4aff..bc705dace 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,3 +183,5 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798585523688,"firstTs":1798585523688,"updates":1,"kind":"knowledge","key":"git-restore-needs-the-index-lock-use-a-temporary-index","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"subagent","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/plans.ts"],"status":"ACTIVE","summary":"git restore and git checkout of paths stop on a held index.lock even when they only write the working tree; read-tree plus checkout-index under a temporary GIT_INDEX_FILE still restores","rootCause":"Path checkout locks the real index before it writes any file.","remediation":"Set GIT_INDEX_FILE to a new temporary file, run git read-tree {commit}, then git checkout-index -z --stdin without -f, which also never overwrites an existing file."}
+{"schema":3,"ts":1798588222763,"firstTs":1798588222763,"updates":1,"kind":"knowledge","key":"tsx-cli-test-of-unusable-tmpdir-needs-its-own-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"subagent","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/plans.integration.test.ts"],"status":"ACTIVE","summary":"A test that runs the source CLI with an unusable TMPDIR passes without reaching the code under test, because tsx dies first","rootCause":"tsx creates TMPDIR/tsx-{uid} at start and fails when it cannot.","remediation":"Make TMPDIR read-only with TMPDIR/tsx-{uid} already in it (run through setpriv as root), and assert the error names the failing call, such as mkdtemp."}
diff --git a/docs/testing.md b/docs/testing.md
index 50eb45161..9a33833c7 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1023,7 +1023,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/ledgers/compact.test.ts` | Unit | Keyed-ledger compaction: superseded rows dropped, winner kept in place (equal `ts` → later line); fold unchanged apart from `firstTs` / `updates`; winners stamped `firstTs` / `updates` right after `ts`, stale values corrected; idempotent; malformed, non-object, blank, keyless and other-kind lines kept byte-for-byte; CRLF and missing final newline kept; union-resurrected rows dropped again with the count kept; parallel same-key updates both counted; same-`ts` copies counted once; old-shape rows folded by identity; `compactLedgers` writes via temp file, dry run counts only, an already-compact or missing ledger untouched. |
 | `.bkit/core/engine/ledgers/clamp-log.test.ts` | Unit | Clamp record log path (checkout `tmp/`, attempt suffix, non-git fallback) and reading (never drained, malformed line reported, missing log empty). |
 | `commands/workflow/plans.test.ts` | Unit | `bkit plans parse / comment`: `WS-N` and `P-N` blocks with `Covers` and `Requires`, one implicit plan per workstream when no `## Suggested Plans`, none → exit 3, comment body lists each plan with its covered workstreams. |
-| `commands/workflow/plans.integration.test.ts` | Integration | `bkit plans prune` through the CLI on throwaway checkouts: one commit of its own deletions, `--dry-run`, untracked and changed files and symbolic links left alone, in-use features skipped, `--all` by issue state or finished ship run, exit 80 on an unreadable issue, and `fids find`, `skills recommend` and `plans unreviewed` unchanged. |
+| `commands/workflow/plans.integration.test.ts` | Integration | `bkit plans prune` through the CLI on throwaway checkouts: one commit of its own deletions, `--dry-run`, untracked and changed files and symbolic links left alone, in-use features skipped, `--all` by issue state or finished ship run, exit 80 on an unreadable issue, a held index lock, a failed or signalled run that commits or restores the files, leftover deletions named, and `fids find`, `skills recommend` and `plans unreviewed` unchanged. |
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts`, `decision-order.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktrees.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); decision-step check (`isDecisionStep` true for whole numbers from 1 to `LAST_DECISION_STEP` only, false for a fraction, `NaN` and a value that is not a number); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
