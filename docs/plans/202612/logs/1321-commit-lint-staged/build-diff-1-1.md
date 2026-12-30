diff --git a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
index bb57100de..a8614a827 100644
--- a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
+++ b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
@@ -336,7 +336,24 @@ const ADOPTED: Record<string, Entry> = {
       },
     ],
   },
-  "lintstagedrc.example.json": { status: "adopted", copyAs: ".lintstagedrc.json", edits: [] },
+  "lintstagedrc.example.json": {
+    status: "adopted",
+    copyAs: ".lintstagedrc.json",
+    edits: [
+      {
+        kind: "bkit-only",
+        what: "staged engine files are linted, and staged hook sources are only checked, so their rendered mirrors cannot drift",
+        fill: '  "!(docs/',
+        with: '  ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],\n  ".bkit/core/hooks/*.js": "prettier --check",\n  "!(docs/',
+      },
+      {
+        kind: "bkit-only",
+        what: "the catch-all leaves both out, so each staged file matches exactly one entry",
+        fill: '"!(docs/{plans,audits}/**/*.md)"',
+        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)"',
+      },
+    ],
+  },
   ".oxlintrc.json": {
     status: "adopted",
     edits: [
diff --git a/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
new file mode 100644
index 000000000..609bbb83e
--- /dev/null
+++ b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
@@ -0,0 +1,135 @@
+// audits/repo/lint-staged.integration.test.ts — what the commit hook does with staged files here.
+//
+// `bkit:gate:format` runs lint-staged with `.lintstagedrc.json`. Each case runs the repo's own
+// lint-staged with that config in a scratch git repo, never in this clone: no package manager
+// installs there and it has no node_modules, so the tools resolve from the repo's .bin on PATH.
+
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { getPkgRoot } from "../../shared/package-roots";
+
+const repo = path.resolve(getPkgRoot());
+const bin = path.join(repo, "node_modules", ".bin");
+
+const CLEAN_TEST = 'it("asserts", () => {\n  expect(1).toBe(1);\n});\n';
+// Formatted as prettier wants it, so only the lint rule `vitest/expect-expect` can refuse it.
+const LINT_ERROR_TEST = 'it("asserts nothing", () => {});\n';
+
+let scratch: string;
+
+/** A hook passes `GIT_*` variables on; with them, git would act on this clone. */
+function env(): NodeJS.ProcessEnv {
+  const clean = Object.fromEntries(
+    Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")),
+  );
+  return { ...clean, PATH: `${bin}${path.delimiter}${process.env.PATH ?? ""}` };
+}
+
+function git(...args: string[]): string {
+  const run = spawnSync("git", args, { cwd: scratch, encoding: "utf-8", env: env() });
+  expect(run.status, `git ${args.join(" ")}\n${run.stderr}`).toBe(0);
+  return run.stdout;
+}
+
+function write(rel: string, content: string): void {
+  const abs = path.join(scratch, rel);
+  fs.mkdirSync(path.dirname(abs), { recursive: true });
+  fs.writeFileSync(abs, content, "utf-8");
+}
+
+function read(rel: string): string {
+  return fs.readFileSync(path.join(scratch, rel), "utf-8");
+}
+
+function commitAll(message: string): void {
+  git("add", "-A");
+  git("commit", "-q", "-m", message);
+}
+
+function lintStaged(): { status: number | null; output: string } {
+  const run = spawnSync(path.join(bin, "lint-staged"), ["--verbose"], {
+    cwd: scratch,
+    encoding: "utf-8",
+    timeout: 90_000,
+    env: env(),
+  });
+  return { status: run.status, output: `${run.stdout}\n${run.stderr}` };
+}
+
+beforeEach(() => {
+  scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lint-staged-")));
+  const { scripts } = JSON.parse(fs.readFileSync(path.join(repo, "package.json"), "utf-8")) as {
+    scripts: Record<string, string>;
+  };
+  write(
+    "package.json",
+    `${JSON.stringify({ name: "c", private: true, scripts: { "bkit:lint:file": scripts["bkit:lint:file"] } })}\n`,
+  );
+  for (const rel of [".lintstagedrc.json", ".oxlintrc.json", ".prettierrc.json"]) {
+    fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
+  }
+  // The repo's tsconfig names type packages that need node_modules.
+  write(
+    "tsconfig.test.json",
+    `${JSON.stringify({ compilerOptions: { noEmit: true }, include: [".bkit/core/engine/**/*.ts"] })}\n`,
+  );
+  git("init", "-q");
+  git("config", "user.name", "t");
+  git("config", "user.email", "t@example.com");
+  git("config", "commit.gpgsign", "false");
+  commitAll("init");
+});
+
+afterEach(() => {
+  fs.rmSync(scratch, { recursive: true, force: true });
+});
+
+describe("the commit checks of this repo's lint-staged config", () => {
+  it("refuses a staged engine file with a lint error", { timeout: 120_000 }, () => {
+    const rel = ".bkit/core/engine/lint-error.test.ts";
+    write(rel, LINT_ERROR_TEST);
+    git("add", rel);
+
+    const run = lintStaged();
+
+    expect(run.status, run.output).not.toBe(0);
+    expect(run.output).toContain("expect-expect");
+    expect(run.output).toContain("lint-error.test.ts");
+    expect(fs.existsSync(path.join(scratch, "node_modules"))).toBe(false);
+  });
+
+  it("refuses a badly formatted hook source and leaves it unchanged", { timeout: 120_000 }, () => {
+    const rel = ".bkit/core/hooks/badly-formatted.js";
+    const bytes = "const   a  =   { b:1,\n c:2 }\n";
+    write(rel, bytes);
+    git("add", rel);
+
+    const run = lintStaged();
+
+    expect(read(rel), run.output).toBe(bytes);
+    expect(git("show", `:${rel}`)).toBe(bytes);
+    expect(run.status, run.output).not.toBe(0);
+    expect(run.output).toContain("badly-formatted.js");
+  });
+
+  it("ignores a lint error in an unstaged file", { timeout: 120_000 }, () => {
+    const unstaged = ".bkit/core/engine/unstaged.test.ts";
+    const staged = ".bkit/core/engine/staged.test.ts";
+    write(unstaged, CLEAN_TEST);
+    commitAll("a clean engine test");
+    write(unstaged, LINT_ERROR_TEST);
+    write(staged, CLEAN_TEST);
+    git("add", staged);
+
+    const run = lintStaged();
+
+    expect(run.status, run.output).toBe(0);
+    // The lint command ran, and its file list holds the staged file only.
+    expect(run.output).toMatch(/bkit:lint:file[\s\S]*oxlint .*\/staged\.test\.ts/);
+    expect(run.output).not.toContain("unstaged.test.ts");
+    expect(read(unstaged)).toBe(LINT_ERROR_TEST);
+  });
+});
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 1c5febbe0..f102119ff 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -13,3 +13,5 @@
 {"schema":3,"ts":1798592198438,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798592198438}
 {"schema":3,"ts":1798592223110,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":45,"lastConfirmed":1798592223110}
 {"schema":3,"ts":1798596392014,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":16,"lastConfirmed":1798596392014}
+{"schema":3,"ts":1798596546210,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":17,"lastConfirmed":1798596546210}
+{"schema":3,"ts":1798597057770,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":18,"lastConfirmed":1798597057770}
diff --git a/.lintstagedrc.json b/.lintstagedrc.json
index ee48f4f5a..57646dbb0 100644
--- a/.lintstagedrc.json
+++ b/.lintstagedrc.json
@@ -3,5 +3,7 @@
     "node scripts/prettier/bkit-insert-ignore.mjs",
     "prettier --write --ignore-unknown"
   ],
-  "!(docs/{plans,audits}/**/*.md)": "prettier --write --ignore-unknown"
+  ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],
+  ".bkit/core/hooks/*.js": "prettier --check",
+  "!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)": "prettier --write --ignore-unknown"
 }
diff --git a/docs/deployments.md b/docs/deployments.md
index f9e9cfe8a..ecca6167f 100644
--- a/docs/deployments.md
+++ b/docs/deployments.md
@@ -610,7 +610,7 @@ The guard reads the PR number from the shared open-PR lookup that also feeds the
 
 **Min push:** every changed file is one bkit writes (`.bkit/templates.md` § Git hooks — Husky) or one `bkit.testing.minPushPaths` adds (bkit's own `package.json`: `docs/**`) → `bkit:gate:min` only (format, tables, prose, bkit:slop:delta, ledger-integrity, and the installed audit-template tests `templates.test.ts` and `template-no-userpath.test.ts`, which read text below `<!-- bkit:end -->`); `bkit:check:dist` + actionlint skipped. The hook classifies every outgoing old/new pair, including bookkeeping increments over a locally checked ancestor and a new branch whose only commits after a receipted ancestor (such as build's Step 12 run) are bookkeeping. `bkit ci push-gate` executes the chosen script and records successful full checks; the receipt and fallback contract lives in `.bkit/templates.md` § Git hooks. Files and evidence decide, never a commit subject. The `dev` / `main` skip-CI guard remains based on the complete branch diff, independently of the local minimum-gate decision.
 
-Pre-commit: `pnpm bkit:gate:format` — prettier over staged files, seconds. Prose is not here: `bkit:lint:prose` scans a fixed whole-repo file set, so it gates at pre-push inside `bkit:gate:static`. Enforcing slop gate: pre-push `pnpm bkit:slop:delta` via the same gate (Gate 6); `pnpm lint:slop` is report-only and sits in no lane. CI re-runs bkit:lint:prose + bkit:slop:delta in `bkit-tests-static`.
+Pre-commit: `pnpm bkit:gate:format` — lint-staged over staged files (`.lintstagedrc.json`), seconds. It formats them, then lints staged `.bkit/core/engine/**/*.ts` with `pnpm bkit:lint:file`; the rules in `.oxlintrc.json` apply to `*.test.ts` only. It only checks staged `.bkit/core/hooks/*.js`: **if** a hook source is refused → format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors. Prose is not here: `bkit:lint:prose` scans a fixed whole-repo file set, so it gates at pre-push inside `bkit:gate:static`. Enforcing slop gate: pre-push `pnpm bkit:slop:delta` via the same gate (Gate 6); `pnpm lint:slop` is report-only and sits in no lane. CI re-runs bkit:lint:prose + bkit:slop:delta in `bkit-tests-static`.
 
 Gate fails locally → fix + re-stage; do not `--no-verify` or amend over failed hook (skip-ci must not be HEAD when PR created). Genuinely broken gate (flaky external) → STOP, document blocker; do not push.
 
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 98b1ac661..20b0cd5a4 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -519,3 +519,6 @@
 {"schema":3,"ts":1798584159623,"firstTs":1798584159623,"updates":1,"kind":"failure","key":"claude-deny-git-push-plus-matches-later-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1320","https://github.com/cbartens/bkit/issues/1399",".claude/settings.json"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"The Claude deny pattern `Bash(git push * +*)` also refuses commands that push nothing with force, because it matches any ` +` after `git push` in the same command text.","description":"In managed run #1147 a cloud worker's plain push was denied because the same shell call later ran `date -u +%FT%TZ`. A read-only text search whose pattern held the words was refused as well. A deny rule has no retry, so the build stopped for 41 minutes and asked the owner (Q15). Checked with a harmless copy of the pattern on `ls`: same refusal text.","remediation":"Decide whether the pattern can go, because the guard hook already denies a `+ref` force push by reading the parsed command. If it stays, narrow it. Done when: a plain push followed by `date +%F` in one call runs, and `git push origin +dev` is still denied on Claude."}
 {"schema":3,"ts":1798584159624,"firstTs":1798584159624,"updates":1,"kind":"failure","key":"decisions-route-rerun-in-cloud-records-manager-answer-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1318",".bkit/core/engine/commands/workflow/decisions.ts","https://github.com/cbartens/bkit/issues/1293"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"In a cloud build of a managed run, `bkit decisions route --rerun` records the manager's answer as the owner's, because the clone holds no `active` file.","description":"`answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts` writes `by: manager` only when `managedRunFor` finds the run's `active` file in the outbox under the Git folder. That file exists only on the manager's computer. In the cloud build of #1318 the manager directed the rerun of a red gate, and the `decision-answer` row of `build-decision-1-2.md` holds `by: owner`. The answer text says \"the owner resumed the run\" in every case, also with `by: manager`.","remediation":"Give a cloud worker a way to state that its run is managed, such as `--by=manager` on `route --rerun`, and let the answer text name who answered. Done when: a rerun directed by the manager in a clone without an `active` file writes `by: manager`, and its text does not name the owner."}
 {"schema":3,"ts":1798584071142,"firstTs":1798584071142,"updates":1,"kind":"failure","key":"ledgers-triage-tests-carried-over-out-of-goal-challenge-row","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"references":["1318-protect-github-token",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/jsonl.md","1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"`bkit ledgers triage` marks an out-of-goal challenge deferral `unjustified` when another feature's build challenge wrote it","description":".bkit/jsonl.md § Deferral Reason says the four tests never apply to an `out-of-goal` row from `build-challenge`. The exemption at .bkit/core/engine/commands/workflow/ledgers.ts:3107-3111 holds only when the row's key starts with the feature or issue being triaged. When the issue filed for such a finding is built, triage for that later feature tests the row and appends an `unjustified` verdict, which every later row must carry. Seen on 2026-12-30 in the deferred sweep of 1318-protect-github-token, on the row that 1041-host-neutral-install's challenge wrote. Effect: the unjustified rate counts one deferral too many.","remediation":"Exempt every `out-of-goal` row whose key holds `-challenge-out-of-goal-`, whichever feature wrote it, with a test that triages feature B over a row from feature A.","source":".bkit/core/engine/commands/workflow/ledgers.ts:3107"}
+{"schema":3,"ts":1798596638630,"firstTs":1796537594819,"updates":4,"kind":"failure","key":"commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/hooks/gateguard-engine.js",".claude/hooks/bkit-gateguard.cjs","6bf296976","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-1.md","#1321 — Run the mirror check and the full lint before a local commit","https://github.com/cbartens/bkit/issues/1321",".lintstagedrc.json",".bkit/core/engine/audits/repo/lint-staged.integration.test.ts"],"category":"infra","severity":"MEDIUM","summary":"A build commit's format hook rewraps a line in a hook source after `bkit upgrade` rendered the mirrors, so the committed mirrors no longer match the source and `bkit check` reports drift","description":"Seen in the 1173 build, group 3 verify on 2026-12-06. The plan-execute step ran `pnpm tsx .bkit/core/engine/cli.ts upgrade` and recorded `bkit check` exit 0. Its commit 6bf296976 then landed `.bkit/core/hooks/gateguard-engine.js` with `const common = path.resolve(` wrapped over four lines, while all eight rendered gateguard and guardrails mirrors (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/bkit-gateguard.js`) carry the same statement on one 102-character line. `pnpm tsx .bkit/core/engine/cli.ts check` after the commit exits 1 with 10 writes (nine hook mirrors and `.bkit/version`). The commit-time formatter rewrites the source, which is formatted, but not the mirrors, which are prettier-ignored. Open work: render the mirrors after the commit-time formatter runs, or run the formatter on hook sources before the upgrade step. Tracked by #1321 (Run the mirror check and the full lint before a local commit), filed 2026-12-21 from the 202612 triage audit. Fixed by #1321: the commit hook checks staged hook sources with prettier --check and never rewrites them.","status":"CLOSED"}
+{"schema":3,"ts":1798596638632,"firstTs":1797226612095,"updates":3,"kind":"failure","key":"local-dev-commits-skip-full-lint","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".husky/pre-commit:16","2a9bc66c7","612957db9","docs/plans/202612/logs/1214-build-recording-fix/build-failure-diagnose-1.md","#1321 — Run the mirror check and the full lint before a local commit","https://github.com/cbartens/bkit/issues/1321",".lintstagedrc.json",".bkit/core/engine/audits/repo/lint-staged.integration.test.ts"],"category":"workflow-friction","severity":"MEDIUM","status":"CLOSED","summary":"Commits landed on local dev meet no full lint gate before a push (.husky/pre-commit formats only, and group/holistic gates lint only changed files), so an inherited lint error such as 2a9bc66c7 in settings.test.ts:337 reaches later features' Step 12 full gates","description":"Tracked by #1321 (Run the mirror check and the full lint before a local commit), filed 2026-12-21 from the 202612 triage audit. Fixed by #1321: the commit hook lints staged engine files with bkit:lint:file."}
+{"schema":3,"ts":1798596638633,"firstTs":1798596638633,"updates":1,"kind":"failure","key":"lint-staged-test-unstaged-case-fails-under-pnpm-silent","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/audits/repo/lint-staged.integration.test.ts","#1321"],"category":"testing","severity":"LOW","summary":"lint-staged.integration.test.ts `ignores a lint error in an unstaged file` fails when the test is started with `pnpm -s`","description":"The test matches the header that the nested pnpm prints for bkit:lint:file. `pnpm -s` passes npm_config_loglevel=silent to the test process, the test's env() hands it on, and the header is not printed. Without -s the test passes.","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index da420c425..0ec03dae1 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -958,6 +958,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/json-parse-owner.test.ts` | Unit | No non-test `.ts` under `.bkit/core/engine/` except `shared/json.ts` has a `JSON.parse` inside a `try` statement (block, `catch` or `finally`); a failed parse goes through `parseJson` / `readJsonFile`. Lists `file:line` per finding. Parses with prettier's bundled TypeScript parser (TypeScript 7 has no JS compiler API). Unguarded `JSON.parse` (deep clones, bkit-owned templates, fail-closed teardown) is allowed. |
 | `.bkit/core/engine/audits/templates/branding.test.ts` | Unit | Branding guard: template script names that run bkit code start `bkit:`, template file names, workflow and job display names and the shipped Vale style start `bkit-` / `Bkit`; each rule runs on a seeded negative. |
 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | Unit | Every template has an entry; each repo-root copy equals the template after its listed edits (placeholder / adapt / bkit-only), else the test fails. Change a copy → list the edit there. |
+| `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | Integration | The repo's lint-staged with `.lintstagedrc.json` in a scratch git repo: a staged engine file with a lint error is refused and named, a badly formatted hook source is refused and left unchanged, and a lint error in an unstaged file is ignored. |
 | `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts` | Integration | bkit's own `bkit:test:file` (`scripts/ci/bkit-test-file.mjs`) on a `.bats`, a `node:test` `.mjs` and a Vitest file: the JUnit report at `$BKIT_TEST_REPORT` holds the named test passed (read with the audit's `parseJunit` / `judgeGreen`); unset report path leaves the test file untouched; files of two runners → exit 2; a `node:test` file whose test awaits a never-exiting child exits 1 within the limit, reported as a failure. `bkit:lint:file` exits 0 on each kind. |
 | `.bkit/core/engine/audits/repo/check-dist.integration.test.ts` | Integration | `scripts/gate/bkit-check-dist.mjs` in a scratch git repo: a staged edit with a matching staged `dist/` passes beside an unstaged engine edit; a stale staged `dist/` exits 1 with `[bkit] dist/ is stale`; the working tree's `dist/` bytes and `tmp/` stay untouched; a staged `dist/` file shadowed by a tab-named twin exits 1 as stale; a staged `dist/` that matches the build only through a `.gitattributes` filter exits 1 as stale; a staged `tsconfig.json` with `noEmit` and no staged `dist/` exits 1 with `[bkit] the staged tree compiles to no file under dist/`; `--ref=<commit>` judges that commit: a stale commit fails while the fix is staged, a correct commit passes beside an unrelated staged engine edit, a `--ref` value that is empty, starts with `-` or is not a commit exits 1 with `[bkit] --ref value is not a commit` and leaves no scratch folder; without `--ref` the index is read. |
 | `.bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts` | Integration | A nested Vitest run whose `TMPDIR` is inside a throwaway checkout: with `vitest.setup.ts`, git finds no repo from a plain temp folder and still finds a temp folder's own repo; a CONTROL without it finds the checkout. |
