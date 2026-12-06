diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 93f3dd9d1..1b1e3beeb 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -588,12 +588,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 1a1e8a7c0..2af143380 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -568,12 +568,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1489,6 +1514,12 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
+/** The main checkout's top folder (the parent of the git common directory), or null. */
+function mainCheckout(ctx) {
+  const common = ctx && ctx.guard && ctx.guard.commonDir;
+  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
+}
+
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1506,6 +1537,7 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
+    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2116,16 +2148,25 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
-/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
-function scratchTarget(top, abs) {
-  const rel = path.relative(realPathOf(top), realPathOf(abs));
-  return (
-    rel === ".." ||
-    rel.startsWith(".." + path.sep) ||
-    path.isAbsolute(rel) ||
-    rel === "tmp" ||
-    rel.startsWith("tmp" + path.sep)
-  );
+function underTmp(rel) {
+  return rel === "tmp" || rel.startsWith("tmp" + path.sep);
+}
+
+/**
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
+ * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
+ * own `tmp` folder is scratch.
+ */
+function scratchTarget(top, abs, main) {
+  const real = realPathOf(abs);
+  const rel = path.relative(realPathOf(top), real);
+  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
+    return underTmp(rel);
+  }
+  if (!main) return true;
+  const inMain = path.relative(realPathOf(main), real);
+  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
+  return underTmp(inMain);
 }
 
 /**
@@ -2143,7 +2184,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs)) return;
+  if (st.top && scratchTarget(st.top, abs, st.main)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
@@ -2207,7 +2248,10 @@ function addWriterWrites(st, c, program, targets, cwd) {
   if (pathKind(into) !== "folder") return;
   const named = program === "mv" ? sources : operands(c.words.slice(1)).slice(0, -1);
   for (const src of named) {
-    if (!c.dyn.includes(src)) addWritten(st, c, path.join(into, path.basename(src)), cwd, false);
+    if (c.dyn.includes(src)) continue;
+    const moved = path.join(into, path.basename(src));
+    addWritten(st, c, moved, cwd, false);
+    addEvidenceTarget(st, moved, null, false);
   }
 }
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index d788a57ea..6b2f23e41 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -288,8 +288,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
-| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets nothing | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing, but the main checkout of the same repository, seen from a linked worktree, is not outside it (only its `tmp/` is) | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist, and the edit tools still refuse an outside-repository write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
@@ -411,7 +411,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once.
+- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once. The main checkout of the same repository, seen from a linked worktree, is not outside it: only its own `tmp/` is scratch.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index ad7ecbf44..d857f8829 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -1048,3 +1048,62 @@ it("scratch › a computed target beside a tmp/ target keeps the edit verdict wi
   expect(verdict?.edits?.uncertain).toContain("unresolved-target");
   expect(verdict?.edits?.targets).not.toContain("tmp/a.md");
 });
+
+/** A main checkout with a linked worktree at `.worktrees/feat`, laid out the way git writes it. */
+function linkedWorktree(name: string): { main: string; worktree: string } {
+  const main = scratchRepo(name);
+  const worktree = path.join(main, ".worktrees", "feat");
+  const admin = path.join(main, ".git", "worktrees", "feat");
+  fs.mkdirSync(worktree, { recursive: true });
+  fs.mkdirSync(admin, { recursive: true });
+  fs.writeFileSync(path.join(admin, "commondir"), "../..\n");
+  fs.writeFileSync(path.join(admin, "gitdir"), `${path.join(worktree, ".git")}\n`);
+  fs.writeFileSync(path.join(worktree, ".git"), `gitdir: ${admin}\n`);
+  return { main, worktree };
+}
+
+it("scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const { main, worktree } = linkedWorktree("scratch-main");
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
+  const verdict = classifyShell("echo x > ../../src/a.ts", "claude", ctx) as EditVerdict;
+  expect(verdict?.tier).toBe("edit");
+});
+
+it("scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/", () => {
+  const isScratchPath = isScratchPathOf();
+  const { main, worktree } = linkedWorktree("scratch-main");
+  expect(isScratchPath(path.join(main, "src", "a.ts"), worktree)).toBe(false);
+  expect(isScratchPath(path.join(main, "tmp", "notes.md"), worktree)).toBe(true);
+  expect(isScratchPath(path.join(main, "elsewhere-notes.md"), worktree)).toBe(false);
+});
+
+it("scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const repo = scratchRepo("scratch-repo");
+  fs.mkdirSync(path.join(repo, "src"));
+  fs.mkdirSync(path.join(repo, "tmp", "old"), { recursive: true });
+  const moved = classifyShell("mv tmp/draft.ts src/", "claude", checkoutCtx(repo)) as EditVerdict;
+  expect(moved?.tier).toBe("edit");
+  expect(moved?.edits?.targets).toContain("src/draft.ts");
+  const inside = classifyShell(
+    "mv tmp/draft.ts tmp/old/",
+    "claude",
+    checkoutCtx(repo),
+  ) as EditVerdict;
+  expect(inside?.tier === "edit").toBe(false);
+});
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 62a79d3cf..d61d36603 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -432,12 +432,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.bkit/core/hooks/guardrails-cmd.js b/.bkit/core/hooks/guardrails-cmd.js
index 7d559b4c2..6137f9f02 100644
--- a/.bkit/core/hooks/guardrails-cmd.js
+++ b/.bkit/core/hooks/guardrails-cmd.js
@@ -290,6 +290,12 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
+/** The main checkout's top folder (the parent of the git common directory), or null. */
+function mainCheckout(ctx) {
+  const common = ctx && ctx.guard && ctx.guard.commonDir;
+  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
+}
+
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -307,6 +313,7 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
+    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index 9f4da6edb..ae8ff3b8c 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -28,16 +28,25 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
-/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
-function scratchTarget(top, abs) {
-  const rel = path.relative(realPathOf(top), realPathOf(abs));
-  return (
-    rel === ".." ||
-    rel.startsWith(".." + path.sep) ||
-    path.isAbsolute(rel) ||
-    rel === "tmp" ||
-    rel.startsWith("tmp" + path.sep)
-  );
+function underTmp(rel) {
+  return rel === "tmp" || rel.startsWith("tmp" + path.sep);
+}
+
+/**
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
+ * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
+ * own `tmp` folder is scratch.
+ */
+function scratchTarget(top, abs, main) {
+  const real = realPathOf(abs);
+  const rel = path.relative(realPathOf(top), real);
+  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
+    return underTmp(rel);
+  }
+  if (!main) return true;
+  const inMain = path.relative(realPathOf(main), real);
+  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
+  return underTmp(inMain);
 }
 
 /**
@@ -55,7 +64,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs)) return;
+  if (st.top && scratchTarget(st.top, abs, st.main)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
@@ -119,7 +128,10 @@ function addWriterWrites(st, c, program, targets, cwd) {
   if (pathKind(into) !== "folder") return;
   const named = program === "mv" ? sources : operands(c.words.slice(1)).slice(0, -1);
   for (const src of named) {
-    if (!c.dyn.includes(src)) addWritten(st, c, path.join(into, path.basename(src)), cwd, false);
+    if (c.dyn.includes(src)) continue;
+    const moved = path.join(into, path.basename(src));
+    addWritten(st, c, moved, cwd, false);
+    addEvidenceTarget(st, moved, null, false);
   }
 }
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index ed5666b7a..4cae27689 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -288,8 +288,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
-| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets nothing | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing, but the main checkout of the same repository, seen from a linked worktree, is not outside it (only its `tmp/` is) | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist, and the edit tools still refuse an outside-repository write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
@@ -411,7 +411,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once.
+- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once. The main checkout of the same repository, seen from a linked worktree, is not outside it: only its own `tmp/` is scratch.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
diff --git a/.bkit/version b/.bkit/version
index a1c3790eb..c6b1b95d0 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,21 +208,21 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "c1b34cd55d1e73140812432ec575971a2d417a856ecdff9f5cd23766bad99f9d",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "2f9437eff6fe1bd4a1b499cd77bb59c51595b2e6129b0ae4fb09b26b4d0bdcf0",
+    ".bkit/providers.md": "998f2693da1e15ed72dba3c08a6efbd5c539a8c2c0d7f9f03ad18fc9672527ea",
     ".bkit/prompts.md": "2512f066b0ea4c8097c22a96bf0b1504e87ceff8f2a1e3d857b0428223185a1b",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "bbcf8d4cc4e61acc75732f66aa9c1ab2dfe7290ecd90b5de55d369a4e354a976",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "7bf0785671f4348da9d9bb462ac9a721ec116092b7b1c3e40ed96a3b93fa3d02",
-    ".claude/hooks/bkit-guardrails.cjs": "3871c10c6ff413fd3dbbbcdb2147f88872a399d35b647bee86d1188fe5e6a626",
+    ".claude/hooks/bkit-gateguard.cjs": "f64c80e506ae0645ad84e17069dd322d167a01fe2f94d7d8e4ca6631ae2a0380",
+    ".claude/hooks/bkit-guardrails.cjs": "8c70c696fb0c897215c5a072986ca33e065370c56c17acf1c848dd1f1dcd41f8",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "b6a54294a2ad618dab1358725596086b52857bf2c2bb205d3e31709fa3c32e74",
-    ".codex/hooks/bkit-guardrails.cjs": "208147378f17cddf4040068a0389004a7cbe0940a4e9197ec12d213102f5695d",
-    ".cursor/hooks/bkit-gateguard.cjs": "d7bd26a9994c5f901b1b5f4c810c113521f7b14e6ad46a7aa35427555c6c2b67",
-    ".cursor/hooks/bkit-guardrails.cjs": "494e8620d35550d1d7f77772ee9e20d9463c3b90766dfe2c25b25ecbec2e1f3b",
+    ".codex/hooks/bkit-gateguard.cjs": "02f1ddd37756560fdf897296cf5cad39e3aa799933320236a27547676ddbb0bb",
+    ".codex/hooks/bkit-guardrails.cjs": "a9c4c23664bcac6393caec5ad5c997a293d41a0d0cec747508805a61af72128d",
+    ".cursor/hooks/bkit-gateguard.cjs": "dcf9a55a12c12876471a5172163a10afb50adcfec5205677f238d14eadeb4a8b",
+    ".cursor/hooks/bkit-guardrails.cjs": "41e808bc22c6b5fa316061afd816b36484b2233757d935a60eba96efdb580bc6",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "dc0b46b0b21acb76b5a7419a14cb7f32a0fe7340698f8463893f1cadaf967833",
+    ".opencode/plugin/bkit-gateguard.js": "2ea463e1ab02418e24ec7adb7b8bf69584cbe1963b89dbba694f9409f23c2eb6",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "f26366024dc96ebf9f70c3b8112e55069566dfc5c93a8fe41009ebf4e744f170",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "e081b6178a5c4a61c347aeb1bffa5b87db41f27c83cdcf428c94621d43f382f1"
+    ".opencode/plugin/bkit-guardrails.js": "490023b9e7d6caba24d9c916d2c03f70f69e1c29e3ffce73b326847c616d4318"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 14091b75a..a93918490 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -576,12 +576,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index cf211c09a..96e09d5fe 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -569,12 +569,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1490,6 +1515,12 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
+/** The main checkout's top folder (the parent of the git common directory), or null. */
+function mainCheckout(ctx) {
+  const common = ctx && ctx.guard && ctx.guard.commonDir;
+  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
+}
+
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1507,6 +1538,7 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
+    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2117,16 +2149,25 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
-/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
-function scratchTarget(top, abs) {
-  const rel = path.relative(realPathOf(top), realPathOf(abs));
-  return (
-    rel === ".." ||
-    rel.startsWith(".." + path.sep) ||
-    path.isAbsolute(rel) ||
-    rel === "tmp" ||
-    rel.startsWith("tmp" + path.sep)
-  );
+function underTmp(rel) {
+  return rel === "tmp" || rel.startsWith("tmp" + path.sep);
+}
+
+/**
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
+ * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
+ * own `tmp` folder is scratch.
+ */
+function scratchTarget(top, abs, main) {
+  const real = realPathOf(abs);
+  const rel = path.relative(realPathOf(top), real);
+  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
+    return underTmp(rel);
+  }
+  if (!main) return true;
+  const inMain = path.relative(realPathOf(main), real);
+  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
+  return underTmp(inMain);
 }
 
 /**
@@ -2144,7 +2185,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs)) return;
+  if (st.top && scratchTarget(st.top, abs, st.main)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
@@ -2208,7 +2249,10 @@ function addWriterWrites(st, c, program, targets, cwd) {
   if (pathKind(into) !== "folder") return;
   const named = program === "mv" ? sources : operands(c.words.slice(1)).slice(0, -1);
   for (const src of named) {
-    if (!c.dyn.includes(src)) addWritten(st, c, path.join(into, path.basename(src)), cwd, false);
+    if (c.dyn.includes(src)) continue;
+    const moved = path.join(into, path.basename(src));
+    addWritten(st, c, moved, cwd, false);
+    addEvidenceTarget(st, moved, null, false);
   }
 }
 
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 68390b9c2..5762ff876 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -590,12 +590,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 8f7055e45..40b7e4c02 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -567,12 +567,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1488,6 +1513,12 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
+/** The main checkout's top folder (the parent of the git common directory), or null. */
+function mainCheckout(ctx) {
+  const common = ctx && ctx.guard && ctx.guard.commonDir;
+  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
+}
+
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1505,6 +1536,7 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
+    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2115,16 +2147,25 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
-/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
-function scratchTarget(top, abs) {
-  const rel = path.relative(realPathOf(top), realPathOf(abs));
-  return (
-    rel === ".." ||
-    rel.startsWith(".." + path.sep) ||
-    path.isAbsolute(rel) ||
-    rel === "tmp" ||
-    rel.startsWith("tmp" + path.sep)
-  );
+function underTmp(rel) {
+  return rel === "tmp" || rel.startsWith("tmp" + path.sep);
+}
+
+/**
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
+ * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
+ * own `tmp` folder is scratch.
+ */
+function scratchTarget(top, abs, main) {
+  const real = realPathOf(abs);
+  const rel = path.relative(realPathOf(top), real);
+  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
+    return underTmp(rel);
+  }
+  if (!main) return true;
+  const inMain = path.relative(realPathOf(main), real);
+  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
+  return underTmp(inMain);
 }
 
 /**
@@ -2142,7 +2183,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs)) return;
+  if (st.top && scratchTarget(st.top, abs, st.main)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
@@ -2206,7 +2247,10 @@ function addWriterWrites(st, c, program, targets, cwd) {
   if (pathKind(into) !== "folder") return;
   const named = program === "mv" ? sources : operands(c.words.slice(1)).slice(0, -1);
   for (const src of named) {
-    if (!c.dyn.includes(src)) addWritten(st, c, path.join(into, path.basename(src)), cwd, false);
+    if (c.dyn.includes(src)) continue;
+    const moved = path.join(into, path.basename(src));
+    addWritten(st, c, moved, cwd, false);
+    addEvidenceTarget(st, moved, null, false);
   }
 }
 
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index aedc44ffb..7fd284fb7 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -578,12 +578,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index b740fd6e1..95611933f 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -557,12 +557,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
@@ -1478,6 +1503,12 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
+/** The main checkout's top folder (the parent of the git common directory), or null. */
+function mainCheckout(ctx) {
+  const common = ctx && ctx.guard && ctx.guard.commonDir;
+  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
+}
+
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -1495,6 +1526,7 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
+    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -2105,16 +2137,25 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
-/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
-function scratchTarget(top, abs) {
-  const rel = path.relative(realPathOf(top), realPathOf(abs));
-  return (
-    rel === ".." ||
-    rel.startsWith(".." + path.sep) ||
-    path.isAbsolute(rel) ||
-    rel === "tmp" ||
-    rel.startsWith("tmp" + path.sep)
-  );
+function underTmp(rel) {
+  return rel === "tmp" || rel.startsWith("tmp" + path.sep);
+}
+
+/**
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
+ * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
+ * own `tmp` folder is scratch.
+ */
+function scratchTarget(top, abs, main) {
+  const real = realPathOf(abs);
+  const rel = path.relative(realPathOf(top), real);
+  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
+    return underTmp(rel);
+  }
+  if (!main) return true;
+  const inMain = path.relative(realPathOf(main), real);
+  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
+  return underTmp(inMain);
 }
 
 /**
@@ -2132,7 +2173,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs)) return;
+  if (st.top && scratchTarget(st.top, abs, st.main)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
@@ -2196,7 +2237,10 @@ function addWriterWrites(st, c, program, targets, cwd) {
   if (pathKind(into) !== "folder") return;
   const named = program === "mv" ? sources : operands(c.words.slice(1)).slice(0, -1);
   for (const src of named) {
-    if (!c.dyn.includes(src)) addWritten(st, c, path.join(into, path.basename(src)), cwd, false);
+    if (c.dyn.includes(src)) continue;
+    const moved = path.join(into, path.basename(src));
+    addWritten(st, c, moved, cwd, false);
+    addEvidenceTarget(st, moved, null, false);
   }
 }
 
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index b9f7f9b0a..15f31e759 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -587,12 +587,37 @@ function editRelOutside(rel) {
   return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
 }
 
-// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
-// a path under it. False when no repository is found.
+// The main checkout's top folder when `root` is a linked worktree (its `.git` file names an admin
+// folder whose `commondir` leads to the main `.git`), else null.
+function editMainCheckout(root) {
+  try {
+    const dotGit = path.join(root, ".git");
+    if (!fs.statSync(dotGit).isFile()) return null;
+    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf8"));
+    if (!m) return null;
+    const admin = path.resolve(root, m[1].trim());
+    const common = path.resolve(
+      admin,
+      fs.readFileSync(path.join(admin, "commondir"), "utf8").trim(),
+    );
+    return path.basename(common) === ".git" ? editRealPath(path.dirname(common)) : null;
+  } catch {
+    return null;
+  }
+}
+
+// True for a scratch path: the repo-root `tmp/` folder or a path under it, or a path outside the
+// repository above `cwd` that is not in the main checkout of the same repository (where only its
+// own `tmp/` is scratch). False when no repository is found.
 function isScratchPath(filePath, cwd) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return false;
-  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  const main = editMainCheckout(editRepoRoot(typeof cwd === "string" && cwd ? cwd : process.cwd()));
+  if (!main) return true;
+  const inMain = path.relative(main, found.abs).replace(/\\/g, "/");
+  if (editRelOutside(inMain)) return true;
+  return inMain === "tmp" || inMain.startsWith("tmp/");
 }
 
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 927364fa5..5d562543c 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -965,6 +965,12 @@ function checkoutTop(ctx) {
   return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
 }
 
+/** The main checkout's top folder (the parent of the git common directory), or null. */
+function mainCheckout(ctx) {
+  const common = ctx && ctx.guard && ctx.guard.commonDir;
+  return common && path.basename(common) === ".git" ? path.dirname(common) : null;
+}
+
 /** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
 function rootFor(ctx, top) {
   return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
@@ -982,6 +988,7 @@ function newEvidence(ctx) {
   return {
     root: rootFor(ctx, top),
     top,
+    main: mainCheckout(ctx),
     baseCwd: cwd,
     targets: [],
     written: [],
@@ -1592,16 +1599,25 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
-/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
-function scratchTarget(top, abs) {
-  const rel = path.relative(realPathOf(top), realPathOf(abs));
-  return (
-    rel === ".." ||
-    rel.startsWith(".." + path.sep) ||
-    path.isAbsolute(rel) ||
-    rel === "tmp" ||
-    rel.startsWith("tmp" + path.sep)
-  );
+function underTmp(rel) {
+  return rel === "tmp" || rel.startsWith("tmp" + path.sep);
+}
+
+/**
+ * True when `abs` is the `tmp` folder of the checkout `top` or under it, or lies outside `top`
+ * and outside the main checkout `main` of the same repository (real paths). In `main`, only its
+ * own `tmp` folder is scratch.
+ */
+function scratchTarget(top, abs, main) {
+  const real = realPathOf(abs);
+  const rel = path.relative(realPathOf(top), real);
+  if (!(rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel))) {
+    return underTmp(rel);
+  }
+  if (!main) return true;
+  const inMain = path.relative(realPathOf(main), real);
+  if (inMain === ".." || inMain.startsWith(".." + path.sep) || path.isAbsolute(inMain)) return true;
+  return underTmp(inMain);
 }
 
 /**
@@ -1619,7 +1635,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
-  if (st.top && scratchTarget(st.top, abs)) return;
+  if (st.top && scratchTarget(st.top, abs, st.main)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
@@ -1683,7 +1699,10 @@ function addWriterWrites(st, c, program, targets, cwd) {
   if (pathKind(into) !== "folder") return;
   const named = program === "mv" ? sources : operands(c.words.slice(1)).slice(0, -1);
   for (const src of named) {
-    if (!c.dyn.includes(src)) addWritten(st, c, path.join(into, path.basename(src)), cwd, false);
+    if (c.dyn.includes(src)) continue;
+    const moved = path.join(into, path.basename(src));
+    addWritten(st, c, moved, cwd, false);
+    addEvidenceTarget(st, moved, null, false);
   }
 }
 
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 964c3a9ed..250d4e882 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -330,3 +330,5 @@
 {"schema":3,"ts":1796534373775,"firstTs":1796534373775,"updates":1,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"references":[".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts","scripts/ci/bkit-test-file.mjs"],"category":"flaky-test","severity":"LOW","summary":"`pnpm bkit:test:file` on `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashed once with a SIGSEGV in the Vitest worker, then passed 48 of 48 on the same command rerun","description":"On 2026-12-06 at about 15:17 local time, in the worktree `.worktrees/1173-skip-gateguard-checklists`, the build tests step ran `pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`. The Vitest worker crashed with a SIGSEGV. The identical command run again passed 48 of 48 tests, with no code change between the two runs. Environment: macOS 26.6.2, Node v24.16.0, Vitest 5.1.0. The crash output was not kept, so the crashing frame is unknown. Open work: catch the crash output on the next occurrence and find whether a native module or the worker pool causes it.","status":"OPEN"}
 {"schema":3,"ts":1796535644393,"firstTs":1796535644393,"updates":1,"kind":"failure","key":"shell-edit-analysis-limit-skips-later-writes-so-ledger-write-not-denied","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":[".bkit/core/hooks/guardrails-shell.js",".bkit/core/hooks/guardrails-cmd.js",".bkit/core/hooks/guardrails-tiers.js"],"category":"security","severity":"LOW","summary":"When the shell edit analysis hits its target-count or deadline limit, the commands after that point never reach `st.written`, so a ledger or live-file write chained after them is not hard-denied","description":"Found by reading the code during a build challenge on 2026-12-06; not run. `addEvidenceTarget` in `.bkit/core/hooks/guardrails-shell.js` calls `evidenceLimit(st, \"target-count\")` once `st.targets` holds `EVIDENCE_LIMITS.targets` entries, and `evidenceLimit` halts by default. `evidenceExpired` in `.bkit/core/hooks/guardrails-cmd.js` then returns true, also when the CPU deadline passes, and `shellEditTargets` breaks out of its command loop. `addWritten` and `addWriterWrites` run only inside that loop, so the writes of every later command are missing from `st.written`. `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js` escalates only the `depth` and `command-size` parse limits to a hard verdict, before the edit analysis runs, so a `target-count` or `deadline` limit hit during the analysis is not escalated. The ledger and live-file denies read `st.written`, so a ledger write after more than the target limit of distinct source targets runs unblocked. LOW under the `Agents mean well` threat model, because reaching it takes a deliberately long command. The same code is on `dev` at d437ec4c5. Open work: keep recording `st.written` after the advisory limit is hit, or escalate an analysis limit to a hard verdict.","status":"OPEN"}
 {"schema":3,"ts":1796535644394,"firstTs":1796535644394,"updates":1,"kind":"failure","key":"edit-tier-outside-check-before-live-and-ledger-patterns-from-worktree","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":[".bkit/core/hooks/gateguard-engine.js",".bkit/core/hooks/guardrails-tiers.js"],"category":"security","severity":"LOW","summary":"An edit-tool write from a linked worktree into the main checkout's live hook, permission or ledger file is refused only once, while the same write through the shell is always denied","description":"Found by reading the code during a build challenge on 2026-12-06; not run. `editTier` in `.bkit/core/hooks/gateguard-engine.js` resolves the path against the repository root found above the working directory, which in a linked worktree is the worktree. It checks \"outside the repository\" first and returns `refuse-once` for it, before it tests `EDIT_LIVE_PATTERNS` and `EDIT_LEDGER_PATTERN`. So from a worktree, an edit-tool write to the main checkout's `.claude/settings.json` or `docs/*.jsonl` is refused once and then runs on the identical retry. On the shell channel, `protectedRoots` in `.bkit/core/hooks/guardrails-tiers.js` adds the main checkout (the parent of `ctx.guard.commonDir`) to the protected roots, so the same write is always hard-denied. The same order is on `dev` at d437ec4c5. Open work: test the live and ledger patterns against the main checkout root too, so both channels hard-deny the write.","status":"OPEN"}
+{"schema":3,"ts":1796537594819,"firstTs":1796537594819,"updates":1,"kind":"failure","key":"commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/hooks/gateguard-engine.js",".claude/hooks/bkit-gateguard.cjs","6bf296976","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-1.md"],"category":"infra","severity":"MEDIUM","summary":"A build commit's format hook rewraps a line in a hook source after `bkit upgrade` rendered the mirrors, so the committed mirrors no longer match the source and `bkit check` reports drift","description":"Seen in the 1173 build, group 3 verify on 2026-12-06. The plan-execute step ran `pnpm tsx .bkit/core/engine/cli.ts upgrade` and recorded `bkit check` exit 0. Its commit 6bf296976 then landed `.bkit/core/hooks/gateguard-engine.js` with `const common = path.resolve(` wrapped over four lines, while all eight rendered gateguard and guardrails mirrors (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/bkit-gateguard.js`) carry the same statement on one 101-character line. `pnpm tsx .bkit/core/engine/cli.ts check` after the commit exits 1 with 10 writes (nine hook mirrors and `.bkit/version`). The commit-time formatter rewrites the source, which is formatted, but not the mirrors, which are prettier-ignored. Open work: render the mirrors after the commit-time formatter runs, or run the formatter on hook sources before the upgrade step.","status":"OPEN"}
+{"schema":3,"ts":1796537599459,"firstTs":1796537594819,"updates":2,"kind":"failure","key":"commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/hooks/gateguard-engine.js",".claude/hooks/bkit-gateguard.cjs","6bf296976","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-1.md"],"category":"infra","severity":"MEDIUM","summary":"A build commit's format hook rewraps a line in a hook source after `bkit upgrade` rendered the mirrors, so the committed mirrors no longer match the source and `bkit check` reports drift","description":"Seen in the 1173 build, group 3 verify on 2026-12-06. The plan-execute step ran `pnpm tsx .bkit/core/engine/cli.ts upgrade` and recorded `bkit check` exit 0. Its commit 6bf296976 then landed `.bkit/core/hooks/gateguard-engine.js` with `const common = path.resolve(` wrapped over four lines, while all eight rendered gateguard and guardrails mirrors (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/`, `.opencode/plugin/bkit-gateguard.js`) carry the same statement on one 102-character line. `pnpm tsx .bkit/core/engine/cli.ts check` after the commit exits 1 with 10 writes (nine hook mirrors and `.bkit/version`). The commit-time formatter rewrites the source, which is formatted, but not the mirrors, which are prettier-ignored. Open work: render the mirrors after the commit-time formatter runs, or run the formatter on hook sources before the upgrade step.","status":"OPEN"}
