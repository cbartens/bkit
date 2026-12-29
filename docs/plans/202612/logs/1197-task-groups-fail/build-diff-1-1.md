diff --git a/.bkit/cli.md b/.bkit/cli.md
index eb9da5e96..d6fa5e76f 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -384,7 +384,7 @@ Write a step's status row, finish a step in one call, read a verdict header, che

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests, build-plan-verify, or code steps in a build run. |
-| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--green` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
+| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--green` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate, which must exit 0 within 30 minutes and leave package.json valid, and a build-plan-tests step whose edits change code refreshes the graph with a declared bkit:graph:refresh --worktree, which may change docs/capabilities.md and DETAILS.md only; a failure of either exits 1 before the commit. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
 | `verdict` | by hand | **`--file`** `--agent` `--allowed` `--field` | Read an artifact's header down to <!-- verdict:end -->. |
 | `gate` | workflow | `--file` `--ref` **`--workflow`** **`--step`** `--group` `--progress-number` `--attempt` `--attempt-of` `--artifact` `--verdict-required` `--agent` `--allowed` `--placeholder` `--fid` `--issue` `--month` `--token` | Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / scope where the step writes them). |
 | `stub` | workflow | `--from` **`--to`** `--strip-header` | Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 48ad003f4..6e687b6ee 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -384,7 +384,7 @@ Write a step's status row, finish a step in one call, read a verdict header, che

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests, build-plan-verify, or code steps in a build run. |
-| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--green` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
+| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--green` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate, which must exit 0 within 30 minutes and leave package.json valid, and a build-plan-tests step whose edits change code refreshes the graph with a declared bkit:graph:refresh --worktree, which may change docs/capabilities.md and DETAILS.md only; a failure of either exits 1 before the commit. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
 | `verdict` | by hand | **`--file`** `--agent` `--allowed` `--field` | Read an artifact's header down to <!-- verdict:end -->. |
 | `gate` | workflow | `--file` `--ref` **`--workflow`** **`--step`** `--group` `--progress-number` `--attempt` `--attempt-of` `--artifact` `--verdict-required` `--agent` `--allowed` `--placeholder` `--fid` `--issue` `--month` `--token` | Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / scope where the step writes them). |
 | `stub` | workflow | `--from` **`--to`** `--strip-header` | Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top. |
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 2461ceb1a..64922b9bb 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -823,7 +823,7 @@ graphify-out/
 | `pnpm bkit:graph:rollup` | Package and module views, plus `docs/capabilities.md` and its diagram copies. |
 | `pnpm bkit:graph:check` | Rebuild and fail if `docs/capabilities.md` is not what this tree produces, or a diagram copy differs from it. Reads uncommitted edits. Shipped as a self-skipping CI step (every push and pull request; on a PR, GitHub's test merge into the base); enabled in bkit's own CI. |
 | `bash scripts/graphify/bkit-graphify.sh check-at <rev>` | `check` in a throwaway checkout of `<rev>` (default HEAD); pre-push gate runs it on the commit pushed to dev. |
-| `pnpm bkit:graph:refresh` | Rebuild register in a throwaway checkout of the staged files (the index) → replace the generated region of `docs/capabilities.md` → rewrite the diagram copies. Stage the change first, so a run before its commit builds the new state. Fixes a red gate; commit result. |
+| `pnpm bkit:graph:refresh` | Rebuild register in a throwaway checkout of the staged files (the index) → replace the generated region of `docs/capabilities.md` → rewrite the diagram copies. Stage the change first, so a run before its commit builds the new state; `refresh --worktree` builds from the files on disk instead, with no `git add`. Fixes a red gate; commit result. |
 | `pnpm bkit:graph:scoped [path]` | One subtree. Default `apps/web/src`. |
 | `pnpm bkit:graph:graphml` | Opt-in GraphML for Gephi / yEd. |
 
diff --git a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
index e8e4c84fa..e4135f491 100644
--- a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
@@ -508,6 +508,39 @@ describe("bkit-text-ceiling lower and update", () => {
 describe("bkit-text-ceiling lower on the staged text", () => {
   const P = ".bkit/core/prompts";
 
+  it("lower --worktree updates ceilings from unstaged prompt edits without git add", () => {
+    const { fx, git } = repoFixture();
+    fs.writeFileSync(promptFile(fx, "p1.md"), words(2));
+    const index = git("write-tree").out;
+    const result = run(["lower", "--worktree"], fx);
+    expect(result.status, result.out).toBe(0);
+    expect(readRecord(fx).prompts).toEqual({ ceiling: 7, reason: "prompts reason" });
+    expect(readRecord(fx).workflows.ceiling).toBe(10);
+    expect(readRecord(fx).rules.ceiling).toBe(RULES_WORDS);
+    expect(git("write-tree").out).toBe(index);
+    expect(git("show", `:${P}/p1.md`).out).toBe(words(5).trim());
+  });
+
+  it("worktree lower preserves staged defaults and refuses increases", () => {
+    const { fx, git } = repoFixture();
+    fs.writeFileSync(promptFile(fx, "p1.md"), words(3));
+    stagePrompt(fx, "p1.md");
+    fs.writeFileSync(promptFile(fx, "p1.md"), words(1));
+    expect(run(["lower"], fx).status).toBe(0);
+    expect(readRecord(fx).prompts.ceiling).toBe(8);
+    const index = git("write-tree").out;
+    const lower = run(["lower", "--worktree"], fx);
+    expect(lower.status, lower.out).toBe(0);
+    expect(readRecord(fx).prompts.ceiling).toBe(6);
+    const before = fs.readFileSync(fx.record, "utf-8");
+    fs.writeFileSync(promptFile(fx, "p1.md"), words(4));
+    const growth = run(["lower", "--worktree"], fx);
+    expect(growth.status).toBe(1);
+    expect(growth.out).toMatch(/above|increase|exceed/i);
+    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
+    expect(git("write-tree").out).toBe(index);
+  });
+
   it("lower with an unstaged edit in another prompt file never leaves a record the committed tree fails", () => {
     const { fx, git } = repoFixture();
     fs.writeFileSync(promptFile(fx, "p1.md"), words(1));
diff --git a/.bkit/core/engine/audits/repo/package-json.test.ts b/.bkit/core/engine/audits/repo/package-json.test.ts
index d6e79ca33..adefe3cd2 100644
--- a/.bkit/core/engine/audits/repo/package-json.test.ts
+++ b/.bkit/core/engine/audits/repo/package-json.test.ts
@@ -2,14 +2,91 @@
 // distribution since #408).
 
 import * as fs from "node:fs";
+import { spawnSync } from "node:child_process";
+import * as os from "node:os";
 import * as path from "node:path";
-import { describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it } from "vitest";
+
+const generationFixtures: string[] = [];
+afterEach(() => {
+  for (const dir of generationFixtures.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
+});
+
+function generationFixture(graphify: boolean, syncFailure: boolean) {
+  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-generate-pipeline-"));
+  generationFixtures.push(dir);
+  const bin = path.join(dir, "bin");
+  fs.mkdirSync(bin);
+  const dispatcher = path.resolve("tests/fixtures/gh/bin/gh");
+  for (const name of ["pnpm", "vitest", "prettier", ...(graphify ? ["graphify"] : [])])
+    fs.symlinkSync(dispatcher, path.join(bin, name));
+  const body = path.join(dir, "tool.sh");
+  fs.writeFileSync(
+    body,
+    [
+      'printf "%s\\n" "$*" >> calls.txt',
+      'case "$*" in',
+      '  format|*prettier*--write*|--write*) printf "formatted\\n" > source.txt ;;',
+      '  "instructions:sync") [ "$SYNC_FAILURE" != 1 ] || exit 2 ;;',
+      '  "bkit upgrade"*) cp source.txt rendered.txt ;;',
+      '  run*) printf "%s\\n" "$LOCAL_STACK_LOCK_WAIT_S" > snapshot-lock.txt; cp rendered.txt snapshot.txt ;;',
+      "  build|cli:sync|bkit:graph:refresh*|--version) ;;",
+      '  *) echo "unexpected fixture command: $*" >&2; exit 127 ;;',
+      "esac",
+      "",
+    ].join("\n"),
+  );
+  fs.writeFileSync(path.join(dir, "source.txt"), "unformatted\n");
+  const manifest: { scripts: Record<string, string> } = JSON.parse(
+    fs.readFileSync(path.resolve("package.json"), "utf-8"),
+  );
+  const result = spawnSync("/bin/sh", ["-c", manifest.scripts["bkit:generate"]!], {
+    cwd: dir,
+    encoding: "utf-8",
+    env: {
+      ...process.env,
+      PATH: `${bin}:/usr/bin:/bin`,
+      BKIT_FAKE_TOOL_SCRIPT: body,
+      SYNC_FAILURE: syncFailure ? "1" : "0",
+      BKIT_LOCK_WAIT_S: "19",
+      LOCAL_STACK_LOCK_WAIT_S: "23",
+    },
+  });
+  return {
+    dir,
+    result,
+    calls: fs.readFileSync(path.join(dir, "calls.txt"), "utf-8").trim().split("\n"),
+  };
+}
 
 // ---------------------------------------------------------------------------
 // Task C0 — package.json manifest field invariants
 // ---------------------------------------------------------------------------
 
 describe("package.json manifest invariants (BAR-138)", () => {
+  it("bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero", () => {
+    const { dir, result, calls } = generationFixture(true, true);
+    const format = calls.findIndex((line) => /format|prettier.*--write|^--write/.test(line));
+    const upgrade = calls.findIndex((line) => line.startsWith("bkit upgrade"));
+    expect(format, calls.join("\n")).toBeGreaterThanOrEqual(0);
+    expect(upgrade).toBeGreaterThan(format);
+    expect(calls.indexOf("instructions:sync")).toBeLessThan(upgrade);
+    expect(fs.readFileSync(path.join(dir, "rendered.txt"), "utf-8")).toBe("formatted\n");
+    expect(fs.readFileSync(path.join(dir, "snapshot.txt"), "utf-8")).toBe("formatted\n");
+    expect(calls.some((line) => /bkit:graph:refresh.*--worktree/.test(line))).toBe(true);
+    expect(result.status, result.stdout + result.stderr).not.toBe(0);
+  });
+
+  it("generate retains lock settings and skips missing Graphify with a notice", () => {
+    const { dir, result, calls } = generationFixture(false, false);
+    expect(result.status, result.stdout + result.stderr).toBe(0);
+    expect(fs.readFileSync(path.join(dir, "snapshot-lock.txt"), "utf-8")).toBe("23\n");
+    expect(fs.readFileSync(path.join(dir, "snapshot.txt"), "utf-8")).toBe(
+      fs.readFileSync(path.join(dir, "source.txt"), "utf-8"),
+    );
+    expect(calls.some((line) => line.startsWith("bkit:graph:refresh"))).toBe(false);
+    expect(result.stdout + result.stderr).toMatch(/graphify missing.*skipping/i);
+  });
   it("bkit's root package.json wraps every test-running bkit:gate script in the tests lock", () => {
     const manifest = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf-8")) as {
       scripts: Record<string, string>;
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index efe060132..232c197c2 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1,4 +1,5 @@
 import { spawnSync } from "node:child_process";
+import * as childProcess from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -28,6 +29,10 @@ import {
 } from "./steps";
 import { blockHash, runPlanPath } from "./tests";
 
+vi.mock("node:child_process", { spy: true });
+const originalChildProcess =
+  await vi.importActual<typeof import("node:child_process")>("node:child_process");
+
 /** A scratch root the engine's package-root lookup answers with, or null for the real one. */
 const pkgRootOverride = vi.hoisted(() => ({ dir: null as string | null }));
 /** When set, forces `readAntigravityContextSize` to throw for fail-open step tests. */
@@ -3210,6 +3215,179 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     return cwd;
   }
   const blobOf = (cwd: string, file: string) => git(cwd, "hash-object", file);
+
+  function graphFinishFixture(
+    options: { graphify?: boolean; declared?: boolean; extra?: string; fail?: boolean } = {},
+  ) {
+    const cwd = planned();
+    const bin = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-graph-bin-"));
+    dirs.push(bin);
+    fs.mkdirSync(path.join(cwd, "docs"));
+    write(cwd, "docs/capabilities.md", "old capabilities\n");
+    write(cwd, "DETAILS.md", "old details\n");
+    const marker = path.join(bin, "refresh-count");
+    write(
+      cwd,
+      "refresh.sh",
+      [
+        `printf 'refresh\\n' >> '${marker}'`,
+        "printf 'new capabilities\\n' > docs/capabilities.md",
+        "printf 'new details\\n' > DETAILS.md",
+        options.extra ? `printf 'unexpected\\n' > '${options.extra}'` : "",
+        options.fail ? "exit 3" : "",
+        "",
+      ].join("\n"),
+    );
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        scripts: options.declared === false ? {} : { "bkit:graph:refresh": "/bin/sh refresh.sh" },
+      }) + "\n",
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "graph fixture");
+    write(cwd, TEST.file, "it('adds a row', () => expect(addRow()).toBe(2));\n");
+    fs.symlinkSync(path.join(REPO_ROOT, "tests/fixtures/gh/bin/gh"), path.join(bin, "pnpm"));
+    if (options.graphify !== false) fs.symlinkSync("/usr/bin/true", path.join(bin, "graphify"));
+    const body = path.join(bin, "tool.sh");
+    const runner = path.join(bin, "runner.cjs");
+    fs.writeFileSync(body, `exec '${process.execPath}' '${runner}' "$@"\n`);
+    fs.writeFileSync(
+      runner,
+      [
+        'const fs = require("node:fs");',
+        'const { spawnSync } = require("node:child_process");',
+        'const script = JSON.parse(fs.readFileSync("package.json", "utf8")).scripts[process.argv[2]];',
+        `if (!script) { fs.writeFileSync(${JSON.stringify(path.join(bin, "undeclared-attempt"))}, "attempted"); process.exit(97); }`,
+        'const result = spawnSync("/bin/sh", ["-c", script], { stdio: "inherit" });',
+        "process.exit(result.status ?? 1);",
+        "",
+      ].join("\n"),
+    );
+    return {
+      cwd,
+      bin,
+      head: git(cwd, "rev-parse", "HEAD"),
+      calls: () =>
+        fs.existsSync(marker) ? fs.readFileSync(marker, "utf-8").trim().split("\n") : [],
+      finish: async (args = TESTS) => {
+        vi.stubEnv("PATH", `${bin}:/usr/bin:/bin`);
+        vi.stubEnv("BKIT_FAKE_TOOL_SCRIPT", body);
+        try {
+          return await run(cwd, args);
+        } finally {
+          vi.unstubAllEnvs();
+        }
+      },
+    };
+  }
+
+  function graphTakeoverFixture() {
+    const fx = graphFinishFixture();
+    const plan =
+      PLAN.replace("- [ ] **TASK 1:**", "- [x] **TASK 1:**") +
+      [
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: Takeover",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** Take over `adds a row` from TASK 1",
+        "  - **UPDATE:** `src/a.test.ts`: new row behavior",
+        "  - **DEPENDS ON:** 1",
+        "  - **DONE WHEN:** row starts at two",
+        "  - **TEST FIRST:**",
+        "    - `src/a.test.ts` `adds a row` fails on old row",
+        "<!-- bkit:task 2 end -->",
+        "<!-- bkit:group 2 end -->",
+        "",
+      ].join("\n");
+    write(fx.cwd, "plan.md", plan);
+    git(fx.cwd, "add", "plan.md");
+    git(fx.cwd, "commit", "-qm", "takeover plan");
+    redRow(fx.cwd);
+    write(
+      fx.cwd,
+      "logs/build-plan-tests-2-log.md",
+      "# Tests\n\n## Test Log\n\nWROTE — TASK 2: src/a.test.ts adds a row\n",
+    );
+    const args = TESTS.map((arg) =>
+      arg === "--group=1" ? "--group=2" : arg.replace("plan-tests-1-log", "plan-tests-2-log"),
+    );
+    return { ...fx, finish: () => fx.finish(args) };
+  }
+
+  it("affected normal and takeover tests refresh exactly two graph outputs after existing locks", async () => {
+    for (const fx of [graphFinishFixture(), graphTakeoverFixture()]) {
+      const result = await fx.finish();
+      expect(result.code, result.err).toBe(0);
+      expect(fx.calls()).toEqual(["refresh"]);
+      expect(git(fx.cwd, "show", "HEAD:src/a.test.ts")).toContain("toBe(2)");
+      expect(git(fx.cwd, "show", "HEAD:docs/capabilities.md")).toBe("new capabilities");
+      expect(git(fx.cwd, "show", "HEAD:DETAILS.md")).toBe("new details");
+      expect(git(fx.cwd, "status", "--porcelain")).toBe("");
+    }
+    const unaffected = graphFinishFixture();
+    git(unaffected.cwd, "checkout", "--", TEST.file);
+    expect((await unaffected.finish()).code).toBe(0);
+    expect(unaffected.calls()).toEqual([]);
+    const locked = graphFinishFixture();
+    write(locked.cwd, "src/b.ts", "export const b = 2;\n");
+    expect((await locked.finish()).code).toBe(EXIT_SOURCE_TOUCHED);
+    expect(locked.calls()).toEqual([]);
+    expect(git(locked.cwd, "rev-parse", "HEAD")).toBe(locked.head);
+  });
+
+  it("steps finish refuses a third output from a successful graph refresh", async () => {
+    const fx = graphFinishFixture({ extra: "unexpected.txt" });
+    const result = await fx.finish();
+    expect(fx.calls()).toEqual(["refresh"]);
+    expect(fs.readFileSync(path.join(fx.cwd, "docs/capabilities.md"), "utf-8")).toBe(
+      "new capabilities\n",
+    );
+    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("new details\n");
+    expect(fs.readFileSync(path.join(fx.cwd, "unexpected.txt"), "utf-8")).toBe("unexpected\n");
+    expect(result.code).not.toBe(0);
+    expect(result.err).toContain("unexpected.txt");
+    expect(git(fx.cwd, "rev-parse", "HEAD")).toBe(fx.head);
+  });
+
+  it("steps finish skips an undeclared graph refresh script with Graphify available", async () => {
+    for (const { declared, calls, capabilities, details } of [
+      {
+        declared: true,
+        calls: ["refresh"],
+        capabilities: "new capabilities",
+        details: "new details",
+      },
+      { declared: false, calls: [], capabilities: "old capabilities", details: "old details" },
+    ]) {
+      const fx = graphFinishFixture({ declared });
+      const result = await fx.finish();
+      expect(result.code, result.err).toBe(0);
+      expect(git(fx.cwd, "rev-parse", "HEAD")).not.toBe(fx.head);
+      expect(git(fx.cwd, "show", "HEAD:src/a.test.ts")).toContain("toBe(2)");
+      expect(fx.calls()).toEqual(calls);
+      expect(fs.existsSync(path.join(fx.bin, "undeclared-attempt"))).toBe(false);
+      expect(git(fx.cwd, "show", "HEAD:docs/capabilities.md")).toBe(capabilities);
+      expect(git(fx.cwd, "show", "HEAD:DETAILS.md")).toBe(details);
+    }
+  });
+
+  it("test graph refresh skips missing Graphify and refuses failed refresh", async () => {
+    const absent = graphFinishFixture({ graphify: false });
+    const skipped = await absent.finish();
+    expect(skipped.code, skipped.err).toBe(0);
+    expect(absent.calls()).toEqual([]);
+    expect(git(absent.cwd, "show", "HEAD:src/a.test.ts")).toContain("toBe(2)");
+    expect(git(absent.cwd, "show", "HEAD:docs/capabilities.md")).toBe("old capabilities");
+    expect(git(absent.cwd, "show", "HEAD:DETAILS.md")).toBe("old details");
+    const failed = graphFinishFixture({ fail: true });
+    const result = await failed.finish();
+    expect(failed.calls()).toEqual(["refresh"]);
+    expect(result.code).not.toBe(0);
+    expect(result.err).toMatch(/graph|refresh/i);
+    expect(git(failed.cwd, "rev-parse", "HEAD")).toBe(failed.head);
+  });
   /** The group's build-tests-red row, naming the planned test at its committed blob. */
   const redRow = (cwd: string, extra: Record<string, unknown> = {}) =>
     fs.appendFileSync(
@@ -5420,6 +5598,90 @@ describe("bkit steps finish — a build code step makes the generated output cur
   }
   const COPY = "cp source.txt built.txt && echo ran >> generate-ran.txt";
 
+  it("steps finish refuses failing bkit:generate instead of silently landing stale outputs", async () => {
+    const cwd = stale("echo generation-failed >&2; exit 1", "#!/bin/sh\nexit 0\n");
+    const head = git(cwd, "rev-parse", "HEAD");
+    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+    let result: Awaited<ReturnType<typeof run>>;
+    try {
+      result = await run(cwd, EXECUTE);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    expect(result.code).not.toBe(0);
+    expect(result.err).toContain("generation-failed");
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
+    expect(fs.readFileSync(path.join(cwd, "built.txt"), "utf-8")).toBe("v1\n");
+    expect(frictionRows(cwd)).toEqual([
+      expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
+    ]);
+  });
+
+  function malformedGenerationFixture(bkit: Record<string, unknown>) {
+    const cwd = stale("printf '{broken' > package.json", "#!/bin/sh\nexit 0\n");
+    const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"));
+    Object.assign(pkg, bkit);
+    write(cwd, "package.json", JSON.stringify(pkg) + "\n");
+    git(cwd, "add", "package.json");
+    git(cwd, "commit", "-qm", "package shape");
+    return cwd;
+  }
+
+  it("steps finish rejects malformed post-generation package for both HEAD workflow shapes", async () => {
+    for (const cwd of [
+      malformedGenerationFixture({}),
+      malformedGenerationFixture({ bkit: { workflows: { plan: { tasks: 5 } } } }),
+    ]) {
+      const head = git(cwd, "rev-parse", "HEAD");
+      const result = await run(cwd, EXECUTE);
+      expect(result.code).not.toBe(0);
+      expect(result.err).toMatch(
+        /package\.json.*(parse|invalid|malformed|JSON)|(parse|invalid|malformed).*package\.json/i,
+      );
+      expect(result.err).not.toContain("changed bkit.workflows");
+      expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
+    }
+  });
+
+  function shortGenerationTimeout() {
+    const realSpawn = originalChildProcess.spawnSync;
+    const bounds: Array<number | undefined> = [];
+    const spy = vi.spyOn(childProcess, "spawnSync").mockImplementation((command, args, options) => {
+      if (Array.isArray(args) && args.includes("bkit:generate")) {
+        bounds.push(options?.timeout);
+        return realSpawn(command, args, { ...options, timeout: 1000, killSignal: "SIGKILL" });
+      }
+      return realSpawn(command, args, options);
+    });
+    return { spy, bounds };
+  }
+
+  it("steps finish bounds generation and records timeout without committing", async () => {
+    const cwd = stale("exec sleep 10", "#!/bin/sh\nexit 0\n");
+    const head = git(cwd, "rev-parse", "HEAD");
+    const { spy, bounds } = shortGenerationTimeout();
+    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+    let result: Awaited<ReturnType<typeof run>>;
+    try {
+      result = await run(cwd, EXECUTE);
+    } finally {
+      spy.mockRestore();
+      vi.unstubAllEnvs();
+    }
+    expect(bounds).toHaveLength(1);
+    expect(bounds[0]).toBeGreaterThan(0);
+    expect(Number.isFinite(bounds[0])).toBe(true);
+    expect(result.code).not.toBe(0);
+    expect(result.err).toMatch(/timed?\s*out|ETIMEDOUT/i);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
+    expect(frictionRows(cwd)).toEqual([
+      expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
+    ]);
+  });
+
   it("a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through", async () => {
     const cwd = stale(COPY);
     const r = await run(cwd, EXECUTE);
@@ -5485,45 +5747,62 @@ describe("bkit steps finish — a build code step makes the generated output cur
           .map((l) => JSON.parse(l) as Record<string, unknown>)
       : [];
   };
-  async function landsDespiteFailedGenerate(verdict: string) {
+  /** Finish refuses the failed generation, then lands once the fixture's generation is repaired. */
+  async function refusesFailedGenerate(verdict: string) {
     const cwd = stale(BOOM, "#!/bin/sh\nexit 0\n");
     failedLog(cwd, verdict);
     const head = git(cwd, "rev-parse", "HEAD");
     vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
-    const r = await run(cwd, EXECUTE);
-    vi.unstubAllEnvs();
-    expect(r.code).toBe(0);
+    let r: Awaited<ReturnType<typeof run>>;
+    try {
+      r = await run(cwd, EXECUTE);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    expect(r.code).toBe(1);
     expect(r.err).toContain("generate-boom");
     expect(r.json.generate).toBe("failed");
-    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(head);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).not.toBe(SEED);
+    expect(r.json.verdict).toBe(verdict);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
+    expect(fs.readFileSync(path.join(cwd, "source.txt"), "utf-8")).toBe("v2\n");
     expect(frictionRows(cwd)).toHaveLength(1);
+    write(
+      cwd,
+      "package.json",
+      `${JSON.stringify({ name: "x", scripts: { "bkit:generate": COPY } }, null, 2)}\n`,
+    );
+    const again = await run(cwd, EXECUTE);
+    expect(again.code, again.err).toBe(0);
+    expect(again.json.generate).toBe("ran");
+    expect(again.json.verdict).toBe(verdict);
+    expect(git(cwd, "rev-list", "--count", `${head}..HEAD`)).toBe("1");
+    expect(git(cwd, "show", "HEAD:built.txt")).toBe("v2");
+    expect(stepRows(cwd)).toHaveLength(1);
     return { cwd, r };
   }
 
-  it("a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs", async () => {
-    const { r } = await landsDespiteFailedGenerate("FAIL");
+  it("a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired", async () => {
+    const { r } = await refusesFailedGenerate("FAIL");
     expect(r.json.verdict).toBe("FAIL");
   });
 
-  it("a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens", async () => {
-    const { r } = await landsDespiteFailedGenerate("HANDOVER");
+  it("a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired", async () => {
+    const { r } = await refusesFailedGenerate("HANDOVER");
     expect(r.json.verdict).toBe("HANDOVER");
   });
 
-  it("a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit", async () => {
-    const { cwd, r } = await landsDespiteFailedGenerate("PASS");
-    expect(r.json.verdict).toBe("PASS");
+  it("a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired", async () => {
+    const { cwd } = await refusesFailedGenerate("PASS");
     expect(frictionRows(cwd)[0]).toEqual(
       expect.objectContaining({
         kind: "friction",
         by: { workflow: "build", step: "build-plan-tasks" },
       }),
     );
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toContain("build-plan-tasks");
   });
 
-  it("a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal", async () => {
+  it("a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal", async () => {
     const cwd = stale("true", "#!/bin/sh\nexit 0\n");
     const head = git(cwd, "rev-parse", "HEAD");
     // A pnpm stand-in that kills itself, so the generate call's own child ends by a signal.
@@ -5539,25 +5818,30 @@ describe("bkit steps finish — a build code step makes the generated output cur
     } finally {
       vi.unstubAllEnvs();
     }
-    expect(r.code).toBe(0);
+    expect(r.code).toBe(1);
     expect(r.json.generate).toBe("failed");
-    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(head);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
     expect(frictionRows(cwd)).toHaveLength(1);
     expect(r.err).toContain("SIGKILL");
     expect(r.err).not.toContain("undefined");
   });
 
-  it("a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row", async () => {
+  it("a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row", async () => {
     const cwd = stale(BOOM, "#!/bin/sh\nexit 0\n");
     const head = git(cwd, "rev-parse", "HEAD");
     vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
-    const r = await run(cwd, EXECUTE);
-    vi.unstubAllEnvs();
-    expect(r.code).toBe(0);
+    let r: Awaited<ReturnType<typeof run>>;
+    try {
+      r = await run(cwd, EXECUTE);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    expect(r.code).toBe(1);
     expect(r.code).not.toBe(16);
     expect(r.err).toContain("generate-boom");
-    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(head);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).not.toBe(SEED);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
     expect(frictionRows(cwd)).toHaveLength(1);
   });
 
@@ -5794,7 +6078,7 @@ describe("bkit steps finish — a build code step makes the generated output cur
     expect(r.err).toContain("structured write");
   });
 
-  it("a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step", async () => {
+  it("a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step", async () => {
     const cwd = stale(BOOM, OK_HOOK);
     vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
     const seed = frictionRow({
@@ -5812,7 +6096,7 @@ describe("bkit steps finish — a build code step makes the generated output cur
     expect(appendFrictionRow(cwd, seed).ok).toBe(true);
     const r = await run(cwd, EXECUTE);
     vi.unstubAllEnvs();
-    expect(r.code).toBe(0);
+    expect(r.code).toBe(1);
     const rows = frictionRows(cwd);
     expect(rows.length).toBeGreaterThanOrEqual(2);
     expect(rows[rows.length - 1]?.["summary"]).toBe("bkit:generate failed at a code step's finish");
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 5ca8a8c14..b4292c62f 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -169,6 +169,8 @@ function recordTestLockFriction(top: string, step: string, named: string): void
 
 /** The output buffer of the `bkit:generate` call at a code step's finish: 64 MiB. */
 const GENERATE_MAX_BUFFER = 1 << 26;
+/** The longest a `bkit:generate` or `bkit:graph:refresh` call may run at a finish: 30 minutes. */
+const GENERATE_TIMEOUT_MS = 30 * 60 * 1000;
 
 /**
  * What went wrong with a `bkit:generate` run, as the text after "pnpm bkit:generate", or null
@@ -184,6 +186,7 @@ export function generateFailure(res: {
     const code = (res.error as NodeJS.ErrnoException).code;
     if (code === "ENOBUFS")
       return `wrote output past the ${GENERATE_MAX_BUFFER / (1 << 20)} MiB buffer limit, which was cut off`;
+    if (code === "ETIMEDOUT") return `timed out (${res.error.message})`;
     return `failed: ${res.error.message}`;
   }
   if (res.signal !== undefined && res.signal !== null) return `was killed by ${res.signal}`;
@@ -194,7 +197,7 @@ export function generateFailure(res: {
 
 /**
  * An `agent-rework` friction row for a failed `bkit:generate` at a code step's finish: the
- * step still lands, so `bkit stats` counts it. Best effort.
+ * finish is refused, so `bkit stats` counts it. Best effort.
  */
 function recordGenerateFriction(top: string, step: string, status: string): void {
   if (!journalEnabled()) return;
@@ -212,7 +215,7 @@ function recordGenerateFriction(top: string, step: string, status: string): void
   row["severity"] = "LOW";
   row["summary"] = "bkit:generate failed at a code step's finish";
   row["description"] =
-    `\`bkit steps finish\` ran the repo's \`bkit:generate\` for ${step} and it ${status}; the step landed and the generated output may be stale.`;
+    `\`bkit steps finish\` ran the repo's \`bkit:generate\` for ${step} and it ${status}; finish refused the step and committed nothing.`;
   appendFrictionRow(top, row);
 }
 
@@ -1301,6 +1304,51 @@ function rawWorkflows(top: string, side: "head" | "work"): unknown {
   return isRecord(pkg) && isRecord(pkg.bkit) ? pkg.bkit.workflows : undefined;
 }
 
+/** The two files a graph refresh may write. */
+const GRAPH_OUTPUTS: ReadonlySet<string> = new Set(["docs/capabilities.md", "DETAILS.md"]);
+/** A changed file that feeds the capability graph: source code, not documents or ledgers. */
+const GRAPH_INPUT = /\.(?:[cm]?[jt]sx?|py|sh|go|rs|java|rb|php|cs|kt|swift|c|h|cpp)$/;
+
+/** True when an executable `name` is on PATH. */
+function onPath(name: string): boolean {
+  for (const dir of (process.env["PATH"] ?? "").split(path.delimiter)) {
+    if (dir === "") continue;
+    try {
+      const file = path.join(dir, name);
+      fs.accessSync(file, fs.constants.X_OK);
+      if (fs.statSync(file).isFile()) return true;
+    } catch {
+      // not in this directory
+    }
+  }
+  return false;
+}
+
+/** Every path that differs from HEAD or is untracked (ignored files excluded), with a hash of its bytes on disk. */
+function treeSnapshot(top: string): Map<string, string> {
+  const changed = runGit(top, ["diff", "--name-only", "--no-renames", "-z", "HEAD"]).stdout;
+  const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "-z"]).stdout;
+  const out = new Map<string, string>();
+  for (const rel of [...changed.split("\0"), ...untracked.split("\0")]) {
+    if (rel === "") continue;
+    const abs = path.join(top, rel);
+    const hash =
+      fs.existsSync(abs) && fs.statSync(abs).isFile()
+        ? runGit(top, ["hash-object", "--", rel]).stdout.trim()
+        : "absent";
+    out.set(rel, hash);
+  }
+  return out;
+}
+
+/** Why a package.json that exists cannot be used; null when it is absent or valid JSON. */
+function packageParseProblem(file: string): string | null {
+  if (!fs.existsSync(file)) return null;
+  const read = readTextFile(file);
+  if (!read.ok) return "unreadable";
+  return parseJson(read.text).ok ? null : "not valid JSON";
+}
+
 /** The `bkit.workflows` object of HEAD's or the working tree's package.json; `{}` when unreadable. */
 function readWorkflows(top: string, side: "head" | "work"): unknown {
   return rawWorkflows(top, side) ?? {};
@@ -1521,6 +1569,53 @@ function requirePlanFile(opts: { planArg: string; planPath: string }): void {
   }
 }
 
+/**
+ * A tests step whose edits change graph inputs refreshes the capability graph before its commit:
+ * the consumer's declared `bkit:graph:refresh --worktree`, only with Graphify installed. The
+ * refresh may change `docs/capabilities.md` and `DETAILS.md` only. Returns the exit code that
+ * refuses the finish, or null when the commit goes on.
+ */
+function refreshGraph(ctx: RunContext, top: string, step: string): number | null {
+  if (resolveGate(top, ["bkit:graph:refresh"]) === null) return null;
+  const before = treeSnapshot(top);
+  if (![...before.keys()].some((rel) => GRAPH_INPUT.test(rel))) return null;
+  if (!onPath("graphify")) {
+    ctx.log("graph refresh skipped: graphify is not installed");
+    return null;
+  }
+  const argv = [...scriptCommand("bkit:graph:refresh"), "--worktree"];
+  const res = spawnSync(argv[0]!, argv.slice(1), {
+    cwd: top,
+    encoding: "utf-8",
+    stdio: ["ignore", "pipe", "pipe"],
+    maxBuffer: GENERATE_MAX_BUFFER,
+    timeout: GENERATE_TIMEOUT_MS,
+    killSignal: "SIGKILL",
+  });
+  const failure = generateFailure(res);
+  if (failure !== null) {
+    ctx.log(`${argv.join(" ")} ${failure}: graph refresh failed for ${step} (nothing written)`);
+    const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
+    const tail = out === "" ? [] : out.split("\n").slice(-20);
+    for (const line of tail) ctx.log(`  ${line}`);
+    ctx.emit({ pass: false, graphRefresh: "failed", failure, output: tail });
+    return EXIT.NO;
+  }
+  const after = treeSnapshot(top);
+  const stray = [...after.keys()]
+    .filter((rel) => before.get(rel) !== after.get(rel) && !GRAPH_OUTPUTS.has(rel))
+    .sort();
+  for (const rel of before.keys()) if (!after.has(rel) && !GRAPH_OUTPUTS.has(rel)) stray.push(rel);
+  if (stray.length > 0) {
+    ctx.log(
+      `graph refresh changed ${stray.join(", ")}: it may change only ${[...GRAPH_OUTPUTS].join(" and ")}; put the rest back, then finish again (nothing written)`,
+    );
+    ctx.emit({ pass: false, graphRefresh: "stray", changed: stray });
+    return EXIT.NO;
+  }
+  return null;
+}
+
 async function finish(ctx: RunContext): Promise<number> {
   const f = ctx.flags;
   const file = statusFile(ctx);
@@ -2022,17 +2117,30 @@ async function finish(ctx: RunContext): Promise<number> {
           ctx.log(`could not set aside the step's bkit.workflows reading: ${set.error}`);
         }
       }
+      const packageFile = path.join(top, "package.json");
+      let bytesBefore: string | undefined;
+      try {
+        bytesBefore = fs.readFileSync(packageFile, "utf-8");
+      } catch {
+        // no readable package.json before generation: nothing to put back
+      }
       const res = spawnSync(argv[0]!, argv.slice(1), {
         cwd: top,
         encoding: "utf-8",
         stdio: ["ignore", "pipe", "pipe"],
         maxBuffer: GENERATE_MAX_BUFFER,
+        timeout: GENERATE_TIMEOUT_MS,
+        killSignal: "SIGKILL",
       });
-      const status = generateFailure(res);
+      const exitText = generateFailure(res);
+      const malformed = packageParseProblem(packageFile);
+      const status =
+        exitText ?? (malformed === null ? null : `left package.json malformed (${malformed})`);
       if (status !== null) {
-        ctx.log(`${argv.join(" ")} ${status}: the step lands anyway`);
+        ctx.log(`${argv.join(" ")} ${status}: finish refused the step (nothing written)`);
         const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
-        if (out !== "") for (const line of out.split("\n").slice(-20)) ctx.log(`  ${line}`);
+        const tail = out === "" ? [] : out.split("\n").slice(-20);
+        for (const line of tail) ctx.log(`  ${line}`);
         recordGenerateFriction(top, step, status);
         ctx.log("generate: failed");
         generate = "failed";
@@ -2040,6 +2148,25 @@ async function finish(ctx: RunContext): Promise<number> {
           const back = restoreKept(top, kept);
           if (back.kind !== "structured") return refuseWriteBack(back);
           ownWorkflowKeys = changedKeys(readWorkflows(top, "head"), readWorkflows(top, "work"));
+        } else {
+          if (malformed !== null && bytesBefore !== undefined) {
+            try {
+              fs.writeFileSync(packageFile, bytesBefore);
+            } catch (err) {
+              ctx.log(`the step's package.json was not restored (${errorText(err)})`);
+            }
+          }
+          ctx.emit({
+            pass: false,
+            generate,
+            verdict: verdict ?? null,
+            failure: status,
+            exit: res.status,
+            signal: res.signal ?? null,
+            error: res.error?.message ?? null,
+            output: tail,
+          });
+          return EXIT.NO;
         }
       } else {
         generate = "ran";
@@ -2112,6 +2239,8 @@ async function finish(ctx: RunContext): Promise<number> {
         });
         return EXIT_TESTS_TOUCHED;
       }
+      const refused = refreshGraph(ctx, top, step);
+      if (refused !== null) return refused;
     }
   }
 
@@ -2691,7 +2820,7 @@ export const stepsCommand: CommandSpec = {
     },
     finish: {
       summary:
-        "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
+        "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate, which must exit 0 within 30 minutes and leave package.json valid, and a build-plan-tests step whose edits change code refreshes the graph with a declared bkit:graph:refresh --worktree, which may change docs/capabilities.md and DETAILS.md only; a failure of either exits 1 before the commit. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
       use: "workflow",
       flags: [
         { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
@@ -2835,7 +2964,7 @@ export const stepsCommand: CommandSpec = {
         parentSha: "the row's parentSha: HEAD before the step's commit",
         commit: "the new commit's sha, or null with --commit=none",
         generate:
-          "a build code step's `bkit:generate`: ran, undeclared, failed (the step still lands; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
+          "a build code step's `bkit:generate`: ran, undeclared, failed (finish exits 1 before committing; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
         pass: "every gate check passed",
         unmarkedConfidence:
           "count of plan-review or design-review findings that omitted Confidence",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index a4272bbcf..aba9ed787 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -406,3 +406,5 @@
 {"schema":3,"ts":1797934810137,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":32,"lastConfirmed":1797934810137}
 {"schema":3,"ts":1797982075617,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":30,"lastConfirmed":1797982075617}
 {"schema":3,"ts":1797982426483,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":31,"lastConfirmed":1797982426483}
+{"schema":3,"ts":1798001154717,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":32,"lastConfirmed":1798001154717}
+{"schema":3,"ts":1798168144521,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798168144521}
diff --git a/.bkit/templates.md b/.bkit/templates.md
index a14996cbb..3e8dc6593 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -823,7 +823,7 @@ graphify-out/
 | `pnpm bkit:graph:rollup` | Package and module views, plus `docs/capabilities.md` and its diagram copies. |
 | `pnpm bkit:graph:check` | Rebuild and fail if `docs/capabilities.md` is not what this tree produces, or a diagram copy differs from it. Reads uncommitted edits. Shipped as a self-skipping CI step (every push and pull request; on a PR, GitHub's test merge into the base); enabled in bkit's own CI. |
 | `bash scripts/graphify/bkit-graphify.sh check-at <rev>` | `check` in a throwaway checkout of `<rev>` (default HEAD); pre-push gate runs it on the commit pushed to dev. |
-| `pnpm bkit:graph:refresh` | Rebuild register in a throwaway checkout of the staged files (the index) → replace the generated region of `docs/capabilities.md` → rewrite the diagram copies. Stage the change first, so a run before its commit builds the new state. Fixes a red gate; commit result. |
+| `pnpm bkit:graph:refresh` | Rebuild register in a throwaway checkout of the staged files (the index) → replace the generated region of `docs/capabilities.md` → rewrite the diagram copies. Stage the change first, so a run before its commit builds the new state; `refresh --worktree` builds from the files on disk instead, with no `git add`. Fixes a red gate; commit result. |
 | `pnpm bkit:graph:scoped [path]` | One subtree. Default `apps/web/src`. |
 | `pnpm bkit:graph:graphml` | Opt-in GraphML for Gephi / yEd. |
 
diff --git a/.bkit/templates/scripts/graphify/bkit-graphify.sh b/.bkit/templates/scripts/graphify/bkit-graphify.sh
index 2a977186e..22ae141b1 100755
--- a/.bkit/templates/scripts/graphify/bkit-graphify.sh
+++ b/.bkit/templates/scripts/graphify/bkit-graphify.sh
@@ -108,6 +108,8 @@ Usage: pnpm bkit:graph[:clean|:update|:rollup|:refresh|:check|:graphml|:tree|:sc
                   the graphify marker lines) into docs/capabilities.md, and
                   rewrite the GRAPH_EMBED_DOCS copies. Stage your change
                   first. Fixes a red gate; commit it.
+                  `refresh --worktree` builds from the files on disk instead,
+                  so unstaged edits need no `git add`.
   check-at <rev>  `check` in a throwaway checkout of <rev>. Pre-push runs it
                   for every push to dev; CI runs it for every push and pull request.
   spec            Print the pinned graphify release (pip spec).
@@ -455,11 +457,25 @@ case "${1:-build}" in
     # before that commit rebuilds the new state; unstaged edits stay out of the build, as
     # `bkit:graph:update && bkit:graph:rollup` would not, and an unstaged edit outside the
     # region stays in the file. Fixes a `check` / `check-at` red. Commit the result.
-    staged=$(git write-tree) || { echo "[graph] the index has unmerged paths — resolve them first" >&2; exit 1; }
+    # `--worktree` builds from the files on disk instead (tracked edits, deletions and new
+    # unignored files), through a scratch index, so the real index never changes.
+    case "${2:-}" in
+      "") mode=staged ;;
+      --worktree) mode=worktree ;;
+      *) echo "[graph] unknown refresh option: $2" >&2; usage >&2; exit 1 ;;
+    esac
+    if [ "$mode" = worktree ]; then
+      scratch_index=$(mktemp -u "${TMPDIR:-/tmp}/graph-index-XXXXXX")
+      staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree'); rc=$?
+      rm -f "$scratch_index"
+      [ "$rc" -eq 0 ] && [ -n "$staged" ] || { echo "[graph] could not snapshot the working tree" >&2; exit 1; }
+    else
+      staged=$(git write-tree) || { echo "[graph] the index has unmerged paths — resolve them first" >&2; exit 1; }
+    fi
     at_commit HEAD --tree="$staged" build register
     adopt_region "$AT_DIR/$CAPABILITIES_DOC" "$CAPABILITIES_DOC"
     embed
-    echo "[graph] $CAPABILITIES_DOC rebuilt from the staged files on $(git rev-parse --short HEAD) — commit it"
+    echo "[graph] $CAPABILITIES_DOC rebuilt from the $mode files on $(git rev-parse --short HEAD) — commit it"
     ;;
   scoped)
     target="${2:-apps/web/src}"
diff --git a/.bkit/version b/.bkit/version
index 6021fe9b3..9d4c3be37 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "fe08adb211a6988c912c8e49ff46756baa54f6fb5c730609f9c619a685db9647",
     "docs/templates/bkit-audit-agents.md": "e5d7c836eeac4c9964bab8f0469701bbddfd8683169b1c08825b1cce15e704f0",
     "docs/templates/bkit-audit-prompts.md": "3cedaa1a32e587d5996fc4f6b15a6145be5d149460b63851047c1bc16eb3934a",
-    ".bkit/templates.md": "815a5f9beace8ed7d8ee9e9adeca3c10f7455fff9b9a69aa0e74204a6b445c71",
+    ".bkit/templates.md": "2359dec123ab9bf675bc18ac0f5b0f990280e760aed79d03f556e4c96a3b1248",
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "054bdffd5e5063d4d63080919138d5f9f01260280e77558f5635869a96723bdd",
+    ".bkit/cli.md": "3002195df79e5346f8072480f382a20d09e831558e20b7cac36dd745d573d3e0",
     ".claude/agents/bkit-build-plan-tests.md": "2e16cd4ef44b3aafc53ac4dd2cf4ab77ea8318343ee8239dc196da1c930e0254",
     ".cursor/agents/bkit-build-plan-tests.md": "3794d3adb751f8b0a6629be5f4eef317980abc2ae8f51f8a81d54abaa9f6d2a2",
     ".opencode/agents/bkit-build-plan-tests.md": "d422864b27b85d938438aea5c25407391f62a017469f08fbaad6c843d5720034",
diff --git a/DETAILS.md b/DETAILS.md
index 41d1aeb6b..07095cf77 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -358,10 +358,10 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|168| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index c0c0f9b48..043f0228c 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -75,6 +75,8 @@ function recordTestLockFriction(top, step, named) {
 }
 /** The output buffer of the `bkit:generate` call at a code step's finish: 64 MiB. */
 const GENERATE_MAX_BUFFER = 1 << 26;
+/** The longest a `bkit:generate` or `bkit:graph:refresh` call may run at a finish: 30 minutes. */
+const GENERATE_TIMEOUT_MS = 30 * 60 * 1000;
 /**
  * What went wrong with a `bkit:generate` run, as the text after "pnpm bkit:generate", or null
  * when it ran: a spawn error (an output past the buffer limit is cut off, even with exit status
@@ -85,6 +87,8 @@ export function generateFailure(res) {
         const code = res.error.code;
         if (code === "ENOBUFS")
             return `wrote output past the ${GENERATE_MAX_BUFFER / (1 << 20)} MiB buffer limit, which was cut off`;
+        if (code === "ETIMEDOUT")
+            return `timed out (${res.error.message})`;
         return `failed: ${res.error.message}`;
     }
     if (res.signal !== undefined && res.signal !== null)
@@ -97,7 +101,7 @@ export function generateFailure(res) {
 }
 /**
  * An `agent-rework` friction row for a failed `bkit:generate` at a code step's finish: the
- * step still lands, so `bkit stats` counts it. Best effort.
+ * finish is refused, so `bkit stats` counts it. Best effort.
  */
 function recordGenerateFriction(top, step, status) {
     if (!journalEnabled())
@@ -116,7 +120,7 @@ function recordGenerateFriction(top, step, status) {
     row["severity"] = "LOW";
     row["summary"] = "bkit:generate failed at a code step's finish";
     row["description"] =
-        `\`bkit steps finish\` ran the repo's \`bkit:generate\` for ${step} and it ${status}; the step landed and the generated output may be stale.`;
+        `\`bkit steps finish\` ran the repo's \`bkit:generate\` for ${step} and it ${status}; finish refused the step and committed nothing.`;
     appendFrictionRow(top, row);
 }
 const VERDICT_END = "<!-- verdict:end -->";
@@ -1025,6 +1029,52 @@ function rawWorkflows(top, side) {
     const pkg = readPackage(top, side);
     return isRecord(pkg) && isRecord(pkg.bkit) ? pkg.bkit.workflows : undefined;
 }
+/** The two files a graph refresh may write. */
+const GRAPH_OUTPUTS = new Set(["docs/capabilities.md", "DETAILS.md"]);
+/** A changed file that feeds the capability graph: source code, not documents or ledgers. */
+const GRAPH_INPUT = /\.(?:[cm]?[jt]sx?|py|sh|go|rs|java|rb|php|cs|kt|swift|c|h|cpp)$/;
+/** True when an executable `name` is on PATH. */
+function onPath(name) {
+    for (const dir of (process.env["PATH"] ?? "").split(path.delimiter)) {
+        if (dir === "")
+            continue;
+        try {
+            const file = path.join(dir, name);
+            fs.accessSync(file, fs.constants.X_OK);
+            if (fs.statSync(file).isFile())
+                return true;
+        }
+        catch {
+            // not in this directory
+        }
+    }
+    return false;
+}
+/** Every path that differs from HEAD or is untracked (ignored files excluded), with a hash of its bytes on disk. */
+function treeSnapshot(top) {
+    const changed = runGit(top, ["diff", "--name-only", "--no-renames", "-z", "HEAD"]).stdout;
+    const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "-z"]).stdout;
+    const out = new Map();
+    for (const rel of [...changed.split("\0"), ...untracked.split("\0")]) {
+        if (rel === "")
+            continue;
+        const abs = path.join(top, rel);
+        const hash = fs.existsSync(abs) && fs.statSync(abs).isFile()
+            ? runGit(top, ["hash-object", "--", rel]).stdout.trim()
+            : "absent";
+        out.set(rel, hash);
+    }
+    return out;
+}
+/** Why a package.json that exists cannot be used; null when it is absent or valid JSON. */
+function packageParseProblem(file) {
+    if (!fs.existsSync(file))
+        return null;
+    const read = readTextFile(file);
+    if (!read.ok)
+        return "unreadable";
+    return parseJson(read.text).ok ? null : "not valid JSON";
+}
 /** The `bkit.workflows` object of HEAD's or the working tree's package.json; `{}` when unreadable. */
 function readWorkflows(top, side) {
     return rawWorkflows(top, side) ?? {};
@@ -1215,6 +1265,55 @@ function requirePlanFile(opts) {
         throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must be a file`);
     }
 }
+/**
+ * A tests step whose edits change graph inputs refreshes the capability graph before its commit:
+ * the consumer's declared `bkit:graph:refresh --worktree`, only with Graphify installed. The
+ * refresh may change `docs/capabilities.md` and `DETAILS.md` only. Returns the exit code that
+ * refuses the finish, or null when the commit goes on.
+ */
+function refreshGraph(ctx, top, step) {
+    if (resolveGate(top, ["bkit:graph:refresh"]) === null)
+        return null;
+    const before = treeSnapshot(top);
+    if (![...before.keys()].some((rel) => GRAPH_INPUT.test(rel)))
+        return null;
+    if (!onPath("graphify")) {
+        ctx.log("graph refresh skipped: graphify is not installed");
+        return null;
+    }
+    const argv = [...scriptCommand("bkit:graph:refresh"), "--worktree"];
+    const res = spawnSync(argv[0], argv.slice(1), {
+        cwd: top,
+        encoding: "utf-8",
+        stdio: ["ignore", "pipe", "pipe"],
+        maxBuffer: GENERATE_MAX_BUFFER,
+        timeout: GENERATE_TIMEOUT_MS,
+        killSignal: "SIGKILL",
+    });
+    const failure = generateFailure(res);
+    if (failure !== null) {
+        ctx.log(`${argv.join(" ")} ${failure}: graph refresh failed for ${step} (nothing written)`);
+        const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
+        const tail = out === "" ? [] : out.split("\n").slice(-20);
+        for (const line of tail)
+            ctx.log(`  ${line}`);
+        ctx.emit({ pass: false, graphRefresh: "failed", failure, output: tail });
+        return EXIT.NO;
+    }
+    const after = treeSnapshot(top);
+    const stray = [...after.keys()]
+        .filter((rel) => before.get(rel) !== after.get(rel) && !GRAPH_OUTPUTS.has(rel))
+        .sort();
+    for (const rel of before.keys())
+        if (!after.has(rel) && !GRAPH_OUTPUTS.has(rel))
+            stray.push(rel);
+    if (stray.length > 0) {
+        ctx.log(`graph refresh changed ${stray.join(", ")}: it may change only ${[...GRAPH_OUTPUTS].join(" and ")}; put the rest back, then finish again (nothing written)`);
+        ctx.emit({ pass: false, graphRefresh: "stray", changed: stray });
+        return EXIT.NO;
+    }
+    return null;
+}
 async function finish(ctx) {
     const f = ctx.flags;
     const file = statusFile(ctx);
@@ -1661,19 +1760,31 @@ async function finish(ctx) {
                     ctx.log(`could not set aside the step's bkit.workflows reading: ${set.error}`);
                 }
             }
+            const packageFile = path.join(top, "package.json");
+            let bytesBefore;
+            try {
+                bytesBefore = fs.readFileSync(packageFile, "utf-8");
+            }
+            catch {
+                // no readable package.json before generation: nothing to put back
+            }
             const res = spawnSync(argv[0], argv.slice(1), {
                 cwd: top,
                 encoding: "utf-8",
                 stdio: ["ignore", "pipe", "pipe"],
                 maxBuffer: GENERATE_MAX_BUFFER,
+                timeout: GENERATE_TIMEOUT_MS,
+                killSignal: "SIGKILL",
             });
-            const status = generateFailure(res);
+            const exitText = generateFailure(res);
+            const malformed = packageParseProblem(packageFile);
+            const status = exitText ?? (malformed === null ? null : `left package.json malformed (${malformed})`);
             if (status !== null) {
-                ctx.log(`${argv.join(" ")} ${status}: the step lands anyway`);
+                ctx.log(`${argv.join(" ")} ${status}: finish refused the step (nothing written)`);
                 const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
-                if (out !== "")
-                    for (const line of out.split("\n").slice(-20))
-                        ctx.log(`  ${line}`);
+                const tail = out === "" ? [] : out.split("\n").slice(-20);
+                for (const line of tail)
+                    ctx.log(`  ${line}`);
                 recordGenerateFriction(top, step, status);
                 ctx.log("generate: failed");
                 generate = "failed";
@@ -1683,6 +1794,27 @@ async function finish(ctx) {
                         return refuseWriteBack(back);
                     ownWorkflowKeys = changedKeys(readWorkflows(top, "head"), readWorkflows(top, "work"));
                 }
+                else {
+                    if (malformed !== null && bytesBefore !== undefined) {
+                        try {
+                            fs.writeFileSync(packageFile, bytesBefore);
+                        }
+                        catch (err) {
+                            ctx.log(`the step's package.json was not restored (${errorText(err)})`);
+                        }
+                    }
+                    ctx.emit({
+                        pass: false,
+                        generate,
+                        verdict: verdict ?? null,
+                        failure: status,
+                        exit: res.status,
+                        signal: res.signal ?? null,
+                        error: res.error?.message ?? null,
+                        output: tail,
+                    });
+                    return EXIT.NO;
+                }
             }
             else {
                 generate = "ran";
@@ -1751,6 +1883,9 @@ async function finish(ctx) {
                 });
                 return EXIT_TESTS_TOUCHED;
             }
+            const refused = refreshGraph(ctx, top, step);
+            if (refused !== null)
+                return refused;
         }
     }
     // The attempt finished is the latest one this run saved artifacts for.
@@ -2262,7 +2397,7 @@ export const stepsCommand = {
             },
         },
         finish: {
-            summary: "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
+            summary: "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate, which must exit 0 within 30 minutes and leave package.json valid, and a build-plan-tests step whose edits change code refreshes the graph with a declared bkit:graph:refresh --worktree, which may change docs/capabilities.md and DETAILS.md only; a failure of either exits 1 before the commit. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
             use: "workflow",
             flags: [
                 { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
@@ -2403,7 +2538,7 @@ export const stepsCommand = {
                 row: "the appended step-done row",
                 parentSha: "the row's parentSha: HEAD before the step's commit",
                 commit: "the new commit's sha, or null with --commit=none",
-                generate: "a build code step's `bkit:generate`: ran, undeclared, failed (the step still lands; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
+                generate: "a build code step's `bkit:generate`: ran, undeclared, failed (finish exits 1 before committing; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
                 pass: "every gate check passed",
                 unmarkedConfidence: "count of plan-review or design-review findings that omitted Confidence",
                 progressLine: "the exact chat progress line after a successful numbered completion",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a91802531..d0f24b9fe 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -136,10 +136,10 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|168| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
@@ -308,7 +308,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>104 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>109 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
@@ -371,9 +371,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_decisions -->|44| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_steps -->|41| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_base -->|39| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|36| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
@@ -421,11 +421,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
@@ -531,6 +531,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
+  n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
@@ -589,7 +590,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
-  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
@@ -968,7 +968,7 @@ flowchart LR
   linkStyle 193 stroke:#59636eb3,stroke-width:3px
   linkStyle 194 stroke:#59636eb3,stroke-width:3px
   linkStyle 195 stroke:#59636eb3,stroke-width:3px
-  linkStyle 196 stroke:#59636e80,stroke-width:2px
+  linkStyle 196 stroke:#59636eb3,stroke-width:3px
   linkStyle 197 stroke:#59636e80,stroke-width:2px
   linkStyle 198 stroke:#59636e80,stroke-width:2px
   linkStyle 199 stroke:#59636e80,stroke-width:2px
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index c930ba66f..27c8e399e 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -899,3 +899,7 @@
 {"schema":3,"ts":1798117521499,"firstTs":1798117521499,"updates":1,"kind":"deferral","key":"1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-32-535fbe3d","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1143-guard-refuse-instead"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"A user with `XDG_CONFIG_HOME` or `OPENCODE_CONFIG_DIR` set keeps a V2 ask rule in the OpenCode global config that OpenCode really loads, and `bkit check` reads `~/.config/opencode/` instead and reports nothing","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:32: A user with `XDG_CONFIG_HOME` or `OPENCODE_CONFIG_DIR` set keeps a V2 ask rule in the OpenCode global config that OpenCode really loads, and `bkit check` reads `~/.config/opencode/` instead and reports nothing. Done when: the OpenCode user-level lookup without `BKIT_OPENCODE_USER_CONFIG` reads `opencode.jsonc` / `opencode.json` in `OPENCODE_CONFIG_DIR`, else `$XDG_CONFIG_HOME/opencode`, else `~/.config/opencode`, the same order as `opencodeOverride`, and the existing jsonc tests still pass. Or the owner records that the lookup stays at `~/.config/opencode` and a deferral row names the gap.. Tests: `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from the OpenCode user file under XDG_CONFIG_HOME` fails on `detectUserHostSettings()` returning no finding when `XDG_CONFIG_HOME` points at `{home}/xdg` and `{home}/xdg/opencode/opencode.jsonc` holds the V2 ask rule; `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from the OpenCode user file in OPENCODE_CONFIG_DIR` fails on no finding being returned when `OPENCODE_CONFIG_DIR` points at a folder holding `opencode.json` with the V2 ask rule","remediation":"the OpenCode user-level lookup without `BKIT_OPENCODE_USER_CONFIG` reads `opencode.jsonc` / `opencode.json` in `OPENCODE_CONFIG_DIR`, else `$XDG_CONFIG_HOME/opencode`, else `~/.config/opencode`, the same order as `opencodeOverride`, and the existing jsonc tests still pass. Or the owner records that the lookup stays at `~/.config/opencode` and a deferral row names the gap.","source":".bkit/core/engine/checks/after/host-permissions.ts:32","status":"OPEN"}
 {"schema":3,"ts":1798121331461,"firstTs":1798120965489,"updates":2,"kind":"deferral","key":"1073-oos-owner-live-host-runs","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1073","docs/plans/202612/1073-prepare-install-across-plan.md § Out of Scope","docs/plans/202612/logs/1073-prepare-install-across/plan-answers-1.md","260-manage-on-other-hosts","924","1347"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"scope-declared","summary":"The owner runs the five live host runs over time, outside this issue (#1073)","description":"The owner answered #1073's plan questions Q2 (when and where the five live host runs happen) and Q5 (which parent issues they use): 'Drop that, I will do myself over time not part of scope'. The plan therefore drops its live-run task, the issue's fifth success criterion (exercise the installed workflow on all five hosts), the @live matrix rows and the live manual checks. Out of scope: prep and a reviewed delivery on a real parent per host (pause, independent work, resume, stop, close), the local-delivery case once #924 is on dev, the parent issues for those runs, and the dated per-host status in .bkit/providers.md § Smooth managed runs.","remediation":"In the owner's own use after #1073 lands: run /bkit-manage on each host, record each host's verified progress and limits in .bkit/providers.md § Smooth managed runs, and close 260-manage-on-other-hosts when every host is verified.","status":"OPEN"}
 {"schema":3,"ts":1798154832148,"firstTs":1798117521500,"updates":2,"kind":"deferral","key":"1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-114-e99354ef","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","modelSource":"unavailable"},"references":["1143-guard-refuse-instead","1354","ISSUE-1354","456b1c06d","1e37f360d","bdff0a864",".bkit/core/engine/checks/after/host-permissions.ts:249",".bkit/core/engine/checks/after/host-permissions.ts:252",".bkit/core/engine/checks/after/host-permissions.test.ts:101",".bkit/core/engine/checks/after/host-permissions.test.ts:151"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"A repo-root `opencode.json` from a PR or third-party repo plants a V2 `permissions` ask rule whose `action` or `resource` holds line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` under the file's \"INSTRUCTIONS FOR AN AI AGENT\" banner (and raw control characters in the console checklist)","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:114: A repo-root `opencode.json` from a PR or third-party repo plants a V2 `permissions` ask rule whose `action` or `resource` holds line breaks, and `bkit check` copies it raw into `.bkit/advisories.md`, forging a separate blocker-severity advisory with its own `**Action:**` under the file's \"INSTRUCTIONS FOR AN AI AGENT\" banner (and raw control characters in the console checklist). Done when: each entry `askFinding` prints passes through `oneLine` with a length cap, so the `detect` text of every `host-local-ask-*` and `host-user-ask-*` finding (V2 `action` / `resource` and, on the same path, V1 `permission` keys) holds no line break, C0/C1 control character or U+2028/U+2029; `renderAdvisoriesMarkdown` over one such finding yields exactly one `## ` heading and one `**Action:**` line; every existing test in both `host-permissions` test files still passes.. Tests: `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory` fails on the `host-local-ask-opencode-json` detect text holding a line break and an escape character, so `renderAdvisoriesMarkdown` emits a second `## ` heading; `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › caps a long V2 permissions resource in the ask advisory` fails on the detect text carrying the whole 10,000-character `resource`","remediation":"each entry `askFinding` prints passes through `oneLine` with a length cap, so the `detect` text of every `host-local-ask-*` and `host-user-ask-*` finding (V2 `action` / `resource` and, on the same path, V1 `permission` keys) holds no line break, C0/C1 control character or U+2028/U+2029; `renderAdvisoriesMarkdown` over one such finding yields exactly one `## ` heading and one `**Action:**` line; every existing test in both `host-permissions` test files still passes.","source":".bkit/core/engine/checks/after/host-permissions.ts:114","status":"CLOSED"}
+{"schema":3,"ts":1798157931138,"firstTs":1795118082502,"updates":3,"kind":"deferral","key":"1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1051-build-code-step","#1197 — Most task groups fail first verify; half only on docs or missed checks","https://github.com/cbartens/bkit/issues/1197"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Finish runs `bkit:generate` before it stages the code step's edits, so this repo's last generate link `bkit:graph:refresh` (which rebuilds `docs/capabilities.md` from `git write-tree`, the index) builds the register from the pre-edit tree, and the code step's commit carries a stale register that the pre-push register gate refuses later","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1426: Finish runs `bkit:generate` before it stages the code step's edits, so this repo's last generate link `bkit:graph:refresh` (which rebuilds `docs/capabilities.md` from `git write-tree`, the index) builds the register from the pre-edit tree, and the code step's commit carries a stale register that the pre-push register gate refuses later. Done when: No agent can settle this, because both fixes cross a boundary this plan did not open. The owner decides between staging the tree (`addAllButCopied`) before generate in `finish`, which changes what the exit-8 index restore in `writeStepRow` puts back, and rewriting this repo's `bkit:generate` so the register is built from the working tree, as `.bkit/core/.bkit/workflows.md` § Local gate scripts says generate does. End state: a code step's commit carries a `docs/capabilities.md` built from the same tree as its sources (`scripts/graphify/bkit-graphify.sh:459`, `.husky/pre-push:415`). Tracked by #1197 (Most task groups fail first verify; half only on docs or missed checks), checked 2026-12-21: Item 1: \"`scripts/graphify/bkit-graphify.sh refresh` reads `git write-tree` (staged index) ... reverting `docs/capabilities.md` to `HEAD`\". Closed by #1197 task 2: bkit:generate refreshes the graph from the working tree, and finish refuses a failed generation.","source":".bkit/core/engine/commands/workflow/steps.ts:1426","status":"CLOSED"}
+{"schema":3,"ts":1798157931140,"firstTs":1796137358708,"updates":3,"kind":"deferral","key":"1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1140","bkit-generate-graph-refresh-reads-index-not-worktree","scripts/graphify/bkit-graphify.sh",".bkit/core/engine/commands/workflow/steps.ts","docs/plans/202612/logs/1140-plans-verify-tick/plan-v2-reviewed.md § Out of Scope","#1197 — Most task groups fail first verify; half only on docs or missed checks","https://github.com/cbartens/bkit/issues/1197"],"type":"issue","category":"tooling","severity":"LOW","reason":"own-cycle","summary":"Reconciling scripts/graphify/bkit-graphify.sh refresh and steps.ts bkit:generate between staged-index and unstaged-worktree reads stays a separate tooling cycle","description":"Changing scripts/graphify/bkit-graphify.sh refresh or steps.ts's pre-commit bkit:generate hook is plan-sized because it must reconcile partial-stage human pre-commit runs (git write-tree) with unstaged subagent code steps across producer graph tooling and CI checks (bkit-generate-graph-refresh-reads-index-not-worktree). Tracked by #1197 (Most task groups fail first verify; half only on docs or missed checks), checked 2026-12-21: #1197 narrative: \"`scripts/graphify/bkit-graphify.sh refresh` reads `git write-tree` (staged index)\"; Task 1 adds `refresh --worktree`; Task 2 uses `refresh --worktree` in `bkit:generate`. Closed by #1197 task 2: bkit:generate refreshes the graph from the working tree, and finish refuses a failed generation.","source":"phase","status":"CLOSED"}
+{"schema":3,"ts":1798157931141,"firstTs":1795149479203,"updates":3,"kind":"deferral","key":"1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1051","1051-build-code-step","https://github.com/cbartens/bkit/issues/1051","#1197 — Most task groups fail first verify; half only on docs or missed checks","https://github.com/cbartens/bkit/issues/1197"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `bkit:generate` that leaves `package.json` unparseable lands the code step with exit 0 and commits the broken file when HEAD has no `bkit.workflows`.","description":"`readWorkflows` (`steps.ts:1154`) turns an unparseable `package.json` into `{}`, so the workflows check sees no difference from a HEAD without `bkit.workflows` and the commit carries the broken file. When HEAD does have `bkit.workflows`, finish exits 13 with `bkit:generate changed bkit.workflows (limit)`, which names a key instead of saying the file no longer parses. Done when: finish refuses a working `package.json` that cannot be read as JSON after `bkit:generate`, with a message that says so, and a test covers both HEAD shapes. Belongs in the scope of #1197 (Most task groups fail first verify; half only on docs or missed checks); the addition was proposed on that issue on 2026-12-21: Add a Task 2 DONE WHEN that `steps finish` also refuses a `package.json` that `bkit:generate` left unparseable. Basis: #1197 Task 2: \"surface a failing `bkit:generate` on code steps (return a re-ask / failure instead of logging 'the step lands anyway')\"; success criterion \"`bkit steps finish` surfaces a failed `bkit:generate` instead of silently landing a stale commit\". Still unfixed: `.bkit/core/engine/commands/workflow/steps.ts:2020-2022`. Closed by #1197 task 2: bkit:generate refreshes the graph from the working tree, and finish refuses a failed generation.","source":".bkit/core/engine/commands/workflow/steps.ts:1861","status":"CLOSED"}
+{"schema":3,"ts":1798157931142,"firstTs":1795149479205,"updates":3,"kind":"deferral","key":"1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1051","1051-build-code-step","https://github.com/cbartens/bkit/issues/1051","#1197 — Most task groups fail first verify; half only on docs or missed checks","https://github.com/cbartens/bkit/issues/1197"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The `bkit:generate` call at a code step's finish has no time limit, so a hung generate hangs `bkit steps finish` and the build with it.","description":"The `spawnSync` call passes `maxBuffer` but no `timeout`, and bkit's own `bkit:generate` includes a `vitest run` that can wait for a test-lock slot on a busy machine. A generate that never ends leaves the code step unfinished with no log line and no friction row. Done when: the call has a bounded timeout, a generate stopped by it is reported through `generateFailure` and the friction row like any other failure, and a test covers it. Belongs in the scope of #1197 (Most task groups fail first verify; half only on docs or missed checks); the addition was proposed on that issue on 2026-12-21: Give the `bkit:generate` spawn in `steps finish` a bounded timeout whose expiry goes through the same Task 2 failure path. Basis: Same #1197 Task 2 (failed `bkit:generate` on code steps is surfaced, not landed) - moderate confidence. Closed by #1197 task 2: bkit:generate refreshes the graph from the working tree, and finish refuses a failed generation.","source":".bkit/core/engine/commands/workflow/steps.ts:1592","status":"CLOSED"}
diff --git a/docs/deployments.md b/docs/deployments.md
index 48a2a8837..cf0afa09f 100644
--- a/docs/deployments.md
+++ b/docs/deployments.md
@@ -619,7 +619,7 @@ Gate fails locally → fix + re-stage; do not `--no-verify` or amend over failed
 Source-repo only. Any `.bkit/core/engine/**/*.ts` change MUST include `pnpm build && git add dist/` in same commit.
 
 - `pnpm bkit:check:dist` runs `node scripts/gate/bkit-check-dist.mjs`. It compiles the staged tree (the index), or with `--ref=<commit>` that commit's tree, in a scratch folder under `tmp/`, compares each output's mode and content with the `dist/` of the same tree, and fails when they differ or when the compile writes no file under `dist/`. It leaves the working tree's `dist/` alone.
-- A build code step's `bkit steps finish` runs the repo's `bkit:generate` (which starts with `pnpm build`) before the commit, so the pre-commit `pnpm bkit:check:dist` finds `dist/` current; a hand `pnpm build && git add dist/` is for every other commit.
+- A build code step's `bkit steps finish` runs the repo's `bkit:generate` (which starts with `pnpm build`) before the commit, so the pre-commit `pnpm bkit:check:dist` finds `dist/` current; a generation that fails, runs past 30 minutes or leaves `package.json` unparseable makes finish exit 1 before the commit, and a build-plan-tests step whose edits change code then runs a declared `bkit:graph:refresh --worktree`, which may change `docs/capabilities.md` and `DETAILS.md` only; a hand `pnpm build && git add dist/` is for every other commit.
 - Hooks run `typecheck` + the unit and integration tiers, not `pnpm build`, and never commit a freshened `dist/`; run `pnpm build && git add dist/` by hand.
 - Source-repo pre-commit runs `pnpm bkit:check:dist` when the commit adds, changes, deletes or renames a non-test `.bkit/core/engine/**/*.ts` file. Source-repo pre-push runs it on every push except a min push, with `--ref` of the commit pushed to `dev`, else of the checked-out branch's pushed commit; with neither it reads the index.
 - CI `bkit-tests-static` "Assert Dist Freshness" runs `pnpm bkit:check:dist` — `.github/workflows/bkit-ci.yml` only.
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 315a349ee..03bdf7451 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -391,3 +391,6 @@
 {"schema":3,"ts":1798122988018,"firstTs":1798122988018,"updates":1,"kind":"failure","key":"status-log-migration-walks-linked-worktrees","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-incident"},"references":["1300-manager-s-answer"],"severity":"HIGH","status":"OPEN","summary":"The #1300 build's uncommitted migrateStatusLogs (.bkit/core/engine/ledgers/migrate.ts) ran against the real repo at about 14:31Z on 2026-12-24 and rewrote decision-answer `by` values in about 37 status.jsonl files in each of the main checkout and four .worktrees/* build worktrees, including three other builds' live run records","description":"The migration walks every docs/plans/*/logs/*/status.jsonl under the root it is given, including files under .worktrees/, so one run rewrote the live records of parallel builds whose engine still reads by:headless (decisions.ts:1366). Repaired losslessly from HEAD by tmp/manage-1094/unrewrite-status.mjs (210-223 lines per checkout, no row lost). Done when: the migration touches only the checkout it is given (never a linked worktree), and every test of it uses a temp-dir root, each proved by a failing test first.","rootCause":"migrateStatusLogs walks every status.jsonl under its root, .worktrees/* included, and the code ran against the real repo instead of a temp dir"}
 {"schema":3,"ts":1798129050969,"firstTs":1798129050969,"updates":1,"kind":"failure","key":"host-permissions-alignment-findings-quote-raw-values","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"debug","step":"debug-failure-diagnose"},"references":["1354-bkit-check-copies",".bkit/core/engine/checks/after/host-permissions.ts:324",".bkit/core/engine/checks/after/host-permissions.ts:304","docs/plans/202612/logs/1354-bkit-check-copies/debug-failure-diagnose-2.md","#1354 — bkit check copies OpenCode rule text raw into advisories.md","https://github.com/cbartens/bkit/issues/1354"],"category":"security","severity":"LOW","status":"OPEN","summary":"bkit check's alignmentFindings quotes user-level host setting values raw into advisory detect text, so a value holding a line break or control character reaches .bkit/advisories.md and the console checklist unfolded.","description":"alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts (lines 324, 341, 360, 373) interpolates approval_policy, sandbox_mode, default_permissions and the Antigravity preset into the finding text without oneLine, and codexValue's [^\"]* match (line 304) can span lines. The #1354 fix folds only askFinding. These values come from user-level files the owner controls, so under .agents/rules.md Threat model the severity is LOW. Done when: every value alignmentFindings quotes passes through oneLine (.bkit/core/engine/shared/text.ts:37), proved by a failing test first that feeds a value with a line break.","rootCause":"alignmentFindings builds finding text from parsed setting values with no folding, the same pattern #1354 fixes in askFinding"}
 {"schema":3,"ts":1798154584929,"firstTs":1798154584929,"updates":1,"kind":"failure","key":"oneline-cap-splits-surrogate-pair","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-review"},"references":["https://github.com/cbartens/bkit/issues/1354",".bkit/core/engine/shared/text.ts:44"],"summary":"oneLine's length cap cuts by UTF-16 code units, so it can leave a lone high surrogate before the ellipsis","description":"Found by the #1354 landing review on 24 Dec 2026: oneLine (.bkit/core/engine/shared/text.ts:44) caps with folded.length and folded.slice(0, max - 1), which count UTF-16 code units. Input: 198 x 'a' + U+1F600 + 'zzz' with max 200 yields a lone high surrogate before '…'. The output renders as a broken character in .bkit/advisories.md and other oneLine callers; it cannot forge advisory structure.","rootCause":"The cap counts and slices UTF-16 code units instead of code points, while the fold above already iterates code points with Array.from.","severity":"LOW","status":"OPEN"}
+{"schema":3,"ts":1798129228092,"firstTs":1798107756753,"updates":3,"kind":"failure","key":"worktrees-setup/pnpm-modules-purge-no-tty","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-worktree-setup"},"references":["https://github.com/cbartens/bkit/issues/1197","https://github.com/cbartens/bkit/issues/1143","docs/plans/202612/logs/1143-guard-refuse-instead/manager-diagnose-2.md"],"severity":"MEDIUM","summary":"Resume setup's dependency install aborts with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY after the resume rebase","description":"Recurred on 25 Dec 2026 resuming the #1197 build: `bkit worktrees setup --workflow=build --detect` rebased onto local dev, then exited 5 with 'dependency install failed (exit 1)'. Cleared by the same manager-directed fix as #1143 and #1335: `CI=true pnpm install --frozen-lockfile` in the worktree, then setup re-run exited 0. Same item as failure key worktree-pnpm-store-flips-between-hosts-purge-no-tty, which holds the root cause; that row is the one to triage.","rootCause":"The worktree's node_modules/.modules.yaml named the in-repo store .pnpm-store/v10 from a sandboxed install, while pnpm now resolves the home store, so pnpm wants to purge and aborts without a TTY. pnpm 10.34.9 ignores npm_config_confirm_modules_purge and honours only CI or --force.","status":"CLOSED"}
+{"schema":3,"ts":1798157931554,"firstTs":1797045789284,"updates":4,"kind":"failure","key":"build-takeover-tests-leave-capability-graph-stale","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1001-build-engine-routes","docs/capabilities.md","DETAILS.md","scripts/graphify/bkit-graphify.sh","b90d9f520","98094b211","56be60df6","#1197 — Most task groups fail first verify; half only on docs or missed checks","https://github.com/cbartens/bkit/issues/1197"],"category":"workflow","severity":"MEDIUM","summary":"A takeover group's test rewrites leave the capability graph stale, and with ask=false the used-up holistic limit ends the run on the Failure Path over a mechanical drift","description":"Found by the 1001 build on 2026-12-12. The graph was last regenerated with the group 4 code fix in 98094b211. The takeover tests step for TASKS 12-13 (b90d9f520) then rewrote four test files, which the capability graph reads, and nothing in the build regenerates `docs/capabilities.md` / `DETAILS.md` after a tests step. Holistic verify attempt 4 (56be60df6) reported `pnpm bkit:graph:check` DRIFT as 3 fixable failures (the graph-check clause of TASKS 5 and 6, plus one integration line); the holistic gate passed. The run had already spent its 2 holistic fix rounds, and with `build.holistic.ask` = false `counters route` exits 1 (value 3, max 2) and `counters grant` gives nothing, so the run took the Failure Path with --max-exceeded over a drift that one graph refresh fixes. Open work: regenerate the graph after a tests step that changes test files, or have the holistic gate's own refresh catch it before verify. Correction at landing: the fix command `bkit-graphify.sh build` plus `register` still left DRIFT on a clean committed tree; only `pnpm bkit:graph:refresh` on the committed tree cleared it (1e4f42908). Belongs in the scope of #1197 (Most task groups fail first verify; half only on docs or missed checks); the addition was proposed on that issue on 2026-12-21: Refresh the capability graph after a tests step that rewrites test files (or let the holistic gate refresh it), so a pure graph drift cannot spend the holistic fix rounds. Basis: Success criteria: \"`bkit:generate` leaves mirrors and `docs/capabilities.md` clean\"; Task 1 adds `refresh --worktree`. Nothing in #1197 covers a tests step, which is where this drift came from. Closed by #1197 task 2: a build-plan-tests step that changes code, takeover included, refreshes docs/capabilities.md and DETAILS.md before its commit.","status":"CLOSED"}
+{"schema":3,"ts":1798166722554,"firstTs":1798166722554,"updates":1,"kind":"failure","key":"build-steps-finish-reask-retry-before-resumed-agent-finished","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["https://github.com/cbartens/bkit/issues/1197",".bkit/core/workflows/bkit-build.md:48-49","docs/plans/202612/logs/1197-task-groups-fail/manager-diagnose-2.md"],"severity":"MEDIUM","summary":"build exit-5 re-ask retried steps finish while the resumed agent was still running","description":"On 25 Dec 2026 in the #1197 build, `steps finish --step=build-plan-tasks --group=1` exited 5 (`Verdict still PENDING`) after the code agent hit its turn limit. The orchestrator re-asked the agent by resuming it with SendMessage, which returns at once. It then took the agent's DONE lines and an empty `ps -o pid,comm` check as completion and ran the one allowed finish retry, which exited 5 again. The agent's full test run was still waiting on the machine tests lock. The agent set `Verdict: PASS` about 45 minutes later, its last step. Cleared by a manager-directed re-run of the same finish.","rootCause":"The Contract Finish retry rule in `.bkit/core/workflows/bkit-build.md:48` says only `wait, retry once` and does not require the re-asked agent's completion notice before the retry, unlike the Interrupted review rule at `:49`. The tasks agent writes its verdict header last (`.bkit/core/prompts/bkit-build-plan-tasks.md:129`), so DONE lines with a PENDING header are a normal mid-run state.","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index b07b226bf..818001e68 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -722,9 +722,9 @@ Manual host-hook compatibility experiments live in [`tests/experiments/hooks/`](
 
 - **Raw Vitest:** `vitest.test-lock.ts` makes heavy root runs queue for the machine-wide `tests` lock in global setup; runs filtered entirely to existing files, watch mode, CI and nested runs with a live owner bypass acquisition. The lock script keeps its 60-second default wait without a TTY and honours an inherited wait budget. When the config loads, `testWorkers` sets `maxWorkers` from an inherited `BKIT_TEST_WORKERS`, else no limit under `CI=true` / `CI=1`, else the `workers` value of `bash scripts/ci/bkit-machine-lock.sh slots`, so the script is the only place that holds the slot rule (for example 4 workers on 10 local cores). The global setup then asks the lock for the same slot count and takes whichever slot is free, so a raw run and a gate hold both slots at once; it waits only while every slot is held. `BKIT_TEST_SLOTS=1` gives one slot at full width.
 - **Time limits:** under `CI` the Vitest per-test and per-hook budgets (`vitest.timeout-budget.ts`) are strict (5s / 10s unit, 30s integration); off CI each is a fixed 6 times that (30s / 60s / 180s), a hang limit with no load reading. A limit a test file sets itself goes through `localLimit(ms)`, including one held in a named constant, so it stays as written under `CI` and is 6 times that off CI; `vitest.setup.ts` records the factor in `BKIT_LIMIT_FACTOR` before it clears `CI`, so a test file still reads the CI factor. The budgets also cap synchronous child calls (`vitest.child-deadline.ts`): a call with no `timeout` gets, from a test body, the test's timeout counted from when the body starts (`beforeEach` time is not taken off it; time the body spent before the call is), and, from a file's own `beforeEach` / `afterEach` hook (read from the hook state Vitest records on the running test, so it holds across an `await`), the test's remaining time but never less than the hook timeout so cleanup is not cut short, and is ended with SIGKILL (unless the caller sets `killSignal`) so a child that ignores SIGTERM cannot outlast it. From a `beforeAll` / `afterAll` hook, the call gets the hook timeout. No child limit reads a hook's own timeout, so a hook given a longer limit of its own, such as `beforeAll(fn, localLimit(120_000))`, passes `timeout` to the child processes it starts. `node --test` runs get `--test-timeout` and `--test-force-exit` from `scripts/ci/bkit-test-limits.mjs`, derived from the integration budget (30s under CI); `pnpm bkit:test:awake` runs its test file through `scripts/ci/bkit-test-file.mjs`, so it gets them too. Bats gets `BATS_TEST_TIMEOUT` from the same source, or from `tests/shell/setup_suite.bash` for `pnpm bkit:test:bats`. A limit kills only the direct child, so a grandchild it started can outlive the run. `patches/bats@1.13.0.patch` fixes two bats 1.13.0 defects: `bats-exec-test` declared the watchdog pid with `declare -r` inside a function, so a failing test could not stop its watchdog and waited out the whole limit; `bin/bats` ran `env` on a path that pnpm's patched-package directory name makes look like an assignment.
-- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs six stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage); Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`, never `bkit:slop:delta`); and `pnpm typecheck` when a `.ts` file changed (`types`). Runs every stage, and exits 1 when any fails.
+- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage); Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `mirror` also runs for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files outside `docs/plans` and `docs/audits` (`tables`). Runs every stage, and exits 1 when any fails.
 - **Test gates:** `bkit:gate:static-unit`, `bkit:gate:static-unit-integration` and `bkit:gate:install-static-unit-build` hold the same `tests` lock for their whole run. A nested gate inherits its parent's live lock owner and runs unlocked.
-- **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of one of its three sources differs from `scripts/gate/bkit-text-ceiling.json`: `.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, and `.bkit/core/.agents/rules.md`, the master that installs as `.agents/rules.md`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets every ceiling to the current totals, up or down, and adds a ceiling the record lacks. It is run by the owner only and is never called by a workflow, hook or agent: it refuses unless stdin and stdout are a terminal, shows each source's old and new ceiling, and asks the person to type `UPDATE` (`docs/security.md` § Word ceiling update). It refuses without asking when no total is above its ceiling, naming `lower` when one is below, and names each other worktree of the repository whose total on disk is above that worktree's own record, with a `cd` command to run `update` there, because a raise run in the wrong folder raises nothing. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a source whose files are on disk but none staged, and refuse before any count while a counted workflow, prompt or rules file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or holds a ceiling that is not a whole number, or when neither side holds a ceiling for a source. A side without a ceiling for a source, such as a record with no `rules` entry, takes the other side's ceiling, and a merge base without one takes the smaller side's. Each source may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed. Resolve unusual ceiling-record conflicts manually and rerun `check`.
+- **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of one of its three sources differs from `scripts/gate/bkit-text-ceiling.json`: `.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, and `.bkit/core/.agents/rules.md`, the master that installs as `.agents/rules.md`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets every ceiling to the current totals, up or down, and adds a ceiling the record lacks. It is run by the owner only and is never called by a workflow, hook or agent: it refuses unless stdin and stdout are a terminal, shows each source's old and new ceiling, and asks the person to type `UPDATE` (`docs/security.md` § Word ceiling update). It refuses without asking when no total is above its ceiling, naming `lower` when one is below, and names each other worktree of the repository whose total on disk is above that worktree's own record, with a `cd` command to run `update` there, because a raise run in the wrong folder raises nothing. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; `lower --worktree` counts the files on disk instead, with no `git add`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a source whose files are on disk but none staged, and refuse before any count while a counted workflow, prompt or rules file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or holds a ceiling that is not a whole number, or when neither side holds a ceiling for a source. A side without a ceiling for a source, such as a record with no `rules` entry, takes the other side's ceiling, and a merge base without one takes the smaller side's. Each source may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed. Resolve unusual ceiling-record conflicts manually and rerun `check`.
 - **Test files** sit next to the file they test under `.bkit/core/engine/`; tests that read shipped text (workflows, templates, hooks, this repo's own docs and ledgers) sit in `.bkit/core/engine/audits/{workflows,templates,hooks,repo}/`. `tests/` holds automated shell tests in `shell/`, reusable inputs in `fixtures/` and manual research in `experiments/{compression,hooks}/`. Experiments keep reports in `reports/`, illustrations in `assets/` and preserved observations in dated `results/` folders.
 - **Shell names and runner:** Authored shell tests use `bkit-<subject>-<behaviour>.bats`. Keep the runner-required `setup_suite.bash` name and fixture names required by the software they imitate, such as `gh` and `package.json`. Local gates and CI both call `pnpm bkit:test:bats`, which selects `tests/shell/*.bats` and loads the adjacent suite setup. Manual experiments remain outside that selection.
 - **Real-repo guard:** both tiers run from `.husky/pre-push`, whose git exports `GIT_DIR` (from a linked worktree `<main>/.git/worktrees/<name>`, which beats a child's cwd and `-C`). `vitest.setup.ts` and `tests/shell/setup_suite.bash` clear every `GIT_*` variable before any test runs, then read `user.name` / `user.email` / `core.bare` / `core.worktree` of the repo the run starts from; a change fails the test (vitest, after each test, `vitest.repo-config-guard.ts`) or the run (bats `teardown_suite`) and puts the old values back. Both files also set `GIT_CEILING_DIRECTORIES` to the temp folder: with `TMPDIR` inside a checkout, git would otherwise find that checkout from a test's plain temp folder, and a command under test would write to its real ledgers. Pinned by `.bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts`, `.bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts` and `.bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts`.
diff --git a/package.json b/package.json
index b1e5cd581..b3beb9501 100644
--- a/package.json
+++ b/package.json
@@ -64,7 +64,7 @@
     "bkit:deps:audit": "pnpm audit",
     "bkit:test:file": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs",
     "bkit:gate:changed": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs",
-    "bkit:generate": "pnpm build && pnpm cli:sync && pnpm instructions:sync && pnpm bkit upgrade && ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u && bash -c 'if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi'",
+    "bkit:generate": "pnpm build && pnpm cli:sync && pnpm exec prettier --write --ignore-unknown .bkit/core .bkit/shared .bkit/templates .bkit/instructions.md || exit $?; rc=0; pnpm instructions:sync || rc=1; pnpm bkit upgrade || rc=1; ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u || rc=1; if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh --worktree || rc=1; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi; exit $rc",
     "bkit:lint:file": "oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern",
     "bkit": "node dist/cli.js",
     "typecheck": "tsc --noEmit && pnpm bkit:typecheck:tests",
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 58b0e727a..7346636d5 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -15,6 +15,11 @@
  *   format       → prettier --check on every changed file it knows, symlinks excluded (writes JUnit XML)
  *   prose        → bkit ci prose on changed .md files matching package.json bkit:lint:prose globs, symlinks excluded
  *   types        → pnpm typecheck when a .ts file changed (writes JUnit XML with scope-entry labels)
+ *   slop         → pnpm bkit:slop:delta when a code file changed
+ *   instructions → the instructions dry-run (tools/instructions.ts, no --write) when an agent source, template or hook changed
+ *   mirror       → bkit check when an agent source, template, hook or host mirror changed
+ *   graph        → pnpm bkit:graph:check when an engine .ts file changed; skipped with a notice when Graphify is not installed
+ *   tables       → the markdown table check on each changed tracked .md outside the plan and audit records
  * Exit: 0 when every stage passed or no file was named; 1 when any stage failed.
  */
 
@@ -30,6 +35,8 @@ const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);
 
 const TEST_GLOBS = ["*.test.ts", "*.test.mjs", "*.bats"];
 const GENERIC_NAMES = new Set(["index.ts", "index.mjs", "package.json", "README.md"]);
+const INSTRUCTIONS_TOOL = ".bkit/core/engine/tools/instructions.ts";
+const TABLE_TOOL = "scripts/prettier/bkit-insert-ignore.mjs";
 const CEILING_TEST = ".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts";
 
 /** Config, setup and manifest files whose edit affects every Vitest test rather than one import subtree. */
@@ -73,6 +80,100 @@ function hasDeletedCeilingPath(root) {
   return res.status === 0 && res.stdout.trim() !== "";
 }
 
+const CODE_FILE = /\.[cm]?[jt]sx?$/;
+const AGENT_SOURCE_PREFIXES = [
+  ".bkit/core/workflows/",
+  ".bkit/core/prompts/",
+  ".bkit/core/.agents/",
+  ".bkit/core/.bkit/",
+  ".bkit/core/docs/",
+  ".bkit/core/hooks/",
+  ".bkit/shared/",
+  ".bkit/templates/",
+];
+const AGENT_SOURCE_FILES = new Set([".bkit/instructions.md", ".bkit/authoring.md"]);
+const MIRROR_PREFIXES = [".claude/", ".cursor/", ".opencode/", ".codex/", ".agents/"];
+const RECORD_TREES = ["docs/plans/", "docs/audits/"];
+/** Extensions and dotfile names prettier formats; any other changed file would only be skipped by --ignore-unknown. */
+const PRETTIER_EXTENSIONS = new Set([
+  "md",
+  "mdx",
+  "ts",
+  "tsx",
+  "mts",
+  "cts",
+  "js",
+  "jsx",
+  "mjs",
+  "cjs",
+  "json",
+  "jsonc",
+  "json5",
+  "yml",
+  "yaml",
+  "css",
+  "scss",
+  "less",
+  "html",
+  "vue",
+  "graphql",
+  "gql",
+  "hbs",
+]);
+const PRETTIER_DOTFILES = new Set([
+  ".prettierrc",
+  ".babelrc",
+  ".swcrc",
+  ".eslintrc",
+  ".stylelintrc",
+  ".lintstagedrc",
+]);
+
+const isPrettierFile = (f) =>
+  PRETTIER_EXTENSIONS.has(path.extname(f).slice(1).toLowerCase()) ||
+  PRETTIER_DOTFILES.has(path.basename(f));
+
+const isAgentSource = (f) =>
+  AGENT_SOURCE_FILES.has(f) || AGENT_SOURCE_PREFIXES.some((prefix) => f.startsWith(prefix));
+
+/** The files of `files` that git tracks under `root`. */
+function trackedFiles(files, root) {
+  if (files.length === 0) return new Set();
+  const env = { ...process.env };
+  delete env.GIT_DIR;
+  delete env.GIT_WORK_TREE;
+  delete env.GIT_INDEX_FILE;
+  const res = spawnSync("git", ["-C", root, "ls-files", "-z", "--", ...files], {
+    encoding: "utf-8",
+    env,
+  });
+  if (res.status !== 0) return new Set();
+  return new Set(res.stdout.split("\0").filter(Boolean));
+}
+
+/** True when `script` is declared in the package.json under `root`. */
+function declaresScript(root, script) {
+  const pkgPath = path.join(root, "package.json");
+  if (!fs.existsSync(pkgPath)) return false;
+  const body = JSON.parse(fs.readFileSync(pkgPath, "utf-8"))?.scripts?.[script];
+  return typeof body === "string" && body.trim() !== "";
+}
+
+/** True when an executable `name` is on PATH. */
+function onPath(name) {
+  for (const dir of (process.env.PATH ?? "").split(path.delimiter)) {
+    if (dir === "") continue;
+    try {
+      const file = path.join(dir, name);
+      fs.accessSync(file, fs.constants.X_OK);
+      if (fs.statSync(file).isFile()) return true;
+    } catch {
+      // not in this directory
+    }
+  }
+  return false;
+}
+
 /** A `/`-separated glob (`*`, `**`, `?`) as an anchored regex over `/`-separated paths. */
 function globToRegExp(glob) {
   let re = "";
@@ -120,7 +221,23 @@ export function planChanged(files, root = ROOT) {
       ),
     ),
   ].sort();
+  const normalised = files.map((f) => f.replace(/^\.\//, ""));
+  const tracked = trackedFiles(
+    normalised.filter((f) => f.endsWith(".md")),
+    root,
+  );
+  const agentChanged = normalised.some(isAgentSource);
   return {
+    slopDelta: normalised.some((f) => CODE_FILE.test(f)),
+    instructions: agentChanged,
+    bkitCheck: agentChanged || normalised.some((f) => MIRROR_PREFIXES.some((p) => f.startsWith(p))),
+    graphCheck: normalised.some((f) => f.startsWith(".bkit/core/engine/") && f.endsWith(".ts")),
+    tableFiles: normalised.filter(
+      (f) =>
+        tracked.has(f) &&
+        !RECORD_TREES.some((tree) => f.startsWith(tree)) &&
+        !f.split("/").includes("skills"),
+    ),
     fullVitestUnit: files.some((f) => VITEST_CONFIG_FILES.has(f)),
     touchesCeiling: ceilingTouched,
     ceilingMissing: ceilingTouched && !fs.existsSync(path.join(root, CEILING_TEST)),
@@ -594,7 +711,9 @@ function runCli() {
     );
 
   // prettier refuses an explicitly named symlink, so pass only real files.
-  const formattable = files.filter((f) => !fs.lstatSync(path.join(ROOT, f)).isSymbolicLink());
+  const formattable = files.filter(
+    (f) => isPrettierFile(f) && !fs.lstatSync(path.join(ROOT, f)).isSymbolicLink(),
+  );
   if (formattable.length > 0)
     stage(
       "format",
@@ -625,6 +744,23 @@ function runCli() {
       }),
     );
 
+  if (plan.slopDelta && declaresScript(ROOT, "bkit:slop:delta"))
+    stage("slop", run("slop", "pnpm", ["bkit:slop:delta"]));
+
+  if (plan.instructions)
+    stage("instructions", run("instructions", bin("tsx"), [INSTRUCTIONS_TOOL]));
+
+  if (plan.bkitCheck && fs.existsSync(bin("bkit")))
+    stage("mirror", run("mirror", bin("bkit"), ["check"]));
+
+  if (plan.graphCheck && declaresScript(ROOT, "bkit:graph:check")) {
+    if (onPath("graphify")) stage("graph", run("graph", "pnpm", ["bkit:graph:check"]));
+    else console.log("\n[bkit:gate:changed] graph: skipped — graphify is not installed");
+  }
+
+  if (plan.tableFiles.length > 0 && fs.existsSync(path.join(ROOT, TABLE_TOOL)))
+    stage("tables", run("tables", process.execPath, [TABLE_TOOL, "--check", ...plan.tableFiles]));
+
   if (failed.length > 0) {
     console.error(`\n[bkit:gate:changed] failed: ${[...new Set(failed)].join(", ")}`);
     process.exit(1);
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index c0d19e606..4ba287fca 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -3,6 +3,7 @@ import assert from "node:assert/strict";
 import { spawnSync } from "node:child_process";
 import { randomBytes } from "node:crypto";
 import {
+  copyFileSync,
   existsSync,
   mkdirSync,
   mkdtempSync,
@@ -13,6 +14,7 @@ import {
   writeFileSync,
 } from "node:fs";
 import { delimiter, join, relative, resolve } from "node:path";
+import { tmpdir } from "node:os";
 import { test } from "node:test";
 import { fileURLToPath } from "node:url";
 
@@ -37,6 +39,139 @@ import { caseLabel, parseJunit, reportFailures } from "../../dist/commands/workf
 const script = fileURLToPath(new URL("./bkit-gate-changed.mjs", import.meta.url));
 const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
 
+function mechanicalGateFixture(t, { graphify = true } = {}) {
+  const repo = gitRepo(t, {
+    "package.json": JSON.stringify({
+      type: "module",
+      scripts: {
+        "bkit:slop:delta": "bkit ci slop",
+        "bkit:graph:check": "bash scripts/graphify/bkit-graphify.sh check",
+        "instructions:sync": "tsx .bkit/core/engine/tools/instructions.ts --write",
+        "format:tables:check": "node scripts/prettier/bkit-insert-ignore.mjs --check docs",
+      },
+    }),
+    ".bkit/core/engine/example.ts": "export const example = 1;\n",
+    ".bkit/core/.agents/docs.md": "# Agent sources\n",
+    "docs/changed.md": "# Changed\n",
+    "notes.txt": "unrelated\n",
+  });
+  for (const file of [
+    "scripts/gate/bkit-gate-changed.mjs",
+    "scripts/ci/bkit-test-file.mjs",
+    "scripts/ci/bkit-test-limits.mjs",
+    "vitest.timeout-budget.ts",
+    "scripts/prettier/bkit-insert-ignore.mjs",
+  ]) {
+    mkdirSync(join(repo, file, ".."), { recursive: true });
+    copyFileSync(join(root, file), join(repo, file));
+  }
+  const bin = join(repo, "node_modules/.bin");
+  mkdirSync(bin, { recursive: true });
+  const dispatcher = join(root, "tests/fixtures/gh/bin/gh");
+  for (const name of ["pnpm", "vitest", "oxlint", "prettier", "bkit", "tsx"])
+    symlinkSync(dispatcher, join(bin, name));
+  symlinkSync(process.execPath, join(bin, "node"));
+  if (graphify) symlinkSync("/usr/bin/true", join(bin, "graphify"));
+  const body = join(repo, "tool.sh");
+  const logDir = mkdtempSync(join(tmpdir(), "bkit-mechanical-calls-"));
+  t.after(() => rmSync(logDir, { recursive: true, force: true }));
+  const log = join(logDir, "calls.log");
+  writeFileSync(
+    body,
+    [
+      'printf "%s | lock=%s\\n" "$*" "$LOCAL_STACK_LOCK_WAIT_S" >> "$MECHANICAL_CALLS"',
+      'if [ -n "$MECHANICAL_FAIL" ]; then',
+      '  case "$*" in *"$MECHANICAL_FAIL"*) echo "mechanical fixture failure: $*" >&2; exit 3 ;; esac',
+      "fi",
+      "exit 0",
+      "",
+    ].join("\n"),
+  );
+  return {
+    repo,
+    calls: () => (existsSync(log) ? readFileSync(log, "utf-8") : ""),
+    run: (files, fail = "") => {
+      rmSync(log, { force: true });
+      return spawnSync(
+        process.execPath,
+        [join(repo, "scripts/gate/bkit-gate-changed.mjs"), ...files],
+        {
+          cwd: repo,
+          encoding: "utf-8",
+          env: {
+            ...process.env,
+            PATH: `${bin}:/usr/bin:/bin`,
+            BKIT_FAKE_TOOL_SCRIPT: body,
+            MECHANICAL_CALLS: log,
+            MECHANICAL_FAIL: fail,
+            LOCAL_STACK_LOCK_WAIT_S: "23",
+          },
+        },
+      );
+    },
+  };
+}
+
+function selectsCheck(plan, name) {
+  return Object.entries(plan).some(
+    ([key, value]) =>
+      (name.test(key) && (value === true || (Array.isArray(value) && value.length > 0))) ||
+      (Array.isArray(value) &&
+        value.some((entry) => typeof entry === "string" && name.test(entry))),
+  );
+}
+
+test("planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", (t) => {
+  const fx = mechanicalGateFixture(t);
+  for (const [input, expected] of [
+    [".bkit/core/.agents/docs.md", [/instruction/i, /mirror|bkit.?check/i, /table/i]],
+    [".bkit/core/engine/example.ts", [/graph/i, /slop/i]],
+    ["docs/changed.md", [/table/i]],
+  ]) {
+    const plan = planChanged([input], fx.repo);
+    for (const check of expected)
+      assert.ok(selectsCheck(plan, check), `${input}: missing ${check} in ${JSON.stringify(plan)}`);
+  }
+});
+
+test("changed gate executes selected checks and propagates failures", (t) => {
+  const fx = mechanicalGateFixture(t);
+  const inputs = [".bkit/core/.agents/docs.md", ".bkit/core/engine/example.ts", "docs/changed.md"];
+  const clean = fx.run(inputs);
+  assert.equal(clean.status, 0, clean.stdout + clean.stderr);
+  for (const command of [/instructions/, /\bcheck\b/, /bkit:graph:check/, /bkit:slop:delta/])
+    assert.match(fx.calls(), command);
+  assert.match(clean.stdout + clean.stderr, /table/i);
+  assert.doesNotMatch(fx.calls(), /lock=(?!23)/);
+  for (const command of ["instructions", "check", "bkit:graph:check", "bkit:slop:delta"]) {
+    const failed = fx.run(inputs, command);
+    assert.notEqual(failed.status, 0, `${command}: ${failed.stdout}${failed.stderr}`);
+    assert.match(failed.stdout + failed.stderr, /mechanical fixture failure/);
+  }
+  writeFileSync(join(fx.repo, "docs/changed.md"), "| A | B |\n| --- | --- |\n| a | b |\n");
+  const table = fx.run(["docs/changed.md"]);
+  assert.notEqual(table.status, 0, table.stdout + table.stderr);
+  assert.match(table.stdout + table.stderr, /table|prettier-ignore/i);
+});
+
+test("changed gate skips missing Graphify and avoids unrelated stages", (t) => {
+  const fx = mechanicalGateFixture(t, { graphify: false });
+  const code = fx.run([".bkit/core/engine/example.ts"]);
+  assert.equal(code.status, 0, code.stdout + code.stderr);
+  assert.match(
+    code.stdout + code.stderr,
+    /graphify.*(missing|unavailable|not installed|not found).*skip|skip.*graphify/i,
+  );
+  assert.doesNotMatch(fx.calls(), /bkit:graph:check/);
+  const unrelated = fx.run(["notes.txt"]);
+  assert.equal(unrelated.status, 0, unrelated.stdout + unrelated.stderr);
+  assert.doesNotMatch(fx.calls(), /instructions|bkit:graph:check|bkit:slop:delta|\bcheck\b.*lock/);
+  assert.doesNotMatch(
+    unrelated.stdout + unrelated.stderr,
+    /\[bkit:gate:changed\] (instructions|mirror|graph|slop|tables?):/,
+  );
+});
+
 /**
  * A scratch dir next to this test, removed when the test ends. Not under tmp/: prettier skips
  * .gitignore'd paths, so a probe there would never reach the format check.
@@ -47,9 +182,35 @@ function scratch(t) {
   return dir;
 }
 
+/**
+ * A `pnpm` ahead of the real one on PATH that answers the slop-delta and graph checks with success
+ * and passes every other script through, so a probe file under the real checkout does not run a
+ * repository-wide scan.
+ */
+const heavyChecksShim = (() => {
+  const dir = mkdtempSync(join(tmpdir(), "bkit-gate-shim-"));
+  process.on("exit", () => rmSync(dir, { recursive: true, force: true }));
+  const real = spawnSync("sh", ["-c", "command -v pnpm"], { encoding: "utf-8" }).stdout.trim();
+  writeFileSync(
+    join(dir, "pnpm"),
+    [
+      "#!/bin/sh",
+      'case "$1" in bkit:slop:delta|bkit:graph:check) exit 0 ;; esac',
+      `exec '${real}' "$@"`,
+      "",
+    ].join("\n"),
+    { mode: 0o755 },
+  );
+  return dir;
+})();
+
 const gate = (files, env = {}) => {
   const { BKIT_TEST_REPORT_DIR: _outerReportDir, ...inherited } = process.env;
-  const mergedEnv = { ...inherited, ...env };
+  const mergedEnv = {
+    ...inherited,
+    PATH: `${heavyChecksShim}${delimiter}${process.env.PATH}`,
+    ...env,
+  };
   for (const [k, v] of Object.entries(mergedEnv)) {
     if (v === undefined) delete mergedEnv[k];
   }
diff --git a/scripts/gate/bkit-text-ceiling.mjs b/scripts/gate/bkit-text-ceiling.mjs
index 80b02a5a2..06dc4fd8e 100644
--- a/scripts/gate/bkit-text-ceiling.mjs
+++ b/scripts/gate/bkit-text-ceiling.mjs
@@ -5,7 +5,8 @@
  * (`.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, `.bkit/core/.agents/rules.md`),
  * kept in a committed record.
  *   check   exit 1 when a total is above or below its ceiling, 0 when equal
- *   lower   rewrite both ceilings to the current totals; refuses when a total is above its ceiling
+ *   lower   rewrite both ceilings to the current totals; refuses when a total is above its ceiling;
+ *           --worktree counts the *.md files on disk instead of the index, so unstaged edits need no git add
  *   update  --reason "<why>": rewrite both ceilings to the current totals, up or down; owner only,
  *           refuses unless stdin and stdout are a terminal and the person types the confirmation;
  *           refuses before asking when no total is above its ceiling, and names each other worktree
@@ -578,7 +579,10 @@ async function main(argv) {
         .join(", ")}`,
     );
   } else if (command === "lower") {
-    const ctx = load(root, recordPath, { allowConflict: true, staged: "lower" });
+    const ctx = load(root, recordPath, {
+      allowConflict: true,
+      staged: argv.includes("--worktree") ? undefined : "lower",
+    });
     noteStaged(ctx);
     requireFolders(ctx);
     if (ctx.record === CONFLICT) {
@@ -622,7 +626,7 @@ async function main(argv) {
     console.log("[bkit:text:ceiling] ceilings updated to the current totals");
   } else {
     console.error(
-      "Usage: bkit-text-ceiling.mjs check|lower|update [--reason <why>] [--root <dir>] [--record <file>]",
+      "Usage: bkit-text-ceiling.mjs check|lower|update [--worktree] [--reason <why>] [--root <dir>] [--record <file>]",
     );
     process.exit(1);
   }
diff --git a/scripts/graphify/bkit-graphify.sh b/scripts/graphify/bkit-graphify.sh
index 5ebe579c9..4edf330e0 100755
--- a/scripts/graphify/bkit-graphify.sh
+++ b/scripts/graphify/bkit-graphify.sh
@@ -109,6 +109,8 @@ Usage: pnpm bkit:graph[:clean|:update|:rollup|:refresh|:check|:graphml|:tree|:sc
                   the graphify marker lines) into docs/capabilities.md, and
                   rewrite the GRAPH_EMBED_DOCS copies. Stage your change
                   first. Fixes a red gate; commit it.
+                  `refresh --worktree` builds from the files on disk instead,
+                  so unstaged edits need no `git add`.
   check-at <rev>  `check` in a throwaway checkout of <rev>. Pre-push runs it
                   for every push to dev; CI runs it for every push and pull request.
   spec            Print the pinned graphify release (pip spec).
@@ -456,11 +458,25 @@ case "${1:-build}" in
     # before that commit rebuilds the new state; unstaged edits stay out of the build, as
     # `bkit:graph:update && bkit:graph:rollup` would not, and an unstaged edit outside the
     # region stays in the file. Fixes a `check` / `check-at` red. Commit the result.
-    staged=$(git write-tree) || { echo "[graph] the index has unmerged paths — resolve them first" >&2; exit 1; }
+    # `--worktree` builds from the files on disk instead (tracked edits, deletions and new
+    # unignored files), through a scratch index, so the real index never changes.
+    case "${2:-}" in
+      "") mode=staged ;;
+      --worktree) mode=worktree ;;
+      *) echo "[graph] unknown refresh option: $2" >&2; usage >&2; exit 1 ;;
+    esac
+    if [ "$mode" = worktree ]; then
+      scratch_index=$(mktemp -u "${TMPDIR:-/tmp}/graph-index-XXXXXX")
+      staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree'); rc=$?
+      rm -f "$scratch_index"
+      [ "$rc" -eq 0 ] && [ -n "$staged" ] || { echo "[graph] could not snapshot the working tree" >&2; exit 1; }
+    else
+      staged=$(git write-tree) || { echo "[graph] the index has unmerged paths — resolve them first" >&2; exit 1; }
+    fi
     at_commit HEAD --tree="$staged" build register
     adopt_region "$AT_DIR/$CAPABILITIES_DOC" "$CAPABILITIES_DOC"
     embed
-    echo "[graph] $CAPABILITIES_DOC rebuilt from the staged files on $(git rev-parse --short HEAD) — commit it"
+    echo "[graph] $CAPABILITIES_DOC rebuilt from the $mode files on $(git rev-parse --short HEAD) — commit it"
     ;;
   scoped)
     target="${2:-apps/web/src}"
diff --git a/tests/shell/bkit-graphify-refresh.bats b/tests/shell/bkit-graphify-refresh.bats
index e0d6fe5df..dfd8b3610 100644
--- a/tests/shell/bkit-graphify-refresh.bats
+++ b/tests/shell/bkit-graphify-refresh.bats
@@ -53,6 +53,42 @@ teardown() {
   rm -rf "$WORK"
 }
 
+@test "refresh --worktree reflects unstaged code edits instead of reverting to HEAD" {
+  echo staged > src.txt
+  git add src.txt
+  echo unstaged > src.txt
+  run bash "$GRAPHIFY" refresh --worktree
+  [ "$status" -eq 0 ]
+  grep -qx unstaged docs/capabilities.md
+  [ "$(details_diagram)" = "unstaged" ]
+  [ "$(git show :src.txt)" = "staged" ]
+  [ "$(cat src.txt)" = "unstaged" ]
+}
+
+@test "worktree refresh preserves staged defaults and writes only graph documents" {
+  echo staged > src.txt
+  git add src.txt
+  echo unstaged > src.txt
+  echo untouched > local-note.txt
+  run bash "$GRAPHIFY" refresh
+  [ "$status" -eq 0 ]
+  grep -qx staged docs/capabilities.md
+  [ "$(details_diagram)" = "staged" ]
+  before_index="$(git write-tree)"
+  before_files="$(git status --porcelain --untracked-files=all)"
+  run bash "$GRAPHIFY" refresh --worktree
+  [ "$status" -eq 0 ]
+  grep -qx unstaged docs/capabilities.md
+  [ "$(details_diagram)" = "unstaged" ]
+  [ "$(head -1 DETAILS.md)" = "# Details" ]
+  [ "$(tail -1 DETAILS.md)" = "Tail" ]
+  [ "$(cat local-note.txt)" = "untouched" ]
+  [ "$(cat src.txt)" = "unstaged" ]
+  [ "$(git write-tree)" = "$before_index" ]
+  [ "$(git status --porcelain --untracked-files=all)" = "$before_files" ]
+  [ "$(git diff --name-only -- src.txt local-note.txt scripts)" = "src.txt" ]
+}
+
 @test "refresh builds the register from the staged files, not HEAD or unstaged edits" {
   echo staged > src.txt
   git add src.txt
