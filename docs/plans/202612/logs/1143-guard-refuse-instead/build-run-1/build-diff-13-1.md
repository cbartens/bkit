diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 68b151486..04a298e30 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -285,7 +285,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release delete`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`) even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`, `gh api` writes to `git/refs`, `git/tags`, `merges`, `pulls/{n}/merge` or `releases`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index fbc482ed9..b09278219 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -670,3 +670,89 @@ it("lost work › checkout without --, a forced switch and a forced branch delet
     });
   }
 });
+
+/** A stopped merge in the feature worktree: `a.txt` is unmerged, `b.txt` is a plain modified file. */
+function stopMergeOnA(): void {
+  fs.writeFileSync(path.join(repo, "b.txt"), "b\n");
+  git(repo, ["add", "b.txt"]);
+  git(repo, ["commit", "-q", "-m", "add b"]);
+  git(worktree, ["merge", "-q", "main"]);
+  fs.writeFileSync(path.join(worktree, "a.txt"), "feature\n");
+  git(worktree, ["commit", "-q", "-am", "feature edit"]);
+  fs.writeFileSync(path.join(repo, "a.txt"), "main\n");
+  git(repo, ["commit", "-q", "-am", "main edit"]);
+  try {
+    git(worktree, ["merge", "main"]);
+  } catch {
+    // the conflict is the point: the merge stops with a.txt unmerged
+  }
+  expect(git(worktree, ["ls-files", "-u", "--", "a.txt"])).not.toBe("");
+}
+
+it("lost work › checkout or restore --theirs/--ours of a conflicted path is not denied", () => {
+  stopMergeOnA();
+  const conflicted = [
+    "git checkout --theirs -- a.txt",
+    "git checkout --ours -- a.txt",
+    "git checkout --theirs a.txt",
+    "git restore --ours a.txt",
+    "git restore --theirs a.txt",
+  ];
+  for (const command of conflicted) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the same flags on a path that is not unmerged keep the work-at-risk check
+  modify(worktree);
+  fs.writeFileSync(path.join(worktree, "b.txt"), "changed b\n");
+  for (const command of ["git checkout --theirs -- b.txt", "git restore --ours b.txt"]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+});
+
+it("context › decisions apply --by owner in the space form is a hard deny in a managed run", () => {
+  const commands = [
+    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+    'bkit decisions apply --file=d.md --by "$WHO" --answer=Q1=A',
+  ];
+  for (const command of commands) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  writeActiveMarker();
+  for (const command of commands) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+  // a worker value is not the owner
+  expect(
+    verdictAt(worktree, "bkit decisions apply --file=d.md --by worker --answer=Q1=A")?.tier,
+  ).not.toBe("deny");
+});
+
+it("context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context", () => {
+  for (const fid of ["eng-12-login", "login-form"]) {
+    const dir = addWorktree(fid, `feat/${fid}`);
+    writeLiveLock(fid);
+    expect({ fid, verdict: verdictAt(dir, "gh pr merge 1") }).toMatchObject({
+      fid,
+      verdict: { tier: "deny", table: "hard" },
+    });
+    const { guardContext } = loadParts();
+    const guard = guardContext(ctxFor(dir));
+    expect({ fid, mode: guard.mode, guardFid: guard.fid }).toEqual({
+      fid,
+      mode: "workflow",
+      guardFid: fid,
+    });
+  }
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 38341629c..16116d34c 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -714,3 +714,68 @@ it("chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git
   // a plain export of another variable is not a deny
   expect(classifyShell("export HUSKY=1; git commit -m x", "claude", ctx)?.tier).not.toBe("deny");
 });
+
+const GH_WRITES = [
+  "gh release create v1.2.3",
+  "gh api -X PUT repos/o/r/pulls/1/merge",
+  "gh api --method POST repos/o/r/merges",
+  "gh api repos/o/r/git/refs -f ref=refs/tags/v1.2.3 -f sha=abc",
+  "gh api repos/o/r/git/tags --raw-field tag=v1.2.3",
+  "gh api repos/o/r/releases --input body.json",
+];
+const GH_READS = [
+  "gh api repos/o/r/pulls/1",
+  "gh api -X GET repos/o/r/git/refs",
+  "gh api --method GET repos/o/r/releases",
+  "gh release list",
+];
+
+it("production tier › gh release create and gh api writes to refs, merges or releases are production", () => {
+  for (const host of PROMPTING) {
+    expect(productionTiers(GH_WRITES, host, "chat")).toEqual(
+      GH_WRITES.map((command) => ({ command, tier: "ask", table: undefined })),
+    );
+  }
+  for (const mode of ["workflow", "managed"] as GuardMode[]) {
+    expect(productionTiers(GH_WRITES, "claude", mode)).toEqual(
+      GH_WRITES.map((command) => ({ command, tier: "deny", table: "hard" })),
+    );
+  }
+  // reads of the same paths are not production
+  for (const row of productionTiers(GH_READS, "claude", "chat")) {
+    expect({ command: row.command, tier: row.tier }).not.toEqual({
+      command: row.command,
+      tier: "ask",
+    });
+  }
+});
+
+const LIVE_FILE_WRITES = [
+  "sed -i '' 's/a/b/' .claude/settings.json",
+  "printf x > .claude/hooks/bkit-guardrails.cjs",
+  "echo '{}' > .codex/hooks.json",
+];
+
+it("edit tiers › a shell write to a live hook or permission file is a hard deny", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      const ctx = guardedCtx(tmp, mode);
+      for (const command of LIVE_FILE_WRITES) {
+        const verdict = classifyShell(command, host, ctx);
+        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+          host,
+          mode,
+          command,
+          tier: "deny",
+          table: "hard",
+        });
+      }
+    }
+  }
+  // a write into an ordinary file is not a hard deny
+  const plain = classifyShell("echo x > notes.txt", "claude", guardedCtx(tmp));
+  expect(plain?.tier).not.toBe("deny");
+});
diff --git a/.bkit/core/hooks/guardrails-context.js b/.bkit/core/hooks/guardrails-context.js
index ffa9d2ad2..5658fa748 100644
--- a/.bkit/core/hooks/guardrails-context.js
+++ b/.bkit/core/hooks/guardrails-context.js
@@ -3,7 +3,8 @@
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -198,6 +199,25 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting when it holds an unmerged path. No paths, a failed check and no repository
+ * count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const run = guardRunGit(cwd, ["ls-files", "-u", "--", ...paths]);
+  if (!run.ok) return false;
+  const listed = run.out
+    .split("\n")
+    .filter((line) => line !== "")
+    .map((line) => line.slice(line.indexOf("\t") + 1));
+  return paths.every((p) => {
+    const rel = path.posix.normalize(p.replace(/\\/g, "/")).replace(/\/$/, "");
+    return listed.some((l) => l === rel || rel === "." || l.startsWith(rel + "/"));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -249,7 +269,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -261,6 +281,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index fad3c2ba9..bf502416c 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -210,7 +210,8 @@ const SHELL_TIER_TABLE = [
     programs: ["bkit"],
     cliScripts: ["cli.js", "cli.ts"],
     subwords: ["decisions", "apply"],
-    flag: "--by=owner",
+    flag: "--by",
+    value: "owner",
     what: "bkit decisions apply --by=owner",
   },
   {
@@ -322,6 +323,20 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr merge"],
   },
+  {
+    id: "gh-release-create",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["release create"],
+  },
+  {
+    id: "gh-api-write",
+    tier: "production",
+    kind: "gh-api-write",
+    program: "gh",
+    what: "a gh api write to refs, tags, merges, pull request merges or releases",
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -451,6 +466,52 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
+/** `gh api` options that take a value in the next word. */
+const GH_API_VALUE_FLAGS = new Set(
+  "-X --method -H --header -f -F --field --raw-field --input -q --jq -t --template --hostname --cache -p --preview".split(
+    " ",
+  ),
+);
+/** `gh api` options that make it send a request body, so `POST` unless `-X` says otherwise. */
+const GH_API_BODY_FLAGS = ["-f", "-F", "--field", "--raw-field", "--input"];
+/** API paths whose writes create tags or releases or merge into a branch. */
+const GH_API_PRODUCTION_PATH =
+  /(?:^|\/)(?:git\/refs|git\/tags|merges|pulls\/[^/]+\/merge|releases)(?:[/?]|$)/;
+
+/** Whether a `gh api` invocation writes (a method other than `GET`, or body fields) to a ref, tag, merge or release path. */
+function ghApiWritesProduction(words) {
+  let method = null;
+  let body = false;
+  const paths = [];
+  for (let i = 2; i < words.length; i++) {
+    const w = words[i];
+    const name = w.startsWith("--") ? w.split("=")[0] : w;
+    if (name === "-X" || name === "--method") {
+      method = (w.includes("=") ? w.slice(w.indexOf("=") + 1) : words[i + 1] || "").toUpperCase();
+    } else if (/^-X./.test(w)) {
+      method = w.slice(2).toUpperCase();
+    }
+    if (GH_API_BODY_FLAGS.includes(name) || /^-[fF]./.test(w)) body = true;
+    if (!w.startsWith("-")) paths.push(w);
+    else if (GH_API_VALUE_FLAGS.has(w)) i++;
+  }
+  const writes = method !== null ? method !== "GET" : body;
+  return writes && paths.some((p) => GH_API_PRODUCTION_PATH.test(p));
+}
+
+/**
+ * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
+ * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
+ */
+function flagValueIs(words, flag, value) {
+  return words.some((w, i) => {
+    let given = null;
+    if (w === flag) given = words[i + 1];
+    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
+    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -463,7 +524,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
-        c.words.includes(rule.flag) &&
+        flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
           const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
@@ -486,6 +547,8 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return (
         c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
       );
+    case "gh-api-write":
+      return c.program === rule.program && c.words[1] === "api" && ghApiWritesProduction(c.words);
     case "tests-jump":
       return isTestsJump(c.words);
     default:
@@ -536,6 +599,16 @@ function rowAtRisk(hit, ctx) {
   const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
   if (target === null) return true;
+  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
+  const side = g.long.has("--theirs") || g.long.has("--ours");
+  if (
+    rule.kind === "git-path" &&
+    side &&
+    typeof ctx.pathsUnmerged === "function" &&
+    ctx.pathsUnmerged(g.args, target) === true
+  ) {
+    return false;
+  }
   if (rule.id === "git-branch-delete") {
     return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
@@ -976,6 +1049,23 @@ function isLedgerTarget(target, root) {
   return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
 }
 
+// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
+const LIVE_FILE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+];
+
+/** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
+function isLiveFileTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  rel = path.posix.normalize(rel);
+  return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -1093,6 +1183,15 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
+  const live =
+    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (live) {
+    return hardVerdict({
+      id: "live-file-write",
+      what: `a shell write to ${live}, a live hook or permission file`,
+      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 894a6eee2..a496067cd 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -43,3 +43,4 @@
 {"schema":3,"ts":1796376546435,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":9,"lastConfirmed":1796376546435}
 {"schema":3,"ts":1796386731872,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":10,"lastConfirmed":1796386731872}
 {"schema":3,"ts":1796400291926,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":11,"lastConfirmed":1796400291926}
+{"schema":3,"ts":1796424016382,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":5,"lastConfirmed":1796424016382}
diff --git a/docs/security.md b/docs/security.md
index ad9222452..f78a2d000 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -272,6 +272,7 @@ The shell hooks read a command, an inline script, a patch or a directly named sc
 - **Fixed bounds.** 256 KiB of command text, depth 3, 64 exact targets and a 200 ms cooperative deadline. At the first limit the hook keeps the targets already found and reports `analysis-limit`.
 - **No source in output or state.** Output carries safe reason codes, counts and display paths only: no command, inline source or environment value. GateGuard state in `os.tmpdir()/bkit-gateguard-<uid>` holds normalized edited paths.
 - **Advisory, fail-open.** An analysis failure never blocks the command and never downgrades a stronger deny, ask, secret or fetch decision.
+- **Hard denies on found targets.** A found write target that is a ledger (`ledger-write`) or a live hook or permission file such as `.claude/settings.json` or `.codex/hooks.json` (`live-file-write`) is a hard deny on all five hosts, the same targets the Edit tool refuses.
 - **Known limit.** The state folder is not yet created owner-only (`0o700`) and checked before use, so on a shared `/tmp` another local user can plant a symlink there. `docs/deferrals.jsonl` records the limit.
 
 ## CI Auto-Route Trust (bkit-cloud)
