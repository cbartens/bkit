diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 4d08cab51..93f3dd9d1 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -399,6 +399,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -569,19 +571,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 07824c7ca..15f2518be 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -379,6 +379,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -549,19 +551,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -2092,8 +2116,20 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
+/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
+function scratchTarget(top, abs) {
+  const rel = path.relative(realPathOf(top), realPathOf(abs));
+  return (
+    rel === ".." ||
+    rel.startsWith(".." + path.sep) ||
+    path.isAbsolute(rel) ||
+    rel === "tmp" ||
+    rel.startsWith("tmp" + path.sep)
+  );
+}
+
 /**
- * Add one literal target. `force` skips the source-extension filter (in-place editors and
+ * Add one literal target.`force` skips the source-extension filter (in-place editors and
  * formatters name files whatever their extension); a forced target that is a directory is
  * uncertainty. A relative target under an unresolved directory is uncertainty, never a
  * guessed path.
@@ -2107,6 +2143,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 5c373e9a3..53c3a6c44 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -445,7 +445,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 <!-- prettier-ignore -->
 | Hook | Fires on | Injects | Hosts | Canonical text |
 | --- | --- | --- | --- | --- |
-| GateGuard | First edit per (session, agent, file) | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
+| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
 | Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 7de9c6a98..d788a57ea 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -288,8 +288,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
-| GateGuard | First edit per (session, agent, file) | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets nothing | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
@@ -411,6 +411,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
+- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index ace2ec25b..6c7aad93f 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -1594,7 +1594,7 @@ it("edit tiers › a .github/workflows edit is refused once, then runs", async (
   });
 });
 
-it("edit tiers › a write outside the repo is refused once", async () => {
+it("edit tiers › a write outside the repo is refused once, then runs with no checklist", async () => {
   await inEditTierRepo(async (outside) => {
     const file = path.join(outside, "notes.txt");
     for (const host of HOSTS) {
@@ -1602,11 +1602,88 @@ it("edit tiers › a write outside the repo is refused once", async () => {
       expect(
         outcomes.map((o) => o.blocked),
         host,
-      ).toEqual(onceThenRuns(host));
+      ).toEqual([true, false, false, false]);
+      expect(outcomes[0].advisory, `${host} #1`).not.toContain("First edit to");
+      for (const [i, outcome] of outcomes.slice(1).entries()) {
+        expect(outcome.advisory, `${host} #${i + 2}`).toBe("");
+      }
+    }
+  });
+});
+
+/** Writes `rel` (with its folders) under the scratch repository the test is running in. */
+function touchInRepo(rel: string): void {
+  const abs = path.join(process.cwd(), rel);
+  fs.mkdirSync(path.dirname(abs), { recursive: true });
+  fs.writeFileSync(abs, "{}\n");
+}
+
+const CHECKLIST_TEXT = /\[bkit GateGuard\]|First edit to|New file/;
+
+it("scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does", async () => {
+  await inEditTierRepo(async () => {
+    touchInRepo("tmp/notes.md");
+    touchInRepo("src/tmp/notes.md");
+    for (const host of HOSTS) {
+      const edit = await run(host, { file: "tmp/notes.md", session: newSession() });
+      expect(edit.blocked, `${host} edit`).toBe(false);
+      expect(edit.advisory, `${host} edit`).toBe("");
+      const create = await run(host, {
+        file: "tmp/new.md",
+        session: newSession(),
+        kind: "create",
+      });
+      expect(create.blocked, `${host} create`).toBe(false);
+      expect(create.advisory, `${host} create`).toBe("");
+      const nested = await run(host, { file: "src/tmp/notes.md", session: newSession() });
+      expect(nested.advisory, `${host} src/tmp`).toContain("First edit to");
+    }
+  });
+});
+
+it("scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts", async () => {
+  await inEditTierRepo(async () => {
+    const files = ["tmp/docs/guide.md", "tmp/.bkit/notes.md", "tmp/tsconfig.json"];
+    for (const file of files) touchInRepo(file);
+    for (const host of HOSTS) {
+      for (const file of files) {
+        const outcome = await run(host, { file, session: newSession() });
+        expect(outcome.advisory, `${host}: ${file}`).not.toMatch(CHECKLIST_TEXT);
+        expect(outcome.advisory, `${host}: ${file}`).not.toContain("quality-gate config");
+        expect(outcome.advisory, `${host}: ${file}`).toBe("");
+        expect(outcome.blocked, `${host}: ${file}`).toBe(false);
+      }
+    }
+  });
+});
+
+it("scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host", async () => {
+  await inEditTierRepo(async () => {
+    touchInRepo("tmp/notes.md");
+    for (const host of HOSTS) {
+      const outcome = await run(host, {
+        file: "tmp/notes.md",
+        session: newSession(),
+        env: { BKIT_GATEGUARD: "deny" },
+      });
+      expect(outcome.blocked, host).toBe(false);
+      expect(outcome.advisory, host).toBe("");
     }
   });
 });
 
+it("scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target", async () => {
+  await inEditTierRepo(async () => {
+    touchInRepo("tmp/scratch-only.md");
+    touchInRepo("src/app-real.ts");
+    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
+    const advice = codexPatch(newSession(), ["tmp/scratch-only.md", "src/app-real.ts"], tmp);
+    expect(advice).toContain("First edit to");
+    expect(advice).toContain("app-real.ts");
+    expect(advice).not.toContain("scratch-only.md");
+  });
+});
+
 it("edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other", async () => {
   await inEditTierRepo(async () => {
     for (const host of HOSTS) {
@@ -1671,6 +1748,31 @@ it("shell advice › a shell edit from a subfolder acknowledges the file the edi
   }
 });
 
+it("scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts", () => {
+  const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
+  const repo = fs.realpathSync(fs.mkdtempSync(path.join(GENERATED, "scratch-repo-")));
+  const env = { ...process.env };
+  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+  const init = spawnSync("git", ["init", "-q"], { cwd: repo, env, encoding: "utf-8" });
+  expect(init.status, init.stderr).toBe(0);
+  fs.mkdirSync(path.join(repo, "tmp"));
+  fs.mkdirSync(path.join(repo, "src"));
+  fs.writeFileSync(path.join(repo, "tmp", "notes.md"), "a\n");
+  fs.writeFileSync(path.join(repo, "src", "notes.md"), "a\n");
+  for (const host of SHELL_HOSTS) {
+    const scratch = runShellHost(host, "echo x > tmp/notes.md", newSession(), repo, {
+      TMPDIR: tmp,
+    });
+    expect(scratch.text, `${host}: tmp/ write`).not.toContain("edits files through the shell");
+    expect(scratch.text, `${host}: tmp/ write`).not.toContain("First edit to");
+    // the same command on a repo file still gets the advisory
+    const tracked = runShellHost(host, "echo x > src/notes.md", newSession(), repo, {
+      TMPDIR: tmp,
+    });
+    expect(tracked.text, `${host}: src/ write`).toContain("edits files through the shell");
+  }
+});
+
 it("shell advice › every gateguard bundle holds what shellTargetBlocks calls", () => {
   const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
   const dir = fs.mkdtempSync(path.join(GENERATED, "bundle-"));
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index a32ce244c..f72d4336e 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -932,3 +932,119 @@ it("production tier › the fixture lists of gh writes and reads keep their tier
   expect(fixture.ghWrites).toEqual(GH_WRITES);
   expect(fixture.ghReads).toEqual(GH_READS);
 });
+
+/** A temp folder holding a `.git` folder: a repository root `isScratchPath` can find. */
+function scratchRepo(name: string): string {
+  const dir = path.join(tmp, name);
+  fs.mkdirSync(path.join(dir, ".git"), { recursive: true });
+  return dir;
+}
+
+const isScratchPathOf = () =>
+  loadParts(["gateguard-engine.js"], ["isScratchPath"]).isScratchPath as (
+    filePath: string,
+    cwd?: string,
+  ) => boolean;
+
+it("scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder", () => {
+  const isScratchPath = isScratchPathOf();
+  const repo = scratchRepo("scratch-repo");
+  fs.mkdirSync(path.join(repo, "src"));
+  expect(isScratchPath("tmp/notes.md", repo)).toBe(true);
+  expect(isScratchPath("tmp", repo)).toBe(true);
+  expect(isScratchPath(path.join(repo, "tmp", "deep", "a.md"), repo)).toBe(true);
+  expect(isScratchPath("../tmp/notes.md", path.join(repo, "src"))).toBe(true);
+});
+
+it("scratch › isScratchPath is true for a path outside the repository", () => {
+  const isScratchPath = isScratchPathOf();
+  const repo = scratchRepo("scratch-repo");
+  const outside = path.join(tmp, "elsewhere", "notes.md");
+  expect(isScratchPath(outside, repo)).toBe(true);
+  expect(isScratchPath("../elsewhere/notes.md", repo)).toBe(true);
+});
+
+it("scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory", () => {
+  const isScratchPath = isScratchPathOf();
+  const repo = scratchRepo("scratch-repo");
+  expect(isScratchPath("src/tmp/notes.md", repo)).toBe(false);
+  expect(isScratchPath("tmp-notes.md", repo)).toBe(false);
+  expect(isScratchPath("src/app.ts", repo)).toBe(false);
+  const bare = path.join(tmp, "no-repo");
+  fs.mkdirSync(bare);
+  expect(isScratchPath("tmp/notes.md", bare)).toBe(false);
+  expect(isScratchPath(path.join(tmp, "elsewhere", "a.md"), bare)).toBe(false);
+});
+
+it("scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it", () => {
+  const isScratchPath = isScratchPathOf();
+  const repo = scratchRepo("scratch-repo");
+  const link = path.join(tmp, "scratch-link");
+  fs.symlinkSync(repo, link);
+  expect(isScratchPath(path.join(link, "src", "app.ts"), repo)).toBe(false);
+  expect(isScratchPath(path.join(link, "src", "app.ts"), link)).toBe(false);
+  expect(isScratchPath(path.join(link, "tmp", "a.md"), repo)).toBe(true);
+});
+
+/** A checkout context: the guard carries `commonDir` and `root`, as the shell guard finds them in a repository. */
+const checkoutCtx = (repo: string) => ({
+  cwd: repo,
+  root: repo,
+  dirs: [repo],
+  guard: { mode: "chat", location: "feature", commonDir: path.join(repo, ".git"), root: repo },
+});
+
+type EditVerdict = { tier?: string; edits?: { targets: string[]; uncertain: string[] } } | null;
+
+it("scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const repo = scratchRepo("scratch-repo");
+  fs.mkdirSync(path.join(repo, "tmp"));
+  const outside = path.join(tmp, "elsewhere", "notes.ts");
+  for (const command of ["echo x > tmp/notes.md", `echo x > ${outside}`, "prettier --write tmp/"]) {
+    const verdict = classifyShell(command, "claude", checkoutCtx(repo)) as EditVerdict;
+    expect({ command, edit: verdict?.tier === "edit" }).toEqual({ command, edit: false });
+  }
+  // a repo file still gets the edit verdict
+  const repoWrite = classifyShell("echo x > src/a.md", "claude", checkoutCtx(repo)) as EditVerdict;
+  expect(repoWrite?.tier).toBe("edit");
+  // with no checkout found, a tmp/ target keeps its verdict
+  const noCheckout = classifyShell(
+    "echo x > tmp/notes.md",
+    "claude",
+    guardedCtx(tmp),
+  ) as EditVerdict;
+  expect(noCheckout?.tier).toBe("edit");
+});
+
+it("scratch › a shell write naming a repo file and a tmp/ file lists only the repo file", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const repo = scratchRepo("scratch-repo");
+  const verdict = classifyShell(
+    "echo x > src/a.md && echo y > tmp/b.md",
+    "claude",
+    checkoutCtx(repo),
+  ) as EditVerdict;
+  expect(verdict?.tier).toBe("edit");
+  expect(verdict?.edits?.targets).toContain("src/a.md");
+  expect(verdict?.edits?.targets).not.toContain("tmp/b.md");
+});
+
+it("scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const repo = scratchRepo("scratch-repo");
+  const verdict = classifyShell(
+    'sed -i s/a/b/ "$(pick)" && echo y > tmp/a.md',
+    "claude",
+    checkoutCtx(repo),
+  ) as EditVerdict;
+  expect(verdict?.tier).toBe("edit");
+  expect(verdict?.edits?.uncertain).toContain("unresolved-target");
+  expect(verdict?.edits?.targets).not.toContain("tmp/a.md");
+});
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 62264f5b4..62a79d3cf 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -243,6 +243,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -413,19 +415,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index ce5aa03f3..2749bb2b8 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -28,8 +28,20 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
+/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
+function scratchTarget(top, abs) {
+  const rel = path.relative(realPathOf(top), realPathOf(abs));
+  return (
+    rel === ".." ||
+    rel.startsWith(".." + path.sep) ||
+    path.isAbsolute(rel) ||
+    rel === "tmp" ||
+    rel.startsWith("tmp" + path.sep)
+  );
+}
+
 /**
- * Add one literal target. `force` skips the source-extension filter (in-place editors and
+ * Add one literal target.`force` skips the source-extension filter (in-place editors and
  * formatters name files whatever their extension); a forced target that is a directory is
  * uncertainty. A relative target under an unresolved directory is uncertainty, never a
  * guessed path.
@@ -43,6 +55,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index ee60d1d96..4356d4aca 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -445,7 +445,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 <!-- prettier-ignore -->
 | Hook | Fires on | Injects | Hosts | Canonical text |
 | --- | --- | --- | --- | --- |
-| GateGuard | First edit per (session, agent, file) | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
+| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets no checklist | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
 | Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index acaafba50..ed5666b7a 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -288,8 +288,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
-| GateGuard | First edit per (session, agent, file) | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or outside the repository get nothing | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| GateGuard | First edit per (session, agent, file); a file under the repo-root `tmp/` or outside the repository gets nothing | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
@@ -411,6 +411,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
+- A file under the repo-root `tmp/` or outside the repository gets no checklist, from the edit tools or the shell. The edit tier still refuses an outside-repository write once.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
diff --git a/.bkit/version b/.bkit/version
index ee1a092c5..3f802d64d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,21 +208,21 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "c1b34cd55d1e73140812432ec575971a2d417a856ecdff9f5cd23766bad99f9d",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "179004b14642ed0fde31ffae811149b1749b8d065e59ba401b29dc7da507adf8",
-    ".bkit/prompts.md": "e94228df9b0fe97d0915eb3300b7e30191fc0842d310a9571d2798b3229504f7",
+    ".bkit/providers.md": "2f9437eff6fe1bd4a1b499cd77bb59c51595b2e6129b0ae4fb09b26b4d0bdcf0",
+    ".bkit/prompts.md": "2512f066b0ea4c8097c22a96bf0b1504e87ceff8f2a1e3d857b0428223185a1b",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "bbcf8d4cc4e61acc75732f66aa9c1ab2dfe7290ecd90b5de55d369a4e354a976",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "ad3ce5136749a0258774610634b2e35c5957b6eb90010ec914ba42ac83fac0fa",
-    ".claude/hooks/bkit-guardrails.cjs": "aee40cdd4783d9c73d0bb9596051a72d4523737d5201e9896145ed00c67fd5ae",
+    ".claude/hooks/bkit-gateguard.cjs": "7bf0785671f4348da9d9bb462ac9a721ec116092b7b1c3e40ed96a3b93fa3d02",
+    ".claude/hooks/bkit-guardrails.cjs": "68bbf109e06060f38b071f4557351bad5ea66932ed115655befa735326fa6532",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "439d09fc9541ca4dc083dfbd032216a8e59ffeca8b16d741e6bb3c2779174c58",
-    ".codex/hooks/bkit-guardrails.cjs": "2f0dd38da133dc31595453a208310bc0fd7b668c6d4bc6566a86281c0a6465db",
-    ".cursor/hooks/bkit-gateguard.cjs": "60c4be13be44aad982765f4a33826a817f02d8d06244456db597f0455cbf4247",
-    ".cursor/hooks/bkit-guardrails.cjs": "f63199f5c7237e134635b54d0dca48e6ed96e3729a5d68916c5fe0922c999c38",
+    ".codex/hooks/bkit-gateguard.cjs": "b6a54294a2ad618dab1358725596086b52857bf2c2bb205d3e31709fa3c32e74",
+    ".codex/hooks/bkit-guardrails.cjs": "e77fdf4582dc9191af490adf699d76f4f97e67de4778a8812c3a49d92c40e5d4",
+    ".cursor/hooks/bkit-gateguard.cjs": "d7bd26a9994c5f901b1b5f4c810c113521f7b14e6ad46a7aa35427555c6c2b67",
+    ".cursor/hooks/bkit-guardrails.cjs": "956b4dc8e896fa909e97a4995f37c80e4cb5fa774c5ae428ceab38488c4b11e2",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "00e775196d788d0e326ca29de5f983c4485398428d325f81b2b8fc35948f10af",
+    ".opencode/plugin/bkit-gateguard.js": "dc0b46b0b21acb76b5a7419a14cb7f32a0fe7340698f8463893f1cadaf967833",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "f26366024dc96ebf9f70c3b8112e55069566dfc5c93a8fe41009ebf4e744f170",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "132825643cf6cab4fcda12f8132238fd4bbbec4b942a2e2f575bc9c1256bae7c"
+    ".opencode/plugin/bkit-guardrails.js": "a7cf16091aefb9e983f696ea70be5fe9da164a6d3d9423f55b7f937227493269"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index ce01e7e98..14091b75a 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -387,6 +387,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -557,19 +559,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 3c4564140..cbb2c5401 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -380,6 +380,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -550,19 +552,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -2093,8 +2117,20 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
+/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
+function scratchTarget(top, abs) {
+  const rel = path.relative(realPathOf(top), realPathOf(abs));
+  return (
+    rel === ".." ||
+    rel.startsWith(".." + path.sep) ||
+    path.isAbsolute(rel) ||
+    rel === "tmp" ||
+    rel.startsWith("tmp" + path.sep)
+  );
+}
+
 /**
- * Add one literal target. `force` skips the source-extension filter (in-place editors and
+ * Add one literal target.`force` skips the source-extension filter (in-place editors and
  * formatters name files whatever their extension); a forced target that is a directory is
  * uncertainty. A relative target under an unresolved directory is uncertainty, never a
  * guessed path.
@@ -2108,6 +2144,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 6649bc9cb..68390b9c2 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -401,6 +401,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -571,19 +573,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index a63406cf5..19ee6b84f 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -378,6 +378,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -548,19 +550,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -2091,8 +2115,20 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
+/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
+function scratchTarget(top, abs) {
+  const rel = path.relative(realPathOf(top), realPathOf(abs));
+  return (
+    rel === ".." ||
+    rel.startsWith(".." + path.sep) ||
+    path.isAbsolute(rel) ||
+    rel === "tmp" ||
+    rel.startsWith("tmp" + path.sep)
+  );
+}
+
 /**
- * Add one literal target. `force` skips the source-extension filter (in-place editors and
+ * Add one literal target.`force` skips the source-extension filter (in-place editors and
  * formatters name files whatever their extension); a forced target that is a directory is
  * uncertainty. A relative target under an unresolved directory is uncertainty, never a
  * guessed path.
@@ -2106,6 +2142,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 059b7ab8e..aedc44ffb 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -389,6 +389,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -559,19 +561,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index a112b0a90..eda723c8d 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -368,6 +368,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -538,19 +540,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -2081,8 +2105,20 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
+/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
+function scratchTarget(top, abs) {
+  const rel = path.relative(realPathOf(top), realPathOf(abs));
+  return (
+    rel === ".." ||
+    rel.startsWith(".." + path.sep) ||
+    path.isAbsolute(rel) ||
+    rel === "tmp" ||
+    rel.startsWith("tmp" + path.sep)
+  );
+}
+
 /**
- * Add one literal target. `force` skips the source-extension filter (in-place editors and
+ * Add one literal target.`force` skips the source-extension filter (in-place editors and
  * formatters name files whatever their extension); a forced target that is a directory is
  * uncertainty. A relative target under an unresolved directory is uncertainty, never a
  * guessed path.
@@ -2096,6 +2132,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index c30e61000..b9f7f9b0a 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -398,6 +398,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
 
+  if (isScratchPath(filePath, cwd)) return null;
+
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
   const key = normalizeIdentity(filePath, cwd);
 
@@ -568,19 +570,41 @@ function editRealPath(abs) {
   }
 }
 
-// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
-// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
-// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
   if (!filePath || typeof filePath !== "string") return null;
   const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
   const root = editRepoRoot(base);
   if (!root) return null;
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: outside the repository above `cwd`, or the repo-root `tmp/` folder or
+// a path under it. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  return editRelOutside(found.rel) || found.rel === "tmp" || found.rel.startsWith("tmp/");
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
   if (rel === "") return null;
-  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
+  if (editRelOutside(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 6889eedb1..ef250ac93 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -1592,8 +1592,20 @@ function insideRoot(st, abs) {
   return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
 }
 
+/** True when `abs` lies outside the checkout `top`, or is its `tmp` folder or under it (real paths). */
+function scratchTarget(top, abs) {
+  const rel = path.relative(realPathOf(top), realPathOf(abs));
+  return (
+    rel === ".." ||
+    rel.startsWith(".." + path.sep) ||
+    path.isAbsolute(rel) ||
+    rel === "tmp" ||
+    rel.startsWith("tmp" + path.sep)
+  );
+}
+
 /**
- * Add one literal target. `force` skips the source-extension filter (in-place editors and
+ * Add one literal target.`force` skips the source-extension filter (in-place editors and
  * formatters name files whatever their extension); a forced target that is a directory is
  * uncertainty. A relative target under an unresolved directory is uncertainty, never a
  * guessed path.
@@ -1607,6 +1619,7 @@ function addEvidenceTarget(st, literal, cwd, force) {
     return;
   }
   const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
+  if (st.top && scratchTarget(st.top, abs)) return;
   if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
   const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
   // A target reaches hook output: control characters, backticks, overlong names, directories
