diff --git a/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
index 06c246984..5f308f433 100644
--- a/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
+++ b/.bkit/core/engine/audits/repo/lint-staged.integration.test.ts
@@ -114,7 +114,7 @@ beforeEach(() => {
       },
     })}\n`,
   );
-  // `.gitignore` lists `tmp/`, and oxlint skips what it lists, as in this clone.
+  // With `.gitignore`, the check's copy under `tmp/` is git-ignored, as in this clone.
   for (const rel of [
     ".gitignore",
     ".lintstagedrc.json",
@@ -293,6 +293,46 @@ describe("the commit checks of this repo's lint-staged config", () => {
     },
   );
 
+  it(
+    "refuses a bad engine file and a bad hook source in a commit made with literal pathspecs",
+    { timeout: localLimit(120_000) },
+    () => {
+      const engine = ".bkit/core/engine/lint-error.test.ts";
+      const hook = ".bkit/core/hooks/badly-formatted.js";
+      fs.writeFileSync(
+        path.join(scratch, ".git", "hooks", "pre-commit"),
+        "#!/bin/sh\nexec pnpm bkit:gate:format\n",
+        { mode: 0o755 },
+      );
+      write(engine, LINT_ERROR_TEST);
+      git("add", engine);
+      const head = git("rev-parse", "HEAD");
+
+      const lintRefused = runGit("--literal-pathspecs", "commit", "-m", "lint");
+
+      expect(lintRefused.status, lintRefused.output).not.toBe(0);
+      expect(lintRefused.output).toContain("expect-expect");
+      expect(lintRefused.output).toContain("lint-error.test.ts");
+      expect(git("rev-parse", "HEAD")).toBe(head);
+      expect(git("show", `:${engine}`)).toBe(LINT_ERROR_TEST);
+      expect(leftovers()).toEqual([]);
+
+      // Only the hook source stays staged, so it alone can refuse the next commit.
+      git("rm", "-q", "--cached", engine);
+      write(hook, BADLY_FORMATTED_JS);
+      git("add", hook);
+
+      const formatRefused = runGit("--literal-pathspecs", "commit", "-m", "format");
+
+      expect(formatRefused.status, formatRefused.output).not.toBe(0);
+      expect(formatRefused.output).toContain("badly-formatted.js");
+      expect(git("rev-parse", "HEAD")).toBe(head);
+      expect(git("show", `:${hook}`)).toBe(BADLY_FORMATTED_JS);
+      expect(read(hook)).toBe(BADLY_FORMATTED_JS);
+      expect(leftovers()).toEqual([]);
+    },
+  );
+
   it(
     "refuses a badly formatted host hook driver and leaves it unchanged",
     { timeout: localLimit(120_000) },
@@ -350,4 +390,31 @@ describe("the commit checks of this repo's lint-staged config", () => {
       expect(leftovers()).toEqual([]);
     },
   );
+
+  it(
+    "refuses the commit when the staged files cannot be exported",
+    { timeout: localLimit(120_000) },
+    () => {
+      const rel = ".bkit/core/engine/clean.test.ts";
+      write(rel, CLEAN_TEST);
+      git("add", rel);
+      // Without the staged blob, `git checkout-index` cannot write the file into the copy.
+      const blob = git("rev-parse", `:${rel}`).trim();
+      fs.rmSync(path.join(scratch, ".git", "objects", blob.slice(0, 2), blob.slice(2)), {
+        force: true,
+      });
+
+      // The script alone: lint-staged would fail on the missing blob too.
+      const run = spawnSync("node", ["scripts/gate/bkit-check-staged.mjs"], {
+        cwd: scratch,
+        encoding: "utf-8",
+        timeout: 90_000,
+        env: env(),
+      });
+
+      expect(run.status, run.stderr).toBe(1);
+      expect(run.stderr).toContain("[bkit] git checkout-index:");
+      expect(leftovers()).toEqual([]);
+    },
+  );
 });
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 38055ea4d..71c1f91dc 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -33,3 +33,5 @@
 {"schema":3,"ts":1798603769121,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":32,"lastConfirmed":1798603769121}
 {"schema":3,"ts":1798604051461,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":33,"lastConfirmed":1798604051461}
 {"schema":3,"ts":1798604682436,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":34,"lastConfirmed":1798604682436}
+{"schema":3,"ts":1798604784584,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":35,"lastConfirmed":1798604784584}
+{"schema":3,"ts":1798605809220,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":36,"lastConfirmed":1798605809220}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index bd49d14dc..6ced23ca6 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1052,3 +1052,6 @@
 {"schema":3,"ts":1798583954724,"firstTs":1797733098235,"updates":3,"kind":"deferral","key":"1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"ship","step":"ship-deferred-sweep"},"references":["1041-host-neutral-install","#1318 — Protect the GitHub token in the Antigravity setup advice","https://github.com/cbartens/bkit/issues/1318"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"unjustified","summary":"An agent following the new `tracker-setup-github` action on an Antigravity-only install runs `agy mcp add` with the GitHub PAT and stops there: the token lands in plaintext in `~/.gemini/config/mcp_config.json` with no `chmod 600`, and an unset variable writes an empty `Bearer` header","remediation":"the `tracker-setup-github` action's Antigravity clause puts the token-safety steps from `.bkit/core/.bkit/providers.md:637-645` inline: prefer Marketplace plugin sign-in where offered; otherwise `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting that the token is stored in plaintext.","source":".bkit/core/engine/checks/after/github.ts:104","status":"TRIAGED","description":"Adjudicated unjustified by bkit ledgers triage for 1318-protect-github-token: every deferral test holds (bounded-remediation, in-scope-surface, no-external-blocker, own-declaration)."}
 {"schema":3,"ts":1798584006964,"firstTs":1797733098235,"updates":4,"kind":"deferral","key":"1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow","subagent":"bkit-ship-deferred-sweep","modelSource":"unavailable"},"references":["1041-host-neutral-install","#1318 — Protect the GitHub token in the Antigravity setup advice","https://github.com/cbartens/bkit/issues/1318","1318-protect-github-token","fe9d1a9fa","docs/plans/202612/1318-protect-github-token-plan.md"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"unjustified","summary":"An agent following the new `tracker-setup-github` action on an Antigravity-only install runs `agy mcp add` with the GitHub PAT and stops there: the token lands in plaintext in `~/.gemini/config/mcp_config.json` with no `chmod 600`, and an unset variable writes an empty `Bearer` header","description":"Out-of-goal MEDIUM build challenge finding of 1041-host-neutral-install at .bkit/core/engine/checks/after/github.ts:104. Fixed in #1318: the Antigravity clause of the `tracker-setup-github` action names the Marketplace plugin account sign-in first, else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, and says that the file holds the token in plain text; `dist/checks/after/github.js` carries the same text. Test: `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` passes. The reason `unjustified` comes from `bkit ledgers triage` for 1318-protect-github-token, where every deferral test holds (bounded-remediation, in-scope-surface, no-external-blocker, own-declaration). The command exempts an `out-of-goal` challenge row only when its key starts with the feature or issue being triaged, so it tested this row, which the challenge of 1041-host-neutral-install wrote with the reason `out-of-goal`.","remediation":"the `tracker-setup-github` action's Antigravity clause puts the token-safety steps from `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker inline: prefer Marketplace plugin sign-in where offered; otherwise `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting that the token is stored in plaintext.","source":".bkit/core/engine/checks/after/github.ts:104","status":"CLOSED"}
 {"schema":3,"ts":1798600476682,"firstTs":1798600476682,"updates":1,"kind":"deferral","key":"1321-commit-lint-staged-challenge-out-of-goal-lintstagedrc-json-6-2a6a700d","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1321-commit-lint-staged"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"An edit that another agent saves while a commit check passes is staged into that commit, unformatted and unlinted","description":"Out-of-goal MEDIUM build challenge finding at .lintstagedrc.json:6: An edit that another agent saves while a commit check passes is staged into that commit, unformatted and unlinted. Done when: a commit holds only the paths that were staged when its check started, or the check refuses the commit and names the added path. No agent can settle it: lint-staged has no flag that limits what it stages, so the fix is a new step in `.husky/pre-commit` or `bkit:gate:format`, both protected files that the plan leaves unchanged or does not name. The owner decides between that step, committing by path in a shared checkout, and accepting the window.. Tests: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `a passing commit check stages no file that was not staged before it` fails on the extra path in `git diff --cached --name-only`: run the repo's `bkit:gate:format` command, and let the scratch `bkit:lint:file` script append to a committed file and exit 0","remediation":"a commit holds only the paths that were staged when its check started, or the check refuses the commit and names the added path. No agent can settle it: lint-staged has no flag that limits what it stages, so the fix is a new step in `.husky/pre-commit` or `bkit:gate:format`, both protected files that the plan leaves unchanged or does not name. The owner decides between that step, committing by path in a shared checkout, and accepting the window.","source":".lintstagedrc.json:6","status":"OPEN"}
+{"schema":3,"ts":1798604686046,"firstTs":1798604686046,"updates":1,"kind":"deferral","key":"1321-commit-lint-staged-challenge-low-scripts-gate-bkit-check-staged-mjs-65-58b7821f","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1321-commit-lint-staged"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent's commit is refused for a lint error, and the refusal also tells it that `node_modules` is missing and asks whether it meant to install, although the checkout has its packages","description":"LOW build challenge finding at scripts/gate/bkit-check-staged.mjs:65: An agent's commit is refused for a lint error, and the refusal also tells it that `node_modules` is missing and asks whether it meant to install, although the checkout has its packages. Done when: a lint refusal in a checkout that has `node_modules` prints the lint error and no advice to install packages, and the temporary folder is still removed without touching the checkout's `node_modules`. The script is a protected file, and `build-decision-1-3.md` Q1 approves creating it for the private copy, so the caller confirms that this approval covers the edit","source":"scripts/gate/bkit-check-staged.mjs:65","status":"OPEN"}
+{"schema":3,"ts":1798604686049,"firstTs":1798604686049,"updates":1,"kind":"deferral","key":"1321-commit-lint-staged-challenge-low-scripts-gate-bkit-check-staged-mjs-61-05bf0adc","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1321-commit-lint-staged"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A developer hides a local edit to a root file such as `.mcp.json` with `git update-index --skip-worktree`, and every later commit of an engine or hook source is refused","description":"LOW build challenge finding at scripts/gate/bkit-check-staged.mjs:61: A developer hides a local edit to a root file such as `.mcp.json` with `git update-index --skip-worktree`, and every later commit of an engine or hook source is refused. Done when: a skip-worktree flag on a file outside the commit does not decide whether the commit passes, and the copy holds the index content of that file. Passing `--ignore-skip-worktree-bits` to `checkout-index` did this in the scratch clone: the check and `lint-staged` both exited 0. The script is a protected file, as in TASK 1","source":"scripts/gate/bkit-check-staged.mjs:61","status":"OPEN"}
+{"schema":3,"ts":1798604718424,"firstTs":1798604718424,"updates":1,"kind":"deferral","key":"1321-commit-lint-staged-interrupted-staged-check-leaves-its-copy-in-tmp","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1321-commit-lint-staged"],"type":"issue","category":"maintainability","severity":"LOW","reason":"low-severity","summary":"An interrupted commit check leaves its private copy of the staged files, about 23 MB, in tmp/check-staged-*","description":"LOW point of the landing review of bb5cc1c1d..28376f1d0. scripts/gate/bkit-check-staged.mjs removes its copy in a finally block, which does not run when the process is killed or interrupted with Ctrl-C. The folder is git-ignored and holds only tracked content. Done when: an interrupted check leaves no folder behind, or the next check removes it.","source":"scripts/gate/bkit-check-staged.mjs","status":"OPEN"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index bdb6b0c4f..5a893a662 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -184,3 +184,4 @@
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
 {"schema":3,"ts":1798602142090,"firstTs":1798602142090,"updates":1,"kind":"knowledge","key":"oxlint-on-a-private-copy-under-a-gitignored-folder-lints-nothing","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1321-commit-lint-staged","scripts/gate/bkit-check-staged.mjs"],"category":"tooling","status":"ACTIVE","summary":"oxlint skips files that .gitignore lists, so a check on a copy under tmp/ needs --no-ignore","description":"Symptom: oxlint on a private copy of staged files under tmp/ passes without linting, because bkit:lint:file sets --no-error-on-unmatched-pattern. Root cause: oxlint applies the repo's .gitignore, which lists tmp/. Fix: pass --no-ignore with the file list, as scripts/gate/bkit-check-staged.mjs does."}
+{"schema":3,"ts":1798605364491,"firstTs":1798602142090,"updates":2,"kind":"knowledge","key":"oxlint-on-a-private-copy-under-a-gitignored-folder-lints-nothing","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1321-commit-lint-staged","scripts/gate/bkit-check-staged.mjs"],"category":"tooling","status":"SUPERSEDED","summary":"oxlint 1.98.0 skips git-ignored files only when it walks a folder, so a check that names the files of a private copy under tmp/ needs no --no-ignore","description":"oxlint 1.98.0 skips git-ignored files only when it walks a folder. A file given by name is linted, also with --no-error-on-unmatched-pattern, so a check on a private copy under tmp/ needs no --no-ignore."}
diff --git a/docs/testing.md b/docs/testing.md
index a1b2b3ed6..dbbcfa4c8 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -958,7 +958,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/json-parse-owner.test.ts` | Unit | No non-test `.ts` under `.bkit/core/engine/` except `shared/json.ts` has a `JSON.parse` inside a `try` statement (block, `catch` or `finally`); a failed parse goes through `parseJson` / `readJsonFile`. Lists `file:line` per finding. Parses with prettier's bundled TypeScript parser (TypeScript 7 has no JS compiler API). Unguarded `JSON.parse` (deep clones, bkit-owned templates, fail-closed teardown) is allowed. |
 | `.bkit/core/engine/audits/templates/branding.test.ts` | Unit | Branding guard: template script names that run bkit code start `bkit:`, template file names, workflow and job display names and the shipped Vale style start `bkit-` / `Bkit`; each rule runs on a seeded negative. |
 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | Unit | Every template has an entry; each repo-root copy equals the template after its listed edits (placeholder / adapt / bkit-only), else the test fails. Change a copy → list the edit there. |
-| `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | Integration | The repo's `bkit:gate:format` (`scripts/gate/bkit-check-staged.mjs`, then lint-staged) in a scratch git repo: a staged engine file with a lint error and a badly formatted hook source or host hook driver are refused, named and left unchanged; an unstaged lint error or async change does not decide; a refused commit keeps an edit made during the check; `git commit -- {path}` checks that commit's content; a commit that only deletes passes; no temporary folder is left. |
+| `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | Integration | The repo's `bkit:gate:format` (`scripts/gate/bkit-check-staged.mjs`, then lint-staged) in a scratch git repo: a staged engine file with a lint error and a badly formatted hook source or host hook driver are refused, named and left unchanged; an unstaged lint error or async change does not decide; a refused commit keeps an edit made during the check; `git commit -- {path}` checks that commit's content; a commit made with literal pathspecs is checked; a failed export of the staged files refuses the commit; a commit that only deletes passes; no temporary folder is left. |
 | `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts` | Integration | bkit's own `bkit:test:file` (`scripts/ci/bkit-test-file.mjs`) on a `.bats`, a `node:test` `.mjs` and a Vitest file: the JUnit report at `$BKIT_TEST_REPORT` holds the named test passed (read with the audit's `parseJunit` / `judgeGreen`); unset report path leaves the test file untouched; files of two runners → exit 2; a `node:test` file whose test awaits a never-exiting child exits 1 within the limit, reported as a failure. `bkit:lint:file` exits 0 on each kind. |
 | `.bkit/core/engine/audits/repo/check-dist.integration.test.ts` | Integration | `scripts/gate/bkit-check-dist.mjs` in a scratch git repo: a staged edit with a matching staged `dist/` passes beside an unstaged engine edit; a stale staged `dist/` exits 1 with `[bkit] dist/ is stale`; the working tree's `dist/` bytes and `tmp/` stay untouched; a staged `dist/` file shadowed by a tab-named twin exits 1 as stale; a staged `dist/` that matches the build only through a `.gitattributes` filter exits 1 as stale; a staged `tsconfig.json` with `noEmit` and no staged `dist/` exits 1 with `[bkit] the staged tree compiles to no file under dist/`; `--ref=<commit>` judges that commit: a stale commit fails while the fix is staged, a correct commit passes beside an unrelated staged engine edit, a `--ref` value that is empty, starts with `-` or is not a commit exits 1 with `[bkit] --ref value is not a commit` and leaves no scratch folder; without `--ref` the index is read. |
 | `.bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts` | Integration | A nested Vitest run whose `TMPDIR` is inside a throwaway checkout: with `vitest.setup.ts`, git finds no repo from a plain temp folder and still finds a temp folder's own repo; a CONTROL without it finds the checkout. |
diff --git a/scripts/gate/bkit-check-staged.mjs b/scripts/gate/bkit-check-staged.mjs
index 6ced97a65..eb4330f71 100644
--- a/scripts/gate/bkit-check-staged.mjs
+++ b/scripts/gate/bkit-check-staged.mjs
@@ -20,8 +20,12 @@ const HOOKS = [
 const EXPORTED = [".bkit/core", "scripts", "tests", ":(glob)*"];
 
 function git(cwd, args, options = {}) {
+  // `git --literal-pathspecs commit` hands this to the hook, and it turns `:(glob)` literal.
+  const env = { ...process.env };
+  delete env.GIT_LITERAL_PATHSPECS;
   const result = spawnSync("git", args, {
     cwd,
+    env,
     encoding: "utf-8",
     maxBuffer: 256 * 1024 * 1024,
     ...options,
@@ -61,10 +65,7 @@ function run() {
     git(repo, ["checkout-index", "-z", "--stdin", `--prefix=${copy}/`], { input });
 
     let code = 0;
-    // `--no-ignore`: `.gitignore` lists `tmp/`, so oxlint would skip every file of the copy.
-    if (engine.length > 0 && !passes(copy, "pnpm", ["bkit:lint:file", "--no-ignore", ...engine])) {
-      code = 1;
-    }
+    if (engine.length > 0 && !passes(copy, "pnpm", ["bkit:lint:file", ...engine])) code = 1;
     if (hooks.length > 0 && !passes(copy, "prettier", ["--check", ...hooks])) code = 1;
     return code;
   } finally {
