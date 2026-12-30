diff --git a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
index a8614a827..2f8913f10 100644
--- a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
+++ b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
@@ -342,15 +342,9 @@ const ADOPTED: Record<string, Entry> = {
     edits: [
       {
         kind: "bkit-only",
-        what: "staged engine files are linted, and staged hook sources are only checked, so their rendered mirrors cannot drift",
-        fill: '  "!(docs/',
-        with: '  ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],\n  ".bkit/core/hooks/*.js": "prettier --check",\n  "!(docs/',
-      },
-      {
-        kind: "bkit-only",
-        what: "the catch-all leaves both out, so each staged file matches exactly one entry",
+        what: "the catch-all leaves hook sources out: the staged check of bkit:gate:format only checks them, so their rendered mirrors cannot drift",
         fill: '"!(docs/{plans,audits}/**/*.md)"',
-        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)"',
+        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/hooks/*.js|.bkit/core/.opencode/plugin/*.js|.bkit/core/.agents/plugins/bkit/hooks/*.cjs)"',
       },
     ],
   },
diff --git a/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
index 5bd46a185..06c246984 100644
--- a/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
+++ b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
@@ -1,8 +1,9 @@
 // audits/repo/lint-staged.integration.test.ts — what the commit hook does with staged files here.
 //
-// `bkit:gate:format` runs lint-staged with `.lintstagedrc.json`. Each case runs the repo's own
-// lint-staged with that config in a scratch git repo, never in this clone: no package manager
-// installs there and it has no node_modules, so the tools resolve from the repo's .bin on PATH.
+// `bkit:gate:format` runs `scripts/gate/bkit-check-staged.mjs`, then lint-staged with
+// `.lintstagedrc.json`. Each case runs that package script, as this repo declares it, in a scratch
+// git repo, never in this clone: no package manager installs there and it has no node_modules, so
+// the tools resolve from the repo's .bin on PATH.
 
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
@@ -18,8 +19,11 @@ const bin = path.join(repo, "node_modules", ".bin");
 const CLEAN_TEST = 'it("asserts", () => {\n  expect(1).toBe(1);\n});\n';
 // Formatted as prettier wants it, so only the lint rule `vitest/expect-expect` can refuse it.
 const LINT_ERROR_TEST = 'it("asserts nothing", () => {});\n';
+const BADLY_FORMATTED_JS = "const   a  =   { b:1,\n c:2 }\n";
 
 let scratch: string;
+/** Holds the stand-in tools of one case, outside the scratch repo. */
+let stubs: string;
 
 /**
  * A hook passes `GIT_*` variables on; with them, git would act on this clone. `pnpm -s` passes
@@ -31,15 +35,33 @@ function env(): NodeJS.ProcessEnv {
       ([key]) => !key.startsWith("GIT_") && key !== "npm_config_reporter",
     ),
   );
-  return { ...clean, PATH: `${bin}${path.delimiter}${process.env.PATH ?? ""}` };
+  const dirs = [stubs, bin, process.env.PATH ?? ""];
+  return { ...clean, PATH: dirs.join(path.delimiter) };
+}
+
+function runGit(...args: string[]): { status: number | null; stdout: string; output: string } {
+  const run = spawnSync("git", args, {
+    cwd: scratch,
+    encoding: "utf-8",
+    timeout: 90_000,
+    env: env(),
+  });
+  return { status: run.status, stdout: run.stdout, output: `${run.stdout}\n${run.stderr}` };
 }
 
 function git(...args: string[]): string {
-  const run = spawnSync("git", args, { cwd: scratch, encoding: "utf-8", env: env() });
-  expect(run.status, `git ${args.join(" ")}\n${run.stderr}`).toBe(0);
+  const run = runGit(...args);
+  expect(run.status, `git ${args.join(" ")}\n${run.output}`).toBe(0);
   return run.stdout;
 }
 
+/** The file names a `git diff --name-only` prints. */
+function names(...args: string[]): string[] {
+  return git("diff", "--name-only", ...args)
+    .split("\n")
+    .filter(Boolean);
+}
+
 function write(rel: string, content: string): void {
   const abs = path.join(scratch, rel);
   fs.mkdirSync(path.dirname(abs), { recursive: true });
@@ -50,13 +72,20 @@ function read(rel: string): string {
   return fs.readFileSync(path.join(scratch, rel), "utf-8");
 }
 
+/** What the check left in the scratch repo's `tmp/`, where it makes its private copy. */
+function leftovers(): string[] {
+  const tmp = path.join(scratch, "tmp");
+  return fs.existsSync(tmp) ? fs.readdirSync(tmp) : [];
+}
+
 function commitAll(message: string): void {
   git("add", "-A");
   git("commit", "-q", "-m", message);
 }
 
-function lintStaged(): { status: number | null; output: string } {
-  const run = spawnSync(path.join(bin, "lint-staged"), ["--verbose"], {
+/** Runs what the commit hook runs: the repo's own `bkit:gate:format`. */
+function gate(): { status: number | null; output: string } {
+  const run = spawnSync("pnpm", ["bkit:gate:format"], {
     cwd: scratch,
     encoding: "utf-8",
     timeout: 90_000,
@@ -67,6 +96,7 @@ function lintStaged(): { status: number | null; output: string } {
 
 beforeEach(() => {
   scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lint-staged-")));
+  stubs = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lint-stubs-")));
   const { packageManager, scripts } = JSON.parse(
     fs.readFileSync(path.join(repo, "package.json"), "utf-8"),
   ) as { packageManager: string; scripts: Record<string, string> };
@@ -74,25 +104,47 @@ beforeEach(() => {
   // tries to download it, which test workers refuse.
   write(
     "package.json",
-    `${JSON.stringify({ name: "c", private: true, packageManager, scripts: { "bkit:lint:file": scripts["bkit:lint:file"] } })}\n`,
+    `${JSON.stringify({
+      name: "c",
+      private: true,
+      packageManager,
+      scripts: {
+        "bkit:gate:format": scripts["bkit:gate:format"],
+        "bkit:lint:file": scripts["bkit:lint:file"],
+      },
+    })}\n`,
   );
-  for (const rel of [".lintstagedrc.json", ".oxlintrc.json", ".prettierrc.json"]) {
+  // `.gitignore` lists `tmp/`, and oxlint skips what it lists, as in this clone.
+  for (const rel of [
+    ".gitignore",
+    ".lintstagedrc.json",
+    ".oxlintrc.json",
+    ".prettierrc.json",
+    "scripts/ci/bkit-test-awake.mjs",
+    "scripts/gate/bkit-check-staged.mjs",
+  ]) {
+    fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: true });
     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
   }
   // The repo's tsconfig names type packages that need node_modules.
   write(
     "tsconfig.test.json",
-    `${JSON.stringify({ compilerOptions: { noEmit: true }, include: [".bkit/core/engine/**/*.ts"] })}\n`,
+    `${JSON.stringify({
+      compilerOptions: { noEmit: true, module: "ESNext", moduleResolution: "Bundler" },
+      include: [".bkit/core/engine/**/*.ts"],
+    })}\n`,
   );
   git("init", "-q");
   git("config", "user.name", "t");
   git("config", "user.email", "t@example.com");
   git("config", "commit.gpgsign", "false");
+  git("config", "core.hooksPath", ".git/hooks");
   commitAll("init");
 });
 
 afterEach(() => {
   fs.rmSync(scratch, { recursive: true, force: true });
+  fs.rmSync(stubs, { recursive: true, force: true });
 });
 
 describe("the commit checks of this repo's lint-staged config", () => {
@@ -101,12 +153,14 @@ describe("the commit checks of this repo's lint-staged config", () => {
     write(rel, LINT_ERROR_TEST);
     git("add", rel);
 
-    const run = lintStaged();
+    const run = gate();
 
     expect(run.status, run.output).not.toBe(0);
     expect(run.output).toContain("expect-expect");
     expect(run.output).toContain("lint-error.test.ts");
     expect(fs.existsSync(path.join(scratch, "node_modules"))).toBe(false);
+    expect(git("show", `:${rel}`)).toBe(LINT_ERROR_TEST);
+    expect(leftovers()).toEqual([]);
   });
 
   it(
@@ -114,34 +168,186 @@ describe("the commit checks of this repo's lint-staged config", () => {
     { timeout: localLimit(120_000) },
     () => {
       const rel = ".bkit/core/hooks/badly-formatted.js";
-      const bytes = "const   a  =   { b:1,\n c:2 }\n";
-      write(rel, bytes);
+      write(rel, BADLY_FORMATTED_JS);
       git("add", rel);
 
-      const run = lintStaged();
+      const run = gate();
 
-      expect(read(rel), run.output).toBe(bytes);
-      expect(git("show", `:${rel}`)).toBe(bytes);
+      expect(read(rel), run.output).toBe(BADLY_FORMATTED_JS);
+      expect(git("show", `:${rel}`)).toBe(BADLY_FORMATTED_JS);
       expect(run.status, run.output).not.toBe(0);
       expect(run.output).toContain("badly-formatted.js");
+      expect(leftovers()).toEqual([]);
     },
   );
 
   it("ignores a lint error in an unstaged file", { timeout: localLimit(120_000) }, () => {
     const unstaged = ".bkit/core/engine/unstaged.test.ts";
     const staged = ".bkit/core/engine/staged.test.ts";
+    const partly = ".bkit/core/engine/partly.test.ts";
     write(unstaged, CLEAN_TEST);
     commitAll("a clean engine test");
     write(unstaged, LINT_ERROR_TEST);
     write(staged, CLEAN_TEST);
-    git("add", staged);
+    write(partly, CLEAN_TEST);
+    git("add", staged, partly);
+    // The staged version of this one is good; the checkout holds a bad one.
+    write(partly, LINT_ERROR_TEST);
 
-    const run = lintStaged();
+    const run = gate();
 
     expect(run.status, run.output).toBe(0);
     // The lint command ran, and its file list holds the staged file only.
     expect(run.output).toMatch(/bkit:lint:file[\s\S]*oxlint .*\/staged\.test\.ts/);
     expect(run.output).not.toContain("unstaged.test.ts");
     expect(read(unstaged)).toBe(LINT_ERROR_TEST);
+    expect(git("show", `:${partly}`)).toBe(CLEAN_TEST);
+    expect(read(partly)).toBe(LINT_ERROR_TEST);
+    expect(names("--cached")).toEqual([partly, staged]);
+    expect(leftovers()).toEqual([]);
   });
+
+  it(
+    "keeps an edit made to another tracked file while it refuses a commit",
+    { timeout: localLimit(120_000) },
+    () => {
+      const other = "notes.txt";
+      const staged = ".bkit/core/engine/lint-error.test.ts";
+      const ownUnstaged = `${LINT_ERROR_TEST}// not staged yet\n`;
+      write(other, "before the check\n");
+      commitAll("another agent's file");
+      write(staged, LINT_ERROR_TEST);
+      git("add", staged);
+      write(staged, ownUnstaged);
+      // The lint stands for the moment another agent saves: it writes the file, then refuses.
+      fs.writeFileSync(
+        path.join(stubs, "oxlint"),
+        `#!/bin/sh\necho "saved during the check" > '${path.join(scratch, other)}'\nexit 1\n`,
+        { mode: 0o755 },
+      );
+
+      const run = gate();
+
+      expect(run.status, run.output).not.toBe(0);
+      expect(read(other), run.output).toBe("saved during the check\n");
+      expect(git("show", `:${other}`)).toBe("before the check\n");
+      expect(names("--cached")).toEqual([staged]);
+      expect(git("show", `:${staged}`)).toBe(LINT_ERROR_TEST);
+      expect(read(staged)).toBe(ownUnstaged);
+      expect(leftovers()).toEqual([]);
+    },
+  );
+
+  it(
+    "checks only the content of a commit that names its files",
+    { timeout: localLimit(120_000) },
+    () => {
+      const clean = ".bkit/core/engine/clean.test.ts";
+      const gone = ".bkit/core/engine/gone.test.ts";
+      const othersTest = ".bkit/core/engine/others.test.ts";
+      const othersHook = ".bkit/core/hooks/others.js";
+      write(gone, CLEAN_TEST);
+      commitAll("an engine test");
+      // A real hook: git hands it the index of the commit it is making, in `GIT_INDEX_FILE`.
+      fs.writeFileSync(
+        path.join(scratch, ".git", "hooks", "pre-commit"),
+        "#!/bin/sh\nexec pnpm bkit:gate:format\n",
+        { mode: 0o755 },
+      );
+      write(othersTest, LINT_ERROR_TEST);
+      write(othersHook, BADLY_FORMATTED_JS);
+      write(clean, CLEAN_TEST);
+      git("add", othersTest, othersHook, clean);
+
+      const accepted = runGit("commit", "-m", "clean", "--", clean);
+
+      expect(accepted.status, accepted.output).toBe(0);
+      expect(names("HEAD~1", "HEAD")).toEqual([clean]);
+      expect(names("--cached")).toEqual([othersTest, othersHook]);
+      expect(git("show", `:${othersTest}`)).toBe(LINT_ERROR_TEST);
+      expect(read(othersHook)).toBe(BADLY_FORMATTED_JS);
+      expect(leftovers()).toEqual([]);
+
+      // The shared index holds a clean version; the commit takes the bad one from the checkout.
+      write(clean, `${CLEAN_TEST}\n${LINT_ERROR_TEST}`);
+      const head = git("rev-parse", "HEAD");
+
+      const refused = runGit("commit", "-m", "bad", "--", clean);
+
+      expect(refused.status, refused.output).not.toBe(0);
+      expect(refused.output).toContain("expect-expect");
+      expect(refused.output).toContain("clean.test.ts");
+      expect(refused.output).not.toContain("others");
+      expect(git("rev-parse", "HEAD")).toBe(head);
+      expect(read(clean)).toBe(`${CLEAN_TEST}\n${LINT_ERROR_TEST}`);
+      expect(leftovers()).toEqual([]);
+
+      git("rm", "-q", gone);
+
+      const deletion = runGit("commit", "-m", "delete", "--", gone);
+
+      expect(deletion.status, deletion.output).toBe(0);
+      expect(names("HEAD~1", "HEAD")).toEqual([gone]);
+      expect(names("--cached")).toEqual([othersTest, othersHook]);
+      expect(leftovers()).toEqual([]);
+    },
+  );
+
+  it(
+    "refuses a badly formatted host hook driver and leaves it unchanged",
+    { timeout: localLimit(120_000) },
+    () => {
+      const opencode = ".bkit/core/.opencode/plugin/bad-opencode.js";
+      const antigravity = ".bkit/core/.agents/plugins/bkit/hooks/bad-antigravity.cjs";
+      write(opencode, BADLY_FORMATTED_JS);
+      write(antigravity, BADLY_FORMATTED_JS);
+      git("add", opencode, antigravity);
+
+      const run = gate();
+
+      for (const rel of [opencode, antigravity]) {
+        expect(read(rel), run.output).toBe(BADLY_FORMATTED_JS);
+        expect(git("show", `:${rel}`)).toBe(BADLY_FORMATTED_JS);
+      }
+      expect(run.status, run.output).not.toBe(0);
+      expect(run.output).toContain("bad-opencode.js");
+      expect(run.output).toContain("bad-antigravity.cjs");
+      expect(leftovers()).toEqual([]);
+    },
+  );
+
+  it(
+    "passes a clean staged test while an unstaged engine file makes its import async",
+    { timeout: localLimit(120_000) },
+    () => {
+      const imported = ".bkit/core/engine/load.ts";
+      const staged = ".bkit/core/engine/load.test.ts";
+      const asyncSource = "export async function load(): Promise<number> {\n  return 1;\n}\n";
+      write(imported, "export function load(): number {\n  return 1;\n}\n");
+      commitAll("a synchronous engine function");
+      write(imported, asyncSource);
+      write(
+        staged,
+        'import { load } from "./load";\n\nit("loads", () => {\n  load();\n  expect(1).toBe(1);\n});\n',
+      );
+      git("add", staged);
+
+      const clean = gate();
+
+      expect(clean.status, clean.output).toBe(0);
+      expect(read(imported)).toBe(asyncSource);
+      expect(names("--cached")).toEqual([staged]);
+      expect(leftovers()).toEqual([]);
+
+      // The same change, staged, is part of the commit and refuses it.
+      git("add", imported);
+
+      const refused = gate();
+
+      expect(refused.status, refused.output).not.toBe(0);
+      expect(refused.output).toContain("no-floating-promises");
+      expect(refused.output).toContain("load.test.ts");
+      expect(leftovers()).toEqual([]);
+    },
+  );
 });
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 1e4f15228..261283986 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -23,3 +23,6 @@
 {"schema":3,"ts":1798600065814,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":24,"lastConfirmed":1798600065814}
 {"schema":3,"ts":1798600473374,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":25,"lastConfirmed":1798600473374}
 {"schema":3,"ts":1798600552960,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":46,"lastConfirmed":1798600552960}
+{"schema":3,"ts":1798602581843,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` \"lintstagedrc.example.json\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"55aef61732aaf106a268e7259d0782fd9a4aa42a"},"recurrenceCount":1}
+{"schema":3,"ts":1798602673196,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":26,"lastConfirmed":1798602673196}
+{"schema":3,"ts":1798602747128,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":27,"lastConfirmed":1798602747128}
diff --git a/.lintstagedrc.json b/.lintstagedrc.json
index 57646dbb0..879e6325b 100644
--- a/.lintstagedrc.json
+++ b/.lintstagedrc.json
@@ -3,7 +3,5 @@
     "node scripts/prettier/bkit-insert-ignore.mjs",
     "prettier --write --ignore-unknown"
   ],
-  ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],
-  ".bkit/core/hooks/*.js": "prettier --check",
-  "!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)": "prettier --write --ignore-unknown"
+  "!(docs/{plans,audits}/**/*.md|.bkit/core/hooks/*.js|.bkit/core/.opencode/plugin/*.js|.bkit/core/.agents/plugins/bkit/hooks/*.cjs)": "prettier --write --ignore-unknown"
 }
diff --git a/docs/deployments.md b/docs/deployments.md
index ecca6167f..01a390d92 100644
--- a/docs/deployments.md
+++ b/docs/deployments.md
@@ -610,7 +610,7 @@ The guard reads the PR number from the shared open-PR lookup that also feeds the
 
 **Min push:** every changed file is one bkit writes (`.bkit/templates.md` § Git hooks — Husky) or one `bkit.testing.minPushPaths` adds (bkit's own `package.json`: `docs/**`) → `bkit:gate:min` only (format, tables, prose, bkit:slop:delta, ledger-integrity, and the installed audit-template tests `templates.test.ts` and `template-no-userpath.test.ts`, which read text below `<!-- bkit:end -->`); `bkit:check:dist` + actionlint skipped. The hook classifies every outgoing old/new pair, including bookkeeping increments over a locally checked ancestor and a new branch whose only commits after a receipted ancestor (such as build's Step 12 run) are bookkeeping. `bkit ci push-gate` executes the chosen script and records successful full checks; the receipt and fallback contract lives in `.bkit/templates.md` § Git hooks. Files and evidence decide, never a commit subject. The `dev` / `main` skip-CI guard remains based on the complete branch diff, independently of the local minimum-gate decision.
 
-Pre-commit: `pnpm bkit:gate:format` — lint-staged over staged files (`.lintstagedrc.json`), seconds. It formats them, then lints staged `.bkit/core/engine/**/*.ts` with `pnpm bkit:lint:file`; the rules in `.oxlintrc.json` apply to `*.test.ts` only. It only checks staged `.bkit/core/hooks/*.js`: **if** a hook source is refused → format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors. Prose is not here: `bkit:lint:prose` scans a fixed whole-repo file set, so it gates at pre-push inside `bkit:gate:static`. Enforcing slop gate: pre-push `pnpm bkit:slop:delta` via the same gate (Gate 6); `pnpm lint:slop` is report-only and sits in no lane. CI re-runs bkit:lint:prose + bkit:slop:delta in `bkit-tests-static`.
+Pre-commit: `pnpm bkit:gate:format` — the staged check, then lint-staged over staged files (`.lintstagedrc.json`), seconds. The check, `node scripts/gate/bkit-check-staged.mjs`, copies the index into `tmp/check-staged-*`, so it judges the content of the commit and leaves the checkout and the index alone. There it lints staged `.bkit/core/engine/**/*.ts` with `pnpm bkit:lint:file` (the rules in `.oxlintrc.json` apply to `*.test.ts` only) and runs `prettier --check` on staged `.bkit/core/hooks/*.js`, `.bkit/core/.opencode/plugin/*.js` and `.bkit/core/.agents/plugins/bkit/hooks/*.cjs`. **If** a hook source is refused → format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors. lint-staged then formats every staged file except those hook sources. Prose is not here: `bkit:lint:prose` scans a fixed whole-repo file set, so it gates at pre-push inside `bkit:gate:static`. Enforcing slop gate: pre-push `pnpm bkit:slop:delta` via the same gate (Gate 6); `pnpm lint:slop` is report-only and sits in no lane. CI re-runs bkit:lint:prose + bkit:slop:delta in `bkit-tests-static`.
 
 Gate fails locally → fix + re-stage; do not `--no-verify` or amend over failed hook (skip-ci must not be HEAD when PR created). Genuinely broken gate (flaky external) → STOP, document blocker; do not push.
 
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index e27f7b880..1922c3136 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -526,3 +526,4 @@
 {"schema":3,"ts":1798598391210,"firstTs":1798598391210,"updates":1,"kind":"failure","key":"lint-staged-test-scratch-repo-has-no-package-manager-pin","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate-fix"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts","vitest.setup.ts","#1321"],"category":"testing","severity":"MEDIUM","status":"CLOSED","summary":"lint-staged.integration.test.ts fails 2 of 3 tests where pnpm is a Corepack shim without a cached default version","description":"The scratch package.json named no packageManager, so a Corepack pnpm shim picked its own default version and tried to download it, which test workers refuse. Reproduced on 2026-12-30 with a HOME whose Corepack cache holds only pnpm 10.34.9 and a Corepack pnpm shim on PATH: 2 failed, 1 passed, with 'Network access disabled by the environment'.","rootCause":"beforeEach wrote a scratch package.json without the repo's packageManager.","remediation":"beforeEach copies packageManager from the repo's package.json. The same setup then passes 3 of 3."}
 {"schema":3,"ts":1798598391212,"firstTs":1798598391212,"updates":1,"kind":"failure","key":"lint-staged-test-sets-bare-test-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate-fix"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts","#1321"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"lint-staged.integration.test.ts sets three bare numeric test limits, so the unit test `no test file sets a bare numeric test or hook limit` fails","description":"The three planned it() cases pass { timeout: 120_000 }. They are recorded planned tests, so a code step may not edit them.","rootCause":"The tests step wrote the limits without localLimit.","remediation":"A tests-step rewrite to { timeout: localLimit(120_000) }, importing localLimit from ../../../../../vitest.timeout-budget."}
 {"schema":3,"ts":1798599290630,"firstTs":1798598391212,"updates":2,"kind":"failure","key":"lint-staged-test-sets-bare-test-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts","#1321","ba47f6088"],"category":"testing","severity":"MEDIUM","status":"CLOSED","summary":"lint-staged.integration.test.ts sets three bare numeric test limits, so the unit test `no test file sets a bare numeric test or hook limit` fails","description":"The three planned it() cases passed { timeout: 120_000 }. TASK 3 of the plan for #1321 took them over, and the tests step rewrote the limits.","rootCause":"The tests step wrote the limits without localLimit.","remediation":"The three limits are { timeout: localLimit(120_000) }, with localLimit imported from ../../../../../vitest.timeout-budget."}
+{"schema":3,"ts":1798602131852,"firstTs":1798602131852,"updates":1,"kind":"failure","key":"lint-staged-revert-wipes-concurrent-edit-when-the-formatter-fails","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1321-commit-lint-staged","#1321",".lintstagedrc.json",".bkit/templates/lintstagedrc.example.json"],"category":"tooling","severity":"LOW","status":"OPEN","summary":"lint-staged can still wipe an edit saved in the same checkout during a commit when the formatter itself fails, for example on a syntax error","description":"When a lint-staged task fails, lint-staged restores the checkout from its backup, which drops an edit that another agent saved while the tasks ran. This repo's lint and format checks now run on a private copy before lint-staged (scripts/gate/bkit-check-staged.mjs), but `prettier --write` still runs inside lint-staged and fails on a file it cannot parse. The limit is older than the 1321 build, and the shipped template .bkit/templates/lintstagedrc.example.json has it too.","remediation":""}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index d51ad4aff..bdb6b0c4f 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,3 +183,4 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798602142090,"firstTs":1798602142090,"updates":1,"kind":"knowledge","key":"oxlint-on-a-private-copy-under-a-gitignored-folder-lints-nothing","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1321-commit-lint-staged","scripts/gate/bkit-check-staged.mjs"],"category":"tooling","status":"ACTIVE","summary":"oxlint skips files that .gitignore lists, so a check on a copy under tmp/ needs --no-ignore","description":"Symptom: oxlint on a private copy of staged files under tmp/ passes without linting, because bkit:lint:file sets --no-error-on-unmatched-pattern. Root cause: oxlint applies the repo's .gitignore, which lists tmp/. Fix: pass --no-ignore with the file list, as scripts/gate/bkit-check-staged.mjs does."}
diff --git a/docs/testing.md b/docs/testing.md
index 0ec03dae1..a1b2b3ed6 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -958,7 +958,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/json-parse-owner.test.ts` | Unit | No non-test `.ts` under `.bkit/core/engine/` except `shared/json.ts` has a `JSON.parse` inside a `try` statement (block, `catch` or `finally`); a failed parse goes through `parseJson` / `readJsonFile`. Lists `file:line` per finding. Parses with prettier's bundled TypeScript parser (TypeScript 7 has no JS compiler API). Unguarded `JSON.parse` (deep clones, bkit-owned templates, fail-closed teardown) is allowed. |
 | `.bkit/core/engine/audits/templates/branding.test.ts` | Unit | Branding guard: template script names that run bkit code start `bkit:`, template file names, workflow and job display names and the shipped Vale style start `bkit-` / `Bkit`; each rule runs on a seeded negative. |
 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | Unit | Every template has an entry; each repo-root copy equals the template after its listed edits (placeholder / adapt / bkit-only), else the test fails. Change a copy → list the edit there. |
-| `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | Integration | The repo's lint-staged with `.lintstagedrc.json` in a scratch git repo: a staged engine file with a lint error is refused and named, a badly formatted hook source is refused and left unchanged, and a lint error in an unstaged file is ignored. |
+| `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | Integration | The repo's `bkit:gate:format` (`scripts/gate/bkit-check-staged.mjs`, then lint-staged) in a scratch git repo: a staged engine file with a lint error and a badly formatted hook source or host hook driver are refused, named and left unchanged; an unstaged lint error or async change does not decide; a refused commit keeps an edit made during the check; `git commit -- {path}` checks that commit's content; a commit that only deletes passes; no temporary folder is left. |
 | `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts` | Integration | bkit's own `bkit:test:file` (`scripts/ci/bkit-test-file.mjs`) on a `.bats`, a `node:test` `.mjs` and a Vitest file: the JUnit report at `$BKIT_TEST_REPORT` holds the named test passed (read with the audit's `parseJunit` / `judgeGreen`); unset report path leaves the test file untouched; files of two runners → exit 2; a `node:test` file whose test awaits a never-exiting child exits 1 within the limit, reported as a failure. `bkit:lint:file` exits 0 on each kind. |
 | `.bkit/core/engine/audits/repo/check-dist.integration.test.ts` | Integration | `scripts/gate/bkit-check-dist.mjs` in a scratch git repo: a staged edit with a matching staged `dist/` passes beside an unstaged engine edit; a stale staged `dist/` exits 1 with `[bkit] dist/ is stale`; the working tree's `dist/` bytes and `tmp/` stay untouched; a staged `dist/` file shadowed by a tab-named twin exits 1 as stale; a staged `dist/` that matches the build only through a `.gitattributes` filter exits 1 as stale; a staged `tsconfig.json` with `noEmit` and no staged `dist/` exits 1 with `[bkit] the staged tree compiles to no file under dist/`; `--ref=<commit>` judges that commit: a stale commit fails while the fix is staged, a correct commit passes beside an unrelated staged engine edit, a `--ref` value that is empty, starts with `-` or is not a commit exits 1 with `[bkit] --ref value is not a commit` and leaves no scratch folder; without `--ref` the index is read. |
 | `.bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts` | Integration | A nested Vitest run whose `TMPDIR` is inside a throwaway checkout: with `vitest.setup.ts`, git finds no repo from a plain temp folder and still finds a temp folder's own repo; a CONTROL without it finds the checkout. |
diff --git a/package.json b/package.json
index 8a1faf725..eb517544c 100644
--- a/package.json
+++ b/package.json
@@ -54,7 +54,7 @@
   },
   "license": "MIT",
   "scripts": {
-    "bkit:gate:format": "node scripts/ci/bkit-test-awake.mjs pnpm lint-staged",
+    "bkit:gate:format": "node scripts/ci/bkit-test-awake.mjs --shell \"node scripts/gate/bkit-check-staged.mjs && pnpm lint-staged\"",
     "bkit:gate:min": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta && vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/templates/template-no-userpath.test.ts\"",
     "bkit:gate:static": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta\"",
     "bkit:gate:static-unit": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'",
diff --git a/scripts/gate/bkit-check-staged.mjs b/scripts/gate/bkit-check-staged.mjs
new file mode 100644
index 000000000..6ced97a65
--- /dev/null
+++ b/scripts/gate/bkit-check-staged.mjs
@@ -0,0 +1,80 @@
+#!/usr/bin/env node
+// Checks the staged engine and hook sources in a private copy of the index, never in the working
+// tree: lints `.bkit/core/engine/**/*.ts` with `pnpm bkit:lint:file` and runs `prettier --check`
+// on the hook sources. Exports them into `tmp/check-staged-*` with the files they import and the
+// tool configs, so module and type packages resolve from the repo's `node_modules` above it.
+// Git commands inherit `GIT_INDEX_FILE`, so `git commit -- <path>` checks that commit's content.
+// Writes neither the index nor a checked-out file, and exits 0 only when every check passed.
+
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as path from "node:path";
+
+const ENGINE = ":(glob).bkit/core/engine/**/*.ts";
+const HOOKS = [
+  ":(glob).bkit/core/hooks/*.js",
+  ":(glob).bkit/core/.opencode/plugin/*.js",
+  ":(glob).bkit/core/.agents/plugins/bkit/hooks/*.cjs",
+];
+/** What the copy holds: the checked sources, what they import and every root file. */
+const EXPORTED = [".bkit/core", "scripts", "tests", ":(glob)*"];
+
+function git(cwd, args, options = {}) {
+  const result = spawnSync("git", args, {
+    cwd,
+    encoding: "utf-8",
+    maxBuffer: 256 * 1024 * 1024,
+    ...options,
+  });
+  if (result.status !== 0) {
+    throw new Error(`[bkit] git ${args[0]}: ${result.error?.message ?? result.stderr}`);
+  }
+  return result.stdout;
+}
+
+/** The staged paths under `pathspecs`, deletions excluded. */
+function staged(repo, pathspecs) {
+  const args = ["diff", "--cached", "--name-only", "--no-renames", "--diff-filter=d", "-z"];
+  return git(repo, [...args, "--", ...pathspecs])
+    .split("\0")
+    .filter(Boolean);
+}
+
+/** True when the tool ran in `cwd` and exited 0. */
+function passes(cwd, command, args) {
+  const result = spawnSync(command, args, { cwd, stdio: "inherit" });
+  if (result.error) console.error(`[bkit] ${command} could not run: ${result.error.message}`);
+  return result.status === 0;
+}
+
+function run() {
+  const repo = git(process.cwd(), ["rev-parse", "--show-toplevel"]).trim();
+  const engine = staged(repo, [ENGINE]);
+  const hooks = staged(repo, HOOKS);
+  if (engine.length === 0 && hooks.length === 0) return 0;
+
+  const tmpRoot = path.join(repo, "tmp");
+  fs.mkdirSync(tmpRoot, { recursive: true });
+  const copy = fs.mkdtempSync(path.join(tmpRoot, "check-staged-"));
+  try {
+    const input = git(repo, ["ls-files", "-z", "--", ...EXPORTED]);
+    git(repo, ["checkout-index", "-z", "--stdin", `--prefix=${copy}/`], { input });
+
+    let code = 0;
+    // `--no-ignore`: `.gitignore` lists `tmp/`, so oxlint would skip every file of the copy.
+    if (engine.length > 0 && !passes(copy, "pnpm", ["bkit:lint:file", "--no-ignore", ...engine])) {
+      code = 1;
+    }
+    if (hooks.length > 0 && !passes(copy, "prettier", ["--check", ...hooks])) code = 1;
+    return code;
+  } finally {
+    fs.rmSync(copy, { recursive: true, force: true });
+  }
+}
+
+try {
+  process.exitCode = run();
+} catch (error) {
+  console.error(error instanceof Error ? error.message : String(error));
+  process.exitCode = 1;
+}
