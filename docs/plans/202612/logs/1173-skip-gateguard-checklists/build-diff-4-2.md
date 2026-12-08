diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 1b1e3beeb..6dcd84fa6 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -588,37 +588,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 2af143380..2e4176a2e 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -568,37 +568,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1514,12 +1494,6 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
-/** The main checkout's top folder (the parent of the git common directory), or null. */
-function mainCheckout(ctx) {
-  const common = ctx && ctx.guard && ctx.guard.commonDir;
-  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
-}
-
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1537,7 +1511,6 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
-    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2153,20 +2126,17 @@ function underTmp(rel) {
 }
 
 /**
- * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
- * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
- * own `tmp` folder is scratch.
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or is a system temp
+ * folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one (real paths).
  */
-function scratchTarget(top, abs, main) {
+function scratchTarget(top, abs) {
   const real = realPathOf(abs);
+  const outside = (rel) => rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
   const rel = path.relative(realPathOf(top), real);
-  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
-    return underTmp(rel);
-  }
-  if (!main) return true;
-  const inMain = path.relative(realPathOf(main), real);
-  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
-  return underTmp(inMain);
+  if (!outside(rel)) return underTmp(rel);
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some(
+    (dir) => !outside(path.relative(realPathOf(dir), real)),
+  );
 }
 
 /**
@@ -2184,7 +2154,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs, st.main)) return;
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 53c3a6c44..e82e77f08 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -445,7 +445,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 <!-- prettier-ignore -->
 | Hook | Fires on | Injects | Hosts | Canonical text |
 | --- | --- | --- | --- | --- |
-| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
 | Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 6b2f23e41..a14db807f 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -288,8 +288,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing, but the main checkout of the same repository, seen from a linked worktree, is not outside it (only its `tmp/` is) | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
-| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist, and the edit tools still refuse an outside-repository write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
@@ -411,7 +411,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once. The main checkout of the same repository, seen from a linked worktree, is not outside it: only its own `tmp/` is scratch.
+- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index 6c7aad93f..b0088422a 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -1611,6 +1611,33 @@ it("edit tiers › a write outside the repo is refused once, then runs with no c
   });
 });
 
+it("edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist", async () => {
+  // the folder sits under the bkit repo-root tmp/, which is neither the scratch repository's tmp/ nor a system temp folder
+  const rootTmp = path.join(process.cwd(), "tmp");
+  fs.mkdirSync(rootTmp, { recursive: true });
+  const folder = fs.realpathSync(fs.mkdtempSync(path.join(rootTmp, "gg-parity-outside-repo-")));
+  try {
+    fs.writeFileSync(path.join(folder, "notes.txt"), "notes\n");
+    await inEditTierRepo(async () => {
+      const file = path.join(folder, "notes.txt");
+      for (const host of HOSTS) {
+        const outcomes = await editCalls(host, file, 4);
+        expect(
+          outcomes.map((o) => o.blocked),
+          host,
+        ).toEqual(onceThenRuns(host));
+        expect(outcomes[0].advisory, `${host} #1`).not.toContain("First edit to");
+        expect(outcomes[1].advisory, `${host} #2`).toMatch(/First edit to|New file/);
+        for (const [i, outcome] of outcomes.slice(2).entries()) {
+          expect(outcome.advisory, `${host} #${i + 3}`).toBe("");
+        }
+      }
+    });
+  } finally {
+    fs.rmSync(folder, { recursive: true, force: true });
+  }
+});
+
 /** Writes `rel` (with its folders) under the scratch repository the test is running in. */
 function touchInRepo(rel: string): void {
   const abs = path.join(process.cwd(), rel);
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index d857f8829..7479a2714 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -959,9 +959,9 @@ it("scratch › isScratchPath is true for a path under the repo-root tmp/, from
 it("scratch › isScratchPath is true for a path outside the repository", () => {
   const isScratchPath = isScratchPathOf();
   const repo = scratchRepo("scratch-repo");
-  const outside = path.join(tmp, "elsewhere", "notes.md");
+  const outside = path.join(os.tmpdir(), "bkit-scratch-notes.md");
   expect(isScratchPath(outside, repo)).toBe(true);
-  expect(isScratchPath("../elsewhere/notes.md", repo)).toBe(true);
+  expect(isScratchPath(path.relative(repo, outside), repo)).toBe(true);
 });
 
 it("scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory", () => {
@@ -986,6 +986,21 @@ it("scratch › isScratchPath compares real paths, so a symlinked spelling of th
   expect(isScratchPath(path.join(link, "tmp", "a.md"), repo)).toBe(true);
 });
 
+const rootTmpFixtures: string[] = [];
+
+afterEach(() => {
+  for (const dir of rootTmpFixtures.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
+});
+
+/** A unique folder under the repo-root `tmp/`, removed after the test: a path outside it is not in a system temp folder. */
+function rootTmpFixture(): string {
+  const base = path.resolve("tmp");
+  fs.mkdirSync(base, { recursive: true });
+  const dir = fs.realpathSync(fs.mkdtempSync(path.join(base, "guard-tiers-")));
+  rootTmpFixtures.push(dir);
+  return dir;
+}
+
 /** A checkout context: the guard carries `commonDir` and `root`, as the shell guard finds them in a repository. */
 const checkoutCtx = (repo: string) => ({
   cwd: repo,
@@ -1002,7 +1017,7 @@ it("scratch › a shell write whose every target is under tmp/ or outside the re
   };
   const repo = scratchRepo("scratch-repo");
   fs.mkdirSync(path.join(repo, "tmp"));
-  const outside = "/opt/bkit-scratch/notes.ts";
+  const outside = path.join(os.tmpdir(), "bkit-scratch-notes.ts");
   for (const command of ["echo x > tmp/notes.md", `echo x > ${outside}`, "prettier --write tmp/"]) {
     const verdict = classifyShell(command, "claude", checkoutCtx(repo)) as EditVerdict;
     expect({ command, edit: verdict?.tier === "edit" }).toEqual({ command, edit: false });
@@ -1051,7 +1066,8 @@ it("scratch › a computed target beside a tmp/ target keeps the edit verdict wi
 
 /** A main checkout with a linked worktree at `.worktrees/feat`, laid out the way git writes it. */
 function linkedWorktree(name: string): { main: string; worktree: string } {
-  const main = scratchRepo(name);
+  const main = path.join(rootTmpFixture(), name);
+  fs.mkdirSync(path.join(main, ".git"), { recursive: true });
   const worktree = path.join(main, ".worktrees", "feat");
   const admin = path.join(main, ".git", "worktrees", "feat");
   fs.mkdirSync(worktree, { recursive: true });
@@ -1086,10 +1102,98 @@ it("scratch › isScratchPath from a linked worktree is false for a main-checkou
   const isScratchPath = isScratchPathOf();
   const { main, worktree } = linkedWorktree("scratch-main");
   expect(isScratchPath(path.join(main, "src", "a.ts"), worktree)).toBe(false);
-  expect(isScratchPath(path.join(main, "tmp", "notes.md"), worktree)).toBe(true);
+  expect(isScratchPath(path.join(main, "tmp", "notes.md"), worktree)).toBe(false);
   expect(isScratchPath(path.join(main, "elsewhere-notes.md"), worktree)).toBe(false);
 });
 
+it("scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const outer = rootTmpFixture();
+  fs.mkdirSync(path.join(outer, ".git"));
+  fs.mkdirSync(path.join(outer, "src"));
+  const consumer = path.join(outer, "tmp", "consumer");
+  fs.mkdirSync(path.join(consumer, ".git"), { recursive: true });
+  const ctx = {
+    cwd: consumer,
+    root: consumer,
+    dirs: [consumer],
+    guard: {
+      mode: "chat",
+      location: "main",
+      commonDir: path.join(consumer, ".git"),
+      root: consumer,
+    },
+  };
+  const verdict = classifyShell("sed -i s/a/b/ ../../src/a.ts", "claude", ctx) as EditVerdict;
+  expect(verdict?.tier).toBe("edit");
+});
+
+it("scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository", () => {
+  const isScratchPath = isScratchPathOf();
+  const outer = rootTmpFixture();
+  fs.mkdirSync(path.join(outer, ".git"));
+  fs.mkdirSync(path.join(outer, "src"));
+  const consumer = path.join(outer, "tmp", "consumer");
+  fs.mkdirSync(path.join(consumer, ".git"), { recursive: true });
+  expect(isScratchPath(path.join(outer, "src", "a.ts"), consumer)).toBe(false);
+  expect(isScratchPath("../../src/a.ts", consumer)).toBe(false);
+  expect(isScratchPath("tmp/notes.md", consumer)).toBe(true);
+});
+
+it("scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder", () => {
+  const isScratchPath = isScratchPathOf();
+  const fixture = rootTmpFixture();
+  const repo = path.join(fixture, "repo");
+  fs.mkdirSync(path.join(repo, ".git"), { recursive: true });
+  fs.mkdirSync(path.join(fixture, "elsewhere"));
+  expect(isScratchPath(path.join(fixture, "elsewhere", "notes.md"), repo)).toBe(false);
+  expect(isScratchPath("../elsewhere/notes.md", repo)).toBe(false);
+  expect(isScratchPath(path.join(os.tmpdir(), "bkit-scratch-notes.md"), repo)).toBe(true);
+});
+
+it("scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const fixture = rootTmpFixture();
+  const repo = path.join(fixture, "repo");
+  fs.mkdirSync(path.join(repo, ".git"), { recursive: true });
+  const opt = classifyShell(
+    "echo x > /opt/bkit-scratch/notes.ts",
+    "claude",
+    checkoutCtx(repo),
+  ) as EditVerdict;
+  expect(opt?.tier).toBe("edit");
+  // the parent of the repository root is outside it
+  const parent = classifyShell("prettier --write ..", "claude", checkoutCtx(repo)) as EditVerdict;
+  expect(parent?.tier).toBe("edit");
+  // a sibling worktree beside the main checkout
+  const main = path.join(fixture, "main");
+  const worktree = path.join(fixture, "x");
+  const admin = path.join(main, ".git", "worktrees", "x");
+  fs.mkdirSync(admin, { recursive: true });
+  fs.mkdirSync(path.join(worktree, "src"), { recursive: true });
+  fs.mkdirSync(path.join(fixture, "y", "src"), { recursive: true });
+  fs.writeFileSync(path.join(admin, "commondir"), "../..\n");
+  fs.writeFileSync(path.join(admin, "gitdir"), `${path.join(worktree, ".git")}\n`);
+  fs.writeFileSync(path.join(worktree, ".git"), `gitdir: ${admin}\n`);
+  const ctx = {
+    cwd: worktree,
+    root: worktree,
+    dirs: [worktree],
+    guard: {
+      mode: "chat",
+      location: "feature",
+      commonDir: path.join(main, ".git"),
+      root: worktree,
+    },
+  };
+  const sibling = classifyShell("echo x > ../y/src/a.ts", "claude", ctx) as EditVerdict;
+  expect(sibling?.tier).toBe("edit");
+});
+
 it("scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file", () => {
   const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
     classifyShell: Classify;
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index d61d36603..99913d63d 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -432,37 +432,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.bkit/core/hooks/guardrails-cmd.js b/.bkit/core/hooks/guardrails-cmd.js
index 6137f9f02..7d559b4c2 100644
--- a/.bkit/core/hooks/guardrails-cmd.js
+++ b/.bkit/core/hooks/guardrails-cmd.js
@@ -290,12 +290,6 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
-/** The main checkout's top folder (the parent of the git common directory), or null. */
-function mainCheckout(ctx) {
-  const common = ctx && ctx.guard && ctx.guard.commonDir;
-  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
-}
-
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -313,7 +307,6 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
-    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index ae8ff3b8c..d606cbba2 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -33,20 +33,17 @@ function underTmp(rel) {
 }
 
 /**
- * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
- * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
- * own `tmp` folder is scratch.
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or is a system temp
+ * folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one (real paths).
  */
-function scratchTarget(top, abs, main) {
+function scratchTarget(top, abs) {
   const real = realPathOf(abs);
+  const outside = (rel) => rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
   const rel = path.relative(realPathOf(top), real);
-  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
-    return underTmp(rel);
-  }
-  if (!main) return true;
-  const inMain = path.relative(realPathOf(main), real);
-  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
-  return underTmp(inMain);
+  if (!outside(rel)) return underTmp(rel);
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some(
+    (dir) => !outside(path.relative(realPathOf(dir), real)),
+  );
 }
 
 /**
@@ -64,7 +61,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs, st.main)) return;
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 898e1210b..2faf12145 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -47,3 +47,4 @@
 {"schema":3,"ts":1796426709994,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":12,"lastConfirmed":1796426709994}
 {"schema":3,"ts":1796440437472,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":13,"lastConfirmed":1796440437472}
 {"schema":3,"ts":1796539999916,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":14,"lastConfirmed":1796539999916}
+{"schema":3,"ts":1796540636568,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` \"edit tiers › a write outside the repo is refused once, then runs with no checklist\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e05b4c2fcc990ab6a22971522c0afbce0ff6ddb9"},"recurrenceCount":1}
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 4356d4aca..344d307f6 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -445,7 +445,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 <!-- prettier-ignore -->
 | Hook | Fires on | Injects | Hosts | Canonical text |
 | --- | --- | --- | --- | --- |
-| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
 | Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 4cae27689..3171c274b 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -288,8 +288,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing, but the main checkout of the same repository, seen from a linked worktree, is not outside it (only its `tmp/` is) | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
-| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist, and the edit tools still refuse an outside-repository write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
@@ -411,7 +411,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once. The main checkout of the same repository, seen from a linked worktree, is not outside it: only its own `tmp/` is scratch.
+- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
diff --git a/.bkit/version b/.bkit/version
index c6b1b95d0..e59111124 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,21 +208,21 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "c1b34cd55d1e73140812432ec575971a2d417a856ecdff9f5cd23766bad99f9d",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "998f2693da1e15ed72dba3c08a6efbd5c539a8c2c0d7f9f03ad18fc9672527ea",
-    ".bkit/prompts.md": "2512f066b0ea4c8097c22a96bf0b1504e87ceff8f2a1e3d857b0428223185a1b",
+    ".bkit/providers.md": "26042d5d76f67e1c45e50c2c82e66470b9754119952a5432c160cb237bac2f0d",
+    ".bkit/prompts.md": "fac74cadf0adc5584c3d80c6b78e593954518342c63c4fe62c17e0c4d65a3af8",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "bbcf8d4cc4e61acc75732f66aa9c1ab2dfe7290ecd90b5de55d369a4e354a976",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "f64c80e506ae0645ad84e17069dd322d167a01fe2f94d7d8e4ca6631ae2a0380",
-    ".claude/hooks/bkit-guardrails.cjs": "8c70c696fb0c897215c5a072986ca33e065370c56c17acf1c848dd1f1dcd41f8",
+    ".claude/hooks/bkit-gateguard.cjs": "7d10eec310a97648f5756de344e3dd2afa3176bf19f28d2570f46d6badeb34ae",
+    ".claude/hooks/bkit-guardrails.cjs": "05510a88f80be5c3f836965f3b07884dcf8f8e97c5ea6c6a74871902c0656712",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "02f1ddd37756560fdf897296cf5cad39e3aa799933320236a27547676ddbb0bb",
-    ".codex/hooks/bkit-guardrails.cjs": "a9c4c23664bcac6393caec5ad5c997a293d41a0d0cec747508805a61af72128d",
-    ".cursor/hooks/bkit-gateguard.cjs": "dcf9a55a12c12876471a5172163a10afb50adcfec5205677f238d14eadeb4a8b",
-    ".cursor/hooks/bkit-guardrails.cjs": "41e808bc22c6b5fa316061afd816b36484b2233757d935a60eba96efdb580bc6",
+    ".codex/hooks/bkit-gateguard.cjs": "6d372577c600b88268636a6a037b0fdb7ea934a5421c65d42d03cb53085a904e",
+    ".codex/hooks/bkit-guardrails.cjs": "93e95932e095e78ac6c8f36e6876da97f518d34cd941a098c0f902fd619e3482",
+    ".cursor/hooks/bkit-gateguard.cjs": "c9340dc3743ba4e36bd1e612ea8118edd9f82dcf843c054d68ee998069a640d0",
+    ".cursor/hooks/bkit-guardrails.cjs": "8012747b1b204b2f9a9521e0db213d1629de296e8e9b5598b04ad5c4a1525eac",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "2ea463e1ab02418e24ec7adb7b8bf69584cbe1963b89dbba694f9409f23c2eb6",
+    ".opencode/plugin/bkit-gateguard.js": "64fbc0d4faa586ff30a75556ed97a14a6ff465bbd3afda6dec05e38c7455c2f4",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "f26366024dc96ebf9f70c3b8112e55069566dfc5c93a8fe41009ebf4e744f170",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "490023b9e7d6caba24d9c916d2c03f70f69e1c29e3ffce73b326847c616d4318"
+    ".opencode/plugin/bkit-guardrails.js": "13ea7c08ae4fea858677b84696fd093f3d4d81f9174d8e18d9fbcf81c0af8222"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index a93918490..d5fd7eaa7 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -576,37 +576,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 96e09d5fe..e651ea59c 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -569,37 +569,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1515,12 +1495,6 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
-/** The main checkout's top folder (the parent of the git common directory), or null. */
-function mainCheckout(ctx) {
-  const common = ctx && ctx.guard && ctx.guard.commonDir;
-  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
-}
-
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1538,7 +1512,6 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
-    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2154,20 +2127,17 @@ function underTmp(rel) {
 }
 
 /**
- * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
- * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
- * own `tmp` folder is scratch.
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or is a system temp
+ * folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one (real paths).
  */
-function scratchTarget(top, abs, main) {
+function scratchTarget(top, abs) {
   const real = realPathOf(abs);
+  const outside = (rel) => rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
   const rel = path.relative(realPathOf(top), real);
-  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
-    return underTmp(rel);
-  }
-  if (!main) return true;
-  const inMain = path.relative(realPathOf(main), real);
-  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
-  return underTmp(inMain);
+  if (!outside(rel)) return underTmp(rel);
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some(
+    (dir) => !outside(path.relative(realPathOf(dir), real)),
+  );
 }
 
 /**
@@ -2185,7 +2155,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs, st.main)) return;
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 5762ff876..a4f370c5a 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -590,37 +590,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 40b7e4c02..c3e4b21b2 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -567,37 +567,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1513,12 +1493,6 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
-/** The main checkout's top folder (the parent of the git common directory), or null. */
-function mainCheckout(ctx) {
-  const common = ctx && ctx.guard && ctx.guard.commonDir;
-  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
-}
-
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1536,7 +1510,6 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
-    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2152,20 +2125,17 @@ function underTmp(rel) {
 }
 
 /**
- * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
- * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
- * own `tmp` folder is scratch.
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or is a system temp
+ * folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one (real paths).
  */
-function scratchTarget(top, abs, main) {
+function scratchTarget(top, abs) {
   const real = realPathOf(abs);
+  const outside = (rel) => rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
   const rel = path.relative(realPathOf(top), real);
-  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
-    return underTmp(rel);
-  }
-  if (!main) return true;
-  const inMain = path.relative(realPathOf(main), real);
-  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
-  return underTmp(inMain);
+  if (!outside(rel)) return underTmp(rel);
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some(
+    (dir) => !outside(path.relative(realPathOf(dir), real)),
+  );
 }
 
 /**
@@ -2183,7 +2153,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs, st.main)) return;
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 7fd284fb7..6913d9d96 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -578,37 +578,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 95611933f..e1edffc7e 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -557,37 +557,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1503,12 +1483,6 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
-/** The main checkout's top folder (the parent of the git common directory), or null. */
-function mainCheckout(ctx) {
-  const common = ctx && ctx.guard && ctx.guard.commonDir;
-  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
-}
-
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1526,7 +1500,6 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
-    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2142,20 +2115,17 @@ function underTmp(rel) {
 }
 
 /**
- * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
- * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
- * own `tmp` folder is scratch.
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or is a system temp
+ * folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one (real paths).
  */
-function scratchTarget(top, abs, main) {
+function scratchTarget(top, abs) {
   const real = realPathOf(abs);
+  const outside = (rel) => rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
   const rel = path.relative(realPathOf(top), real);
-  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
-    return underTmp(rel);
-  }
-  if (!main) return true;
-  const inMain = path.relative(realPathOf(main), real);
-  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
-  return underTmp(inMain);
+  if (!outside(rel)) return underTmp(rel);
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some(
+    (dir) => !outside(path.relative(realPathOf(dir), real)),
+  );
 }
 
 /**
@@ -2173,7 +2143,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs, st.main)) return;
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 15f31e759..01395c374 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -587,37 +587,17 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
-// folder whose `commondir` leads to the main `.git`), else null.
-function editMainCheckout(root) {
-  try {
-    const dotGit = path.join(root, ".git");
-    if (!fs.statSync(dotGit).isFile()) return null;
-    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
-    if (!m) return null;
-    const admin = path.resolve(root, m[1].trim());
-    const common = path.resolve(
-      admin,
-      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
-    );
-    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
-  } catch {
-    return null;
-  }
-}
-
-// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
-// repository above `cwd` that is not in the main checkout of the same repository (where only its
-// own `tmp/` is scratch). False when no repository is found.
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
   if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
-  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
-  if (!main) return true;
-  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
-  if (editRelOutside(inMain)) return true;
-  return inMain === "tmp" || inMain.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 5d562543c..0efde26a6 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -965,12 +965,6 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
-/** The main checkout's top folder (the parent of the git common directory), or null. */
-function mainCheckout(ctx) {
-  const common = ctx && ctx.guard && ctx.guard.commonDir;
-  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
-}
-
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -988,7 +982,6 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
-    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -1604,20 +1597,17 @@ function underTmp(rel) {
 }
 
 /**
- * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
- * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
- * own `tmp` folder is scratch.
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or is a system temp
+ * folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one (real paths).
  */
-function scratchTarget(top, abs, main) {
+function scratchTarget(top, abs) {
   const real = realPathOf(abs);
+  const outside = (rel) => rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
   const rel = path.relative(realPathOf(top), real);
-  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
-    return underTmp(rel);
-  }
-  if (!main) return true;
-  const inMain = path.relative(realPathOf(main), real);
-  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
-  return underTmp(inMain);
+  if (!outside(rel)) return underTmp(rel);
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some(
+    (dir) => !outside(path.relative(realPathOf(dir), real)),
+  );
 }
 
 /**
@@ -1635,7 +1625,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs, st.main)) return;
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 77d083e36..c084e55cc 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -333,3 +333,4 @@
 {"schema":3,"ts":1796537594819,"firstTs":1796537594819,"updates":1,"kind":"failure","key":"commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/hooks/gateguard-engine.js",".claude/hooks/bkit-gateguard.cjs","6bf296976","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-1.md"],"category":"infra","severity":"MEDIUM","summary":"A build commit's format hook rewraps a line in a hook source after `bkit upgrade` rendered the mirrors, so the committed mirrors no longer match the source and `bkit check` reports drift","description":"Seen in the 1173 build, group 3 verify on 2026-12-06. The plan-execute step ran `pnpm tsx .bkit/core/engine/cli.ts upgrade` and recorded `bkit check` exit 0. Its commit 6bf296976 then landed `.bkit/core/hooks/gateguard-engine.js` with `const common = path.resolve(` wrapped over four lines, while all eight rendered gateguard and guardrails mirrors (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/bkit-gateguard.js`) carry the same statement on one 101-character line. `pnpm tsx .bkit/core/engine/cli.ts check` after the commit exits 1 with 10 writes (nine hook mirrors and `.bkit/version`). The commit-time formatter rewrites the source, which is formatted, but not the mirrors, which are prettier-ignored. Open work: render the mirrors after the commit-time formatter runs, or run the formatter on hook sources before the upgrade step.","status":"OPEN"}
 {"schema":3,"ts":1796537599459,"firstTs":1796537594819,"updates":2,"kind":"failure","key":"commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/hooks/gateguard-engine.js",".claude/hooks/bkit-gateguard.cjs","6bf296976","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-1.md"],"category":"infra","severity":"MEDIUM","summary":"A build commit's format hook rewraps a line in a hook source after `bkit upgrade` rendered the mirrors, so the committed mirrors no longer match the source and `bkit check` reports drift","description":"Seen in the 1173 build, group 3 verify on 2026-12-06. The plan-execute step ran `pnpm tsx .bkit/core/engine/cli.ts upgrade` and recorded `bkit check` exit 0. Its commit 6bf296976 then landed `.bkit/core/hooks/gateguard-engine.js` with `const common = path.resolve(` wrapped over four lines, while all eight rendered gateguard and guardrails mirrors (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/bkit-gateguard.js`) carry the same statement on one 102-character line. `pnpm tsx .bkit/core/engine/cli.ts check` after the commit exits 1 with 10 writes (nine hook mirrors and `.bkit/version`). The commit-time formatter rewrites the source, which is formatted, but not the mirrors, which are prettier-ignored. Open work: render the mirrors after the commit-time formatter runs, or run the formatter on hook sources before the upgrade step.","status":"OPEN"}
 {"schema":3,"ts":1796539601732,"firstTs":1796539601732,"updates":1,"kind":"failure","key":"nested-repo-shell-write-to-outer-ledger-not-hard-denied","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":[".bkit/core/hooks/guardrails-tiers.js","docs/decisions.jsonl","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-2.md","d437ec4c5"],"category":"security","severity":"LOW","summary":"From a repository nested inside another repository, a shell write to the outer project's `docs/decisions.jsonl` is not hard-denied","description":"Found by the 1173 build challenge round 2 (reviewer 2) on 2026-12-06; present on dev at d437ec4c5, before the 1173 change. When the agent's working directory is a repository nested inside another repository (for example a clone under the outer repository's `tmp/`), a shell write such as `echo x >> ../../docs/decisions.jsonl` reaches the outer project's ledger without the ledger hard deny. `protectedRoots` in `.bkit/core/hooks/guardrails-tiers.js:1148` lists the evidence root, the workspace root, the working directory and the main checkout, but no enclosing repository, so the ledger and live-file deny never sees the outer project's paths. Open work: decide whether `protectedRoots` includes an enclosing repository, and add a test for the nested layout.","status":"OPEN"}
+{"schema":3,"ts":1796540876790,"firstTs":1796540876790,"updates":1,"kind":"failure","key":"takeover-cannot-rename-earlier-planned-test","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"references":[".bkit/core/engine/commands/workflow/steps.ts",".bkit/core/engine/commands/workflow/tests.ts","docs/plans/202612/1173-skip-gateguard-checklists-plan.md",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"category":"workflow","severity":"LOW","summary":"A later task that takes over an earlier task's planned test cannot rename it, so a test whose behaviour flips keeps a name that is now false","description":"Found by the 1173 build (group 4, task 10) on 2026-12-06. `steps finish build-plan-tests` lets a later task change an earlier task's planned test only when the later task's TEST FIRST names it with the same name (`sameTestName` in `.bkit/core/engine/commands/workflow/tests.ts`, checked at `.bkit/core/engine/commands/workflow/steps.ts:2134`); a renamed test is refused as an untouched earlier test. Task 10 flips `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` to assert false for both, so the takeover keeps a name that says true. The build renames it in one commit after the workflow's last step. Open work: let a takeover rename the test it takes over.","status":"OPEN"}
