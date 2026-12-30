diff --git a/.bkit/cli.md b/.bkit/cli.md
index 106282be6..051f3973e 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -276,6 +276,7 @@ Parse the organised design's suggested plans and workstreams and build the advis
 | `comment` | workflow | **`--artifact`** **`--fid`** **`--month`** **`--owner-repo`** | The Step 11 comment body for the feature's own issue (posted via MCP by the workflow). |
 | `summary` | workflow | **`--plan`** **`--status`** `--decision-file` | Build a concise plan summary comment body (unstamped) highlighting up to two `[check this first]` points. |
 | `unreviewed` | by hand | — | List built plans waiting for the owner's review across checkout and worktrees. |
+| `prune` | by hand | `--all` `--fid` `--month` `--dry-run` | Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped. |
 
 ### `prs`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 53f6f7aaa..a69e2a5ab 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -276,6 +276,7 @@ Parse the organised design's suggested plans and workstreams and build the advis
 | `comment` | workflow | **`--artifact`** **`--fid`** **`--month`** **`--owner-repo`** | The Step 11 comment body for the feature's own issue (posted via MCP by the workflow). |
 | `summary` | workflow | **`--plan`** **`--status`** `--decision-file` | Build a concise plan summary comment body (unstamped) highlighting up to two `[check this first]` points. |
 | `unreviewed` | by hand | — | List built plans waiting for the owner's review across checkout and worktrees. |
+| `prune` | by hand | `--all` `--fid` `--month` `--dry-run` | Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped. |
 
 ### `prs`
 
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 290cddffb..278b8154c 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -200,6 +200,7 @@ An append that names its invocation fills `by` from it. `by.model` is then the m
 - Keep each item as the source wrote it. A trailing qualifier (`ISSUE-142 §A2`) is meaning, not noise.
 - No separate identity field exists: `key` is the identity, and `references` holds pointers only.
 - Omit the field when there is nothing to point at.
+- **If** a linked file under `docs/plans/*/logs/` is gone because it was pruned → run `git log -1 --diff-filter=D --format=%H -- {path}`, then `git show {sha}^:{path}` with the sha it printed.
 - Pointers between ledgers never need rewriting: a correction is a same-`key` append. When a correction affects rows in other ledgers that point at it, the ledger updater (`@bkit-utility-update-decisions`, `-knowledge`, `-deferrals`, `-failures`) reports those rows under `Cross-Ledger Impact`. Each row's own ledger writer appends any change.
 
 ## Friction Is a Drained Queue — the non-append-only rows
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 0e74d345c..233cc3271 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -614,6 +614,11 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 
 **Naming:** `logs/{FID}/{workflow}-v{N}-{action}.md`, with an incrementing `N` and `action` naming the producer. The directory conveys the FID, so do not prefix the filename with it.
 
+**After an issue is finished:** `bkit plans prune` deletes the run files in `logs/{FID}/` and commits the deletions.
+
+- These stay: `{FID}-plan.md`, `{FID}-design.md`, `status.jsonl`, each `{workflow}-decision-{RUN}-{N}.md` and `build-install-skills.md`.
+- An untracked or changed file stays too, so Git can bring back every deleted file.
+
 **Step output classification** (each step picks exactly one):
 
 <!-- prettier-ignore -->
diff --git a/.bkit/core/engine/checks/before/repo.ts b/.bkit/core/engine/checks/before/repo.ts
index f2ee4642a..7f47c642b 100644
--- a/.bkit/core/engine/checks/before/repo.ts
+++ b/.bkit/core/engine/checks/before/repo.ts
@@ -314,7 +314,7 @@ export function detectInvalidEscalateSettings(cwd: string): PreflightFinding | n
 const PLAN_FILE = /^(.+)-plan\.md$/;
 
 /** The FID's `docs/plans/{month}/logs/{FID}/status.jsonl` holds a ship `workflow-done` row. */
-function fidShipped(monthDir: string, fid: string): boolean {
+export function fidShipped(monthDir: string, fid: string): boolean {
   const file = path.join(monthDir, "logs", fid, "status.jsonl");
   if (!fs.existsSync(file)) return false;
   return fs
diff --git a/.bkit/core/engine/commands/workflow/plans.integration.test.ts b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
new file mode 100644
index 000000000..60ae970e0
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
@@ -0,0 +1,407 @@
+// `bkit plans prune` through the source CLI, against real temporary Git checkouts.
+// The command deletes files, so every checkout here is a throwaway one under the temp folder.
+
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it } from "vitest";
+
+import { requireTsx } from "../../../../../vitest.tsx-bin";
+
+const CLI = path.resolve(".bkit/core/engine/cli.ts");
+const MONTH = "202612";
+const PLANS = `docs/plans/${MONTH}`;
+
+/** Run files a prune deletes, relative to a feature's log folder. */
+const RUN_FILES = [
+  "build-plan-tests-1-log.md",
+  "build-diff.patch",
+  "build-brief-1-1.md",
+  "build-run-1/test.log",
+];
+/** Files a prune keeps, relative to a feature's log folder. */
+const KEPT_FILES = [
+  "status.jsonl",
+  "build-decision-1-1.md",
+  "build-run-1/build-decision-1-1.md",
+  "build-install-skills.md",
+];
+
+// Answers the one question a prune asks GitHub (is this issue closed?) and records every call.
+const FAKE_GH = `#!/usr/bin/env node
+const fs = require("node:fs");
+const args = process.argv.slice(2);
+fs.appendFileSync(process.env.FAKE_GH_LOG, JSON.stringify(args) + "\\n");
+if (args[0] === "auth") process.exit(0);
+if (args[0] === "repo") { console.log("o/r"); process.exit(0); }
+const line = args.join(" ");
+const n = /issues\\/(\\d+)/.exec(line)?.[1]
+  ?? /(?:^| )(?:number|n|issue)=(\\d+)/.exec(line)?.[1]
+  ?? (args[0] === "issue" && args[1] === "view" ? /(\\d+)$/.exec(args[2])?.[1] : undefined);
+if (!n) { console.error("unexpected gh call: " + line); process.exit(1); }
+const listed = (key) => (process.env[key] ?? "").split(",").includes(n);
+if (listed("FAKE_GH_BROKEN")) { console.error("HTTP 502: Bad Gateway"); process.exit(1); }
+const state = listed("FAKE_GH_CLOSED") ? "closed" : "open";
+const jqAt = args.findIndex((a) => a === "--jq" || a === "-q");
+const shown = args[0] === "issue" || args[1] === "graphql" ? state.toUpperCase() : state;
+if (jqAt >= 0 && args[jqAt + 1].endsWith(".state")) console.log(shown);
+else if (args[1] === "graphql") console.log(JSON.stringify({ data: { repository: { issue: { state: shown } } } }));
+else console.log(JSON.stringify({ number: Number(n), state: shown, labels: [] }));
+`;
+
+const roots: string[] = [];
+afterEach(() => {
+  for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true });
+});
+
+function write(root: string, rel: string, body: string): void {
+  const file = path.join(root, rel);
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, body);
+}
+
+const exists = (root: string, rel: string) => fs.existsSync(path.join(root, rel));
+const logRel = (fid: string, file: string) => `${PLANS}/logs/${fid}/${file}`;
+
+function git(cwd: string, ...args: string[]): string {
+  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
+  expect(result.status, result.stderr).toBe(0);
+  return result.stdout.trim();
+}
+
+function consumer() {
+  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-")));
+  roots.push(base);
+  const root = path.join(base, "repo");
+  fs.mkdirSync(root);
+  git(root, "init", "-q", "-b", "dev");
+  git(root, "config", "user.name", "t");
+  git(root, "config", "user.email", "t@example.com");
+  git(root, "config", "commit.gpgsign", "false");
+  git(root, "remote", "add", "origin", "https://github.com/o/r.git");
+  write(root, "package.json", JSON.stringify({ bkit: { tracker: { default: "github" } } }));
+  write(root, ".gitignore", ".lock\n");
+  write(base, "bin/gh", FAKE_GH);
+  fs.chmodSync(path.join(base, "bin/gh"), 0o755);
+  return { base, root, ghLog: path.join(base, "gh.log") };
+}
+
+type Consumer = ReturnType<typeof consumer>;
+
+function commitAll(root: string): void {
+  git(root, "add", "-A");
+  git(root, "commit", "-q", "-m", "fixture");
+}
+
+/** A feature's plan, design, run files and kept files. */
+function feature(root: string, fid: string): void {
+  write(root, `${PLANS}/${fid}-plan.md`, `# ${fid} plan\n`);
+  write(root, `${PLANS}/${fid}-design.md`, `# ${fid} design\n`);
+  for (const file of [...RUN_FILES, ...KEPT_FILES]) write(root, logRel(fid, file), `${file}\n`);
+}
+
+function cli(c: Consumer, args: string[], env: Record<string, string> = {}) {
+  const result = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
+    cwd: c.root,
+    encoding: "utf8",
+    env: {
+      ...process.env,
+      PATH: `${path.join(c.base, "bin")}${path.delimiter}${process.env.PATH ?? ""}`,
+      FAKE_GH_LOG: c.ghLog,
+      ...env,
+    },
+  });
+  return { code: result.status, stdout: result.stdout, text: `${result.stdout}${result.stderr}` };
+}
+
+/** The run files of `fid` still on disk. */
+const runFilesLeft = (root: string, fid: string) =>
+  RUN_FILES.filter((file) => exists(root, logRel(fid, file)));
+
+function expectKept(root: string, fid: string): void {
+  for (const file of KEPT_FILES) expect(exists(root, logRel(fid, file)), file).toBe(true);
+  expect(exists(root, `${PLANS}/${fid}-plan.md`)).toBe(true);
+  expect(exists(root, `${PLANS}/${fid}-design.md`)).toBe(true);
+}
+
+/** Every value of the JSON report that names `fid`: the objects, keys and strings about it. */
+function reportAbout(stdout: string, fid: string): unknown[] {
+  const found: unknown[] = [];
+  const walk = (value: unknown): void => {
+    if (typeof value === "string") {
+      if (value.includes(fid)) found.push(value);
+      return;
+    }
+    if (value === null || typeof value !== "object") return;
+    for (const [key, child] of Object.entries(value)) {
+      if (key === fid) found.push(child);
+      if (child === fid) found.push(value);
+      walk(child);
+    }
+  };
+  walk(JSON.parse(stdout));
+  return found;
+}
+
+/** Every number in `value`, list lengths included: a file count may be either. */
+function numbersIn(value: unknown): number[] {
+  if (typeof value === "number") return [value];
+  if (value === null || typeof value !== "object") return [];
+  const own = Array.isArray(value) ? [value.length] : [];
+  return [...own, ...Object.values(value).flatMap(numbersIn)];
+}
+
+describe("bkit plans prune --fid", () => {
+  it("prune --fid deletes the run files of one feature in one commit", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    feature(c.root, "12-other");
+    commitAll(c.root);
+    write(c.root, "src/staged.txt", "staged by someone else\n");
+    git(c.root, "add", "src/staged.txt");
+    const before = git(c.root, "rev-parse", "HEAD");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expectKept(c.root, "11-done");
+    expect(runFilesLeft(c.root, "12-other")).toEqual(RUN_FILES);
+    expect(git(c.root, "rev-list", "--count", `${before}..HEAD`)).toBe("1");
+    expect(git(c.root, "show", "--name-status", "--format=", "HEAD").split("\n").sort()).toEqual(
+      RUN_FILES.map((file) => `D\t${logRel("11-done", file)}`).sort(),
+    );
+    expect(git(c.root, "log", "-1", "--format=%s")).toMatch(/^docs\(plans\): /);
+    expect(git(c.root, "log", "-1", "--format=%B")).toContain("[skip ci]");
+    expect(git(c.root, "status", "--porcelain")).toBe("A  src/staged.txt");
+
+    const again = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(again.code, again.text).toBe(0);
+    expect(git(c.root, "rev-list", "--count", `${before}..HEAD`)).toBe("1");
+  });
+
+  it("prune --dry-run lists files and sizes and changes nothing", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    const sizes = [1111, 2222, 3333, 5555];
+    for (const [i, file] of RUN_FILES.entries())
+      write(c.root, logRel("11-done", file), "x".repeat(Number(sizes[i])));
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done", "--dry-run"]);
+
+    expect(result.code, result.text).toBe(0);
+    const numbers = numbersIn(reportAbout(result.stdout, "11-done"));
+    expect(numbers, result.stdout).toContain(RUN_FILES.length);
+    expect(numbers, result.stdout).toContain(12221);
+    expect(runFilesLeft(c.root, "11-done")).toEqual(RUN_FILES);
+    expectKept(c.root, "11-done");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expect(git(c.root, "status", "--porcelain")).toBe("");
+  });
+
+  it("prune never deletes an untracked or changed file", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    write(c.root, logRel("11-done", "edited.log"), "committed\n");
+    write(c.root, logRel("11-done", "staged-edit.log"), "committed\n");
+    commitAll(c.root);
+    write(c.root, logRel("11-done", "edited.log"), "edited\n");
+    write(c.root, logRel("11-done", "staged-edit.log"), "staged edit\n");
+    write(c.root, logRel("11-done", "staged-new.log"), "staged new\n");
+    git(c.root, "add", logRel("11-done", "staged-edit.log"), logRel("11-done", "staged-new.log"));
+    write(c.root, logRel("11-done", "untracked.log"), "untracked\n");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    const read = (file: string) =>
+      fs.readFileSync(path.join(c.root, logRel("11-done", file)), "utf8");
+    expect(read("edited.log")).toBe("edited\n");
+    expect(read("staged-edit.log")).toBe("staged edit\n");
+    expect(read("staged-new.log")).toBe("staged new\n");
+    expect(read("untracked.log")).toBe("untracked\n");
+  });
+
+  it("prune never follows a symbolic link out of the log folder", () => {
+    const c = consumer();
+    const outside = path.join(c.base, "outside");
+    write(outside, "inner.log", "same bytes\n");
+    write(c.root, "src/keep.txt", "source\n");
+    write(c.root, "docs/notes/note.log", "note\n");
+    feature(c.root, "11-done");
+    write(c.root, logRel("11-done", "sub/inner.log"), "same bytes\n");
+    const folder = path.join(c.root, PLANS, "logs", "11-done");
+    fs.symlinkSync("../../../../../src", path.join(folder, "linked-dir"));
+    fs.symlinkSync("../../../../../src/keep.txt", path.join(folder, "linked-file.log"));
+    fs.symlinkSync(outside, path.join(folder, "outside-dir"));
+    // A log folder that is itself a link to a committed folder elsewhere.
+    fs.symlinkSync("../../../notes", path.join(c.root, PLANS, "logs", "12-linked"));
+    commitAll(c.root);
+    // A committed subfolder swapped for a link out of the repository.
+    fs.rmSync(path.join(folder, "sub"), { recursive: true });
+    fs.symlinkSync(outside, path.join(folder, "sub"));
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+    cli(c, ["plans", "prune", "--fid=12-linked"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expect(exists(outside, "inner.log")).toBe(true);
+    expect(exists(c.root, "src/keep.txt")).toBe(true);
+    expect(exists(c.root, "docs/notes/note.log")).toBe(true);
+  });
+
+  it("prune skips a feature with an open worktree or a held lock", () => {
+    const c = consumer();
+    feature(c.root, "11-alpha");
+    feature(c.root, "12-beta");
+    feature(c.root, "13-gamma");
+    commitAll(c.root);
+    write(
+      c.root,
+      logRel("11-alpha", ".lock"),
+      `${new Date().toISOString()} build 11-alpha deadbeef\n`,
+    );
+    git(c.root, "worktree", "add", "-q", "-b", "feat/12-beta", path.join(c.base, "wt"));
+
+    const locked = cli(c, ["plans", "prune", "--fid=11-alpha"]);
+    const open = cli(c, ["plans", "prune", "--fid=12-beta"]);
+    const free = cli(c, ["plans", "prune", "--fid=13-gamma"]);
+
+    expect(free.code, free.text).toBe(0);
+    expect(runFilesLeft(c.root, "13-gamma")).toEqual([]);
+    expect(runFilesLeft(c.root, "11-alpha")).toEqual(RUN_FILES);
+    expect(runFilesLeft(c.root, "12-beta")).toEqual(RUN_FILES);
+    expect(JSON.stringify(reportAbout(locked.stdout, "11-alpha")), locked.text).toMatch(/lock/i);
+    expect(JSON.stringify(reportAbout(open.stdout, "12-beta")), open.text).toMatch(/worktree/i);
+  });
+
+  it("fids find, skills recommend and plans unreviewed answer the same after a prune", () => {
+    const c = consumer();
+    const fid = "11-done";
+    const decision = logRel(fid, "build-decision-1-1.md");
+    feature(c.root, fid);
+    write(
+      c.root,
+      decision,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "",
+        "**Q1 — Plan review:** Review the plan summary before proceeding?",
+        "A) Accept — I have reviewed the plan",
+        "B) Stop — pause and adjust the plan",
+        "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    write(
+      c.root,
+      logRel(fid, "status.jsonl"),
+      [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-15T00:01:00Z",
+          file: decision,
+          provenance: 1,
+        },
+      ]
+        .map((row) => `${JSON.stringify(row)}\n`)
+        .join(""),
+    );
+    write(
+      c.root,
+      logRel(fid, "build-install-skills.md"),
+      "## Newly Installed\n- `.agents/skills/extra/` — `owner/repo@extra`\n",
+    );
+    write(c.root, ".agents/skills.md", "# Skills\n");
+    write(c.root, ".agents/skills/extra/SKILL.md", "# extra\n");
+    commitAll(c.root);
+    const answers = () =>
+      [
+        ["fids", "find", "--issue=11"],
+        ["skills", "recommend", "--fid=12-next", `--month=${MONTH}`],
+        ["plans", "unreviewed"],
+      ].map((args) => {
+        const result = cli(c, args);
+        expect(result.code, result.text).toBe(0);
+        return JSON.parse(result.stdout) as unknown;
+      });
+    const before = answers();
+    expect(before).toMatchObject([
+      { fid },
+      { recommendations: [{ skill: "extra", priorBuilds: [fid] }] },
+      { count: 1 },
+    ]);
+
+    const pruned = cli(c, ["plans", "prune", `--fid=${fid}`]);
+
+    expect(pruned.code, pruned.text).toBe(0);
+    expect(runFilesLeft(c.root, fid)).toEqual([]);
+    expect(answers()).toEqual(before);
+  });
+});
+
+describe("bkit plans prune --all", () => {
+  const row = (workflow: string) =>
+    `${JSON.stringify({ type: "workflow-done", workflow, at: "2026-12-15T00:00:00Z" })}\n`;
+
+  it("prune --all prunes closed issues only, and an issue-less feature only after a finished ship run", () => {
+    const c = consumer();
+    for (const fid of ["11-closed", "12-open", "14-named", "tidy-notes", "draft-notes"])
+      feature(c.root, fid);
+    write(c.root, logRel("tidy-notes", "status.jsonl"), row("ship"));
+    write(c.root, logRel("draft-notes", "status.jsonl"), row("build"));
+    for (const file of KEPT_FILES) write(c.root, logRel("13-bare", file), `${file}\n`);
+    commitAll(c.root);
+
+    const result = cli(c, ["plans", "prune", "--all", "--fid=14-named"], {
+      FAKE_GH_CLOSED: "11,13",
+    });
+
+    expect(result.code, result.text).toBe(0);
+    for (const fid of ["11-closed", "14-named", "tidy-notes"]) {
+      expect(runFilesLeft(c.root, fid), fid).toEqual([]);
+      expectKept(c.root, fid);
+    }
+    for (const fid of ["12-open", "draft-notes"]) {
+      expect(runFilesLeft(c.root, fid), fid).toEqual(RUN_FILES);
+      expect(reportAbout(result.stdout, fid), result.stdout).not.toEqual([]);
+    }
+    expect(git(c.root, "status", "--porcelain")).toBe("");
+    const calls = fs.readFileSync(c.ghLog, "utf8");
+    expect(calls).toMatch(/issues\/11\b|"11"|=11\b/);
+    expect(calls).not.toMatch(/issues\/13\b|"13"|=13\b/);
+  });
+
+  it("prune --all skips what it could not check and exits 80", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "15-unreadable");
+    commitAll(c.root);
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,15",
+      FAKE_GH_BROKEN: "15",
+    });
+
+    expect(result.code, result.text).toBe(80);
+    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
+    expect(runFilesLeft(c.root, "15-unreadable")).toEqual(RUN_FILES);
+    expect(reportAbout(result.stdout, "15-unreadable"), result.text).not.toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 5c4a51d14..278c578d2 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import { actionHash } from "../../ledgers/status";
 import { EXIT, runCommand } from "../lib";
@@ -15,7 +15,7 @@ import {
   pendingPlanReviews,
   plansCommand,
 } from "./plans";
-import { stampMarker } from "./tracker";
+import { issueClosed, stampMarker, trackerTarget } from "./tracker";
 
 const dirs: string[] = [];
 afterEach(() => {
@@ -1987,3 +1987,122 @@ describe("plan review answers and the question they were given to", () => {
     expect(pendingPlanReviews(repo).map((p) => p.fid)).toEqual(["1155-waiting"]);
   });
 });
+
+describe("bkit plans prune keep list", () => {
+  it("the keep list holds the plan, design, step log, decision files and installed skills only", async () => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-keep-")));
+    dirs.push(root);
+    const git = (...args: string[]) => {
+      const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
+      expect(result.status, result.stderr).toBe(0);
+    };
+    const month = "docs/plans/202612";
+    const logs = `${month}/logs/11-done`;
+    const kept = [
+      `${month}/11-done-plan.md`,
+      `${month}/11-done-design.md`,
+      `${logs}/status.jsonl`,
+      `${logs}/build-decision-1-1.md`,
+      `${logs}/ship-decision-2-3.md`,
+      `${logs}/build-install-skills.md`,
+      `${logs}/build-run-1/status.jsonl`,
+      `${logs}/build-run-1/plan-decision-1-1.md`,
+      `${logs}/build-run-1/build-install-skills.md`,
+    ];
+    const deleted = [
+      `${logs}/build-plan-tests-1-log.md`,
+      `${logs}/build-diff.patch`,
+      `${logs}/build-brief-1-1.md`,
+      `${logs}/build-decision-notes.md`,
+      `${logs}/build-install-skills-log.md`,
+      `${logs}/status.jsonl.bak`,
+      `${logs}/old-status.jsonl`,
+      `${logs}/build-run-1/test.log`,
+    ];
+    git("init", "-q", "-b", "dev");
+    git("config", "user.name", "t");
+    git("config", "user.email", "t@example.com");
+    git("config", "commit.gpgsign", "false");
+    for (const rel of [...kept, ...deleted]) {
+      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
+      fs.writeFileSync(path.join(root, rel), `${rel}\n`);
+    }
+    git("add", "-A");
+    git("commit", "-q", "-m", "fixture");
+    const out: string[] = [];
+    const err: string[] = [];
+
+    const code = await runCommand(["plans", "prune", "--fid=11-done", "--json"], [plansCommand], {
+      classicVerbs: new Set(),
+      cwd: root,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+
+    expect(code, err.join("")).toBe(0);
+    const left = [...kept, ...deleted].filter((rel) => fs.existsSync(path.join(root, rel)));
+    expect(left).toEqual(kept);
+  });
+});
+
+/** Linear answers every query with the one issue in `state`. */
+const linearIssue = (state: { name: string; type: string }) =>
+  vi.fn(async () => Response.json({ data: { issue: { identifier: "ENG-12", state } } }));
+
+/** The Jira MCP handshake, then every tool call answers with an issue holding `fields`. */
+const jiraIssue = (fields: object) =>
+  vi.fn(async (_url: string | URL, init: RequestInit = {}) => {
+    const request = JSON.parse(String(init.body)) as { id?: number; method: string };
+    if (request.id === undefined) return new Response(null, { status: 202 });
+    const result =
+      request.method === "initialize"
+        ? {}
+        : { content: [{ type: "text", text: JSON.stringify({ fields }) }] };
+    return Response.json(
+      { jsonrpc: "2.0", id: request.id, result },
+      { headers: { "mcp-session-id": "sess-1" } },
+    );
+  });
+
+describe("issueClosed", () => {
+  afterEach(() => {
+    vi.unstubAllGlobals();
+    vi.unstubAllEnvs();
+  });
+
+  function target(tracker: object, issue: string) {
+    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-closed-"));
+    dirs.push(cwd);
+    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ bkit: { tracker } }));
+    return trackerTarget(cwd, { issue });
+  }
+
+  it("issueClosed tells an open issue from a closed one on Linear and Jira", async () => {
+    vi.stubEnv("BKIT_LINEAR_API_KEY", "linear-test-key");
+    vi.stubEnv("BKIT_JIRA_API_KEY", "jira-test-key");
+    const linear = target({ default: "linear", linear: { team: "ENG" } }, "ENG-12");
+    const jira = target(
+      { default: "jira", jira: { site: "https://acme.atlassian.net", project: "PROJ" } },
+      "PROJ-12",
+    );
+
+    // The state's name never decides: each name here says the opposite of its category.
+    for (const [name, type, closed] of [
+      ["Done", "unstarted", false],
+      ["Done", "started", false],
+      ["Open", "completed", true],
+      ["Open", "canceled", true],
+    ] as const) {
+      vi.stubGlobal("fetch", linearIssue({ name, type }));
+      expect(await issueClosed(linear), `linear ${type}`).toBe(closed);
+    }
+
+    for (const [name, key, closed] of [
+      ["Done", "new", false],
+      ["Done", "indeterminate", false],
+      ["Open", "done", true],
+    ] as const) {
+      vi.stubGlobal("fetch", jiraIssue({ status: { name, statusCategory: { key } } }));
+      expect(await issueClosed(jira), `jira ${key}`).toBe(closed);
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index e0e283a77..57d0865c9 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -9,22 +9,30 @@
 // write itself stays an MCP call in the workflow; this prepares its body.
 
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 
 import {
   CommandError,
   EXIT,
+  git,
+  parseWorktreeHolding,
+  repoRoot,
   runGit,
+  sessionCheckout,
   type CommandSpec,
   type FlagSpec,
   type RunContext,
 } from "../lib.js";
+import { fidShipped } from "../../checks/before/repo.js";
 import {
   extractSensitiveChanges,
   isBreakingChangesConfirmed,
   normalizeSensitiveLines,
 } from "./plan-blocks.js";
 import { FID_PATTERNS } from "./fids.js";
+import { gitRaw, nulList } from "./ledgers.js";
+import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
 import {
   approvedPlanReviewSensitiveChanges,
   checkoutOf,
@@ -36,7 +44,14 @@ import {
 } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
-import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
+import {
+  COMMENT_FILE_OUTPUT,
+  GENERATED_MARKER,
+  commentFileOf,
+  issueClosed,
+  stampMarker,
+  trackerTarget,
+} from "./tracker.js";
 
 /** Exit code: no workstream parsed — the workflow's Failure Path. */
 export const EXIT_NONE = 3;
@@ -679,6 +694,163 @@ function read(ctx: RunContext): { workstreams: Workstream[]; plans: Plan[] } {
   return { workstreams, plans: parsePlans(md) };
 }
 
+/** Log files a prune keeps, by name, at any depth. Plans and designs sit outside the log folders. */
+const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
+
+export interface PrunedFiles {
+  /** Paths from the checkout root. */
+  files: string[];
+  bytes: number;
+}
+
+/** Runs git on `paths`, passed through a pathspec file and taken literally. */
+function gitOnPaths(checkout: string, args: string[], paths: string[]) {
+  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
+  try {
+    const list = path.join(tmp, "paths");
+    fs.writeFileSync(list, paths.map((p) => `${p}\0`).join(""));
+    return gitRaw(checkout, [
+      "--literal-pathspecs",
+      ...args,
+      `--pathspec-from-file=${list}`,
+      "--pathspec-file-nul",
+    ]);
+  } finally {
+    fs.rmSync(tmp, { recursive: true, force: true });
+  }
+}
+
+/** Puts deleted files back from `HEAD`. */
+function restore(checkout: string, files: string[]): void {
+  if (files.length === 0) return;
+  const res = gitOnPaths(checkout, ["checkout", "HEAD"], files);
+  if (res.status !== 0) {
+    throw new CommandError(EXIT.NO, `could not restore the deleted files from HEAD: ${res.stderr}`);
+  }
+}
+
+/** Removes the folders that deleting `file` left empty, up to and including `top`. */
+function removeEmptied(checkout: string, file: string, top: string): void {
+  for (let dir = path.posix.dirname(file); dir.startsWith(top); dir = path.posix.dirname(dir)) {
+    const abs = path.join(checkout, dir);
+    if (!fs.existsSync(abs) || fs.readdirSync(abs).length > 0) return;
+    fs.rmdirSync(abs);
+  }
+}
+
+/**
+ * Deletes the run files of one feature's log folder in `checkout`: each regular file
+ * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
+ * through no symbolic link, so Git can bring every one back. It commits nothing and
+ * checks no lock or worktree: the caller owns both.
+ */
+export function pruneFeature(
+  checkout: string,
+  fid: string,
+  month: string,
+  opts: { dryRun?: boolean } = {},
+): PrunedFiles {
+  const folder = `docs/plans/${month}/logs/${fid}`;
+  const list = (args: string[]) => {
+    const res = gitRaw(checkout, ["--literal-pathspecs", ...args, "--", folder]);
+    if (res.status !== 0) throw new CommandError(EXIT.NO, `git ${args[0]} failed: ${res.stderr}`);
+    return nulList(res.stdout);
+  };
+  const changed = new Set(
+    list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) =>
+      e.slice(3),
+    ),
+  );
+  // `H` only: an assume-unchanged or skip-worktree file can hide an edit from `status`.
+  const plain = new Set(
+    list(["ls-files", "-v", "-z"])
+      .filter((e) => e.startsWith("H "))
+      .map((e) => e.slice(2)),
+  );
+  const root = fs.realpathSync(checkout);
+  const found: PrunedFiles = { files: [], bytes: 0 };
+  for (const entry of list(["ls-tree", "-r", "-l", "-z", "HEAD"])) {
+    const tab = entry.indexOf("\t");
+    const [mode, , , size] = entry.slice(0, tab).split(/ +/);
+    const file = entry.slice(tab + 1);
+    if (!mode!.startsWith("100") || KEPT_LOG_FILE.test(path.posix.basename(file))) continue;
+    if (changed.has(file) || !plain.has(file)) continue;
+    const abs = path.join(root, file);
+    if (fs.realpathSync(path.dirname(abs)) !== path.dirname(abs)) continue;
+    if (!fs.lstatSync(abs).isFile()) continue;
+    found.files.push(file);
+    found.bytes += Number(size);
+  }
+  if (opts.dryRun === true) return found;
+  const removed: string[] = [];
+  try {
+    for (const file of found.files) {
+      fs.unlinkSync(path.join(root, file));
+      removed.push(file);
+    }
+  } catch (err) {
+    restore(checkout, removed);
+    throw err;
+  }
+  for (const file of removed) removeEmptied(root, file, folder);
+  return found;
+}
+
+/** Commits the deletion of `files` and nothing else; a failed commit puts them back. */
+function commitDeletions(checkout: string, files: string[], subject: string): string {
+  const res = gitOnPaths(checkout, ["commit", "-m", `${subject} bkit [skip ci]`], files);
+  if (res.status !== 0) {
+    restore(checkout, files);
+    throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr}`);
+  }
+  return git(checkout, ["rev-parse", "HEAD"])!;
+}
+
+/** Why `fid` is in use, or null: a held workflow lock, or a checkout on its branch. */
+function inUse(root: string, fid: string): string | null {
+  if (workflowLockLive(root, fid) || workflowLockFresh(root, fid)) return "a workflow lock is held";
+  const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  const list = runGit(root, ["worktree", "list", "--porcelain"]);
+  if (common === null || !list.ok) return "its worktrees could not be listed";
+  const holder = parseWorktreeHolding(list.stdout, `feat/${fid}`, common, { includeMain: true });
+  return holder === null ? null : `open worktree at ${holder}`;
+}
+
+interface LogFolder {
+  fid: string;
+  month: string;
+}
+
+/** Every feature log folder of `checkout`, in one month bucket when `month` is given. */
+function logFolders(checkout: string, month: string | undefined): LogFolder[] {
+  const dirs = (dir: string) =>
+    fs.existsSync(dir)
+      ? fs
+          .readdirSync(dir, { withFileTypes: true })
+          .filter((e) => e.isDirectory())
+          .map((e) => e.name)
+          .sort()
+      : [];
+  const plans = path.join(checkout, "docs", "plans");
+  return dirs(plans)
+    .filter((m) => /^\d{6}$/.test(m) && (month === undefined || m === month))
+    .flatMap((m) =>
+      dirs(path.join(plans, m, "logs"))
+        .filter((fid) => FID_PATTERNS.none.test(fid))
+        .map((fid) => ({ fid, month: m })),
+    );
+}
+
+/** Why the feature does not count as finished, or null. Throws when its issue cannot be read. */
+async function unfinished(checkout: string, { fid, month }: LogFolder): Promise<string | null> {
+  const target = trackerTarget(checkout, { fid });
+  if (target.tracker === "none" || target.issue === null) {
+    const monthDir = path.join(checkout, "docs", "plans", month);
+    return fidShipped(monthDir, fid) ? null : "no issue and no finished ship run";
+  }
+  return (await issueClosed(target)) ? null : "its issue is not closed";
+}
+
 export const plansCommand: CommandSpec = {
   noun: "plans",
   summary:
@@ -853,5 +1025,87 @@ export const plansCommand: CommandSpec = {
         return EXIT.OK;
       },
     },
+    prune: {
+      summary:
+        "Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped.",
+      use: "by-hand",
+      flags: [
+        {
+          name: "all",
+          type: "boolean",
+          help: "prune every feature whose issue is closed, or, with no issue, that has shipped",
+        },
+        {
+          name: "fid",
+          type: "string",
+          help: "the feature to prune, without asking the tracker; with --all it counts as finished",
+        },
+        { name: "month", type: "string", help: "YYYYMM bucket of the log folders" },
+        { name: "dry-run", type: "boolean", help: "list files and sizes and change nothing" },
+      ],
+      output: {
+        dryRun: "whether nothing was changed",
+        features: "[{fid, month, files, bytes}] pruned, or to prune with --dry-run",
+        skipped: "[{fid, month, reason}] left untouched",
+        commit: "sha of the commit holding the deletions, or null",
+      },
+      exitCodes: {
+        [EXIT_SPLIT_BUCKET]: "the feature has logs in more than one month bucket: pass --month",
+      },
+      run: async (ctx) => {
+        const all = ctx.flags.all === true;
+        const fid = ctx.flags.fid === undefined ? undefined : String(ctx.flags.fid);
+        const given = ctx.flags.month === undefined ? undefined : String(ctx.flags.month);
+        if (!all && fid === undefined) throw new CommandError(EXIT.USAGE, "pass --all or --fid");
+        if (fid !== undefined && !FID_PATTERNS.none.test(fid))
+          throw new CommandError(EXIT.USAGE, `--fid must be a slug: ${FID_PATTERNS.none.source}`);
+        if (given !== undefined && !/^\d{6}$/.test(given))
+          throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
+        const checkout = sessionCheckout(ctx.cwd);
+        const root = repoRoot(ctx.cwd);
+        const folders = all
+          ? logFolders(checkout, given)
+          : [{ fid: fid!, month: resolveMonth(checkout, fid!, given) }];
+        const dryRun = ctx.flags.dryRun === true;
+        const features: { fid: string; month: string; files: number; bytes: number }[] = [];
+        const skipped: { fid: string; month: string; reason: string }[] = [];
+        const deleted: string[] = [];
+        let unread = false;
+        let commit: string | null = null;
+        try {
+          for (const folder of folders) {
+            const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
+            if (all && found.files.length === 0) continue;
+            let reason = inUse(root, folder.fid);
+            if (reason === null && folder.fid !== fid) {
+              try {
+                reason = await unfinished(checkout, folder);
+              } catch (err) {
+                unread = true;
+                reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
+              }
+            }
+            if (reason !== null) {
+              skipped.push({ ...folder, reason });
+              continue;
+            }
+            const { files, bytes } = dryRun
+              ? found
+              : pruneFeature(checkout, folder.fid, folder.month);
+            deleted.push(...files);
+            features.push({ ...folder, files: files.length, bytes });
+          }
+        } finally {
+          // What is already deleted is committed, even when a later feature fails.
+          if (!dryRun && deleted.length > 0) {
+            const pruned = features.filter((f) => f.files > 0);
+            const what = pruned.length === 1 ? pruned[0]!.fid : `${pruned.length} features`;
+            commit = commitDeletions(checkout, deleted, `docs(plans): prune run files of ${what}`);
+          }
+        }
+        ctx.emit({ dryRun, features, skipped, commit });
+        return unread ? EXIT.USE_MCP : EXIT.OK;
+      },
+    },
   },
 };
diff --git a/.bkit/core/engine/commands/workflow/tracker.ts b/.bkit/core/engine/commands/workflow/tracker.ts
index 9409f4550..32b9b79cc 100644
--- a/.bkit/core/engine/commands/workflow/tracker.ts
+++ b/.bkit/core/engine/commands/workflow/tracker.ts
@@ -900,6 +900,37 @@ function isTerminal(tracker: "github" | "linear" | "jira", state: string, catego
   return category === "done";
 }
 
+/**
+ * Whether the issue is finished, from its state alone. Throws `TrackerError` when the
+ * state cannot be read, so a caller never takes a failed read for an answer.
+ */
+export async function issueClosed(t: TrackerTarget): Promise<boolean> {
+  if (t.issue === null || t.tracker === "none") throw new TrackerError("not-found", "no issue");
+  let state = "";
+  let category = "";
+  if (t.tracker === "github") {
+    const path = `repos/${t.ownerRepo}/issues/${t.issue}`;
+    state = gh(t, ["api", path, "--jq", ".state"]).trim();
+  } else if (t.tracker === "linear") {
+    const data = await linearGql("query($id: String!) { issue(id: $id) { state { type } } }", {
+      id: t.issue,
+    });
+    category = str(asRecord(asRecord(data.issue).state).type);
+  } else {
+    const raw = await JiraSession.open().call(JIRA_TOOLS.getIssue, {
+      cloudId: jiraSite(t),
+      issueIdOrKey: t.issue,
+      view: "evidence",
+    });
+    const status = asRecord(asRecord(asRecord(raw).fields).status);
+    category = str(asRecord(status.statusCategory).key);
+  }
+  if (state === "" && category === "") {
+    throw new TrackerError("not-found", `${t.tracker}: ${t.issue} has no readable state`);
+  }
+  return isTerminal(t.tracker, state, category);
+}
+
 // ADF nodes whose children are inline text; every other node's children are blocks, one per line.
 const ADF_INLINE = new Set(["paragraph", "heading", "codeBlock", "mediaSingle"]);
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c1910a938..100c5fd29 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -2,3 +2,5 @@
 {"schema":3,"ts":1798579887356,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":2,"lastConfirmed":1798579887356}
 {"schema":3,"ts":1798580183995,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":3,"lastConfirmed":1798580183995}
 {"schema":3,"ts":1798580456509,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":4,"lastConfirmed":1798580456509}
+{"schema":3,"ts":1798580663763,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":5,"lastConfirmed":1798580663763}
+{"schema":3,"ts":1798582579081,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":6,"lastConfirmed":1798582579081}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index c45fa35c7..c4bc9588c 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -200,6 +200,7 @@ An append that names its invocation fills `by` from it. `by.model` is then the m
 - Keep each item as the source wrote it. A trailing qualifier (`ISSUE-142 §A2`) is meaning, not noise.
 - No separate identity field exists: `key` is the identity, and `references` holds pointers only.
 - Omit the field when there is nothing to point at.
+- **If** a linked file under `docs/plans/*/logs/` is gone because it was pruned → run `git log -1 --diff-filter=D --format=%H -- {path}`, then `git show {sha}^:{path}` with the sha it printed.
 - Pointers between ledgers never need rewriting: a correction is a same-`key` append. When a correction affects rows in other ledgers that point at it, the ledger updater (`@bkit-utility-update-decisions`, `-knowledge`, `-deferrals`, `-failures`) reports those rows under `Cross-Ledger Impact`. Each row's own ledger writer appends any change.
 
 ## Friction Is a Drained Queue — the non-append-only rows
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..a92e9166c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "78772b4b5498b1c9a82efcb6a9f81119e6e014848514c439c3f3db4130e7e8a0",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
-    ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
+    ".bkit/jsonl.md": "b666a74535d59939daddcf0a13baa737bd4e470c6ce4fa990a3f417f6809d0e8",
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
+    ".bkit/workflows.md": "6aa27d708ccc9213bddd0f95f7bb6f9cc4cf5d0fef56fe731d24f99c9d2b137b",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "a7682cb81cde4399dfd3a8cff49261846f8fb41e0975910be5498e8c1ae44e38",
+    ".bkit/cli.md": "7c184602a01a7b00c28239075c18ad77bebf26cb1cd8b924d21c1e8f856d7eef",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6b97f9c9c..875fe83a1 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -614,6 +614,11 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 
 **Naming:** `logs/{FID}/{workflow}-v{N}-{action}.md`, with an incrementing `N` and `action` naming the producer. The directory conveys the FID, so do not prefix the filename with it.
 
+**After an issue is finished:** `bkit plans prune` deletes the run files in `logs/{FID}/` and commits the deletions.
+
+- These stay: `{FID}-plan.md`, `{FID}-design.md`, `status.jsonl`, each `{workflow}-decision-{RUN}-{N}.md` and `build-install-skills.md`.
+- An untracked or changed file stays too, so Git can bring back every deleted file.
+
 **Step output classification** (each step picks exactly one):
 
 <!-- prettier-ignore -->
diff --git a/dist/checks/before/repo.js b/dist/checks/before/repo.js
index 65f20cef2..0a8cec2bf 100644
--- a/dist/checks/before/repo.js
+++ b/dist/checks/before/repo.js
@@ -278,7 +278,7 @@ export function detectInvalidEscalateSettings(cwd) {
 }
 const PLAN_FILE = /^(.+)-plan\.md$/;
 /** The FID's `docs/plans/{month}/logs/{FID}/status.jsonl` holds a ship `workflow-done` row. */
-function fidShipped(monthDir, fid) {
+export function fidShipped(monthDir, fid) {
     const file = path.join(monthDir, "logs", fid, "status.jsonl");
     if (!fs.existsSync(file))
         return false;
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 3acdb9924..3bdc25841 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -8,14 +8,18 @@
 // so nothing here matches plans to issues or builds blocked-by bodies. The tracker
 // write itself stays an MCP call in the workflow; this prepares its body.
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
-import { CommandError, EXIT, runGit, } from "../lib.js";
+import { CommandError, EXIT, git, parseWorktreeHolding, repoRoot, runGit, sessionCheckout, } from "../lib.js";
+import { fidShipped } from "../../checks/before/repo.js";
 import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitiveLines, } from "./plan-blocks.js";
 import { FID_PATTERNS } from "./fids.js";
+import { gitRaw, nulList } from "./ledgers.js";
+import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
 import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, readContainedText, } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
-import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
+import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, issueClosed, stampMarker, trackerTarget, } from "./tracker.js";
 /** Exit code: no workstream parsed — the workflow's Failure Path. */
 export const EXIT_NONE = 3;
 const HEADING = /^(#{1,6})\s+(.*?)\s*$/;
@@ -575,6 +579,142 @@ function read(ctx) {
     }
     return { workstreams, plans: parsePlans(md) };
 }
+/** Log files a prune keeps, by name, at any depth. Plans and designs sit outside the log folders. */
+const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
+/** Runs git on `paths`, passed through a pathspec file and taken literally. */
+function gitOnPaths(checkout, args, paths) {
+    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
+    try {
+        const list = path.join(tmp, "paths");
+        fs.writeFileSync(list, paths.map((p) => `${p}\0`).join(""));
+        return gitRaw(checkout, [
+            "--literal-pathspecs",
+            ...args,
+            `--pathspec-from-file=${list}`,
+            "--pathspec-file-nul",
+        ]);
+    }
+    finally {
+        fs.rmSync(tmp, { recursive: true, force: true });
+    }
+}
+/** Puts deleted files back from `HEAD`. */
+function restore(checkout, files) {
+    if (files.length === 0)
+        return;
+    const res = gitOnPaths(checkout, ["checkout", "HEAD"], files);
+    if (res.status !== 0) {
+        throw new CommandError(EXIT.NO, `could not restore the deleted files from HEAD: ${res.stderr}`);
+    }
+}
+/** Removes the folders that deleting `file` left empty, up to and including `top`. */
+function removeEmptied(checkout, file, top) {
+    for (let dir = path.posix.dirname(file); dir.startsWith(top); dir = path.posix.dirname(dir)) {
+        const abs = path.join(checkout, dir);
+        if (!fs.existsSync(abs) || fs.readdirSync(abs).length > 0)
+            return;
+        fs.rmdirSync(abs);
+    }
+}
+/**
+ * Deletes the run files of one feature's log folder in `checkout`: each regular file
+ * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
+ * through no symbolic link, so Git can bring every one back. It commits nothing and
+ * checks no lock or worktree: the caller owns both.
+ */
+export function pruneFeature(checkout, fid, month, opts = {}) {
+    const folder = `docs/plans/${month}/logs/${fid}`;
+    const list = (args) => {
+        const res = gitRaw(checkout, ["--literal-pathspecs", ...args, "--", folder]);
+        if (res.status !== 0)
+            throw new CommandError(EXIT.NO, `git ${args[0]} failed: ${res.stderr}`);
+        return nulList(res.stdout);
+    };
+    const changed = new Set(list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) => e.slice(3)));
+    // `H` only: an assume-unchanged or skip-worktree file can hide an edit from `status`.
+    const plain = new Set(list(["ls-files", "-v", "-z"])
+        .filter((e) => e.startsWith("H "))
+        .map((e) => e.slice(2)));
+    const root = fs.realpathSync(checkout);
+    const found = { files: [], bytes: 0 };
+    for (const entry of list(["ls-tree", "-r", "-l", "-z", "HEAD"])) {
+        const tab = entry.indexOf("\t");
+        const [mode, , , size] = entry.slice(0, tab).split(/ +/);
+        const file = entry.slice(tab + 1);
+        if (!mode.startsWith("100") || KEPT_LOG_FILE.test(path.posix.basename(file)))
+            continue;
+        if (changed.has(file) || !plain.has(file))
+            continue;
+        const abs = path.join(root, file);
+        if (fs.realpathSync(path.dirname(abs)) !== path.dirname(abs))
+            continue;
+        if (!fs.lstatSync(abs).isFile())
+            continue;
+        found.files.push(file);
+        found.bytes += Number(size);
+    }
+    if (opts.dryRun === true)
+        return found;
+    const removed = [];
+    try {
+        for (const file of found.files) {
+            fs.unlinkSync(path.join(root, file));
+            removed.push(file);
+        }
+    }
+    catch (err) {
+        restore(checkout, removed);
+        throw err;
+    }
+    for (const file of removed)
+        removeEmptied(root, file, folder);
+    return found;
+}
+/** Commits the deletion of `files` and nothing else; a failed commit puts them back. */
+function commitDeletions(checkout, files, subject) {
+    const res = gitOnPaths(checkout, ["commit", "-m", `${subject} bkit [skip ci]`], files);
+    if (res.status !== 0) {
+        restore(checkout, files);
+        throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr}`);
+    }
+    return git(checkout, ["rev-parse", "HEAD"]);
+}
+/** Why `fid` is in use, or null: a held workflow lock, or a checkout on its branch. */
+function inUse(root, fid) {
+    if (workflowLockLive(root, fid) || workflowLockFresh(root, fid))
+        return "a workflow lock is held";
+    const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    const list = runGit(root, ["worktree", "list", "--porcelain"]);
+    if (common === null || !list.ok)
+        return "its worktrees could not be listed";
+    const holder = parseWorktreeHolding(list.stdout, `feat/${fid}`, common, { includeMain: true });
+    return holder === null ? null : `open worktree at ${holder}`;
+}
+/** Every feature log folder of `checkout`, in one month bucket when `month` is given. */
+function logFolders(checkout, month) {
+    const dirs = (dir) => fs.existsSync(dir)
+        ? fs
+            .readdirSync(dir, { withFileTypes: true })
+            .filter((e) => e.isDirectory())
+            .map((e) => e.name)
+            .sort()
+        : [];
+    const plans = path.join(checkout, "docs", "plans");
+    return dirs(plans)
+        .filter((m) => /^\d{6}$/.test(m) && (month === undefined || m === month))
+        .flatMap((m) => dirs(path.join(plans, m, "logs"))
+        .filter((fid) => FID_PATTERNS.none.test(fid))
+        .map((fid) => ({ fid, month: m })));
+}
+/** Why the feature does not count as finished, or null. Throws when its issue cannot be read. */
+async function unfinished(checkout, { fid, month }) {
+    const target = trackerTarget(checkout, { fid });
+    if (target.tracker === "none" || target.issue === null) {
+        const monthDir = path.join(checkout, "docs", "plans", month);
+        return fidShipped(monthDir, fid) ? null : "no issue and no finished ship run";
+    }
+    return (await issueClosed(target)) ? null : "its issue is not closed";
+}
 export const plansCommand = {
     noun: "plans",
     summary: "Parse the organised design's suggested plans and workstreams and build the advisory comment.",
@@ -732,5 +872,90 @@ export const plansCommand = {
                 return EXIT.OK;
             },
         },
+        prune: {
+            summary: "Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped.",
+            use: "by-hand",
+            flags: [
+                {
+                    name: "all",
+                    type: "boolean",
+                    help: "prune every feature whose issue is closed, or, with no issue, that has shipped",
+                },
+                {
+                    name: "fid",
+                    type: "string",
+                    help: "the feature to prune, without asking the tracker; with --all it counts as finished",
+                },
+                { name: "month", type: "string", help: "YYYYMM bucket of the log folders" },
+                { name: "dry-run", type: "boolean", help: "list files and sizes and change nothing" },
+            ],
+            output: {
+                dryRun: "whether nothing was changed",
+                features: "[{fid, month, files, bytes}] pruned, or to prune with --dry-run",
+                skipped: "[{fid, month, reason}] left untouched",
+                commit: "sha of the commit holding the deletions, or null",
+            },
+            exitCodes: {
+                [EXIT_SPLIT_BUCKET]: "the feature has logs in more than one month bucket: pass --month",
+            },
+            run: async (ctx) => {
+                const all = ctx.flags.all === true;
+                const fid = ctx.flags.fid === undefined ? undefined : String(ctx.flags.fid);
+                const given = ctx.flags.month === undefined ? undefined : String(ctx.flags.month);
+                if (!all && fid === undefined)
+                    throw new CommandError(EXIT.USAGE, "pass --all or --fid");
+                if (fid !== undefined && !FID_PATTERNS.none.test(fid))
+                    throw new CommandError(EXIT.USAGE, `--fid must be a slug: ${FID_PATTERNS.none.source}`);
+                if (given !== undefined && !/^\d{6}$/.test(given))
+                    throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
+                const checkout = sessionCheckout(ctx.cwd);
+                const root = repoRoot(ctx.cwd);
+                const folders = all
+                    ? logFolders(checkout, given)
+                    : [{ fid: fid, month: resolveMonth(checkout, fid, given) }];
+                const dryRun = ctx.flags.dryRun === true;
+                const features = [];
+                const skipped = [];
+                const deleted = [];
+                let unread = false;
+                let commit = null;
+                try {
+                    for (const folder of folders) {
+                        const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
+                        if (all && found.files.length === 0)
+                            continue;
+                        let reason = inUse(root, folder.fid);
+                        if (reason === null && folder.fid !== fid) {
+                            try {
+                                reason = await unfinished(checkout, folder);
+                            }
+                            catch (err) {
+                                unread = true;
+                                reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
+                            }
+                        }
+                        if (reason !== null) {
+                            skipped.push({ ...folder, reason });
+                            continue;
+                        }
+                        const { files, bytes } = dryRun
+                            ? found
+                            : pruneFeature(checkout, folder.fid, folder.month);
+                        deleted.push(...files);
+                        features.push({ ...folder, files: files.length, bytes });
+                    }
+                }
+                finally {
+                    // What is already deleted is committed, even when a later feature fails.
+                    if (!dryRun && deleted.length > 0) {
+                        const pruned = features.filter((f) => f.files > 0);
+                        const what = pruned.length === 1 ? pruned[0].fid : `${pruned.length} features`;
+                        commit = commitDeletions(checkout, deleted, `docs(plans): prune run files of ${what}`);
+                    }
+                }
+                ctx.emit({ dryRun, features, skipped, commit });
+                return unread ? EXIT.USE_MCP : EXIT.OK;
+            },
+        },
     },
 };
diff --git a/dist/commands/workflow/tracker.js b/dist/commands/workflow/tracker.js
index 4173a43bb..1631d7c61 100644
--- a/dist/commands/workflow/tracker.js
+++ b/dist/commands/workflow/tracker.js
@@ -735,6 +735,39 @@ function isTerminal(tracker, state, category) {
         return category === "completed" || category === "canceled";
     return category === "done";
 }
+/**
+ * Whether the issue is finished, from its state alone. Throws `TrackerError` when the
+ * state cannot be read, so a caller never takes a failed read for an answer.
+ */
+export async function issueClosed(t) {
+    if (t.issue === null || t.tracker === "none")
+        throw new TrackerError("not-found", "no issue");
+    let state = "";
+    let category = "";
+    if (t.tracker === "github") {
+        const path = `repos/${t.ownerRepo}/issues/${t.issue}`;
+        state = gh(t, ["api", path, "--jq", ".state"]).trim();
+    }
+    else if (t.tracker === "linear") {
+        const data = await linearGql("query($id: String!) { issue(id: $id) { state { type } } }", {
+            id: t.issue,
+        });
+        category = str(asRecord(asRecord(data.issue).state).type);
+    }
+    else {
+        const raw = await JiraSession.open().call(JIRA_TOOLS.getIssue, {
+            cloudId: jiraSite(t),
+            issueIdOrKey: t.issue,
+            view: "evidence",
+        });
+        const status = asRecord(asRecord(asRecord(raw).fields).status);
+        category = str(asRecord(status.statusCategory).key);
+    }
+    if (state === "" && category === "") {
+        throw new TrackerError("not-found", `${t.tracker}: ${t.issue} has no readable state`);
+    }
+    return isTerminal(t.tracker, state, category);
+}
 // ADF nodes whose children are inline text; every other node's children are blocks, one per line.
 const ADF_INLINE = new Set(["paragraph", "heading", "codeBlock", "mediaSingle"]);
 /** An Atlassian Document Format node as text: headings as `#` lines, blocks one per line. */
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d9ccc5bf8..c60f87700 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -512,3 +512,4 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798582418208,"firstTs":1798582418208,"updates":1,"kind":"failure","key":"husky-pre-push-no-direnv-cases-exit-127-on-cloud-machine","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["#1383","#1399",".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts"],"category":"testing","severity":"LOW","summary":"Two no-direnv cases of husky-pre-push.integration.test.ts exit 127 on a cloud machine","description":"The cases `direnv not on PATH` and `BKIT_GH_TOKEN exported by the pushing shell` expect exit 0 from the template pre-push hook and get 127, with the hook templates unchanged from HEAD. Both run with a symlink copy of PATH that leaves out direnv. The cause is not diagnosed.","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index da420c425..50eb45161 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1023,6 +1023,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/ledgers/compact.test.ts` | Unit | Keyed-ledger compaction: superseded rows dropped, winner kept in place (equal `ts` → later line); fold unchanged apart from `firstTs` / `updates`; winners stamped `firstTs` / `updates` right after `ts`, stale values corrected; idempotent; malformed, non-object, blank, keyless and other-kind lines kept byte-for-byte; CRLF and missing final newline kept; union-resurrected rows dropped again with the count kept; parallel same-key updates both counted; same-`ts` copies counted once; old-shape rows folded by identity; `compactLedgers` writes via temp file, dry run counts only, an already-compact or missing ledger untouched. |
 | `.bkit/core/engine/ledgers/clamp-log.test.ts` | Unit | Clamp record log path (checkout `tmp/`, attempt suffix, non-git fallback) and reading (never drained, malformed line reported, missing log empty). |
 | `commands/workflow/plans.test.ts` | Unit | `bkit plans parse / comment`: `WS-N` and `P-N` blocks with `Covers` and `Requires`, one implicit plan per workstream when no `## Suggested Plans`, none → exit 3, comment body lists each plan with its covered workstreams. |
+| `commands/workflow/plans.integration.test.ts` | Integration | `bkit plans prune` through the CLI on throwaway checkouts: one commit of its own deletions, `--dry-run`, untracked and changed files and symbolic links left alone, in-use features skipped, `--all` by issue state or finished ship run, exit 80 on an unreadable issue, and `fids find`, `skills recommend` and `plans unreviewed` unchanged. |
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts`, `decision-order.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktrees.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); decision-step check (`isDecisionStep` true for whole numbers from 1 to `LAST_DECISION_STEP` only, false for a fraction, `NaN` and a value that is not a number); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
