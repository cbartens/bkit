diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index cc5e92064..63c28e540 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -1757,7 +1757,7 @@ function curlWgetHostAllowed(cmds, dirs) {
 }
 
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
-// source). Reads the parsed commands `shellCommands` (`guardrails-shell.js`) returns, and
+// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
 //
 // git commands are classified by their parsed words — subcommand, flag set (any order,
@@ -1765,6 +1765,51 @@ function curlWgetHostAllowed(cmds, dirs) {
 // prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
 // `git reset --hard` and `git push --force`.
 
+/**
+ * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+function shellDenyTable() {
+  return [
+    {
+      id: "force-push",
+      kind: "git",
+      sub: "push",
+      longFlags: ["--force"],
+      shortFlags: ["f"],
+      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
+      refspecPrefix: "+",
+      leaseFlag: "--force-with-lease",
+      what: "git force-push",
+      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+    },
+    {
+      id: "root-delete",
+      kind: "rm-root",
+      program: "rm",
+      shortAll: [["r", "R"], ["f"]],
+      longAll: [["--recursive"], ["--force"]],
+      flagClusters: ["-rf", "-fr"],
+      rootGlobs: ["/*", "~*", "$HOME*", "${HOME}*"],
+      what: "recursive delete of a filesystem root",
+      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+    },
+    {
+      id: "root-chmod",
+      kind: "chmod-root",
+      program: "chmod",
+      shortFlags: ["R"],
+      longFlags: ["--recursive"],
+      sampleMode: "777",
+      rootPath: "/",
+      what: "world-writable chmod -R on the filesystem root",
+      fix: "NEVER make the filesystem root world-writable.",
+    },
+  ];
+}
+
+const SHELL_DENY_TABLE = shellDenyTable();
+
 /** git global options that take the next word as their value (`git -C dir push`). */
 const GIT_GLOBAL_VALUE_OPTS = new Set([
   "-C",
@@ -1847,15 +1892,18 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words force-push with git, else null. */
+/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
-  if (!g || g.sub !== "push") return null;
-  if (g.long.has("--force") || g.short.has("f") || g.args.some((a) => a.startsWith("+"))) {
-    return {
-      what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
-    };
+  if (!g) return null;
+  for (const rule of SHELL_DENY_TABLE) {
+    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
+    const hasLong = rule.longFlags.some((f) => g.long.has(f));
+    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
+    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
+    if (hasLong || hasShort || hasRefspec) {
+      return { what: rule.what, fix: rule.fix };
+    }
   }
   return null;
 }
@@ -1888,82 +1936,166 @@ function optionsAndOperands(words) {
 }
 
 /**
- * Deny tier — matches Claude's settings.json deny rows and OpenCode's bash deny map.
- * `cmds` are the parsed commands (`shellCommands`). `{ what, fix }` for a blocked
- * command, else null.
+ * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
+ * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
+ * `{ what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
-    const { short, long, operands } = optionsAndOperands(c.words);
-    // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
-    // itself. A path below them (~/projects/x) is not matched.
-    if (
-      c.program === "rm" &&
-      (short.has("r") || short.has("R") || long.has("--recursive")) &&
-      (short.has("f") || long.has("--force")) &&
-      operands.some((o) => ROOT_OPERAND.test(o))
-    ) {
-      return {
-        what: "recursive delete of a filesystem root",
-        fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
-      };
-    }
-    if (
-      c.program === "chmod" &&
-      (short.has("R") || long.has("--recursive")) &&
-      worldWritable(operands[0] || "") &&
-      operands.slice(1).some((o) => SYSTEM_ROOT.test(o))
-    ) {
-      return {
-        what: "world-writable chmod -R on the filesystem root",
-        fix: "NEVER make the filesystem root world-writable.",
-      };
+    const { short, long, operands: ops } = optionsAndOperands(c.words);
+    for (const rule of SHELL_DENY_TABLE) {
+      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
+      // itself. A path below them (~/projects/x) is not matched.
+      if (
+        rule.kind === "rm-root" &&
+        c.program === rule.program &&
+        rule.shortAll.every(
+          (group, idx) =>
+            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
+        ) &&
+        ops.some((o) => ROOT_OPERAND.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
+      if (
+        rule.kind === "chmod-root" &&
+        c.program === rule.program &&
+        (rule.shortFlags.some((ch) => short.has(ch)) ||
+          rule.longFlags.some((lf) => long.has(lf))) &&
+        worldWritable(ops[0] || "") &&
+        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
     }
   }
   return null;
 }
 
-// --- Shell tiers: identical in the Cursor, Codex and Google Antigravity guardrails hooks
-// (bkit renders them from one source). Each host maps a tier to its own output shape and
-// wording. Needs `shellCommands` and `usesFetch` from `guardrails-shell.js`, and
-// `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
+// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
+// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
+// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// `guardrails-shell.js`), and `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 
-/** What makes a parsed git invocation ask-tier, else null. */
-function gitAskRule(g) {
-  if (g.long.has("--no-verify") || (g.sub === "commit" && g.short.has("n"))) {
-    return "--no-verify (skips git hooks)";
-  }
-  switch (g.sub) {
-    case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : "git reset";
-    case "clean":
-      return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
-    case "checkout":
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) ? "git checkout of the whole tree" : null;
-    case "restore": {
-      const staged = g.long.has("--staged") || g.short.has("S");
-      const worktree = g.long.has("--worktree") || g.short.has("W");
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) && (!staged || worktree)
-        ? "git restore of the whole tree"
-        : null;
-    }
-    case "stash":
-      return "git stash";
-    case "push":
-      return "git push";
-    case "rebase":
-      return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
-    case "filter-branch":
-      return "git filter-branch";
-    default:
-      return null;
-  }
-}
+/**
+ * Declarative ask-tier rule table shared by runtime `askRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+const SHELL_ASK_TABLE = [
+  {
+    id: "no-verify",
+    kind: "git-no-verify",
+    longFlag: "--no-verify",
+    commitSub: "commit",
+    commitShortFlag: "n",
+    what: "--no-verify (skips git hooks)",
+  },
+  {
+    id: "git-reset",
+    kind: "git-sub",
+    sub: "reset",
+    globalOpts: true,
+    hardFlag: "--hard",
+    what: "git reset",
+    hardWhat: "git reset --hard",
+  },
+  {
+    id: "git-clean",
+    kind: "git-clean",
+    sub: "clean",
+    forceShort: "f",
+    dryRunShort: "n",
+    dryRunLong: "--dry-run",
+    commonClusters: ["-fd", "-fdx"],
+    what: "git clean",
+  },
+  {
+    id: "git-checkout-tree",
+    kind: "git-tree",
+    sub: "checkout",
+    canonical: "-- .",
+    what: "git checkout of the whole tree",
+  },
+  {
+    id: "git-restore-tree",
+    kind: "git-tree",
+    sub: "restore",
+    canonical: ".",
+    stagedLong: "--staged",
+    stagedShort: "S",
+    worktreeLong: "--worktree",
+    worktreeShort: "W",
+    what: "git restore of the whole tree",
+  },
+  {
+    id: "git-stash",
+    kind: "git-sub",
+    sub: "stash",
+    globalOpts: true,
+    subcommands: ["drop", "clear"],
+    what: "git stash",
+  },
+  {
+    id: "git-push",
+    kind: "git-sub",
+    sub: "push",
+    globalOpts: true,
+    what: "git push",
+  },
+  {
+    id: "git-rebase-interactive",
+    kind: "git-rebase",
+    sub: "rebase",
+    shortFlag: "i",
+    longFlag: "--interactive",
+    what: "git rebase -i",
+  },
+  {
+    id: "git-filter-branch",
+    kind: "git-sub",
+    sub: "filter-branch",
+    colonOnly: true,
+    what: "git filter-branch",
+  },
+  {
+    id: "privileged",
+    kind: "priv",
+    programs: ["sudo", "doas"],
+  },
+  {
+    id: "brew-install",
+    kind: "program-ops",
+    programs: ["brew"],
+    operand: "install",
+    what: "brew install",
+  },
+  {
+    id: "package-publish",
+    kind: "program-ops",
+    programs: ["pnpm", "npm", "bun"],
+    operand: "publish",
+    what: "package publish",
+  },
+  {
+    id: "gh-destructive",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["repo delete", "pr close", "release delete"],
+  },
+  {
+    id: "tests-jump",
+    kind: "tests-jump",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["tests", "jump"],
+    what: "bkit tests jump",
+  },
+];
 
 /** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
 function programName(word) {
@@ -1972,12 +2104,13 @@ function programName(word) {
 
 /** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
 function isTestsJump(words) {
-  return words.some(
-    (w, i) =>
-      (programName(w) === "bkit" || /^cli\.[jt]s$/.test(programName(w))) &&
-      words[i + 1] === "tests" &&
-      words[i + 2] === "jump",
-  );
+  const rule = SHELL_ASK_TABLE.find((r) => r.kind === "tests-jump");
+  if (!rule) return false;
+  return words.some((w, i) => {
+    const base = programName(w);
+    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
+    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
+  });
 }
 
 /** Whether any parsed command runs `bkit tests jump`. */
@@ -1985,19 +2118,59 @@ function testsJump(cmds) {
   return cmds.some((c) => isTestsJump(c.words));
 }
 
-/** Ask tier, non-git: what makes one parsed command destructive or privileged, else null. */
-function shellAskRule(c) {
-  for (const priv of ["sudo", "doas"]) {
-    if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+/** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
+function gitAskRule(g) {
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "git-no-verify") {
+      if (
+        g.long.has(rule.longFlag) ||
+        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
+      ) {
+        return rule.what;
+      }
+      continue;
+    }
+    if (rule.sub !== g.sub) continue;
+    if (rule.kind === "git-sub") {
+      return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
+    }
+    if (rule.kind === "git-clean") {
+      return g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong) ? null : rule.what;
+    }
+    if (rule.kind === "git-tree") {
+      if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return null;
+      if (rule.stagedLong) {
+        const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
+        const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
+        return !staged || worktree ? rule.what : null;
+      }
+      return rule.what;
+    }
+    if (rule.kind === "git-rebase") {
+      return g.short.has(rule.shortFlag) || g.long.has(rule.longFlag) ? rule.what : null;
+    }
   }
+  return null;
+}
+
+/** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
+function shellAskRule(c) {
   const ops = operands(c.words.slice(1));
-  if (c.program === "brew" && ops[0] === "install") return "brew install";
-  if (["pnpm", "npm", "bun"].includes(c.program) && ops[0] === "publish") return "package publish";
-  if (c.program === "gh") {
-    const sub = `${ops[0] || ""} ${ops[1] || ""}`;
-    if (sub === "repo delete" || sub === "pr close" || sub === "release delete") return `gh ${sub}`;
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "priv") {
+      for (const priv of rule.programs) {
+        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+      }
+    } else if (rule.kind === "program-ops") {
+      if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
+    } else if (rule.kind === "gh-ops" && c.program === rule.program) {
+      const sub = `${ops[0] || ""} ${ops[1] || ""}`;
+      if (rule.subcommands.includes(sub)) return `${rule.program} ${sub}`;
+    } else if (rule.kind === "tests-jump" && isTestsJump(c.words)) {
+      return rule.what;
+    }
   }
-  return isTestsJump(c.words) ? "bkit tests jump" : null;
+  return null;
 }
 
 /** What makes one of the parsed commands ask-tier, else null. */
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 12abf39a6..00e4348b3 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -447,7 +447,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file) | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Deny tier (force push, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`); Codex shell command that prints or sends a private key's content; shell edit by a known writer (`sed -i`, `tee`, redirect into a source file); unlisted `curl` / `wget` host on Claude, Codex; Codex ask tier | Deny tier → refusal with the reason, the command does not run (all five; OpenCode gets nothing else). Codex private-key content read → refusal (configured to deny, not verified on a real Codex host); Codex `.env` read → advisory. Rest → advisory naming the bypassed gate; the command still runs | All five | `.bkit/core/hooks/gateguard-engine.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-shell.js`, `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-tiers.js` |
+| Guardrails | Deny tier (force push, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`); ask tier (destructive git, `--no-verify`, publish, destructive `gh`, `sudo` / `doas`, `brew install`, `bkit tests jump`); shell secret read (`.env` / `.env.*`, private-key files); Codex private-key content exposure; shell edit by a known writer (`sed -i`, `tee`, redirect into a source file); unlisted `curl` / `wget` host on Claude, Codex, Antigravity, Cursor | Deny tier → refusal with the reason, the command does not run (all five). Ask tier → prompt (`permissionDecision: "ask"` on Claude, `ask` on Cursor and Antigravity) or held once with the retry line (Codex and OpenCode). Shell secret read → prompt on Claude, Cursor, Antigravity; held once on OpenCode; Codex private-key content exposure → refusal (configured to deny, not verified on a real Codex host), Codex `.env` read → advisory. Shell edit and unlisted `curl` / `wget` (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-shell.js`, `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-tiers.js` |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 8ea654581..ef588f010 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -285,14 +285,14 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: every `git reset`, every `git stash` (`list` and `show` included), every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git filter-branch`, `--no-verify`, publish, destructive `gh` | deny: the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused; Claude / OpenCode permission globs deny too. ask: Claude / OpenCode permission globs; Codex / Antigravity / Cursor hook. Codex ask → held once, the identical retry runs |
-| Secret files | Read tool; shell reads on Codex, Antigravity, Cursor | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), ask `.env` / `.env.*`. A shell command naming any of them: ask on Antigravity and Cursor; on Codex a command that prints or sends a private key's content is denied (configured to deny, not verified on a real Codex host) and an `.env` read is advisory; not gated on Claude and OpenCode (§ Permissions / auto-approve) | Codex shell → printing or sending a private key denied (not verified on a real host), `.env` advisory |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: every `git reset`, every `git stash` (`list` and `show` included), every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git filter-branch`, `--no-verify`, publish, destructive `gh`, `sudo` / `doas`, `brew install`, `bkit tests jump` | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. deny → refused every time on all five. ask → native prompt on Claude (`permissionDecision: "ask"`), Antigravity and Cursor; held once per session, working directory and command on Codex and OpenCode, where the identical retry runs (`bkit tests jump` is denied every time on Codex). Install and upgrade also generate crash-backstop `Bash(...)` `deny` / `ask` globs in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_ASK_TABLE`) |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), ask `.env` / `.env.*`. Shell read (`shellSecretRead` in `classifyShell`): ask on Claude (`permissionDecision: "ask"`), Antigravity and Cursor; held once on OpenCode so the identical retry runs; on Codex a command that prints or sends a private key's content is denied (configured to deny, not verified on a real Codex host) and an `.env` read is advisory | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | ask unless host in allowlist (§ Network allowlist) | Advisory on Claude shell, Codex; Antigravity denies once, retry passes |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
 | GateGuard | First edit per (session, agent, file) | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
-- **Fail-open** everywhere: a hook that cannot read its payload allows the call. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks only when the hook process itself crashes.
+- **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
 - **Tool allowlists:** per-agent `tools:` gives reviewers read tools only. Codex ignores `tools:` (§ Codex CLI).
 
 ---
@@ -316,14 +316,17 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Part | Shared by | Holds |
 | --- | --- | --- |
-| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`; per-host `ADVICE_BUDGETS` and `composeAdvice`, the one function that writes every host's guardrails refusal and advice text |
+| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard`; Claude, Codex, Antigravity, Cursor `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`, `selectAdvice` |
+| `guardrails-advice.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails` | per-host `ADVICE_BUDGETS`, `adviceSize` and `composeAdvice`, the one function that writes every host's guardrails refusal and advice text (delegating file-edit block selection only when `selectAdvice` and `shellEditAdvisory` are spliced in) |
 | `gateguard-edit-payload.js` | Claude, Cursor `gateguard` | `Edit` / `Write` / `MultiEdit` payload adapter `bkitGateguard(payload)` |
-| `readguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `readguard` | shell-read parser, line-range log per (session, agent), repeat-read note, `resetReadLog` |
+| `shell-lex.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `readguard` | quote-aware shell lexer (`matchParen`, `lexShell`), handling quotes, backslash escapes, comments, heredoc bodies and nested substitutions |
+| `readguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `readguard` | plain single-command shell-read extraction over `lexShell`, line-range log per `(session, agent)`, repeat-read note, `resetReadLog` |
 | `readguard-payload.js` | Claude, Codex, Antigravity, Cursor `readguard` | read / shell payload adapter `bkitReadguard(payload)`; compaction event → reset |
 | `antigravity-hook.js` | Antigravity `gateguard`, `guardrails`, `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature (`agCallSignature`, stripping label args `toolAction`, `toolSummary`, `Description`, `Instruction`), and locked multi-digest deny-once advisory delivery (`adviseOnce`, storing up to 32 SHA-256 digests per `(hook, conversationId)` in `os.tmpdir()/bkit-antigravity-retry-<uid>/`) |
-| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the quote-aware shell parser (`lexShell`, `shellCommands`): each simple command with its wrappers stripped (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …) and a `function NAME` head skipped, its redirects and its `<` stdin file, plus the commands inside `sh -c` / `bash -c` scripts (the first operand after the options, so `bash -c -- '…'` too), `eval`'s words, an `env -S` string, a `find -exec` command, `$(…)`, backticks, `( … )`, `<(…)`, a heredoc or here-string fed to a shell, the literal output of `echo`, `printf` or `cat <<` piped into a shell, and the literal output of an `echo` / `printf` in `<(…)` given to a shell or `source`, to depth 3; text a shell reads from any other command (`curl … \| bash`) or from a computed word (`$GIT push`) is not judged; command text over 256 KiB is cut at the last whole UTF-8 character and the rest is not judged. `shellCommandText` turns a host's argv-array command into shell text, quoting each element, so `["bash", "-lc", "git push -f"]` is judged on its script. Also the curl / wget host allowlist (the URL hosts in the parsed curl / wget words, checked against `.bkit/allowlist.json` located from `hookContext(payload)`) and shell-as-edit-channel advice from `KNOWN_WRITERS` and `>` / `>>` redirects (`shellEditTargets`, `shellEditAdvisory`) |
-| `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the deny tier: git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
-| `guardrails-tiers.js` | Codex, Antigravity, Cursor `guardrails` | ask rules, `secretFileKind` over the one key-file rule `mayNameKeyFile`, shell secret-read detection, the Codex-only `bkit tests jump` deny and private-key exposure deny, `classifyShell` precedence; each driver passes its host name to `classifyShell` |
+| `guardrails-cmd.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | command wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …), `VALUE_OPTIONS`, `shellCommandText` (argv array → quoted shell text), `shellScriptSource`, `shellCommands` (`sh -c` / `bash -c` scripts, `eval`, `env -S`, `find -exec`, `$(…)`, backticks, `( … )`, `<(…)`, heredocs or here-strings fed to a shell, literal `echo` / `printf` / `cat <<` piped into a shell, to depth 3, cutting past 256 KiB at the last UTF-8 character), `stripCommandPrefix`, `operands`, `hookContext` and cooperative CPU/wall-clock bounds (`EVIDENCE_LIMITS`, `cpuMs`) |
+| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor `guardrails` | curl / wget URL-host allowlist checks against `.bkit/allowlist.json` (`usesFetch`, `curlWgetHostAllowed`) and shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
+| `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_DENY_TABLE`, git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
+| `guardrails-tiers.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule`, `secretFileKind` over `mayNameKeyFile`, `shellSecretRead`, Codex `bkit tests jump` and private-key exposure denies, and `classifyShell` precedence |
 | `guardrails-read.js` | Antigravity, Cursor `guardrails` | `classifyRead` over `secretFileKind`: deny a private-key file (`mayNameKeyFile`), ask `.env` / `.env.*` (not `.env.example`) |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
@@ -331,25 +334,25 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails refuses the deny tier with `permissionDecision: "deny"` and exits 0, because the `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit. Its URL-host and edit checks are `additionalContext` advice, and it adds no ask or secret tier.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for `deny` and `permissionDecision: "ask"` for `ask` and `secret`, exiting 0 because the `.claude/settings.json` registration ends in `|| true`. Its URL-host and edit checks stay `additionalContext` advice.
 - Codex: the `apply_patch` envelope parser, with the ask tier held once.
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
-- OpenCode `guardrails`: refuses the deny tier by throwing `BkitGuardrailsDeny` from `execute.before` (`tool.execute.before` on 1.x) on the `shell` / `bash` tool, and lets the command run on any other error. Its ask, secret and fetch tiers stay in `permission.bash`, and it gives no edit advice.
+- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js` and `guardrails-tiers.js` (omitting `gateguard-engine.js` and `guardrails-shell.js`), evaluates `classifyShell` on the `shell` / `bash` tool, throws `BkitGuardrailsDeny` every time on `deny`, holds once per `(sessionID, workdir, command)` with the retry line on `ask` and `secret`, and lets the command run on any other error.
 - `preflight`: the trigger (Claude `LINEAR_ISSUE_ID`, Cursor `is_background_agent` and the `.bkit/.runtime-cursor` marker), the Claude-only Darwin brew check, and the `emit_context` shape.
 
-**Shell deny tier on Claude Code and OpenCode — what is checked.** No live Claude Code or OpenCode session has run a refusal.
+**Shell guardrails on Claude Code and OpenCode — what is checked:**
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
-  - The Claude hook, spawned with a `PreToolUse` payload for `env -u FOO git push -f origin dev`, prints `permissionDecision: "deny"` with a `permissionDecisionReason` and exits 0. It prints no deny for a quoted force-push sentence.
-  - The Codex hook prints `permissionDecision: "deny"` for the same commands.
-  - The Claude registration in `.bkit/shared/.claude/settings.json` ends in `|| true`, so the stdout JSON is the only way the hook refuses.
-  - The OpenCode plugin, imported in process, throws from its 1.x and 2.0 hooks for the force push, returns for `git status`, and returns for a payload that makes it error.
-- Read from the installed OpenCode 2.1.4, not run in a session: `permission.bash` still applies, and a throw in `execute.before` fails the tool call before the command runs (§ Permissions / auto-approve).
+  - All five installed hooks give matching `deny`, `ask` and `allow` verdicts across the shared `deny`, `ask` and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included.
+  - The Claude hook prints `permissionDecision: "deny"` or `permissionDecision: "ask"` with a `permissionDecisionReason` and exits 0; the `.bkit/shared/.claude/settings.json` registration ends in `|| true`, so stdout JSON is the active gate.
+  - The OpenCode plugin throws every time on `deny`, holds once per `(sessionID, workdir, command)` on `ask` and `secret` while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
+- Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
+  - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block.
+  - At runtime, OpenCode 2.1.4 invokes the terminal tool as `shell` (and `bash` on v1 / title-generation paths); throwing `BkitGuardrailsDeny` in `execute.before` aborts execution before the command runs and returns the refusal message to the model in the tool error payload, even under `--auto`.
 - Read from vendor documentation only:
-  - Claude Code blocks a tool call on a `PreToolUse` hook's `permissionDecision: "deny"`, and on exit 2. Whether that deny outranks a `permissions.allow` rule such as `Bash(*)` in a live session is not checked.
-  - OpenCode 2.x has a top-level `permissions` list (`{ action: "shell", resource, effect }`).
+  - Claude Code blocks or prompts a tool call on a `PreToolUse` hook's `permissionDecision: "deny"` or `"ask"`. Whether those hook decisions outrank `permissions.allow` (`Bash(*)`) in a live Claude Code session is not checked.
 
 ### Rules-read advisory
 
@@ -402,7 +405,7 @@ It is fail-open and includes subagents. It dedups on `(session, agent, file)` vi
 | Codex | `bkit-gateguard.cjs` (CJS) — Claude's stdin / stdout contract; parses the `apply_patch` envelope for target paths | `.codex/hooks/bkit-gateguard.cjs` | `.codex/hooks.json` → `hooks.PreToolUse` on `apply_patch` |
 | Antigravity | `bkit-gateguard.cjs` (CJS) — Antigravity's `{ toolCall, conversationId }` stdin / `{ decision, reason }` stdout; IDE `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`args.TargetFile`) and App 2.0 `write_file` / `edit_file` (`args.Path`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.PreToolUse` on `write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` |
 | Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on |
-| Cursor | `bkit-guardrails.cjs` (CJS) — destructive-op / secret-exposure gates, the Cursor equivalent of Claude's `permissions` and OpenCode's `permission` map. Claude's `bkit-guardrails.cjs` and OpenCode's `bkit-guardrails.js` refuse the same deny tier from the same parts, and leave the ask and secret tiers to those maps | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
+| Cursor | `bkit-guardrails.cjs` (CJS) — destructive-op / secret-exposure gates across all five hosts (`classifyShell`), paired with generated crash-backstop permission globs on Claude and OpenCode | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
 | OpenCode | `bkit-gateguard.js` (ESM) | `.opencode/plugin/bkit-gateguard.js` | `.opencode/opencode.json` → `plugin` array, spec `./plugin/bkit-gateguard.js` (config-file-relative; OpenCode 2.0 reads a bare `.opencode/…` spec as an npm package and fails to load — the plugin also auto-loads from `.opencode/plugin/`) |
 
 **Ownership:** both GateGuard files, and Cursor's `bkit-guardrails.cjs`, are markered-text (slash-comment: `// bkit:start` / `// bkit:end`). bkit owns only the advisory engine between the markers and reconverges it on every install / upgrade. The driver around it (Claude's stdin read and single `emit()`, OpenCode's exported `plugin`) is consumer-owned from first install onward, so consumer advisories survive upgrades. bkit's block is pure (no stdin, no stdout / stderr, no top-level call). Claude parses hook stdout as one JSON document, so two emitters would produce `{...}{...}`, and the whole hook's output, bkit's included, is discarded. On upgrade, a marker-less file is handled by its hash:
@@ -451,7 +454,7 @@ Tool registration, target extraction and delivery are three separate checks. A f
 | Cursor | `Write`, `Delete` | `beforeShellExecution` guard | The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
 | Codex | `apply_patch` (every target in the batch) | `Bash` initial commands | `PreToolUse.additionalContext` is documented as model-visible. Timing before the pending edit is unverified. Later interactive input through `write_stdin` is not checked. The `.codex/` layer must be trusted. |
 | Antigravity | `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `write_file`, `edit_file` | `run_command` | Deny once with the reminder as `reason`, then allow the identical retry. No new shell denial. |
-| OpenCode | `write`, `edit`, `patch` | none | The advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage, and the shell plugin `bkit-guardrails.js` refuses the deny tier only and gives no edit advice. |
+| OpenCode | `write`, `edit`, `patch` | none | The advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage, and `bkit-guardrails.js` evaluates `deny`, `ask` and `secret` shell tiers without edit advice. |
 
 Arbitrary custom or MCP tools are not inferred from a generic tool name.
 
@@ -490,7 +493,7 @@ These are conservative limits, not measured visibility guarantees. A target whos
 An advisory repeat-read hook, on all five hosts. When the same agent reads a line range it already read in this conversation, and the file is unchanged since (same mtime and size), the read gets a note: use the earlier output, and re-read only if it left context (summarised, or read by another agent).
 
 - It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines; Antigravity App 2.0 `read_file` caps each call at 800 lines, and `ByteOffset > 0` byte-continuation calls pass straight through untracked; OpenCode → whole file).
-- It tracks plain shell reads: `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count. Pipes, lists, redirects, substitutions, globs and other programs are not tracked.
+- It tracks plain shell reads via shared `lexShell` (`shell-lex.js`): `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count, backslash-escaped spaces included. Pipes, lists, redirects, substitutions, globs and other programs are not tracked.
 - Ranges merge per file. A changed file starts a fresh log.
 
 It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readguard-<uid>/`; kept in memory when that cannot be written), with a 24h TTL. `BKIT_READGUARD=off` → disabled.
@@ -511,7 +514,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
 
-**Shared code:** `readguard-engine.js` everywhere, and `readguard-payload.js` on the four CJS hosts plus `antigravity-hook.js` on Antigravity. The Claude, Codex and Cursor managed blocks are byte-identical (test-asserted in `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`). Ownership is as in § GateGuard.
+**Shared code:** `shell-lex.js` and `readguard-engine.js` everywhere, and `readguard-payload.js` on the four CJS hosts plus `antigravity-hook.js` on Antigravity. The Claude, Codex and Cursor managed blocks are byte-identical (test-asserted in `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`). Ownership is as in § GateGuard.
 
 ---
 
@@ -521,10 +524,10 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg

<!-- prettier-ignore -->
 | Concern | Claude | Codex | Antigravity | Cursor | OpenCode |
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; `.env` / `.env.*` ask — `.env.example` too: its `allow` row never fires, `ask` is evaluated before `allow` | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` ask (Antigravity's own `ask`); `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` ask; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny; `.env` / `.env.*` ask; `.env.example` allowed |
-| File / secrets — shell (`cat .bkit/.env`) | not gated — no `Bash(...)` rows: a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and an ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project still hits the `Read(...)` deny, which Claude applies to those commands | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny for a command that exposes a private key's content (configured to deny, not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`, `ls`) gets the advisory. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is advisory `additionalContext` and the command runs | same detection as Cursor via `PreToolUse` (`run_command`) — Antigravity's own `ask` | `beforeShellExecution` ask on any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass | not gated — no `permission.bash` rows, same reason as Claude |
-| Shell / destructive | `permissions.deny` globs on force-push in any argument position — `--force`, `-f` / `-f…` cluster, `+refspec`, never `--force-with-lease` — plus `rm -rf` / `rm -fr` on `/*`, `~`, `~/*`, `$HOME`, `$HOME/*`, `${HOME}`, `${HOME}/*`, `chmod -R 777 /`; `permissions.ask` globs on publish, destructive gh, and destructive git in common flag orders (every `git reset`, every `git stash`, every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean` (`-…f…`), whole-tree `git checkout` / `git restore`, `git rebase … -i`, `git filter-branch`), `--no-verify` on any git subcommand, `git commit -n`. Force-push and `reset --hard` globs also cover git global options before the subcommand (`git -C dir push --force`, `git -c k=v push origin +ref`, `git -C dir reset --hard`) and `f` second in a cluster (`-uf`, `-vf`). Globs match the command text, so `f` later in a cluster (`-uvf`) or a program behind `env -u FOO` is not matched; `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) refuses the deny tier on the parsed command (`permissionDecision: "deny"`), so it catches both. Shell `curl` / `wget` are not gated here — `permissions` cannot match a URL host, so only the `WebFetch` tool is allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask held once (the first call is denied with the advice, the identical retry in the same cwd runs; Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-shell.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `permission.bash` deny / ask globs, last match wins — same globs and gap as Claude, with `"git push --force-with-lease*": "ask"` sitting right after `"git push -f*"` and ahead of the anywhere-force deny rows so combined force flags stay denied. OpenCode 2.1.4 applies them: it turns each `permission.bash` row into a `shell` rule of its `permissions` list (seen in `opencode debug config` output on 2.1.4). `.opencode/plugin/bkit-guardrails.js` refuses the deny tier on the parsed command by throwing in `execute.before` (`tool.execute.before` on 1.x); on 2.1.4 that throw fails the tool call before the command runs (read in the 2.1.4 binary's bundled source; the vendor plugin page does not say). The throw itself is checked in process by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`; no test runs a live OpenCode session |
+| File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command and emits `permissionDecision: "ask"`. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny for a command that exposes a private key's content (configured to deny, not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`, `ls`) gets the advisory. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is advisory `additionalContext` and the command runs | same detection as Cursor via `PreToolUse` (`run_command`) — Antigravity's own `ask` | `beforeShellExecution` ask on any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `deny` and `ask` on the parsed command via `classifyShell` (`permissionDecision: "deny"` / `"ask"`), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). As a crash backstop, `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` and `permissions.ask` globs in `.claude/settings.json` directly from `SHELL_DENY_TABLE` and `SHELL_ASK_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`): force-push in any argument position (`--force`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options, never `--force-with-lease`), `rm -rf` / `rm -fr` on `/*`, `~*`, `$HOME*`, `${HOME}*`, `chmod -R 777 /`, plus `ask` globs on `sudo`, `doas`, `brew install`, publish, destructive `gh`, `bkit tests jump`, `--no-verify`, `git commit -n` and destructive git. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask held once (the first call is denied with the advice, the identical retry in the same cwd runs; Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `.opencode/plugin/bkit-guardrails.js` evaluates `deny`, `ask` and `secret` on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on `deny` and holding once per `(sessionID, workdir, command)` on `ask` and `secret` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). As a static backstop, `renderOpencodeJson` populates `permission.bash` from `SHELL_ASK_TABLE` and `SHELL_DENY_TABLE` (`.bkit/shared/.opencode/opencode.json` holds only `"*": "allow"`, `"curl *": "ask"`, `"wget *": "ask"`), ordering `"git push --force-with-lease*": "ask"` and `"git push * --force-with-lease*": "ask"` right after `"git push *--force*": "deny"` and ahead of exact force-push deny globs under last-match-wins. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` auto-approves `"ask"` rules while keeping `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → advisory `additionalContext`, command runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` ask unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` allow; `webfetch` URL map (`"*": ask` → `*{domain}*: allow`) for the fetch tool, from the same allowlist (baked into `opencode.json`); shell `curl *`/`wget *` ask with no derived allow |
-| Granularity | Per-tool glob, plus a fail-open hook script for the shell deny tier | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission`, plus a fail-open plugin for the shell deny tier |
+| Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for `deny`, `ask`, `secret`, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once `ask` / `secret` |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
 | MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
 | MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
diff --git a/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts b/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
index 9518f7adb..761021081 100644
--- a/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
+++ b/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
@@ -18,15 +18,23 @@ describe("shipped settings carry no curl/wget ask rule", () => {
     "..",
   );
 
-  for (const rel of [".claude/settings.json", ".bkit/shared/.claude/settings.json"]) {
-    it(`${rel} has no curl/wget ask row`, () => {
-      const doc = JSON.parse(fs.readFileSync(path.join(pkgRoot, rel), "utf-8")) as {
-        permissions: { ask: string[] };
-      };
-      expect(doc.permissions.ask).not.toContain("Bash(curl:*)");
-      expect(doc.permissions.ask).not.toContain("Bash(wget:*)");
-      expect(doc.permissions.ask).toContain("Bash(sudo:*)");
-      expect(doc.permissions.ask).toContain("Read(./.bkit/.env)");
-    });
-  }
+  it(".claude/settings.json has no curl/wget ask row", () => {
+    const doc = JSON.parse(
+      fs.readFileSync(path.join(pkgRoot, ".claude/settings.json"), "utf-8"),
+    ) as { permissions: { ask: string[] } };
+    expect(doc.permissions.ask).not.toContain("Bash(curl:*)");
+    expect(doc.permissions.ask).not.toContain("Bash(wget:*)");
+    expect(doc.permissions.ask).toContain("Bash(sudo:*)");
+    expect(doc.permissions.ask).toContain("Read(./.bkit/.env)");
+  });
+
+  it(".bkit/shared/.claude/settings.json has no curl/wget ask row", () => {
+    const doc = JSON.parse(
+      fs.readFileSync(path.join(pkgRoot, ".bkit/shared/.claude/settings.json"), "utf-8"),
+    ) as { permissions: { ask: string[] } };
+    expect(doc.permissions.ask).not.toContain("Bash(curl:*)");
+    expect(doc.permissions.ask).not.toContain("Bash(wget:*)");
+    expect(doc.permissions.ask.filter((entry) => entry.startsWith("Bash("))).toEqual([]);
+    expect(doc.permissions.ask).toContain("Read(./.bkit/.env)");
+  });
 });
diff --git a/.bkit/core/engine/commands/install/uninstall.ts b/.bkit/core/engine/commands/install/uninstall.ts
index d54a9eec4..ebcee9235 100644
--- a/.bkit/core/engine/commands/install/uninstall.ts
+++ b/.bkit/core/engine/commands/install/uninstall.ts
@@ -34,6 +34,7 @@ import {
   ISSUE_TRACKERS,
 } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
+import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { parseJson } from "../../shared/json.js";
 import {
   hashFile,
@@ -704,7 +705,11 @@ export async function runUninstall(
               // opencode.json ships `@@OPENCODE_*@@` sentinel KEYS; stripOpencodeJsonScope
               // renders them for every tracker and provider bkit can have written.
               const isOpencodeJson = templateRaw.includes("@@OPENCODE_TRACKER_MCP@@");
-              const templateParsed = parseJson(templateRaw);
+              const renderedTemplateRaw =
+                summary.file === path.join(".claude", "settings.json")
+                  ? renderClaudeSettingsJson(templateRaw)
+                  : templateRaw;
+              const templateParsed = parseJson(renderedTemplateRaw);
               if (!templateParsed.ok) throw new Error(`${templatePath} is not valid JSON`);
               const templateDoc = templateParsed.value as Record<string, JsonValue>;
               // `.claude/settings.json` is not written verbatim: after rendering the
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 56748c20e..bed67dc7e 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -3227,3 +3227,187 @@ describe("#1117 — upgrade retires stale Antigravity hook drivers and PreToolUs
     expect(check.stdout).toContain("0 write(s) would occur");
   });
 });
+
+describe("#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver", () => {
+  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
+  function runCli(args: string[]) {
+    return spawnSync(requireTsx(), [cliPath, ...args], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env: { ...process.env, NODE_NO_WARNINGS: "1" },
+      timeout: 90_000,
+    });
+  }
+
+  function outerDriver(content: string): string {
+    const [startMarker, endMarker] = selectMarkers("slash-comment");
+    const starts = findLineAnchoredMarkers(content, startMarker);
+    const ends = findLineAnchoredMarkers(content, endMarker);
+    return content.slice(0, starts[0]!) + content.slice(ends[0]!);
+  }
+
+  const V620_CLAUDE_GUARDRAILS_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-guardrails.cjs — bkit shell deny tier and advisories (Claude Code).\n" +
+    "//\n" +
+    "// Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`: bkit\n" +
+    "// generates the same shell parser and deny tier into all of them at install (bkit's\n" +
+    "// `core/hooks/guardrails-shell.js` and `guardrails-deny.js`). Wired from\n" +
+    "// `.claude/settings.json` → PreToolUse, matcher `Bash`.\n" +
+    "//\n" +
+    "// SCOPE — the shell checks a command-PREFIX permission table cannot express:\n" +
+    "//\n" +
+    "//   1. DENY TIER. A git force push, `rm -rf` of a filesystem root and `chmod -R 777 /`\n" +
+    "//      are refused, read through wrappers (`env -u FOO`, `timeout 30`) that a prefix\n" +
+    "//      pattern cannot see past, and not refused when they only appear inside quotes.\n" +
+    "//   2. URL HOSTS. `Bash(curl:*)` matches a prefix, never a URL host. This hook flags a\n" +
+    "//      curl / wget whose URL host is off the network allowlist.\n" +
+    "//   3. SHELL-AS-EDIT-CHANNEL. `sed -i` and redirection into a source file bypass every\n" +
+    "//      pre-edit gate (GateGuard only sees Edit/Write/MultiEdit). Detection parses the\n" +
+    "//      target path.\n" +
+    "//\n" +
+    '// REFUSES THE DENY TIER ONLY — it prints `permissionDecision: "deny"` and exits 0 (the\n' +
+    "// `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit).\n" +
+    "// It NEVER asks: the URL-host and edit checks are `additionalContext` advice.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
+    '//   - DENY IS REAL: the deny tier returns `{ verdict: "deny" }` and the driver blocks.\n' +
+    "//   - PURE ENGINE: everything between the markers is a decision engine only — no stdin\n" +
+    "//     read, no stdout write. Add your own gates in the driver below the block.\n" +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "// --- Driver (yours to extend) ----------------------------------------------\n" +
+    "//\n" +
+    "// Fold in your own checks here: call bkitGuardrails(payload), combine with your own\n" +
+    "// result, and call emit() exactly once. Keep the single-emit rule — two writers on one\n" +
+    "// stdout produce an unparseable blob and Claude Code ignores the whole thing.\n" +
+    "\n" +
+    "function emit(payload) {\n" +
+    "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (raw.trim()) {\n" +
+    "    const result = bkitGuardrails(JSON.parse(raw));\n" +
+    "    if (result) {\n" +
+    "      emit(\n" +
+    '        result.verdict === "deny"\n' +
+    "          ? {\n" +
+    '              hookEventName: "PreToolUse",\n' +
+    '              permissionDecision: "deny",\n' +
+    "              permissionDecisionReason: result.reason,\n" +
+    "            }\n" +
+    '          : { hookEventName: "PreToolUse", additionalContext: result.context },\n' +
+    "      );\n" +
+    "    }\n" +
+    "  }\n" +
+    "} catch {\n" +
+    "  process.exitCode = 0; // fail open — never block, never error out\n" +
+    "}\n";
+
+  function seedLegacyShellEntriesAndDriver(): {
+    claudeSettingsPath: string;
+    opencodeJsonPath: string;
+    claudeGuardrailsPath: string;
+  } {
+    const claudeSettingsPath = path.join(tmpDir, ".claude", "settings.json");
+    const opencodeJsonPath = path.join(tmpDir, ".opencode", "opencode.json");
+    const claudeGuardrailsPath = path.join(tmpDir, ".claude", "hooks", "bkit-guardrails.cjs");
+
+    const claudeDoc = JSON.parse(fs.readFileSync(claudeSettingsPath, "utf-8")) as {
+      permissions: { deny: string[]; ask: string[]; allow: string[] };
+    };
+    claudeDoc.permissions.deny = [
+      ...claudeDoc.permissions.deny.filter((entry) => entry !== "Bash(rm -rf ~/*)"),
+      "Bash(rm -rf ~/*)",
+      "Bash(my-custom-tool *)",
+    ];
+    fs.writeFileSync(claudeSettingsPath, JSON.stringify(claudeDoc, null, 2) + "\n", "utf-8");
+
+    const opencodeDoc = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as {
+      permission: { bash: Record<string, string> };
+    };
+    opencodeDoc.permission.bash["rm -rf ~/*"] = "deny";
+    opencodeDoc.permission.bash["my-custom-tool *"] = "ask";
+    fs.writeFileSync(opencodeJsonPath, JSON.stringify(opencodeDoc, null, 2) + "\n", "utf-8");
+
+    fs.writeFileSync(
+      claudeGuardrailsPath,
+      V620_CLAUDE_GUARDRAILS_DRIVER.replace(
+        "\n// bkit:end\n",
+        "\n// bkit:start\n// old v6.2.0 block\n// bkit:end\n",
+      ),
+      "utf-8",
+    );
+    return { claudeSettingsPath, opencodeJsonPath, claudeGuardrailsPath };
+  }
+
+  function runClaudeGuardrailsHook(hookPath: string, command: string): string {
+    const res = spawnSync("node", [hookPath], {
+      cwd: tmpDir,
+      input: JSON.stringify({
+        tool_name: "Bash",
+        tool_input: { command },
+        session_id: "upgrade-v620-check",
+      }),
+      encoding: "utf-8",
+    });
+    const parsed = JSON.parse(res.stdout.trim()) as {
+      hookSpecificOutput: { permissionDecision: string };
+    };
+    return parsed.hookSpecificOutput.permissionDecision;
+  }
+
+  function generatedBashEntries(entries: string[]): string[] {
+    return entries.filter(
+      (entry) => entry.startsWith("Bash(") && entry !== "Bash(my-custom-tool *)",
+    );
+  }
+
+  it("upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver", () => {
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+    const install = runCli(["install", "--claude", "--opencode=openrouter", "--tracker=github"]);
+    expect(install.status, combinedOutput(install)).toBe(0);
+
+    const { claudeSettingsPath, opencodeJsonPath, claudeGuardrailsPath } =
+      seedLegacyShellEntriesAndDriver();
+    expect(sha256(outerDriver(fs.readFileSync(claudeGuardrailsPath, "utf-8")))).toBe(
+      "e53df0b2169709f9598e32bf669285565fa1b0d972f5e9f0872360261ecc4a2c",
+    );
+
+    const upgrade = runCli(["upgrade", "--auto-apply"]);
+    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+
+    const claudeAfter = JSON.parse(fs.readFileSync(claudeSettingsPath, "utf-8")) as {
+      permissions: { deny: string[]; ask: string[] };
+    };
+    expect(claudeAfter.permissions.deny).not.toContain("Bash(rm -rf ~/*)");
+    expect(claudeAfter.permissions.deny).toContain("Bash(my-custom-tool *)");
+    expect(generatedBashEntries(claudeAfter.permissions.deny).length).toBeGreaterThan(0);
+    expect(generatedBashEntries(claudeAfter.permissions.ask).length).toBeGreaterThan(0);
+
+    const opencodeAfter = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as {
+      permission: { bash: Record<string, string> };
+    };
+    expect(opencodeAfter.permission.bash["rm -rf ~/*"]).toBeUndefined();
+    expect(opencodeAfter.permission.bash["my-custom-tool *"]).toBe("ask");
+    expect(opencodeAfter.permission.bash["git push --force-with-lease*"]).toBe("ask");
+
+    expect(runClaudeGuardrailsHook(claudeGuardrailsPath, "env -u FOO git reset --hard")).toBe(
+      "ask",
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index a73e9d5e8..ae9fdb349 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -79,6 +79,7 @@ import {
 } from "../../install/template-copies.js";
 import { formatPayloadLinkChanges, syncPayloadLinks } from "../../install/payload-links.js";
 import { renderOpencodeJson, reconcileOpencodeJson } from "../../install/modules/opencode.js";
+import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import {
   type ModuleContext,
   listRenderedOutputs,
@@ -355,50 +356,22 @@ export function runUpgrade(candidates: UpgradeCandidate[], options: UpgradeOptio
     if (blockMerge || format === "json") {
       const before = ws.writes.length;
       if (format === "json") {
-        // `contentOverride` (e.g. the rendered opencode.json with `@@OPENCODE_*@@`
-        // sentinels resolved) wins over the raw template.
-        if (contentOverride !== undefined && options.dryRun) {
-          // Dry-run must NOT touch disk — mirror install's opencode.json dry-run path (no
-          // `.bkit-staging/` temp file). Compare the consumer dest against the rendered
-          // override directly.
-          if (
-            !fs.existsSync(absolutePath) ||
-            fs.readFileSync(absolutePath, "utf-8") !== contentOverride
-          ) {
-            ws.writes.push({ path: absolutePath, action: "write" });
-          }
+        // `contentOverride` wins over the raw template: `opencode.json` reconciles via
+        // `reconcileOpencodeJson` (provider/MCP rules + retired `permission.bash` pruning),
+        // and `.claude/settings.json` passes its rendered hook-generated permissions directly
+        // to `writeTier2JsonContained` on both dry-run and real runs.
+        if (relPath === path.join(".opencode", "opencode.json") && contentOverride !== undefined) {
+          reconcileOpencodeJson(contentOverride, absolutePath, options.dryRun, ws);
         } else {
-          // writeTier2JsonContained reads from a path, so stage the override to a temp file.
-          let jsonSrc = templatePath;
-          let jsonTmp: string | null = null;
-          if (contentOverride !== undefined) {
-            jsonTmp = path.join(cwd, ".bkit-staging", "upgrade-json-rendered.json");
-            fs.mkdirSync(path.dirname(jsonTmp), { recursive: true });
-            fs.writeFileSync(jsonTmp, contentOverride, "utf-8");
-            jsonSrc = jsonTmp;
-          }
-          try {
-            writeTier2JsonContained(
-              jsonSrc,
-              absolutePath,
-              options.dryRun,
-              ws,
-              undefined,
-              resolveClaudeDerivedAllows(cwd),
-            );
-          } finally {
-            if (jsonTmp) {
-              try {
-                fs.rmSync(jsonTmp, { force: true });
-                const stagingDir = path.dirname(jsonTmp);
-                if (fs.existsSync(stagingDir) && fs.readdirSync(stagingDir).length === 0) {
-                  fs.rmdirSync(stagingDir);
-                }
-              } catch {
-                // non-fatal staging cleanup
-              }
-            }
-          }
+          writeTier2JsonContained(
+            templatePath,
+            absolutePath,
+            options.dryRun,
+            ws,
+            undefined,
+            resolveClaudeDerivedAllows(cwd),
+            contentOverride,
+          );
         }
       } else {
         writeTier2(
@@ -738,6 +711,7 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
   // deep-merge cannot express. reconcileMcpJson handles them after runUpgrade, like install.
   const MCP_ROOT_RELPATH = ".mcp.json";
   const CURSOR_MCP_RELPATH = path.join(".cursor", "mcp.json");
+  const CLAUDE_SETTINGS_RELPATH = path.join(".claude", "settings.json");
 
   const candidates: UpgradeCandidate[] = [];
   const collectPayload = (dir: string, rel: string, skipTopDirs: ReadonlySet<string>): void => {
@@ -791,7 +765,9 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
         const contentOverride =
           relPath === OPENCODE_JSON_RELPATH && upgradeOpencodeProvider
             ? renderOpencodeJson(entAbs, upgradeTracker, upgradeOpencodeProvider, process.cwd())
-            : undefined;
+            : relPath === CLAUDE_SETTINGS_RELPATH
+              ? renderClaudeSettingsJson(fs.readFileSync(entAbs, "utf-8"))
+              : undefined;
         candidates.push({
           relPath,
           templatePath: entAbs,
diff --git a/.bkit/core/engine/install/modules/claude.ts b/.bkit/core/engine/install/modules/claude.ts
index a3c794107..dac5b0404 100644
--- a/.bkit/core/engine/install/modules/claude.ts
+++ b/.bkit/core/engine/install/modules/claude.ts
@@ -25,6 +25,7 @@ import {
 import { type IssueTracker, DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { writeClaudeCloudDoc, resolveClaudeDerivedAllows } from "../cloud-env.js";
+import { renderClaudeSettingsJson } from "../shell-permissions.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import type { ModuleContext } from "./index.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
@@ -107,6 +108,7 @@ export function runClaudeModule(ctx: ModuleContext): void {
   const settingsDst = ".claude/settings.json";
   if (fs.existsSync(settingsSrc)) {
     const prevLen = ws.writes.length;
+    const renderedSettings = renderClaudeSettingsJson(fs.readFileSync(settingsSrc, "utf-8"));
     writeTier2JsonContained(
       settingsSrc,
       settingsDst,
@@ -114,6 +116,7 @@ export function runClaudeModule(ctx: ModuleContext): void {
       ws,
       advisories,
       resolveClaudeDerivedAllows(process.cwd()),
+      renderedSettings,
     );
     ctx.claudeAllowRecorded = enrichClaudeSettingsAllows(
       settingsDst,
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 348310c2e..c01d1a55f 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -14,7 +14,7 @@ import {
 import { listFilesRecursive, remapTemplateDest } from "../template-copies";
 import { getBkitDocsRoot, getTemplatesRoot } from "../../shared/package-roots";
 import { runCoreModule } from "./core";
-import { renderOpencodeJson } from "./opencode";
+import { renderOpencodeJson, runOpencodeModule } from "./opencode";
 import { dispatchModules, listRenderedOutputs, type ModuleContext } from "./index";
 import { BKIT_GATE_SCRIPTS, ISSUE_TRACKERS } from "../manifest";
 import { readBkitVersion, writeBkitVersion } from "../version-file";
@@ -25,7 +25,7 @@ import {
   resolveNetworkAllowlist,
 } from "../cloud-env";
 import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-allowlist";
-import { enrichClaudeSettingsAllows } from "./claude";
+import { enrichClaudeSettingsAllows, runClaudeModule } from "./claude";
 
 // ---------------------------------------------------------------------------
 // Helpers
@@ -598,6 +598,31 @@ describe("permissions-parity", () => {
   // `.bkit/allowlist.json` install writes (shipped hosts only — no allowed-domains).
   fs.mkdirSync(path.join(GENERATED, ".git"));
   writeNetworkAllowlist(GENERATED, false, makeWriteSet(), "[test]");
+  const RENDERED_CLAUDE_SETTINGS = path.join(GENERATED, ".claude", "settings.json");
+  const RENDERED_OPENCODE_JSON = path.join(GENERATED, ".opencode", "opencode.json");
+  {
+    fs.writeFileSync(
+      path.join(GENERATED, "package.json"),
+      JSON.stringify({ name: "perm-parity", packageManager: "pnpm@10.4.1" }),
+      "utf-8",
+    );
+    const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
+    const prevCwd = process.cwd();
+    try {
+      process.chdir(GENERATED);
+      const ctx = makeCtx({
+        modelLookup: parseModelLookup(promptsMd),
+        opencodeModelLookup: buildOpencodeModelLookup(promptsMd, "openrouter"),
+        effortMap: parseEffortMap(promptsMd),
+        opencodeProvider: "openrouter",
+        issueTracker: "github",
+      });
+      runClaudeModule(ctx);
+      runOpencodeModule(ctx);
+    } finally {
+      process.chdir(prevCwd);
+    }
+  }
 
   type Verdict = "deny" | "ask" | "allow";
 
@@ -768,7 +793,7 @@ describe("permissions-parity", () => {
   // ---------------------------------------------------------------------------
 
   function claudePermissions(): { deny: string[]; ask: string[]; allow: string[] } {
-    const p = JSON.parse(fs.readFileSync(CLAUDE_SETTINGS, "utf-8")).permissions;
+    const p = JSON.parse(fs.readFileSync(RENDERED_CLAUDE_SETTINGS, "utf-8")).permissions;
     return { deny: p.deny ?? [], ask: p.ask ?? [], allow: p.allow ?? [] };
   }
 
@@ -807,7 +832,7 @@ describe("permissions-parity", () => {
 
   /** opencode's map is glob-keyed and LAST match wins. */
   function opencodeVerdict(section: "bash" | "read", subject: string): Verdict {
-    const perm = JSON.parse(fs.readFileSync(OPENCODE_JSON, "utf-8")).permission;
+    const perm = JSON.parse(fs.readFileSync(RENDERED_OPENCODE_JSON, "utf-8")).permission;
     const table = perm[section] as Record<string, Verdict>;
     let verdict: Verdict = "allow";
     for (const [glob, v] of Object.entries(table)) {
@@ -816,6 +841,43 @@ describe("permissions-parity", () => {
     return verdict;
   }
 
+  function sharedClaudeBashEntries(): string[] {
+    const raw = JSON.parse(fs.readFileSync(CLAUDE_SETTINGS, "utf-8")) as {
+      permissions: { deny?: string[]; ask?: string[] };
+    };
+    return [...(raw.permissions.deny ?? []), ...(raw.permissions.ask ?? [])].filter((entry) =>
+      entry.startsWith("Bash("),
+    );
+  }
+
+  function sharedOpencodeBashKeys(): string[] {
+    const raw = JSON.parse(fs.readFileSync(OPENCODE_JSON, "utf-8")) as {
+      permission: { bash: Record<string, Verdict> };
+    };
+    return Object.keys(raw.permission.bash);
+  }
+
+  function renderedShellGateMismatches(): string[] {
+    const mismatches: string[] = [];
+    for (const g of SHELL_GATES) {
+      const claudeV = claudeShellVerdict(g.cmd);
+      if (claudeV !== g.expect) {
+        mismatches.push(`claude ${g.cmd}: expected ${g.expect}, got ${claudeV}`);
+      }
+      const opencodeV = opencodeVerdict("bash", g.cmd);
+      if (opencodeV !== g.expect) {
+        mismatches.push(`opencode ${g.cmd}: expected ${g.expect}, got ${opencodeV}`);
+      }
+    }
+    return mismatches;
+  }
+
+  it("permissions-parity", () => {
+    expect(sharedClaudeBashEntries()).toEqual([]);
+    expect(sharedOpencodeBashKeys()).toEqual(["*", "curl *", "wget *"]);
+    expect(renderedShellGateMismatches()).toEqual([]);
+  });
+
   function cursorVerdict(payload: unknown): Verdict {
     // Run inside GENERATED: the hook finds `.bkit/allowlist.json` by walking up from the
     // payload dirs and its own cwd to the `.git` root.
@@ -1642,7 +1704,13 @@ describe("permissions-parity", () => {
     it("the shipped Claude settings seed no host grants of its own", () => {
       // Grants arrive only via enrichClaudeSettingsAllows, which records what it wrote so it can
       // later prune it.
-      const webFetch = claudePermissions().allow.filter((a) => a.startsWith("WebFetch(domain:"));
+      const shippedAllow =
+        (
+          JSON.parse(fs.readFileSync(CLAUDE_SETTINGS, "utf-8")) as {
+            permissions: { allow?: string[] };
+          }
+        ).permissions.allow ?? [];
+      const webFetch = shippedAllow.filter((a) => a.startsWith("WebFetch(domain:"));
       expect(webFetch).toEqual([]);
     });
 
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index ae07b6fa2..e276f5f46 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -7,6 +7,7 @@ import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import type { WriteSet } from "../write";
 import { parseModelLookup, buildOpencodeModelLookup, parseEffortMap } from "../../render/models";
 import type { PreflightFinding } from "../../checks/before/index";
+import { runClaudeModule } from "./claude";
 import { runOpencodeModule, renderOpencodeJson, reconcileOpencodeJson } from "./opencode";
 import type { ModuleContext } from "./index";
 import { getBkitDocsRoot } from "../../shared/package-roots";
@@ -670,8 +671,64 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
   //
   // All three hosts run an allowlisted-host fetch unprompted. They differ only on an
   // UNDECLARED host, where Cursor and opencode ask and Claude does not.
+  function sharedClaudeBashEntries(templatePath: string): string[] {
+    const parsed = JSON.parse(fs.readFileSync(templatePath, "utf-8")) as {
+      permissions: { ask: string[]; deny: string[] };
+    };
+    return [...parsed.permissions.ask, ...parsed.permissions.deny].filter((entry) =>
+      entry.startsWith("Bash("),
+    );
+  }
+
+  function renderClaudeSettingsInTempRepo(): {
+    permissions: { ask: string[]; deny: string[] };
+  } {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-claude-parity-"));
+    const prevCwd = process.cwd();
+    try {
+      fs.writeFileSync(
+        path.join(dir, "package.json"),
+        JSON.stringify({ name: "claude-parity", packageManager: "pnpm@10.4.1" }),
+        "utf-8",
+      );
+      process.chdir(dir);
+      const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
+      runClaudeModule({
+        dryRun: false,
+        tokens: {
+          DEFAULT_BRANCH: "main",
+          PROJECT_NAME: "claude-parity",
+          REPO_SLUG: "acme/claude-parity",
+        },
+        modelLookup: parseModelLookup(promptsMd),
+        opencodeModelLookup: new Map(),
+        effortMap: parseEffortMap(promptsMd),
+        advisories: [],
+        ws: makeWriteSet(),
+        logPrefix: "[bkit-install]",
+        postDispatch: [],
+        issueTracker: "github",
+      });
+      return JSON.parse(fs.readFileSync(path.join(dir, ".claude", "settings.json"), "utf-8")) as {
+        permissions: { ask: string[]; deny: string[] };
+      };
+    } finally {
+      process.chdir(prevCwd);
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+  }
+
   it("claude settings gate every bash class opencode gates (reverse-direction parity)", () => {
-    const claudeSettings = JSON.parse(fs.readFileSync(CLAUDE_SETTINGS_TEMPLATE, "utf-8"));
+    expect(sharedClaudeBashEntries(CLAUDE_SETTINGS_TEMPLATE)).toEqual([]);
+    const renderedOpencode = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter")) as {
+      permission: { bash: Record<string, string> };
+    };
+    const bashKeys = Object.keys(renderedOpencode.permission.bash);
+    expect(bashKeys).toContain("git push *--force*");
+    expect(bashKeys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
+      bashKeys.indexOf("git push *--force*"),
+    );
+    const claudeSettings = renderClaudeSettingsInTempRepo();
     const gated = new Set<string>([
       ...claudeSettings.permissions.ask,
       ...claudeSettings.permissions.deny,
@@ -907,3 +964,39 @@ describe("reconcileOpencodeJson — tracker mcp entry keeps consumer extras (#61
     expect(ws.writes).toEqual([{ path: DST, action: "update" }]);
   });
 });
+
+describe("reconcileOpencodeJson — retired permission.bash keys", () => {
+  const DST = path.join(".opencode", "opencode.json");
+  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
+
+  it("prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys", () => {
+    fs.mkdirSync(".opencode", { recursive: true });
+    fs.writeFileSync(
+      DST,
+      JSON.stringify(
+        {
+          permission: {
+            bash: {
+              "*": "allow",
+              "rm -rf ~/*": "deny",
+              "my-custom-tool *": "ask",
+            },
+          },
+        },
+        null,
+        2,
+      ) + "\n",
+      "utf-8",
+    );
+    const ws = makeWriteSet();
+    reconcileOpencodeJson(renderOpencodeJson(TEMPLATE, "github", "openrouter"), DST, false, ws);
+    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
+      permission: { bash: Record<string, string> };
+    };
+    expect(merged.permission.bash["rm -rf ~/*"]).toBeUndefined();
+    expect(merged.permission.bash["my-custom-tool *"]).toBe("ask");
+    expect(merged.permission.bash["*"]).toBe("allow");
+    expect(merged.permission.bash["curl *"]).toBe("ask");
+    expect(merged.permission.bash["git push --force-with-lease*"]).toBe("ask");
+  });
+});
diff --git a/.bkit/core/engine/install/modules/opencode.ts b/.bkit/core/engine/install/modules/opencode.ts
index 241fbbad4..3d208f91f 100644
--- a/.bkit/core/engine/install/modules/opencode.ts
+++ b/.bkit/core/engine/install/modules/opencode.ts
@@ -9,9 +9,11 @@ import {
   ensureDir,
   isJsonObject,
   mergeTrackerEntry,
+  RETIRED_OPENCODE_BASH_ENTRIES,
   type WriteSet,
   type JsonValue,
 } from "../write.js";
+import { buildOpencodeShellPermissions, type ShellEffect } from "../shell-permissions.js";
 import { stampManagedVersion } from "../version-file.js";
 import { applyOpencodeAgent, applyOpencodeCommand } from "../../render/hosts.js";
 import type { PreflightFinding } from "../../checks/before/index.js";
@@ -297,6 +299,14 @@ export function renderOpencodeJson(
     if (mcp && Object.keys(mcp).length === 0) {
       delete parsed.mcp;
     }
+    const perm = parsed.permission as Record<string, unknown> | undefined;
+    if (perm && typeof perm === "object") {
+      const baseBash =
+        perm.bash && typeof perm.bash === "object" && !Array.isArray(perm.bash)
+          ? (perm.bash as Record<string, ShellEffect>)
+          : undefined;
+      perm.bash = buildOpencodeShellPermissions(baseBash);
+    }
     // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
     // so there is no npm driver and no baseURL — emit a minimal block keyed by the
     // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
@@ -397,7 +407,8 @@ export function reconcileOpencodeJson(
     );
   }
 
-  const merged = deepMergeJson(existing as JsonValue, template as JsonValue) as Record<
+  const prunedExisting = pruneRetiredOpencodeBashEntries(existing, template);
+  const merged = deepMergeJson(prunedExisting as JsonValue, template as JsonValue) as Record<
     string,
     JsonValue
   >;
@@ -447,6 +458,37 @@ export function reconcileOpencodeJson(
   ws.writes.push({ path: relDst, action: "update" });
 }
 
+function pruneRetiredOpencodeBashEntries(
+  existing: Record<string, JsonValue>,
+  template: Record<string, JsonValue>,
+): Record<string, JsonValue> {
+  if (!isJsonObject(existing.permission) || !isJsonObject(existing.permission.bash)) {
+    return existing;
+  }
+  const tmplBash =
+    isJsonObject(template.permission) && isJsonObject(template.permission.bash)
+      ? template.permission.bash
+      : {};
+  const bashObj = existing.permission.bash;
+  let changed = false;
+  const nextBash: Record<string, JsonValue> = {};
+  for (const [k, v] of Object.entries(bashObj)) {
+    if (!(k in tmplBash) && RETIRED_OPENCODE_BASH_ENTRIES[k] === v) {
+      changed = true;
+      continue;
+    }
+    nextBash[k] = v;
+  }
+  if (!changed) return existing;
+  return {
+    ...existing,
+    permission: {
+      ...existing.permission,
+      bash: nextBash,
+    },
+  };
+}
+
 /**
  * Remove exactly one bkit-seeded provider block from the consumer's opencode.json.
  * `dst` may be an absolute or relative path (fs.* accepts both).
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
new file mode 100644
index 000000000..cb4d82232
--- /dev/null
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -0,0 +1,78 @@
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { describe, expect, it } from "vitest";
+
+interface ShellPermissionsModule {
+  buildClaudeShellPermissions: () => { deny: string[]; ask: string[] };
+  buildOpencodeShellPermissions: () => Record<string, "deny" | "ask" | "allow">;
+  renderClaudeSettingsJson: (raw?: string) => string;
+  verifyShellPermissionParity: (opts?: { extraClaudeDeny?: string[] }) => string[];
+}
+
+async function loadShellPerms(): Promise<ShellPermissionsModule> {
+  const spec = "./shell-permissions.js";
+  return (await import(spec)) as ShellPermissionsModule;
+}
+
+const CLAUDE_SHARED = path.resolve(".bkit/shared/.claude/settings.json");
+const OPENCODE_SHARED = path.resolve(".bkit/shared/.opencode/opencode.json");
+
+function bashEntries(entries: string[]): string[] {
+  return entries.filter((entry) => entry.startsWith("Bash("));
+}
+
+function readSharedClaudePermissions(): { deny: string[]; ask: string[]; allow: string[] } {
+  const parsed = JSON.parse(fs.readFileSync(CLAUDE_SHARED, "utf-8")) as {
+    permissions: { deny: string[]; ask: string[]; allow: string[] };
+  };
+  return parsed.permissions;
+}
+
+function readSharedOpencodeBash(): Record<string, string> {
+  const parsed = JSON.parse(fs.readFileSync(OPENCODE_SHARED, "utf-8")) as {
+    permission: { bash: Record<string, string> };
+  };
+  return parsed.permission.bash;
+}
+
+describe("shell-permissions", () => {
+  it("shared settings templates contain no hand-written destructive or ask shell globs", () => {
+    const claude = readSharedClaudePermissions();
+    expect(bashEntries(claude.deny)).toEqual([]);
+    expect(bashEntries(claude.ask)).toEqual([]);
+    expect(claude.deny).toContain("Read(./**/*.pem)");
+    expect(claude.ask).toContain("Read(./.env)");
+
+    const opencodeBash = readSharedOpencodeBash();
+    expect(Object.keys(opencodeBash)).toEqual(["*", "curl *", "wget *"]);
+  });
+
+  it("generated Claude and OpenCode shell patterns match classifyShell and fail on table drift", async () => {
+    const perms = await loadShellPerms();
+    const claude = perms.buildClaudeShellPermissions();
+    expect(claude.deny.length).toBeGreaterThan(0);
+    expect(claude.ask.length).toBeGreaterThan(0);
+    expect(claude.deny.every((entry) => entry.startsWith("Bash("))).toBe(true);
+    expect(claude.ask.every((entry) => entry.startsWith("Bash("))).toBe(true);
+
+    const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
+      permissions: { deny: string[]; ask: string[] };
+    };
+    expect(bashEntries(renderedClaude.permissions.deny)).toEqual(claude.deny);
+    expect(bashEntries(renderedClaude.permissions.ask)).toEqual(claude.ask);
+
+    const opencodeBash = perms.buildOpencodeShellPermissions();
+    const bashKeys = Object.keys(opencodeBash);
+    expect(opencodeBash["git push *--force*"]).toBe("deny");
+    expect(opencodeBash["git push --force-with-lease*"]).toBe("ask");
+    expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
+    expect(bashKeys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
+      bashKeys.indexOf("git push *--force*"),
+    );
+
+    expect(perms.verifyShellPermissionParity()).toEqual([]);
+    expect(
+      perms.verifyShellPermissionParity({ extraClaudeDeny: ["Bash(git status *)"] }).length,
+    ).toBeGreaterThan(0);
+  });
+});
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
new file mode 100644
index 000000000..6c85f332d
--- /dev/null
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -0,0 +1,656 @@
+// install/shell-permissions.ts — generate Claude Code `Bash(...)` `permissions.deny`/`ask`
+// arrays and OpenCode `permission.bash` rules directly from `.bkit/core/hooks/` rule tables
+// (`SHELL_DENY_TABLE` in `guardrails-deny.js` and `SHELL_ASK_TABLE` in `guardrails-tiers.js`),
+// and verify parity against `classifyShell`.
+
+import * as fs from "node:fs";
+import * as path from "node:path";
+import * as vm from "node:vm";
+import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
+
+export type ShellEffect = "deny" | "ask" | "allow";
+
+interface GitForcePushDenyRule {
+  id: string;
+  kind: "git";
+  sub: string;
+  longFlags: string[];
+  shortFlags: string[];
+  clusterPrefixes: string[];
+  refspecPrefix: string;
+  leaseFlag: string;
+  what: string;
+  fix: string;
+}
+
+interface RmRootDenyRule {
+  id: string;
+  kind: "rm-root";
+  program: string;
+  shortAll: string[][];
+  longAll: string[][];
+  flagClusters: string[];
+  rootGlobs: string[];
+  what: string;
+  fix: string;
+}
+
+interface ChmodRootDenyRule {
+  id: string;
+  kind: "chmod-root";
+  program: string;
+  shortFlags: string[];
+  longFlags: string[];
+  sampleMode: string;
+  rootPath: string;
+  what: string;
+  fix: string;
+}
+
+type ShellDenyRule = GitForcePushDenyRule | RmRootDenyRule | ChmodRootDenyRule;
+
+type ShellAskRule =
+  | {
+      id: string;
+      kind: "git-no-verify";
+      longFlag: string;
+      commitSub: string;
+      commitShortFlag: string;
+      what: string;
+    }
+  | {
+      id: string;
+      kind: "git-sub";
+      sub: string;
+      globalOpts?: boolean;
+      colonOnly?: boolean;
+      hardFlag?: string;
+      subcommands?: string[];
+      what: string;
+      hardWhat?: string;
+    }
+  | {
+      id: string;
+      kind: "git-clean";
+      sub: string;
+      forceShort: string;
+      dryRunShort: string;
+      dryRunLong: string;
+      commonClusters: string[];
+      what: string;
+    }
+  | {
+      id: string;
+      kind: "git-tree";
+      sub: string;
+      canonical: string;
+      stagedLong?: string;
+      stagedShort?: string;
+      worktreeLong?: string;
+      worktreeShort?: string;
+      what: string;
+    }
+  | {
+      id: string;
+      kind: "git-rebase";
+      sub: string;
+      shortFlag: string;
+      longFlag: string;
+      what: string;
+    }
+  | {
+      id: string;
+      kind: "priv";
+      programs: string[];
+    }
+  | {
+      id: string;
+      kind: "program-ops";
+      programs: string[];
+      operand: string;
+      what: string;
+    }
+  | {
+      id: string;
+      kind: "gh-ops";
+      program: string;
+      subcommands: string[];
+    }
+  | {
+      id: string;
+      kind: "tests-jump";
+      programs: string[];
+      cliScripts: string[];
+      subwords: string[];
+      what: string;
+    };
+
+interface LoadedHookRuntime {
+  denyTable: readonly ShellDenyRule[];
+  askTable: readonly ShellAskRule[];
+  classifyShell: (
+    cmd: string,
+    host: string,
+    ctx: { cwd?: string; root?: string; dirs: string[] },
+  ) => { tier: string; what?: string; fix?: string; path?: string } | null;
+  hookContext: (payload: Record<string, unknown>) => {
+    cwd?: string;
+    root?: string;
+    dirs: string[];
+  };
+}
+
+let cachedRuntime: LoadedHookRuntime | null = null;
+
+function loadHookRuntime(): LoadedHookRuntime {
+  if (cachedRuntime) return cachedRuntime;
+  const hooksDir = getHooksRoot();
+  const parts = [
+    "shell-lex.js",
+    "guardrails-cmd.js",
+    "guardrails-deny.js",
+    "guardrails-tiers.js",
+  ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
+
+  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, askTable: SHELL_ASK_TABLE, classifyShell, hookContext });`;
+  const context = vm.createContext({
+    path,
+    Buffer,
+    process,
+    Date,
+    Set,
+    Map,
+    JSON,
+    Array,
+    Object,
+    String,
+    Number,
+    RegExp,
+    Math,
+  });
+  cachedRuntime = vm.runInContext(script, context) as LoadedHookRuntime;
+  return cachedRuntime;
+}
+
+const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;
+
+function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
+  if (rule.kind === "rm-root") {
+    const out: string[] = [];
+    for (const flags of rule.flagClusters) {
+      for (const rootGlob of rule.rootGlobs) {
+        out.push(wrapClaudeBash(`${rule.program} ${flags} ${rootGlob}`));
+      }
+    }
+    return out;
+  }
+  if (rule.kind === "chmod-root") {
+    return [
+      wrapClaudeBash(
+        `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}:*`,
+      ),
+    ];
+  }
+  const out: string[] = [];
+  const sub = rule.sub;
+  for (const lf of rule.longFlags) {
+    out.push(wrapClaudeBash(`git ${sub} ${lf}`));
+    out.push(wrapClaudeBash(`git ${sub} ${lf} *`));
+  }
+  for (const sf of rule.shortFlags) {
+    out.push(wrapClaudeBash(`git ${sub} -${sf}`));
+    out.push(wrapClaudeBash(`git ${sub} -${sf} *`));
+    out.push(wrapClaudeBash(`git ${sub} -${sf}*`));
+  }
+  for (const lf of rule.longFlags) {
+    out.push(wrapClaudeBash(`git ${sub} * ${lf}`));
+    out.push(wrapClaudeBash(`git ${sub} * ${lf} *`));
+  }
+  for (const sf of rule.shortFlags) {
+    out.push(wrapClaudeBash(`git ${sub} * -${sf}*`));
+  }
+  out.push(wrapClaudeBash(`git ${sub} * ${rule.refspecPrefix}*`));
+  for (const lf of rule.longFlags) {
+    out.push(wrapClaudeBash(`git -* ${sub}* ${lf}`));
+    out.push(wrapClaudeBash(`git -* ${sub}* ${lf} *`));
+  }
+  for (const sf of rule.shortFlags) {
+    out.push(wrapClaudeBash(`git -* ${sub}* -${sf}*`));
+  }
+  out.push(wrapClaudeBash(`git -* ${sub}* ${rule.refspecPrefix}*`));
+  for (const sf of rule.shortFlags) {
+    for (const pfx of rule.clusterPrefixes) {
+      out.push(wrapClaudeBash(`git ${sub}* -${pfx}${sf}*`));
+      out.push(wrapClaudeBash(`git -* ${sub}* -${pfx}${sf}*`));
+    }
+  }
+  return out;
+}
+
+function claudePatternsForAskRule(rule: ShellAskRule): string[] {
+  switch (rule.kind) {
+    case "priv":
+      return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
+    case "program-ops":
+      return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
+    case "gh-ops":
+      return rule.subcommands.map((sub) => wrapClaudeBash(`${rule.program} ${sub}:*`));
+    case "tests-jump": {
+      const tail = rule.subwords.join(" ");
+      return [
+        ...rule.programs.map((p) => wrapClaudeBash(`*${p}*${tail}*`)),
+        ...rule.cliScripts.map((s) => wrapClaudeBash(`*${s} ${tail}*`)),
+      ];
+    }
+    case "git-no-verify":
+      return [
+        wrapClaudeBash(`git * ${rule.longFlag}`),
+        wrapClaudeBash(`git * ${rule.longFlag} *`),
+        wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
+        wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
+        wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
+      ];
+    case "git-sub": {
+      if (rule.colonOnly) {
+        return [wrapClaudeBash(`git ${rule.sub}:*`)];
+      }
+      const out = [wrapClaudeBash(`git ${rule.sub}:*`), wrapClaudeBash(`git ${rule.sub} *`)];
+      if (rule.globalOpts) {
+        out.push(wrapClaudeBash(`git -* ${rule.sub}`), wrapClaudeBash(`git -* ${rule.sub} *`));
+      }
+      if (rule.hardFlag) {
+        out.push(
+          wrapClaudeBash(`git ${rule.sub} ${rule.hardFlag}:*`),
+          wrapClaudeBash(`git ${rule.sub} *${rule.hardFlag}*`),
+          wrapClaudeBash(`git -* ${rule.sub} *${rule.hardFlag}*`),
+        );
+      }
+      if (rule.subcommands) {
+        for (const sub of rule.subcommands) {
+          out.push(wrapClaudeBash(`git ${rule.sub} ${sub}:*`));
+        }
+      }
+      return out;
+    }
+    case "git-clean":
+      return [
+        ...rule.commonClusters.map((cluster) => wrapClaudeBash(`git ${rule.sub} ${cluster}:*`)),
+        wrapClaudeBash(`git ${rule.sub} -*${rule.forceShort}*`),
+      ];
+    case "git-tree":
+      return [
+        wrapClaudeBash(`git ${rule.sub} ${rule.canonical}:*`),
+        wrapClaudeBash(`git ${rule.sub} *.`),
+        wrapClaudeBash(`git ${rule.sub} * . *`),
+      ];
+    case "git-rebase":
+      return [
+        wrapClaudeBash(`git ${rule.sub} -${rule.shortFlag}:*`),
+        wrapClaudeBash(`git ${rule.sub} * -${rule.shortFlag}`),
+        wrapClaudeBash(`git ${rule.sub} * -${rule.shortFlag} *`),
+        wrapClaudeBash(`git ${rule.sub} *${rule.longFlag}*`),
+      ];
+  }
+}
+
+/** Generate Claude Code `Bash(...)` `permissions.deny` and `permissions.ask` lists from hook tables. */
+export function buildClaudeShellPermissions(): { deny: string[]; ask: string[] } {
+  const { denyTable, askTable } = loadHookRuntime();
+  const deny = denyTable.flatMap((rule) => claudePatternsForDenyRule(rule));
+  const ask = askTable.flatMap((rule) => claudePatternsForAskRule(rule));
+  return { deny, ask };
+}
+
+function appendOpencodeAskEntries(out: Record<string, ShellEffect>, rule: ShellAskRule): void {
+  switch (rule.kind) {
+    case "priv":
+      for (const p of rule.programs) out[`${p} *`] = "ask";
+      return;
+    case "program-ops":
+      for (const p of rule.programs) out[`${p} ${rule.operand}*`] = "ask";
+      return;
+    case "gh-ops":
+      for (const sub of rule.subcommands) out[`${rule.program} ${sub}*`] = "ask";
+      return;
+    case "tests-jump": {
+      const tail = rule.subwords.join(" ");
+      for (const p of rule.programs) out[`*${p}*${tail}*`] = "ask";
+      for (const s of rule.cliScripts) out[`*${s} ${tail}*`] = "ask";
+      return;
+    }
+    case "git-no-verify":
+      out[`git * ${rule.longFlag}`] = "ask";
+      out[`git * ${rule.longFlag} *`] = "ask";
+      out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "ask";
+      out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "ask";
+      out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "ask";
+      return;
+    case "git-sub":
+      out[`git ${rule.sub}*`] = "ask";
+      if (rule.globalOpts) out[`git -* ${rule.sub}*`] = "ask";
+      if (rule.hardFlag) {
+        out[`git ${rule.sub} ${rule.hardFlag}*`] = "ask";
+        out[`git ${rule.sub} *${rule.hardFlag}*`] = "ask";
+        out[`git -* ${rule.sub} *${rule.hardFlag}*`] = "ask";
+      }
+      if (rule.subcommands) {
+        for (const sub of rule.subcommands) out[`git ${rule.sub} ${sub}*`] = "ask";
+      }
+      return;
+    case "git-clean":
+      for (const cluster of rule.commonClusters) out[`git ${rule.sub} ${cluster}*`] = "ask";
+      out[`git ${rule.sub} -*${rule.forceShort}*`] = "ask";
+      return;
+    case "git-tree":
+      out[`git ${rule.sub} ${rule.canonical}*`] = "ask";
+      out[`git ${rule.sub} *.`] = "ask";
+      out[`git ${rule.sub} * . *`] = "ask";
+      return;
+    case "git-rebase":
+      out[`git ${rule.sub} -${rule.shortFlag}*`] = "ask";
+      out[`git ${rule.sub} * -${rule.shortFlag}`] = "ask";
+      out[`git ${rule.sub} * -${rule.shortFlag} *`] = "ask";
+      out[`git ${rule.sub} *${rule.longFlag}*`] = "ask";
+      return;
+  }
+}
+
+function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: ShellDenyRule): void {
+  if (rule.kind === "chmod-root") {
+    out[`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}*`] = "deny";
+    return;
+  }
+  if (rule.kind === "rm-root") {
+    for (const flags of rule.flagClusters) {
+      for (const rootGlob of rule.rootGlobs) {
+        out[`${rule.program} ${flags} ${rootGlob}`] = "deny";
+      }
+    }
+    return;
+  }
+  const sub = rule.sub;
+  for (const lf of rule.longFlags) {
+    out[`git ${sub} ${lf}*`] = "deny";
+    out[`git ${sub} *${lf}*`] = "deny";
+  }
+  for (const sf of rule.shortFlags) {
+    out[`git ${sub} -${sf}*`] = "deny";
+  }
+  // OpenCode uses last-match-wins: lease-guarded pushes override the broad `*--force*`
+  // glob above, while exact `--force` / `-f` / `+refspec` globs below still deny combined
+  // force flags (`git push --force-with-lease --force` or `git push --force --no-verify`).
+  out[`git ${sub} ${rule.leaseFlag}*`] = "ask";
+  out[`git ${sub} * ${rule.leaseFlag}*`] = "ask";
+  for (const lf of rule.longFlags) {
+    out[`git ${sub} ${lf}`] = "deny";
+    out[`git ${sub} ${lf} *`] = "deny";
+    out[`git ${sub} * ${lf}`] = "deny";
+    out[`git ${sub} * ${lf} *`] = "deny";
+    out[`git -* ${sub}* ${lf}`] = "deny";
+    out[`git -* ${sub}* ${lf} *`] = "deny";
+  }
+  for (const sf of rule.shortFlags) {
+    out[`git ${sub} -${sf} *`] = "deny";
+    out[`git ${sub} * -${sf}*`] = "deny";
+    out[`git -* ${sub}* -${sf}*`] = "deny";
+  }
+  out[`git ${sub} * ${rule.refspecPrefix}*`] = "deny";
+  out[`git -* ${sub}* ${rule.refspecPrefix}*`] = "deny";
+  for (const sf of rule.shortFlags) {
+    for (const pfx of rule.clusterPrefixes) {
+      out[`git ${sub}* -${pfx}${sf}*`] = "deny";
+      out[`git -* ${sub}* -${pfx}${sf}*`] = "deny";
+    }
+  }
+}
+
+const OPENCODE_BASE_BASH_KEYS = new Set(["*", "curl *", "wget *"]);
+
+/**
+ * Generate the full OpenCode `permission.bash` map in deterministic last-match-wins order:
+ * base keys (`*`, `curl *`, `wget *`), then `ask` globs, then `deny` globs (with
+ * `--force-with-lease*` ask overrides ordered right after `git push *--force*` and ahead of
+ * exact `--force` / `-f` / `+refspec` deny globs).
+ */
+export function buildOpencodeShellPermissions(
+  base?: Record<string, ShellEffect>,
+): Record<string, ShellEffect> {
+  const { denyTable, askTable } = loadHookRuntime();
+  const out: Record<string, ShellEffect> = base
+    ? { ...base }
+    : {
+        "*": "allow",
+        "curl *": "ask",
+        "wget *": "ask",
+      };
+  for (const rule of askTable) {
+    appendOpencodeAskEntries(out, rule);
+  }
+  for (const rule of denyTable) {
+    appendOpencodeDenyEntries(out, rule);
+  }
+  return out;
+}
+
+/**
+ * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
+ * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` and `ask` arrays.
+ */
+export function renderClaudeSettingsJson(raw?: string): string {
+  const src =
+    raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
+  const doc = JSON.parse(src) as {
+    permissions?: { deny?: string[]; ask?: string[]; allow?: string[] };
+  };
+  const { deny, ask } = buildClaudeShellPermissions();
+  const perms = doc.permissions ?? {};
+  const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
+  const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
+  perms.deny = [...deny, ...nonBashDeny];
+  perms.ask = [...ask, ...nonBashAsk];
+  doc.permissions = perms;
+  return JSON.stringify(doc, null, 2) + "\n";
+}
+
+function globToRegExp(glob: string): RegExp {
+  const esc = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
+  return new RegExp(`^${esc}$`);
+}
+
+function claudeRuleMatches(pat: string, cmd: string): boolean {
+  const p = pat.endsWith(":*") ? `${pat.slice(0, -2)} *` : pat;
+  const stars = (p.match(/\*/g) ?? []).length;
+  if (stars === 1 && p.endsWith(" *") && cmd === p.slice(0, -2)) return true;
+  return globToRegExp(p).test(cmd);
+}
+
+function evaluateClaudeShellVerdict(
+  deny: readonly string[],
+  ask: readonly string[],
+  cmd: string,
+): ShellEffect {
+  const matches = (entries: readonly string[]) =>
+    entries.some((raw) => {
+      const m = /^Bash\((.*)\)$/.exec(raw);
+      return m ? claudeRuleMatches(m[1]!, cmd) : false;
+    });
+  if (matches(deny)) return "deny";
+  if (matches(ask)) return "ask";
+  return "allow";
+}
+
+function evaluateOpencodeShellVerdict(
+  table: Record<string, ShellEffect>,
+  cmd: string,
+): ShellEffect {
+  let verdict: ShellEffect = "allow";
+  for (const [glob, effect] of Object.entries(table)) {
+    if (globToRegExp(glob).test(cmd)) verdict = effect;
+  }
+  return verdict;
+}
+
+/** Synthesize a concrete representative shell command that matches `rawGlob`. */
+function sampleCommandForGlob(rawGlob: string): string {
+  let g = rawGlob.endsWith(":*") ? rawGlob.slice(0, -2) : rawGlob;
+  if (g === "*bkit*tests jump*") return "bkit tests jump";
+  if (g === "*cli.js tests jump*") return "cli.js tests jump";
+  if (g === "*cli.ts tests jump*") return "cli.ts tests jump";
+  if (/^(?:rm -(?:rf|fr) (?:\/|~|\$HOME|\$\{HOME\})|chmod -R 777 \/)\*$/.test(g)) {
+    return g.slice(0, -1);
+  }
+  g = g.replace(/^git -\* /, "git -q ");
+  g = g.replace(/\b(push|reset|stash|clean|checkout|restore|rebase)\*/g, "$1");
+  g = g.replace(/\*--hard\*/g, "--hard");
+  g = g.replace(/\*--interactive\*/g, "--interactive");
+  g = g.replace(/\*--force\*/g, "--force");
+  g = g.replace(/-\*f\*/g, "-df");
+  g = g.replace(/ \+\*$/g, " +main");
+  g = g.replace(/ \* \. \*$/g, " -W . main");
+  g = g.replace(/ \*\.$/g, " .");
+  if (g.startsWith("git * ")) {
+    g = "git commit " + g.slice("git * ".length);
+  }
+  g = g.replace(/ \* /g, " origin ");
+  if (g.endsWith(" *")) g = `${g.slice(0, -2)} arg`;
+  else if (g.endsWith("*")) g = g.slice(0, -1);
+  g = g.replace(/\*/g, "x");
+  return g.trim();
+}
+
+const CANONICAL_REPRESENTATIVES: readonly { cmd: string; expect: ShellEffect }[] = [
+  { cmd: "rm -rf /", expect: "deny" },
+  { cmd: "rm -rf ~", expect: "deny" },
+  { cmd: "rm -rf ~/", expect: "deny" },
+  { cmd: "rm -rf ~/*", expect: "deny" },
+  { cmd: "rm -rf $HOME", expect: "deny" },
+  { cmd: "rm -rf $HOME/*", expect: "deny" },
+  { cmd: "rm -rf ${HOME}", expect: "deny" },
+  { cmd: "rm -fr /", expect: "deny" },
+  { cmd: "rm -fr ~", expect: "deny" },
+  { cmd: "chmod -R 777 /", expect: "deny" },
+  { cmd: "git push --force origin main", expect: "deny" },
+  { cmd: "git push -f origin main", expect: "deny" },
+  { cmd: "git push origin dev --force", expect: "deny" },
+  { cmd: "git push -uf origin dev", expect: "deny" },
+  { cmd: "git push origin +dev", expect: "deny" },
+  { cmd: "git -C ../x push --force", expect: "deny" },
+  { cmd: "git push --force --no-verify", expect: "deny" },
+  { cmd: "git push --force-with-lease", expect: "ask" },
+  { cmd: "git push --force-with-lease origin feat", expect: "ask" },
+  { cmd: "git push origin feat --force-with-lease", expect: "ask" },
+  { cmd: "git -C ../x push --force-with-lease origin dev", expect: "ask" },
+  { cmd: "git push --force-with-lease --no-verify", expect: "ask" },
+  { cmd: "sudo rm x", expect: "ask" },
+  { cmd: "doas rm x", expect: "ask" },
+  { cmd: "brew install jq", expect: "ask" },
+  { cmd: "pnpm publish", expect: "ask" },
+  { cmd: "npm publish", expect: "ask" },
+  { cmd: "bun publish", expect: "ask" },
+  { cmd: "gh repo delete o/r", expect: "ask" },
+  { cmd: "gh pr close 1", expect: "ask" },
+  { cmd: "gh release delete v1", expect: "ask" },
+  { cmd: "bkit tests jump", expect: "ask" },
+  { cmd: "git reset --hard HEAD~1", expect: "ask" },
+  { cmd: "git -C . reset --hard HEAD~1", expect: "ask" },
+  { cmd: "git clean -fd", expect: "ask" },
+  { cmd: "git clean -n", expect: "allow" },
+  { cmd: "git checkout -- .", expect: "ask" },
+  { cmd: "git checkout feature-branch", expect: "allow" },
+  { cmd: "git restore .", expect: "ask" },
+  { cmd: "git restore src/app.ts", expect: "allow" },
+  { cmd: "git stash drop", expect: "ask" },
+  { cmd: "git rebase -i HEAD~3", expect: "ask" },
+  { cmd: "git rebase main", expect: "allow" },
+  { cmd: "git filter-branch --tree-filter x", expect: "ask" },
+  { cmd: "git commit --no-verify -m x", expect: "ask" },
+  { cmd: "git commit -n -m x", expect: "ask" },
+  { cmd: "git commit -m x", expect: "allow" },
+  { cmd: "git status", expect: "allow" },
+];
+
+/**
+ * Verify every generated Claude `Bash(...)` rule and OpenCode `permission.bash` rule agrees
+ * with `classifyShell`, and every canonical command gets the same verdict on all three surfaces.
+ * Returns human-readable mismatch lines (empty when in sync).
+ */
+export function verifyShellPermissionParity(opts?: { extraClaudeDeny?: string[] }): string[] {
+  const { classifyShell, hookContext } = loadHookRuntime();
+  const ctx = hookContext({ cwd: process.cwd() });
+  const claude = buildClaudeShellPermissions();
+  const claudeDeny = [...claude.deny, ...(opts?.extraClaudeDeny ?? [])];
+  const claudeAsk = claude.ask;
+  const opencodeBash = buildOpencodeShellPermissions();
+  const findings: string[] = [];
+
+  const classifyTier = (cmd: string): ShellEffect => {
+    const v = classifyShell(cmd, "cursor", ctx);
+    if (!v) return "allow";
+    if (v.tier === "deny") return "deny";
+    if (v.tier === "ask") return "ask";
+    return "allow";
+  };
+
+  for (const [tier, entries] of [
+    ["deny", claudeDeny],
+    ["ask", claudeAsk],
+  ] as const) {
+    for (const raw of entries) {
+      const m = /^Bash\((.*)\)$/.exec(raw);
+      if (!m) {
+        findings.push(`claude ${tier}: non-Bash entry ${raw}`);
+        continue;
+      }
+      const pat = m[1]!;
+      const sample = sampleCommandForGlob(pat);
+      if (!claudeRuleMatches(pat, sample)) {
+        findings.push(`claude ${tier} ${raw}: sample "${sample}" does not match its own glob`);
+        continue;
+      }
+      const hookVerdict = classifyTier(sample);
+      if (hookVerdict !== tier) {
+        findings.push(
+          `claude ${tier} ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${tier}`,
+        );
+      }
+    }
+  }
+
+  for (const [glob, effect] of Object.entries(opencodeBash)) {
+    if (OPENCODE_BASE_BASH_KEYS.has(glob)) continue;
+    const sample = sampleCommandForGlob(glob);
+    if (!globToRegExp(glob).test(sample)) {
+      findings.push(`opencode ${effect} "${glob}": sample "${sample}" does not match its own glob`);
+      continue;
+    }
+    const hookVerdict = classifyTier(sample);
+    if (hookVerdict !== effect) {
+      findings.push(
+        `opencode ${effect} "${glob}": sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`,
+      );
+    }
+    const mapVerdict = evaluateOpencodeShellVerdict(opencodeBash, sample);
+    if (mapVerdict !== effect) {
+      findings.push(
+        `opencode ${effect} "${glob}": sample "${sample}" resolves to ${mapVerdict} in permission.bash, expected ${effect}`,
+      );
+    }
+  }
+
+  for (const row of CANONICAL_REPRESENTATIVES) {
+    const hookV = classifyTier(row.cmd);
+    const claudeV = evaluateClaudeShellVerdict(claudeDeny, claudeAsk, row.cmd);
+    const opencodeV = evaluateOpencodeShellVerdict(opencodeBash, row.cmd);
+    if (hookV !== row.expect) {
+      findings.push(`classifyShell "${row.cmd}": got ${hookV}, expected ${row.expect}`);
+    }
+    if (claudeV !== row.expect) {
+      findings.push(`claude "${row.cmd}": got ${claudeV}, expected ${row.expect}`);
+    }
+    if (opencodeV !== row.expect) {
+      findings.push(`opencode "${row.cmd}": got ${opencodeV}, expected ${row.expect}`);
+    }
+  }
+
+  return findings;
+}
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 329d63d5c..05d7423af 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -1474,8 +1474,9 @@ describe("retired settings entries — find and prune", () => {
     expect(text).toContain(".claude/settings.json");
     expect(text).toContain("permissions.allow");
     expect(text).toContain(RETIRED_LINEAR);
-    expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(12);
+    expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(24);
     expect(text).toContain("Bash(git push --force-with-lease:*)");
+    expect(text).toContain("Bash(rm -rf ~/*)");
   });
 
   it("removes the retired force-with-lease allow row and keeps the person's entries", () => {
@@ -1499,12 +1500,15 @@ describe("retired settings entries — find and prune", () => {
 
   it("removes a retired entry and keeps the person's entries beside it", () => {
     const doc = {
-      permissions: { allow: ["Bash(*)", RETIRED_LINEAR, "mcp__mine__*"], deny: ["Bash(rm -rf ~)"] },
+      permissions: {
+        allow: ["Bash(*)", RETIRED_LINEAR, "mcp__mine__*"],
+        deny: ["Bash(rm -rf ~*)"],
+      },
       env: { A: "1" },
     };
     const out = pruneRetiredSettingsEntries(".claude/settings.json", doc as JsonValue);
     expect(allowOf(out)).toEqual(["Bash(*)", "mcp__mine__*"]);
-    expect((out as typeof doc).permissions.deny).toEqual(["Bash(rm -rf ~)"]);
+    expect((out as typeof doc).permissions.deny).toEqual(["Bash(rm -rf ~*)"]);
     expect((out as typeof doc).env).toEqual({ A: "1" });
   });
 
@@ -2400,3 +2404,51 @@ describe("mergeManagedJson", () => {
     expect(after.hooks.Stop).toEqual(stopAuditGuardrails);
   });
 });
+
+describe("pruneRetiredSettingsEntries — retired shell permission rows", () => {
+  it("prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules", () => {
+    const doc = {
+      permissions: {
+        allow: ["Bash(*)"],
+        deny: ["Bash(rm -rf ~/*)", "Bash(my-custom-tool *)", "Read(./**/*.pem)"],
+        ask: ["Bash(my-custom-ask *)"],
+      },
+    };
+    const pruned = pruneRetiredSettingsEntries(".claude/settings.json", doc) as {
+      permissions: { allow: string[]; deny: string[]; ask: string[] };
+    };
+    expect(pruned.permissions.deny).not.toContain("Bash(rm -rf ~/*)");
+    expect(pruned.permissions.deny).toContain("Bash(my-custom-tool *)");
+    expect(pruned.permissions.deny).toContain("Read(./**/*.pem)");
+    expect(pruned.permissions.ask).toEqual(["Bash(my-custom-ask *)"]);
+
+    const src = path.join(tmpDir, "template-settings.json");
+    const dst = path.join(tmpDir, ".claude", "settings.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    fs.writeFileSync(
+      src,
+      JSON.stringify(
+        {
+          permissions: {
+            allow: ["Bash(*)"],
+            deny: ["Read(./**/*.pem)"],
+            ask: [],
+          },
+        },
+        null,
+        2,
+      ) + "\n",
+      "utf-8",
+    );
+    fs.writeFileSync(dst, JSON.stringify(doc, null, 2) + "\n", "utf-8");
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    const onDisk = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      permissions: { deny: string[]; ask: string[] };
+    };
+    expect(onDisk.permissions.deny).not.toContain("Bash(rm -rf ~/*)");
+    expect(onDisk.permissions.deny).toContain("Bash(my-custom-tool *)");
+    expect(onDisk.permissions.ask).toEqual(["Bash(my-custom-ask *)"]);
+  });
+});
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index fb77a7026..7f18a0d2d 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -466,6 +466,25 @@ export interface RetiredSettingsEntry {
   value: string;
 }
 
+const RETIRED_RM_HOME_PATTERNS = [
+  "rm -rf ~",
+  "rm -rf ~/*",
+  "rm -rf $HOME",
+  "rm -rf $HOME/*",
+  "rm -rf ${HOME}",
+  "rm -rf ${HOME}/*",
+  "rm -fr ~",
+  "rm -fr ~/*",
+  "rm -fr $HOME",
+  "rm -fr $HOME/*",
+  "rm -fr ${HOME}",
+  "rm -fr ${HOME}/*",
+] as const;
+
+export const RETIRED_OPENCODE_BASH_ENTRIES: Readonly<Record<string, "deny">> = Object.fromEntries(
+  RETIRED_RM_HOME_PATTERNS.map((pattern) => [pattern, "deny" as const]),
+);
+
 export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
   // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push asks, and Claude evaluates ask before allow.
   {
@@ -473,6 +492,13 @@ export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
     path: "permissions.allow",
     value: "Bash(git push --force-with-lease:*)",
   },
+  // v1.0.0-v6.2.0, dropped in v6.3.0: replaced by generated `Bash(rm -rf ~*)`, `Bash(rm -rf $HOME*)`,
+  // `Bash(rm -rf ${HOME}*)` and `-fr` twins from `SHELL_DENY_TABLE`.
+  ...RETIRED_RM_HOME_PATTERNS.map((pattern) => ({
+    file: ".claude/settings.json",
+    path: "permissions.deny",
+    value: `Bash(${pattern})`,
+  })),
   // v3.0.0-v5.4.0, dropped in v5.5.0.
   { file: ".claude/settings.json", path: "permissions.allow", value: "mcp__claude_ai_Linear__*" },
   // v0.4.0-v2.2.3 (get_issue, list_issues, save_issue, list_comments, save_comment from v0.4.0;
@@ -495,9 +521,17 @@ export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
   })),
 ];
 
-/** Only `permissions.allow` entries can be retired; a deny or ask rule is never taken back. */
+const REGISTERED_RETIRED_ENTRIES: ReadonlySet<RetiredSettingsEntry> = new Set(
+  RETIRED_SETTINGS_ENTRIES,
+);
+
+/**
+ * Arbitrary caller-supplied entries may retire `permissions.allow` only; an exact bkit-shipped
+ * entry registered in `RETIRED_SETTINGS_ENTRIES` may also retire a superseded `permissions.deny`
+ * or `permissions.ask` row.
+ */
 function assertRetirableEntry(entry: RetiredSettingsEntry): void {
-  if (entry.path !== "permissions.allow") {
+  if (entry.path !== "permissions.allow" && !REGISTERED_RETIRED_ENTRIES.has(entry)) {
     throw new Error(
       `[bkit] retired settings entry "${entry.value}" names ${entry.path}; only permissions.allow entries can be retired`,
     );
@@ -703,8 +737,10 @@ export function writeTier2JsonContained(
   advisories?: PreflightFinding[],
   /** Values bkit derives into this file at install time; never pruned or reported as retired. */
   derivedKeep: readonly string[] = [],
+  /** Optional rendered template JSON string (e.g. `renderClaudeSettingsJson`). */
+  contentOverride?: string,
 ): void {
-  const srcRaw = fs.readFileSync(srcPath, "utf-8");
+  const srcRaw = contentOverride ?? fs.readFileSync(srcPath, "utf-8");
   const templateRead = parseJson(srcRaw);
   if (!templateRead.ok) {
     throw new Error(`writeTier2JsonContained: template at ${srcPath} is not valid JSON`);
@@ -716,8 +752,10 @@ export function writeTier2JsonContained(
     ensureDir(path.dirname(dstPath));
     if (!dryRun) {
       fs.writeFileSync(dstPath, JSON.stringify(template, null, 2) + "\n", "utf-8");
-      const srcMode = fs.statSync(srcPath).mode;
-      fs.chmodSync(dstPath, srcMode);
+      if (fs.existsSync(srcPath)) {
+        const srcMode = fs.statSync(srcPath).mode;
+        fs.chmodSync(dstPath, srcMode);
+      }
     }
     ws.writes.push({ path: dstPath, action: "write" });
     return;
diff --git a/.bkit/core/engine/tools/instructions-sources.test.ts b/.bkit/core/engine/tools/instructions-sources.test.ts
index af5f00fb1..a0f920dc9 100644
--- a/.bkit/core/engine/tools/instructions-sources.test.ts
+++ b/.bkit/core/engine/tools/instructions-sources.test.ts
@@ -10,6 +10,11 @@ import * as path from "node:path";
 
 import { describe, expect, it } from "vitest";
 
+import {
+  buildOpencodeShellPermissions,
+  renderClaudeSettingsJson,
+  type ShellEffect,
+} from "../install/shell-permissions";
 import {
   CATALOG_SOURCES,
   HOOK_SOURCES,
@@ -240,6 +245,7 @@ describe("Hook Text", () => {
 
   it("every hook message has an entry and every entry is still emitted", () => {
     const sources = new Map(HOOK_SOURCES.map((f) => [f, read(f)]));
+    expect(HOOK_SOURCES).toContain(".bkit/core/.opencode/plugin/bkit-guardrails.js");
     expect(checkHooks(STORE, sources)).toEqual([]);
   });
 });
@@ -295,9 +301,31 @@ describe("Permissions", () => {
     expect(findings.join("\n")).toMatch(/opencode-permission/);
   });
 
+  function readShippedPermissions() {
+    const rawClaude = read(".bkit/shared/.claude/settings.json");
+    const rawSettings = JSON.parse(rawClaude) as {
+      permissions: { deny: string[]; ask: string[]; allow: string[] };
+    };
+    const sharedBash = [...rawSettings.permissions.deny, ...rawSettings.permissions.ask].filter(
+      (p) => p.startsWith("Bash("),
+    );
+    const settings = JSON.parse(renderClaudeSettingsJson(rawClaude)) as {
+      permissions: { deny: string[]; ask: string[]; allow: string[] };
+    };
+    const opencode = JSON.parse(read(".bkit/shared/.opencode/opencode.json")) as {
+      permission?: Record<string, unknown>;
+    };
+    if (opencode.permission && typeof opencode.permission === "object") {
+      opencode.permission.bash = buildOpencodeShellPermissions(
+        opencode.permission.bash as Record<string, ShellEffect> | undefined,
+      );
+    }
+    return { sharedBash, settings, opencode };
+  }
+
   it("shipped permission patterns and store groups match exactly", () => {
-    const settings = JSON.parse(read(".bkit/shared/.claude/settings.json"));
-    const opencode = JSON.parse(read(".bkit/shared/.opencode/opencode.json"));
+    const { sharedBash, settings, opencode } = readShippedPermissions();
+    expect(sharedBash).toEqual([]);
     expect(checkPermissions(STORE, settings, opencode)).toEqual([]);
   });
 });
diff --git a/.bkit/core/engine/tools/instructions-sources.ts b/.bkit/core/engine/tools/instructions-sources.ts
index 172072ae5..ecd83452b 100644
--- a/.bkit/core/engine/tools/instructions-sources.ts
+++ b/.bkit/core/engine/tools/instructions-sources.ts
@@ -10,6 +10,11 @@
 
 import * as fs from "node:fs";
 import * as path from "node:path";
+import {
+  buildOpencodeShellPermissions,
+  renderClaudeSettingsJson,
+  type ShellEffect,
+} from "../install/shell-permissions.js";
 
 /** One `## {heading}` section of a markdown file, heading line excluded, up to the next `## `. */
 export function sectionOf(md: string, heading: string): string | undefined {
@@ -313,6 +318,7 @@ export const HOOK_SOURCES = [
   ".bkit/core/.codex/hooks/bkit-guardrails.cjs",
   ".bkit/core/.cursor/hooks/bkit-guardrails.cjs",
   ".bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs",
+  ".bkit/core/.opencode/plugin/bkit-guardrails.js",
 ];
 
 export interface HookMessage {
@@ -816,14 +822,25 @@ const catalogsAt = (root: string) => new Map(CATALOG_SOURCES.map((f) => [f, read
 
 /** Findings for every store section that copies a master, read from `root`. */
 export function checkSources(root: string, store: string): string[] {
+  const claudeSettings = JSON.parse(
+    renderClaudeSettingsJson(readAt(root, ".bkit/shared/.claude/settings.json")),
+  ) as { permissions?: Partial<Record<(typeof TIERS)[number], string[]>> };
+  const opencodeConfig = JSON.parse(readAt(root, ".bkit/shared/.opencode/opencode.json")) as {
+    permission?: Record<string, unknown>;
+  };
+  if (opencodeConfig.permission && typeof opencodeConfig.permission === "object") {
+    const baseBash =
+      opencodeConfig.permission.bash &&
+      typeof opencodeConfig.permission.bash === "object" &&
+      !Array.isArray(opencodeConfig.permission.bash)
+        ? (opencodeConfig.permission.bash as Record<string, ShellEffect>)
+        : undefined;
+    opencodeConfig.permission.bash = buildOpencodeShellPermissions(baseBash);
+  }
   return [
     ...checkRules(store, ruleMasters(root), (ref, section) => refExists(root, ref, section)),
     ...checkHooks(store, new Map(HOOK_SOURCES.map((f) => [f, readAt(root, f)]))),
-    ...checkPermissions(
-      store,
-      JSON.parse(readAt(root, ".bkit/shared/.claude/settings.json")),
-      JSON.parse(readAt(root, ".bkit/shared/.opencode/opencode.json")),
-    ),
+    ...checkPermissions(store, claudeSettings, opencodeConfig),
     ...checkCatalogs(store, catalogsAt(root)),
   ];
 }
diff --git a/.bkit/core/hooks/guardrails-deny.js b/.bkit/core/hooks/guardrails-deny.js
index e7a33ea0f..cbdbbbc3d 100644
--- a/.bkit/core/hooks/guardrails-deny.js
+++ b/.bkit/core/hooks/guardrails-deny.js
@@ -1,5 +1,5 @@
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
-// source). Reads the parsed commands `shellCommands` (`guardrails-shell.js`) returns, and
+// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
 //
 // git commands are classified by their parsed words — subcommand, flag set (any order,
@@ -7,6 +7,51 @@
 // prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
 // `git reset --hard` and `git push --force`.
 
+/**
+ * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+function shellDenyTable() {
+  return [
+    {
+      id: "force-push",
+      kind: "git",
+      sub: "push",
+      longFlags: ["--force"],
+      shortFlags: ["f"],
+      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
+      refspecPrefix: "+",
+      leaseFlag: "--force-with-lease",
+      what: "git force-push",
+      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+    },
+    {
+      id: "root-delete",
+      kind: "rm-root",
+      program: "rm",
+      shortAll: [["r", "R"], ["f"]],
+      longAll: [["--recursive"], ["--force"]],
+      flagClusters: ["-rf", "-fr"],
+      rootGlobs: ["/*", "~*", "$HOME*", "${HOME}*"],
+      what: "recursive delete of a filesystem root",
+      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+    },
+    {
+      id: "root-chmod",
+      kind: "chmod-root",
+      program: "chmod",
+      shortFlags: ["R"],
+      longFlags: ["--recursive"],
+      sampleMode: "777",
+      rootPath: "/",
+      what: "world-writable chmod -R on the filesystem root",
+      fix: "NEVER make the filesystem root world-writable.",
+    },
+  ];
+}
+
+const SHELL_DENY_TABLE = shellDenyTable();
+
 /** git global options that take the next word as their value (`git -C dir push`). */
 const GIT_GLOBAL_VALUE_OPTS = new Set([
   "-C",
@@ -89,15 +134,18 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words force-push with git, else null. */
+/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
-  if (!g || g.sub !== "push") return null;
-  if (g.long.has("--force") || g.short.has("f") || g.args.some((a) => a.startsWith("+"))) {
-    return {
-      what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
-    };
+  if (!g) return null;
+  for (const rule of SHELL_DENY_TABLE) {
+    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
+    const hasLong = rule.longFlags.some((f) => g.long.has(f));
+    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
+    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
+    if (hasLong || hasShort || hasRefspec) {
+      return { what: rule.what, fix: rule.fix };
+    }
   }
   return null;
 }
@@ -130,38 +178,39 @@ function optionsAndOperands(words) {
 }
 
 /**
- * Deny tier — matches Claude's settings.json deny rows and OpenCode's bash deny map.
- * `cmds` are the parsed commands (`shellCommands`). `{ what, fix }` for a blocked
- * command, else null.
+ * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
+ * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
+ * `{ what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
-    const { short, long, operands } = optionsAndOperands(c.words);
-    // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
-    // itself. A path below them (~/projects/x) is not matched.
-    if (
-      c.program === "rm" &&
-      (short.has("r") || short.has("R") || long.has("--recursive")) &&
-      (short.has("f") || long.has("--force")) &&
-      operands.some((o) => ROOT_OPERAND.test(o))
-    ) {
-      return {
-        what: "recursive delete of a filesystem root",
-        fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
-      };
-    }
-    if (
-      c.program === "chmod" &&
-      (short.has("R") || long.has("--recursive")) &&
-      worldWritable(operands[0] || "") &&
-      operands.slice(1).some((o) => SYSTEM_ROOT.test(o))
-    ) {
-      return {
-        what: "world-writable chmod -R on the filesystem root",
-        fix: "NEVER make the filesystem root world-writable.",
-      };
+    const { short, long, operands: ops } = optionsAndOperands(c.words);
+    for (const rule of SHELL_DENY_TABLE) {
+      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
+      // itself. A path below them (~/projects/x) is not matched.
+      if (
+        rule.kind === "rm-root" &&
+        c.program === rule.program &&
+        rule.shortAll.every(
+          (group, idx) =>
+            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
+        ) &&
+        ops.some((o) => ROOT_OPERAND.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
+      if (
+        rule.kind === "chmod-root" &&
+        c.program === rule.program &&
+        (rule.shortFlags.some((ch) => short.has(ch)) ||
+          rule.longFlags.some((lf) => long.has(lf))) &&
+        worldWritable(ops[0] || "") &&
+        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
     }
   }
   return null;
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index dba499c14..32a57a97a 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -1,42 +1,125 @@
-// --- Shell tiers: identical in the Cursor, Codex and Google Antigravity guardrails hooks
-// (bkit renders them from one source). Each host maps a tier to its own output shape and
-// wording. Needs `shellCommands` and `usesFetch` from `guardrails-shell.js`, and
-// `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
+// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
+// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
+// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// `guardrails-shell.js`), and `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 
-/** What makes a parsed git invocation ask-tier, else null. */
-function gitAskRule(g) {
-  if (g.long.has("--no-verify") || (g.sub === "commit" && g.short.has("n"))) {
-    return "--no-verify (skips git hooks)";
-  }
-  switch (g.sub) {
-    case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : "git reset";
-    case "clean":
-      return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
-    case "checkout":
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) ? "git checkout of the whole tree" : null;
-    case "restore": {
-      const staged = g.long.has("--staged") || g.short.has("S");
-      const worktree = g.long.has("--worktree") || g.short.has("W");
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) && (!staged || worktree)
-        ? "git restore of the whole tree"
-        : null;
-    }
-    case "stash":
-      return "git stash";
-    case "push":
-      return "git push";
-    case "rebase":
-      return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
-    case "filter-branch":
-      return "git filter-branch";
-    default:
-      return null;
-  }
-}
+/**
+ * Declarative ask-tier rule table shared by runtime `askRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+const SHELL_ASK_TABLE = [
+  {
+    id: "no-verify",
+    kind: "git-no-verify",
+    longFlag: "--no-verify",
+    commitSub: "commit",
+    commitShortFlag: "n",
+    what: "--no-verify (skips git hooks)",
+  },
+  {
+    id: "git-reset",
+    kind: "git-sub",
+    sub: "reset",
+    globalOpts: true,
+    hardFlag: "--hard",
+    what: "git reset",
+    hardWhat: "git reset --hard",
+  },
+  {
+    id: "git-clean",
+    kind: "git-clean",
+    sub: "clean",
+    forceShort: "f",
+    dryRunShort: "n",
+    dryRunLong: "--dry-run",
+    commonClusters: ["-fd", "-fdx"],
+    what: "git clean",
+  },
+  {
+    id: "git-checkout-tree",
+    kind: "git-tree",
+    sub: "checkout",
+    canonical: "-- .",
+    what: "git checkout of the whole tree",
+  },
+  {
+    id: "git-restore-tree",
+    kind: "git-tree",
+    sub: "restore",
+    canonical: ".",
+    stagedLong: "--staged",
+    stagedShort: "S",
+    worktreeLong: "--worktree",
+    worktreeShort: "W",
+    what: "git restore of the whole tree",
+  },
+  {
+    id: "git-stash",
+    kind: "git-sub",
+    sub: "stash",
+    globalOpts: true,
+    subcommands: ["drop", "clear"],
+    what: "git stash",
+  },
+  {
+    id: "git-push",
+    kind: "git-sub",
+    sub: "push",
+    globalOpts: true,
+    what: "git push",
+  },
+  {
+    id: "git-rebase-interactive",
+    kind: "git-rebase",
+    sub: "rebase",
+    shortFlag: "i",
+    longFlag: "--interactive",
+    what: "git rebase -i",
+  },
+  {
+    id: "git-filter-branch",
+    kind: "git-sub",
+    sub: "filter-branch",
+    colonOnly: true,
+    what: "git filter-branch",
+  },
+  {
+    id: "privileged",
+    kind: "priv",
+    programs: ["sudo", "doas"],
+  },
+  {
+    id: "brew-install",
+    kind: "program-ops",
+    programs: ["brew"],
+    operand: "install",
+    what: "brew install",
+  },
+  {
+    id: "package-publish",
+    kind: "program-ops",
+    programs: ["pnpm", "npm", "bun"],
+    operand: "publish",
+    what: "package publish",
+  },
+  {
+    id: "gh-destructive",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["repo delete", "pr close", "release delete"],
+  },
+  {
+    id: "tests-jump",
+    kind: "tests-jump",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["tests", "jump"],
+    what: "bkit tests jump",
+  },
+];
 
 /** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
 function programName(word) {
@@ -45,12 +128,13 @@ function programName(word) {
 
 /** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
 function isTestsJump(words) {
-  return words.some(
-    (w, i) =>
-      (programName(w) === "bkit" || /^cli\.[jt]s$/.test(programName(w))) &&
-      words[i + 1] === "tests" &&
-      words[i + 2] === "jump",
-  );
+  const rule = SHELL_ASK_TABLE.find((r) => r.kind === "tests-jump");
+  if (!rule) return false;
+  return words.some((w, i) => {
+    const base = programName(w);
+    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
+    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
+  });
 }
 
 /** Whether any parsed command runs `bkit tests jump`. */
@@ -58,19 +142,59 @@ function testsJump(cmds) {
   return cmds.some((c) => isTestsJump(c.words));
 }
 
-/** Ask tier, non-git: what makes one parsed command destructive or privileged, else null. */
-function shellAskRule(c) {
-  for (const priv of ["sudo", "doas"]) {
-    if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+/** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
+function gitAskRule(g) {
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "git-no-verify") {
+      if (
+        g.long.has(rule.longFlag) ||
+        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
+      ) {
+        return rule.what;
+      }
+      continue;
+    }
+    if (rule.sub !== g.sub) continue;
+    if (rule.kind === "git-sub") {
+      return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
+    }
+    if (rule.kind === "git-clean") {
+      return g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong) ? null : rule.what;
+    }
+    if (rule.kind === "git-tree") {
+      if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return null;
+      if (rule.stagedLong) {
+        const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
+        const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
+        return !staged || worktree ? rule.what : null;
+      }
+      return rule.what;
+    }
+    if (rule.kind === "git-rebase") {
+      return g.short.has(rule.shortFlag) || g.long.has(rule.longFlag) ? rule.what : null;
+    }
   }
+  return null;
+}
+
+/** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
+function shellAskRule(c) {
   const ops = operands(c.words.slice(1));
-  if (c.program === "brew" && ops[0] === "install") return "brew install";
-  if (["pnpm", "npm", "bun"].includes(c.program) && ops[0] === "publish") return "package publish";
-  if (c.program === "gh") {
-    const sub = `${ops[0] || ""} ${ops[1] || ""}`;
-    if (sub === "repo delete" || sub === "pr close" || sub === "release delete") return `gh ${sub}`;
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "priv") {
+      for (const priv of rule.programs) {
+        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+      }
+    } else if (rule.kind === "program-ops") {
+      if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
+    } else if (rule.kind === "gh-ops" && c.program === rule.program) {
+      const sub = `${ops[0] || ""} ${ops[1] || ""}`;
+      if (rule.subcommands.includes(sub)) return `${rule.program} ${sub}`;
+    } else if (rule.kind === "tests-jump" && isTestsJump(c.words)) {
+      return rule.what;
+    }
   }
-  return isTestsJump(c.words) ? "bkit tests jump" : null;
+  return null;
 }
 
 /** What makes one of the parsed commands ask-tier, else null. */
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 4cf44e8f1..88a4fd86b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -26,3 +26,4 @@
 {"schema":3,"ts":1795583314477,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"2fa3c402b5dd5e8b6637a36a686dfad63d87b394"},"recurrenceCount":36,"lastConfirmed":1795583314477}
 {"schema":3,"ts":1796172628953,"kind":"friction","key":"1019-plan-test-names-with-escaped-backticks-read-as-missing","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-tests-red"},"references":["1019","1019-git-rules-shell",".bkit/core/engine/commands/workflow/plan-blocks.ts"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a TEST FIRST name holding escaped backticks is cut at the first one, so tests red reports the real test as missing","description":"Build 1019 group 2: the convert step wrote four TEST FIRST names as `ASK on \\`git reset HEAD~1 --soft\\` (...) — all five hosts`. plan-blocks.ts spansOf matches single-backtick spans only, so the name read is the literal 'ASK on \\'. tests red listed five gaps as missing although the tests exist under the full names and fail red. The writer retry could not fix it (renaming would break name-as-in-plan, and the writer may not edit the plan), so one retry was spent for nothing and the five reds go to Step 15 as unproven. Either plan-check should refuse a backslash-backtick inside a TEST FIRST name, or the parser should read double-backtick spans.","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1796172628954,"kind":"friction","key":"1019-generated-instructions-blocks-hand-written-not-synced","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1019","1019-git-rules-shell",".bkit/instructions.md",".bkit/core/engine/tools/instructions.ts"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"the code agent wrote the generated blocks of .bkit/instructions.md by hand instead of running pnpm instructions:sync","description":"Build 1019 group 2 TASK 5: the plan said to regenerate the guardrails-ask, ask-destructive-git and OpenCode blocks with pnpm instructions:sync after the no-flag check. The code agent logged that the sync only rewrites near-copies and hand-edited the blocks instead, also deleting the empty allow-force-with-lease group and its applies: carrier line. The no-flag check then exited 0 with no drift and the three instructions test files passed, but the orchestrator had to review the hand-written diff hunk by hunk before the commit. The agent also overran its 20-minute fallback timer with the log still PENDING, so the code step was stopped and run again.","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1796193609254,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":3,"lastConfirmed":1796193609254}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 2c9e165af..a1c0b3a4d 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9394,7 +9394,7 @@ Pre-edit gates see only the edit and write tools, so a shell edit gets past ever
 - hook: Guardrails
 - fires: `git push --force` / `-f` / `+refspec` (deny tier)
 - hosts: All five
-- source: `.bkit/core/hooks/guardrails-deny.js` `gitDenyRule`
+- source: `.bkit/core/hooks/guardrails-deny.js` `shellDenyTable`
 - rule: force-push (text line 1)
 
 ```text
@@ -9406,7 +9406,7 @@ NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with
 - hook: Guardrails
 - fires: `rm -rf` on `/`, `~`, `$HOME` (deny tier)
 - hosts: All five
-- source: `.bkit/core/hooks/guardrails-deny.js` `denyRule`
+- source: `.bkit/core/hooks/guardrails-deny.js` `shellDenyTable`
 
 ```text
 NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.
@@ -9417,7 +9417,7 @@ NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory
 - hook: Guardrails
 - fires: `chmod -R 777 /` (deny tier)
 - hosts: All five
-- source: `.bkit/core/hooks/guardrails-deny.js` `denyRule`
+- source: `.bkit/core/hooks/guardrails-deny.js` `shellDenyTable`
 
 ```text
 NEVER make the filesystem root world-writable.
@@ -9427,7 +9427,7 @@ NEVER make the filesystem root world-writable.
 
 - hook: Guardrails
 - fires: Deny-tier shell command
-- hosts: Cursor, Codex, Antigravity
+- hosts: All five
 - source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
 
 ```text
@@ -9437,8 +9437,8 @@ Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}
 ### guardrails-ask
 
 - hook: Guardrails
-- fires: Ask-tier shell command (destructive or privileged); held once on Codex, which has no ask
-- hosts: Cursor, Codex, Antigravity
+- fires: Ask-tier shell command (destructive or privileged); held once on Codex and OpenCode
+- hosts: All five
 - source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
 
 ```text
@@ -9451,8 +9451,8 @@ Command: ${shown}
 ### guardrails-secret-shell
 
 - hook: Guardrails
-- fires: Shell read of an env / secrets / private-key file (ask tier); an advisory on Codex
-- hosts: Cursor, Codex, Antigravity
+- fires: Shell read of an env / secrets / private-key file (ask tier; held once on OpenCode, advisory on Codex)
+- hosts: All five
 - source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
 
 ```text
@@ -9639,23 +9639,17 @@ Bash(git -* push* -6f*)
 ### deny-root-delete
 
 - tier: deny
-- count: 14
+- count: 8
 
 ```text
 Bash(rm -rf /*)
-Bash(rm -rf ~/*)
-Bash(rm -rf $HOME/*)
-Bash(rm -rf ~)
-Bash(rm -rf $HOME)
-Bash(rm -rf ${HOME})
-Bash(rm -rf ${HOME}/*)
+Bash(rm -rf ~*)
+Bash(rm -rf $HOME*)
+Bash(rm -rf ${HOME}*)
 Bash(rm -fr /*)
-Bash(rm -fr ~)
-Bash(rm -fr ~/*)
-Bash(rm -fr $HOME)
-Bash(rm -fr $HOME/*)
-Bash(rm -fr ${HOME})
-Bash(rm -fr ${HOME}/*)
+Bash(rm -fr ~*)
+Bash(rm -fr $HOME*)
+Bash(rm -fr ${HOME}*)
 ```
 
 ### deny-root-chmod
@@ -9839,74 +9833,65 @@ WebSearch
   },
   "bash": {
     "*": "allow",
-    "sudo *": "ask",
-    "doas *": "ask",
-    "brew install*": "ask",
-    "pnpm publish*": "ask",
-    "npm publish*": "ask",
-    "bun publish*": "ask",
     "curl *": "ask",
     "wget *": "ask",
+    "git * --no-verify": "ask",
+    "git * --no-verify *": "ask",
+    "git commit -n*": "ask",
+    "git commit * -n": "ask",
+    "git commit * -n *": "ask",
     "git reset*": "ask",
     "git -* reset*": "ask",
-    "git stash*": "ask",
-    "git -* stash*": "ask",
-    "git push*": "ask",
-    "git -* push*": "ask",
     "git reset --hard*": "ask",
-    "git clean -fd*": "ask",
-    "git clean -fdx*": "ask",
-    "git filter-branch*": "ask",
-    "git checkout -- .*": "ask",
-    "git restore .*": "ask",
-    "git stash drop*": "ask",
-    "git stash clear*": "ask",
-    "git rebase -i*": "ask",
-    "gh repo delete*": "ask",
-    "gh pr close*": "ask",
-    "gh release delete*": "ask",
     "git reset *--hard*": "ask",
     "git -* reset *--hard*": "ask",
+    "git clean -fd*": "ask",
+    "git clean -fdx*": "ask",
     "git clean -*f*": "ask",
+    "git checkout -- .*": "ask",
     "git checkout *.": "ask",
     "git checkout * . *": "ask",
+    "git restore .*": "ask",
     "git restore *.": "ask",
     "git restore * . *": "ask",
+    "git stash*": "ask",
+    "git -* stash*": "ask",
+    "git stash drop*": "ask",
+    "git stash clear*": "ask",
+    "git push*": "ask",
+    "git -* push*": "ask",
+    "git rebase -i*": "ask",
     "git rebase * -i": "ask",
     "git rebase * -i *": "ask",
     "git rebase *--interactive*": "ask",
-    "chmod -R 777 /*": "deny",
-    "rm -rf /*": "deny",
-    "rm -rf ~/*": "deny",
-    "rm -rf $HOME/*": "deny",
-    "rm -rf ~": "deny",
-    "rm -rf $HOME": "deny",
-    "rm -rf ${HOME}": "deny",
-    "rm -rf ${HOME}/*": "deny",
-    "rm -fr /*": "deny",
-    "rm -fr ~": "deny",
-    "rm -fr ~/*": "deny",
-    "rm -fr $HOME": "deny",
-    "rm -fr $HOME/*": "deny",
-    "rm -fr ${HOME}": "deny",
-    "rm -fr ${HOME}/*": "deny",
+    "git filter-branch*": "ask",
+    "sudo *": "ask",
+    "doas *": "ask",
+    "brew install*": "ask",
+    "pnpm publish*": "ask",
+    "npm publish*": "ask",
+    "bun publish*": "ask",
+    "gh repo delete*": "ask",
+    "gh pr close*": "ask",
+    "gh release delete*": "ask",
+    "*bkit*tests jump*": "ask",
+    "*cli.js tests jump*": "ask",
+    "*cli.ts tests jump*": "ask",
     "git push --force*": "deny",
+    "git push *--force*": "deny",
     "git push -f*": "deny",
     "git push --force-with-lease*": "ask",
-    "git * --no-verify": "ask",
-    "git * --no-verify *": "ask",
-    "git commit -n*": "ask",
-    "git commit * -n": "ask",
-    "git commit * -n *": "ask",
+    "git push * --force-with-lease*": "ask",
+    "git push --force": "deny",
     "git push --force *": "deny",
-    "git push -f *": "deny",
     "git push * --force": "deny",
     "git push * --force *": "deny",
-    "git push * -f*": "deny",
-    "git push * +*": "deny",
     "git -* push* --force": "deny",
     "git -* push* --force *": "deny",
+    "git push -f *": "deny",
+    "git push * -f*": "deny",
     "git -* push* -f*": "deny",
+    "git push * +*": "deny",
     "git -* push* +*": "deny",
     "git push* -uf*": "deny",
     "git -* push* -uf*": "deny",
@@ -9922,9 +9907,15 @@ WebSearch
     "git -* push* -4f*": "deny",
     "git push* -6f*": "deny",
     "git -* push* -6f*": "deny",
-    "*bkit*tests jump*": "ask",
-    "*cli.js tests jump*": "ask",
-    "*cli.ts tests jump*": "ask"
+    "rm -rf /*": "deny",
+    "rm -rf ~*": "deny",
+    "rm -rf $HOME*": "deny",
+    "rm -rf ${HOME}*": "deny",
+    "rm -fr /*": "deny",
+    "rm -fr ~*": "deny",
+    "rm -fr $HOME*": "deny",
+    "rm -fr ${HOME}*": "deny",
+    "chmod -R 777 /*": "deny"
   }
 }
 ```
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 665be7c91..e1abd2fa8 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -447,7 +447,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file) | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Deny tier (force push, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`); Codex shell command that prints or sends a private key's content; shell edit by a known writer (`sed -i`, `tee`, redirect into a source file); unlisted `curl` / `wget` host on Claude, Codex; Codex ask tier | Deny tier → refusal with the reason, the command does not run (all five; OpenCode gets nothing else). Codex private-key content read → refusal (configured to deny, not verified on a real Codex host); Codex `.env` read → advisory. Rest → advisory naming the bypassed gate; the command still runs | All five | `.bkit/core/hooks/gateguard-engine.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-shell.js`, `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-tiers.js` |
+| Guardrails | Deny tier (force push, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`); ask tier (destructive git, `--no-verify`, publish, destructive `gh`, `sudo` / `doas`, `brew install`, `bkit tests jump`); shell secret read (`.env` / `.env.*`, private-key files); Codex private-key content exposure; shell edit by a known writer (`sed -i`, `tee`, redirect into a source file); unlisted `curl` / `wget` host on Claude, Codex, Antigravity, Cursor | Deny tier → refusal with the reason, the command does not run (all five). Ask tier → prompt (`permissionDecision: "ask"` on Claude, `ask` on Cursor and Antigravity) or held once with the retry line (Codex and OpenCode). Shell secret read → prompt on Claude, Cursor, Antigravity; held once on OpenCode; Codex private-key content exposure → refusal (configured to deny, not verified on a real Codex host), Codex `.env` read → advisory. Shell edit and unlisted `curl` / `wget` (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-shell.js`, `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-tiers.js` |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 238fa3c87..1f4303722 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -285,14 +285,14 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: every `git reset`, every `git stash` (`list` and `show` included), every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git filter-branch`, `--no-verify`, publish, destructive `gh` | deny: the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused; Claude / OpenCode permission globs deny too. ask: Claude / OpenCode permission globs; Codex / Antigravity / Cursor hook. Codex ask → held once, the identical retry runs |
-| Secret files | Read tool; shell reads on Codex, Antigravity, Cursor | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), ask `.env` / `.env.*`. A shell command naming any of them: ask on Antigravity and Cursor; on Codex a command that prints or sends a private key's content is denied (configured to deny, not verified on a real Codex host) and an `.env` read is advisory; not gated on Claude and OpenCode (§ Permissions / auto-approve) | Codex shell → printing or sending a private key denied (not verified on a real host), `.env` advisory |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: every `git reset`, every `git stash` (`list` and `show` included), every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git filter-branch`, `--no-verify`, publish, destructive `gh`, `sudo` / `doas`, `brew install`, `bkit tests jump` | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. deny → refused every time on all five. ask → native prompt on Claude (`permissionDecision: "ask"`), Antigravity and Cursor; held once per session, working directory and command on Codex and OpenCode, where the identical retry runs (`bkit tests jump` is denied every time on Codex). Install and upgrade also generate crash-backstop `Bash(...)` `deny` / `ask` globs in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_ASK_TABLE`) |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), ask `.env` / `.env.*`. Shell read (`shellSecretRead` in `classifyShell`): ask on Claude (`permissionDecision: "ask"`), Antigravity and Cursor; held once on OpenCode so the identical retry runs; on Codex a command that prints or sends a private key's content is denied (configured to deny, not verified on a real Codex host) and an `.env` read is advisory | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | ask unless host in allowlist (§ Network allowlist) | Advisory on Claude shell, Codex; Antigravity denies once, retry passes |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
 | GateGuard | First edit per (session, agent, file) | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
-- **Fail-open** everywhere: a hook that cannot read its payload allows the call. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks only when the hook process itself crashes.
+- **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero.
 - **Tool allowlists:** per-agent `tools:` gives reviewers read tools only. Codex ignores `tools:` (§ Codex CLI).
 
 ---
@@ -316,14 +316,17 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Part | Shared by | Holds |
 | --- | --- | --- |
-| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`; per-host `ADVICE_BUDGETS` and `composeAdvice`, the one function that writes every host's guardrails refusal and advice text |
+| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard`; Claude, Codex, Antigravity, Cursor `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`, `selectAdvice` |
+| `guardrails-advice.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails` | per-host `ADVICE_BUDGETS`, `adviceSize` and `composeAdvice`, the one function that writes every host's guardrails refusal and advice text (delegating file-edit block selection only when `selectAdvice` and `shellEditAdvisory` are spliced in) |
 | `gateguard-edit-payload.js` | Claude, Cursor `gateguard` | `Edit` / `Write` / `MultiEdit` payload adapter `bkitGateguard(payload)` |
-| `readguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `readguard` | shell-read parser, line-range log per (session, agent), repeat-read note, `resetReadLog` |
+| `shell-lex.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `readguard` | quote-aware shell lexer (`matchParen`, `lexShell`), handling quotes, backslash escapes, comments, heredoc bodies and nested substitutions |
+| `readguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `readguard` | plain single-command shell-read extraction over `lexShell`, line-range log per `(session, agent)`, repeat-read note, `resetReadLog` |
 | `readguard-payload.js` | Claude, Codex, Antigravity, Cursor `readguard` | read / shell payload adapter `bkitReadguard(payload)`; compaction event → reset |
 | `antigravity-hook.js` | Antigravity `gateguard`, `guardrails`, `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature (`agCallSignature`, stripping label args `toolAction`, `toolSummary`, `Description`, `Instruction`), and locked multi-digest deny-once advisory delivery (`adviseOnce`, storing up to 32 SHA-256 digests per `(hook, conversationId)` in `os.tmpdir()/bkit-antigravity-retry-<uid>/`) |
-| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the quote-aware shell parser (`lexShell`, `shellCommands`): each simple command with its wrappers stripped (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …) and a `function NAME` head skipped, its redirects and its `<` stdin file, plus the commands inside `sh -c` / `bash -c` scripts (the first operand after the options, so `bash -c -- '…'` too), `eval`'s words, an `env -S` string, a `find -exec` command, `$(…)`, backticks, `( … )`, `<(…)`, a heredoc or here-string fed to a shell, the literal output of `echo`, `printf` or `cat <<` piped into a shell, and the literal output of an `echo` / `printf` in `<(…)` given to a shell or `source`, to depth 3; text a shell reads from any other command (`curl … \| bash`) or from a computed word (`$GIT push`) is not judged; command text over 256 KiB is cut at the last whole UTF-8 character and the rest is not judged. `shellCommandText` turns a host's argv-array command into shell text, quoting each element, so `["bash", "-lc", "git push -f"]` is judged on its script. Also the curl / wget host allowlist (the URL hosts in the parsed curl / wget words, checked against `.bkit/allowlist.json` located from `hookContext(payload)`) and shell-as-edit-channel advice from `KNOWN_WRITERS` and `>` / `>>` redirects (`shellEditTargets`, `shellEditAdvisory`) |
-| `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | the deny tier: git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
-| `guardrails-tiers.js` | Codex, Antigravity, Cursor `guardrails` | ask rules, `secretFileKind` over the one key-file rule `mayNameKeyFile`, shell secret-read detection, the Codex-only `bkit tests jump` deny and private-key exposure deny, `classifyShell` precedence; each driver passes its host name to `classifyShell` |
+| `guardrails-cmd.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | command wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …), `VALUE_OPTIONS`, `shellCommandText` (argv array → quoted shell text), `shellScriptSource`, `shellCommands` (`sh -c` / `bash -c` scripts, `eval`, `env -S`, `find -exec`, `$(…)`, backticks, `( … )`, `<(…)`, heredocs or here-strings fed to a shell, literal `echo` / `printf` / `cat <<` piped into a shell, to depth 3, cutting past 256 KiB at the last UTF-8 character), `stripCommandPrefix`, `operands`, `hookContext` and cooperative CPU/wall-clock bounds (`EVIDENCE_LIMITS`, `cpuMs`) |
+| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor `guardrails` | curl / wget URL-host allowlist checks against `.bkit/allowlist.json` (`usesFetch`, `curlWgetHostAllowed`) and shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
+| `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_DENY_TABLE`, git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
+| `guardrails-tiers.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule`, `secretFileKind` over `mayNameKeyFile`, `shellSecretRead`, Codex `bkit tests jump` and private-key exposure denies, and `classifyShell` precedence |
 | `guardrails-read.js` | Antigravity, Cursor `guardrails` | `classifyRead` over `secretFileKind`: deny a private-key file (`mayNameKeyFile`), ask `.env` / `.env.*` (not `.env.example`) |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
@@ -331,25 +334,25 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails refuses the deny tier with `permissionDecision: "deny"` and exits 0, because the `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit. Its URL-host and edit checks are `additionalContext` advice, and it adds no ask or secret tier.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for `deny` and `permissionDecision: "ask"` for `ask` and `secret`, exiting 0 because the `.claude/settings.json` registration ends in `|| true`. Its URL-host and edit checks stay `additionalContext` advice.
 - Codex: the `apply_patch` envelope parser, with the ask tier held once.
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
-- OpenCode `guardrails`: refuses the deny tier by throwing `BkitGuardrailsDeny` from `execute.before` (`tool.execute.before` on 1.x) on the `shell` / `bash` tool, and lets the command run on any other error. Its ask, secret and fetch tiers stay in `permission.bash`, and it gives no edit advice.
+- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js` and `guardrails-tiers.js` (omitting `gateguard-engine.js` and `guardrails-shell.js`), evaluates `classifyShell` on the `shell` / `bash` tool, throws `BkitGuardrailsDeny` every time on `deny`, holds once per `(sessionID, workdir, command)` with the retry line on `ask` and `secret`, and lets the command run on any other error.
 - `preflight`: the trigger (Claude `LINEAR_ISSUE_ID`, Cursor `is_background_agent` and the `.bkit/.runtime-cursor` marker), the Claude-only Darwin brew check, and the `emit_context` shape.
 
-**Shell deny tier on Claude Code and OpenCode — what is checked.** No live Claude Code or OpenCode session has run a refusal.
+**Shell guardrails on Claude Code and OpenCode — what is checked:**
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
-  - The Claude hook, spawned with a `PreToolUse` payload for `env -u FOO git push -f origin dev`, prints `permissionDecision: "deny"` with a `permissionDecisionReason` and exits 0. It prints no deny for a quoted force-push sentence.
-  - The Codex hook prints `permissionDecision: "deny"` for the same commands.
-  - The Claude registration in `.bkit/shared/.claude/settings.json` ends in `|| true`, so the stdout JSON is the only way the hook refuses.
-  - The OpenCode plugin, imported in process, throws from its 1.x and 2.0 hooks for the force push, returns for `git status`, and returns for a payload that makes it error.
-- Read from the installed OpenCode 2.1.4, not run in a session: `permission.bash` still applies, and a throw in `execute.before` fails the tool call before the command runs (§ Permissions / auto-approve).
+  - All five installed hooks give matching `deny`, `ask` and `allow` verdicts across the shared `deny`, `ask` and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included.
+  - The Claude hook prints `permissionDecision: "deny"` or `permissionDecision: "ask"` with a `permissionDecisionReason` and exits 0; the `.bkit/shared/.claude/settings.json` registration ends in `|| true`, so stdout JSON is the active gate.
+  - The OpenCode plugin throws every time on `deny`, holds once per `(sessionID, workdir, command)` on `ask` and `secret` while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
+- Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
+  - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block.
+  - At runtime, OpenCode 2.1.4 invokes the terminal tool as `shell` (and `bash` on v1 / title-generation paths); throwing `BkitGuardrailsDeny` in `execute.before` aborts execution before the command runs and returns the refusal message to the model in the tool error payload, even under `--auto`.
 - Read from vendor documentation only:
-  - Claude Code blocks a tool call on a `PreToolUse` hook's `permissionDecision: "deny"`, and on exit 2. Whether that deny outranks a `permissions.allow` rule such as `Bash(*)` in a live session is not checked.
-  - OpenCode 2.x has a top-level `permissions` list (`{ action: "shell", resource, effect }`).
+  - Claude Code blocks or prompts a tool call on a `PreToolUse` hook's `permissionDecision: "deny"` or `"ask"`. Whether those hook decisions outrank `permissions.allow` (`Bash(*)`) in a live Claude Code session is not checked.
 
 ### Rules-read advisory
 
@@ -402,7 +405,7 @@ It is fail-open and includes subagents. It dedups on `(session, agent, file)` vi
 | Codex | `bkit-gateguard.cjs` (CJS) — Claude's stdin / stdout contract; parses the `apply_patch` envelope for target paths | `.codex/hooks/bkit-gateguard.cjs` | `.codex/hooks.json` → `hooks.PreToolUse` on `apply_patch` |
 | Antigravity | `bkit-gateguard.cjs` (CJS) — Antigravity's `{ toolCall, conversationId }` stdin / `{ decision, reason }` stdout; IDE `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`args.TargetFile`) and App 2.0 `write_file` / `edit_file` (`args.Path`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.PreToolUse` on `write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` |
 | Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on |
-| Cursor | `bkit-guardrails.cjs` (CJS) — destructive-op / secret-exposure gates, the Cursor equivalent of Claude's `permissions` and OpenCode's `permission` map. Claude's `bkit-guardrails.cjs` and OpenCode's `bkit-guardrails.js` refuse the same deny tier from the same parts, and leave the ask and secret tiers to those maps | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
+| Cursor | `bkit-guardrails.cjs` (CJS) — destructive-op / secret-exposure gates across all five hosts (`classifyShell`), paired with generated crash-backstop permission globs on Claude and OpenCode | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
 | OpenCode | `bkit-gateguard.js` (ESM) | `.opencode/plugin/bkit-gateguard.js` | `.opencode/opencode.json` → `plugin` array, spec `./plugin/bkit-gateguard.js` (config-file-relative; OpenCode 2.0 reads a bare `.opencode/…` spec as an npm package and fails to load — the plugin also auto-loads from `.opencode/plugin/`) |
 
 **Ownership:** both GateGuard files, and Cursor's `bkit-guardrails.cjs`, are markered-text (slash-comment: `// bkit:start` / `// bkit:end`). bkit owns only the advisory engine between the markers and reconverges it on every install / upgrade. The driver around it (Claude's stdin read and single `emit()`, OpenCode's exported `plugin`) is consumer-owned from first install onward, so consumer advisories survive upgrades. bkit's block is pure (no stdin, no stdout / stderr, no top-level call). Claude parses hook stdout as one JSON document, so two emitters would produce `{...}{...}`, and the whole hook's output, bkit's included, is discarded. On upgrade, a marker-less file is handled by its hash:
@@ -451,7 +454,7 @@ Tool registration, target extraction and delivery are three separate checks. A f
 | Cursor | `Write`, `Delete` | `beforeShellExecution` guard | The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
 | Codex | `apply_patch` (every target in the batch) | `Bash` initial commands | `PreToolUse.additionalContext` is documented as model-visible. Timing before the pending edit is unverified. Later interactive input through `write_stdin` is not checked. The `.codex/` layer must be trusted. |
 | Antigravity | `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `write_file`, `edit_file` | `run_command` | Deny once with the reminder as `reason`, then allow the identical retry. No new shell denial. |
-| OpenCode | `write`, `edit`, `patch` | none | The advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage, and the shell plugin `bkit-guardrails.js` refuses the deny tier only and gives no edit advice. |
+| OpenCode | `write`, `edit`, `patch` | none | The advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage, and `bkit-guardrails.js` evaluates `deny`, `ask` and `secret` shell tiers without edit advice. |
 
 Arbitrary custom or MCP tools are not inferred from a generic tool name.
 
@@ -490,7 +493,7 @@ These are conservative limits, not measured visibility guarantees. A target whos
 An advisory repeat-read hook, on all five hosts. When the same agent reads a line range it already read in this conversation, and the file is unchanged since (same mtime and size), the read gets a note: use the earlier output, and re-read only if it left context (summarised, or read by another agent).
 
 - It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines; Antigravity App 2.0 `read_file` caps each call at 800 lines, and `ByteOffset > 0` byte-continuation calls pass straight through untracked; OpenCode → whole file).
-- It tracks plain shell reads: `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count. Pipes, lists, redirects, substitutions, globs and other programs are not tracked.
+- It tracks plain shell reads via shared `lexShell` (`shell-lex.js`): `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count, backslash-escaped spaces included. Pipes, lists, redirects, substitutions, globs and other programs are not tracked.
 - Ranges merge per file. A changed file starts a fresh log.
 
 It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readguard-<uid>/`; kept in memory when that cannot be written), with a 24h TTL. `BKIT_READGUARD=off` → disabled.
@@ -511,7 +514,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
 
-**Shared code:** `readguard-engine.js` everywhere, and `readguard-payload.js` on the four CJS hosts plus `antigravity-hook.js` on Antigravity. The Claude, Codex and Cursor managed blocks are byte-identical (test-asserted in `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`). Ownership is as in § GateGuard.
+**Shared code:** `shell-lex.js` and `readguard-engine.js` everywhere, and `readguard-payload.js` on the four CJS hosts plus `antigravity-hook.js` on Antigravity. The Claude, Codex and Cursor managed blocks are byte-identical (test-asserted in `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`). Ownership is as in § GateGuard.
 
 ---
 
@@ -521,10 +524,10 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | Concern | Claude | Codex | Antigravity | Cursor | OpenCode |
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; `.env` / `.env.*` ask — `.env.example` too: its `allow` row never fires, `ask` is evaluated before `allow` | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` ask (Antigravity's own `ask`); `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` ask; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny; `.env` / `.env.*` ask; `.env.example` allowed |
-| File / secrets — shell (`cat .bkit/.env`) | not gated — no `Bash(...)` rows: a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and an ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project still hits the `Read(...)` deny, which Claude applies to those commands | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny for a command that exposes a private key's content (configured to deny, not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`, `ls`) gets the advisory. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is advisory `additionalContext` and the command runs | same detection as Cursor via `PreToolUse` (`run_command`) — Antigravity's own `ask` | `beforeShellExecution` ask on any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass | not gated — no `permission.bash` rows, same reason as Claude |
-| Shell / destructive | `permissions.deny` globs on force-push in any argument position — `--force`, `-f` / `-f…` cluster, `+refspec`, never `--force-with-lease` — plus `rm -rf` / `rm -fr` on `/*`, `~`, `~/*`, `$HOME`, `$HOME/*`, `${HOME}`, `${HOME}/*`, `chmod -R 777 /`; `permissions.ask` globs on publish, destructive gh, and destructive git in common flag orders (every `git reset`, every `git stash`, every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean` (`-…f…`), whole-tree `git checkout` / `git restore`, `git rebase … -i`, `git filter-branch`), `--no-verify` on any git subcommand, `git commit -n`. Force-push and `reset --hard` globs also cover git global options before the subcommand (`git -C dir push --force`, `git -c k=v push origin +ref`, `git -C dir reset --hard`) and `f` second in a cluster (`-uf`, `-vf`). Globs match the command text, so `f` later in a cluster (`-uvf`) or a program behind `env -u FOO` is not matched; `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) refuses the deny tier on the parsed command (`permissionDecision: "deny"`), so it catches both. Shell `curl` / `wget` are not gated here — `permissions` cannot match a URL host, so only the `WebFetch` tool is allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask held once (the first call is denied with the advice, the identical retry in the same cwd runs; Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-shell.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `permission.bash` deny / ask globs, last match wins — same globs and gap as Claude, with `"git push --force-with-lease*": "ask"` sitting right after `"git push -f*"` and ahead of the anywhere-force deny rows so combined force flags stay denied. OpenCode 2.1.4 applies them: it turns each `permission.bash` row into a `shell` rule of its `permissions` list (seen in `opencode debug config` output on 2.1.4). `.opencode/plugin/bkit-guardrails.js` refuses the deny tier on the parsed command by throwing in `execute.before` (`tool.execute.before` on 1.x); on 2.1.4 that throw fails the tool call before the command runs (read in the 2.1.4 binary's bundled source; the vendor plugin page does not say). The throw itself is checked in process by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`; no test runs a live OpenCode session |
+| File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command and emits `permissionDecision: "ask"`. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny for a command that exposes a private key's content (configured to deny, not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`, `ls`) gets the advisory. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is advisory `additionalContext` and the command runs | same detection as Cursor via `PreToolUse` (`run_command`) — Antigravity's own `ask` | `beforeShellExecution` ask on any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `deny` and `ask` on the parsed command via `classifyShell` (`permissionDecision: "deny"` / `"ask"`), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). As a crash backstop, `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` and `permissions.ask` globs in `.claude/settings.json` directly from `SHELL_DENY_TABLE` and `SHELL_ASK_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`): force-push in any argument position (`--force`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options, never `--force-with-lease`), `rm -rf` / `rm -fr` on `/*`, `~*`, `$HOME*`, `${HOME}*`, `chmod -R 777 /`, plus `ask` globs on `sudo`, `doas`, `brew install`, publish, destructive `gh`, `bkit tests jump`, `--no-verify`, `git commit -n` and destructive git. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask held once (the first call is denied with the advice, the identical retry in the same cwd runs; Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `.opencode/plugin/bkit-guardrails.js` evaluates `deny`, `ask` and `secret` on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on `deny` and holding once per `(sessionID, workdir, command)` on `ask` and `secret` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). As a static backstop, `renderOpencodeJson` populates `permission.bash` from `SHELL_ASK_TABLE` and `SHELL_DENY_TABLE` (`.bkit/shared/.opencode/opencode.json` holds only `"*": "allow"`, `"curl *": "ask"`, `"wget *": "ask"`), ordering `"git push --force-with-lease*": "ask"` and `"git push * --force-with-lease*": "ask"` right after `"git push *--force*": "deny"` and ahead of exact force-push deny globs under last-match-wins. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` auto-approves `"ask"` rules while keeping `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → advisory `additionalContext`, command runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` ask unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` allow; `webfetch` URL map (`"*": ask` → `*{domain}*: allow`) for the fetch tool, from the same allowlist (baked into `opencode.json`); shell `curl *`/`wget *` ask with no derived allow |
-| Granularity | Per-tool glob, plus a fail-open hook script for the shell deny tier | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission`, plus a fail-open plugin for the shell deny tier |
+| Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for `deny`, `ask`, `secret`, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once `ask` / `secret` |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
 | MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
 | MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
diff --git a/.bkit/shared/.claude/settings.json b/.bkit/shared/.claude/settings.json
index 63a00c240..652c26215 100644
--- a/.bkit/shared/.claude/settings.json
+++ b/.bkit/shared/.claude/settings.json
@@ -15,101 +15,11 @@
       "Read(./**/.env.example)"
     ],
     "deny": [
-      "Bash(rm -rf /*)",
-      "Bash(rm -rf ~/*)",
-      "Bash(rm -rf $HOME/*)",
-      "Bash(rm -rf ~)",
-      "Bash(rm -rf $HOME)",
-      "Bash(rm -rf ${HOME})",
-      "Bash(rm -rf ${HOME}/*)",
-      "Bash(rm -fr /*)",
-      "Bash(rm -fr ~)",
-      "Bash(rm -fr ~/*)",
-      "Bash(rm -fr $HOME)",
-      "Bash(rm -fr $HOME/*)",
-      "Bash(rm -fr ${HOME})",
-      "Bash(rm -fr ${HOME}/*)",
-      "Bash(chmod -R 777 /:*)",
-      "Bash(git push --force)",
-      "Bash(git push --force *)",
-      "Bash(git push -f)",
-      "Bash(git push -f *)",
-      "Bash(git push -f*)",
-      "Bash(git push * --force)",
-      "Bash(git push * --force *)",
-      "Bash(git push * -f*)",
-      "Bash(git push * +*)",
-      "Bash(git -* push* --force)",
-      "Bash(git -* push* --force *)",
-      "Bash(git -* push* -f*)",
-      "Bash(git -* push* +*)",
-      "Bash(git push* -uf*)",
-      "Bash(git -* push* -uf*)",
-      "Bash(git push* -vf*)",
-      "Bash(git -* push* -vf*)",
-      "Bash(git push* -qf*)",
-      "Bash(git -* push* -qf*)",
-      "Bash(git push* -nf*)",
-      "Bash(git -* push* -nf*)",
-      "Bash(git push* -df*)",
-      "Bash(git -* push* -df*)",
-      "Bash(git push* -4f*)",
-      "Bash(git -* push* -4f*)",
-      "Bash(git push* -6f*)",
-      "Bash(git -* push* -6f*)",
       "Read(./**/*.pem)",
       "Read(./**/*.p12)",
       "Read(./**/id_rsa)"
     ],
     "ask": [
-      "Bash(sudo:*)",
-      "Bash(doas:*)",
-      "Bash(brew install:*)",
-      "Bash(pnpm publish:*)",
-      "Bash(npm publish:*)",
-      "Bash(bun publish:*)",
-      "Bash(git reset:*)",
-      "Bash(git reset *)",
-      "Bash(git -* reset)",
-      "Bash(git -* reset *)",
-      "Bash(git stash:*)",
-      "Bash(git stash *)",
-      "Bash(git -* stash)",
-      "Bash(git -* stash *)",
-      "Bash(git push:*)",
-      "Bash(git push *)",
-      "Bash(git -* push)",
-      "Bash(git -* push *)",
-      "Bash(git reset --hard:*)",
-      "Bash(git clean -fd:*)",
-      "Bash(git clean -fdx:*)",
-      "Bash(git filter-branch:*)",
-      "Bash(git checkout -- .:*)",
-      "Bash(git restore .:*)",
-      "Bash(git stash drop:*)",
-      "Bash(git stash clear:*)",
-      "Bash(git rebase -i:*)",
-      "Bash(gh repo delete:*)",
-      "Bash(gh pr close:*)",
-      "Bash(gh release delete:*)",
-      "Bash(git reset *--hard*)",
-      "Bash(git -* reset *--hard*)",
-      "Bash(git clean -*f*)",
-      "Bash(git checkout *.)",
-      "Bash(git checkout * . *)",
-      "Bash(git restore *.)",
-      "Bash(git restore * . *)",
-      "Bash(git rebase * -i)",
-      "Bash(git rebase * -i *)",
-      "Bash(git rebase *--interactive*)",
-      "Bash(git * --no-verify)",
-      "Bash(git * --no-verify *)",
-      "Bash(git commit -n*)",
-      "Bash(git commit * -n)",
-      "Bash(git commit * -n *)",
-      "Bash(*bkit*tests jump*)",
-      "Bash(*cli.js tests jump*)",
-      "Bash(*cli.ts tests jump*)",
       "Read(./.env)",
       "Read(./.env.*)",
       "Read(./**/.env)",
diff --git a/.bkit/shared/.opencode/opencode.json b/.bkit/shared/.opencode/opencode.json
index ac07f82a5..63422641b 100644
--- a/.bkit/shared/.opencode/opencode.json
+++ b/.bkit/shared/.opencode/opencode.json
@@ -20,92 +20,8 @@
     },
     "bash": {
       "*": "allow",
-      "sudo *": "ask",
-      "doas *": "ask",
-      "brew install*": "ask",
-      "pnpm publish*": "ask",
-      "npm publish*": "ask",
-      "bun publish*": "ask",
       "curl *": "ask",
-      "wget *": "ask",
-      "git reset*": "ask",
-      "git -* reset*": "ask",
-      "git stash*": "ask",
-      "git -* stash*": "ask",
-      "git push*": "ask",
-      "git -* push*": "ask",
-      "git reset --hard*": "ask",
-      "git clean -fd*": "ask",
-      "git clean -fdx*": "ask",
-      "git filter-branch*": "ask",
-      "git checkout -- .*": "ask",
-      "git restore .*": "ask",
-      "git stash drop*": "ask",
-      "git stash clear*": "ask",
-      "git rebase -i*": "ask",
-      "gh repo delete*": "ask",
-      "gh pr close*": "ask",
-      "gh release delete*": "ask",
-      "git reset *--hard*": "ask",
-      "git -* reset *--hard*": "ask",
-      "git clean -*f*": "ask",
-      "git checkout *.": "ask",
-      "git checkout * . *": "ask",
-      "git restore *.": "ask",
-      "git restore * . *": "ask",
-      "git rebase * -i": "ask",
-      "git rebase * -i *": "ask",
-      "git rebase *--interactive*": "ask",
-      "chmod -R 777 /*": "deny",
-      "rm -rf /*": "deny",
-      "rm -rf ~/*": "deny",
-      "rm -rf $HOME/*": "deny",
-      "rm -rf ~": "deny",
-      "rm -rf $HOME": "deny",
-      "rm -rf ${HOME}": "deny",
-      "rm -rf ${HOME}/*": "deny",
-      "rm -fr /*": "deny",
-      "rm -fr ~": "deny",
-      "rm -fr ~/*": "deny",
-      "rm -fr $HOME": "deny",
-      "rm -fr $HOME/*": "deny",
-      "rm -fr ${HOME}": "deny",
-      "rm -fr ${HOME}/*": "deny",
-      "git push --force*": "deny",
-      "git push -f*": "deny",
-      "git push --force-with-lease*": "ask",
-      "git * --no-verify": "ask",
-      "git * --no-verify *": "ask",
-      "git commit -n*": "ask",
-      "git commit * -n": "ask",
-      "git commit * -n *": "ask",
-      "git push --force *": "deny",
-      "git push -f *": "deny",
-      "git push * --force": "deny",
-      "git push * --force *": "deny",
-      "git push * -f*": "deny",
-      "git push * +*": "deny",
-      "git -* push* --force": "deny",
-      "git -* push* --force *": "deny",
-      "git -* push* -f*": "deny",
-      "git -* push* +*": "deny",
-      "git push* -uf*": "deny",
-      "git -* push* -uf*": "deny",
-      "git push* -vf*": "deny",
-      "git -* push* -vf*": "deny",
-      "git push* -qf*": "deny",
-      "git -* push* -qf*": "deny",
-      "git push* -nf*": "deny",
-      "git -* push* -nf*": "deny",
-      "git push* -df*": "deny",
-      "git -* push* -df*": "deny",
-      "git push* -4f*": "deny",
-      "git -* push* -4f*": "deny",
-      "git push* -6f*": "deny",
-      "git -* push* -6f*": "deny",
-      "*bkit*tests jump*": "ask",
-      "*cli.js tests jump*": "ask",
-      "*cli.ts tests jump*": "ask"
+      "wget *": "ask"
     }
   },
   "mcp": {
diff --git a/.bkit/version b/.bkit/version
index 7cb65365f..8d559064e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "e8a119a7d412a9e3f80a59f764d993ba6e487e05a0b3a8a9a27b5916f32daf40",
+    ".claude/settings.json": "d6d116bdcf822421692ba26b16b220a74876d061ef61c9c2622cf14d19c3f637",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "1db959f61ce486a24e9d58b9c048deae759fa245fb166263f4ec3dd2e8e8794d",
+    ".opencode/opencode.json": "4e9acb2637889a10ce8880a993de356b3a5acae1fee5b79668330c1e0a2b7c3a",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "468905d4b918889f1e0bbcfda19022952d6ce223f8ca0ac51eb591b6f365eb2e",
     ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
@@ -208,19 +208,19 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "9bb898a7c5a37b7c9856588a9b7e56521e4590fad83fdb3b95daa394be0addaf",
     ".bkit/jsonl.md": "c4133f4ddce403c9b47daad216720882a674f63b36da514a4e6885af11b27009",
-    ".bkit/providers.md": "62f0a93b0b9ff7289acb653583529559855e666f02683ea19cc710a862babcc6",
-    ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
+    ".bkit/providers.md": "f28e5585f07881573be313bb186d30da5ead1357526130fb7118ac453013d34c",
+    ".bkit/prompts.md": "6cf810e5a089ace4e1bca9c581e806a23a09a7d1e4cda5bcd6409f3504ac2b7f",
     ".bkit/trackers.md": "e8101d0a97298b4af159736ae6e78ca33846c0f6951bd712e163302446b2bddf",
     ".bkit/workflows.md": "58f9a188d671e362a7a8bf08ebc6f58f01603225dd0fcb23f243164aa1184993",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "fbb73972bc3bc51a9306f34cf09e7564570724e20a0be206730d3df9e2a31254",
-    ".claude/hooks/bkit-guardrails.cjs": "082a38232f63c276d69158d9ea0ccb1382b5a13f6f803375e4b73cbabd9da0c1",
+    ".claude/hooks/bkit-guardrails.cjs": "c9444c52aaadb962c98b724890a28aa8ef2ed11270c11eefe011a157ed784bff",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "b9a8c9f4a267e25cbdec0d788a9cb8f1e72a9f0ef69bcac5de2c93ae052d62ec",
-    ".codex/hooks/bkit-guardrails.cjs": "67d09a9f11480cadf32283c11b3478e430afbc2c5b8af305d3284f8cb8f4c099",
+    ".codex/hooks/bkit-guardrails.cjs": "e0468d752a1244cab24cf21f21898d0550e567495de1aed4062a6ff355585b8d",
     ".cursor/hooks/bkit-gateguard.cjs": "ec5ce733cf258dd9bad9bec2d4cbd3695fc9ae0dfb381d852272182412ac6bc7",
-    ".cursor/hooks/bkit-guardrails.cjs": "bb05b0b90ccd62a7be4d424907c3e674c171e5bc1e0ba851c759e7d8762bf153",
+    ".cursor/hooks/bkit-guardrails.cjs": "5f3d297c36476033cba9487daa348ba1148d6d308cdfcac8a7aa0c8f66d1b795",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "879cc7680fd480f140d180c9152fd3bc283c901538aa9b8fe7a86d130fdb7129",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "c4a0b50f983105a6302fb9f9b75a7f69ae7c0654ee5775bf602dc596cfecc3b0",
     ".opencode/agents/bkit-build-plan-tasks.md": "7153cbef655b83c233f24f68980fdd51ec714dd5efe78c721a9f82a1b2f61a1e",
     ".codex/agents/bkit-build-plan-tasks.toml": "398143966eb76e73c23f1a274d0383733a197c60b9162bd142490a5041b67971",
-    ".opencode/plugin/bkit-guardrails.js": "fdd8cc5de86c716de736ec3d138c6056f5bef57d94d58c0f804b684700c47a56"
+    ".opencode/plugin/bkit-guardrails.js": "0932c5adfc9ca1f936205da4ef9e8ec5048d5be389fc6ab745d1fa64cf1beaca"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index d5a3c547f..479741fc6 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -1755,7 +1755,7 @@ function curlWgetHostAllowed(cmds, dirs) {
 }
 
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
-// source). Reads the parsed commands `shellCommands` (`guardrails-shell.js`) returns, and
+// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
 //
 // git commands are classified by their parsed words — subcommand, flag set (any order,
@@ -1763,6 +1763,51 @@ function curlWgetHostAllowed(cmds, dirs) {
 // prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
 // `git reset --hard` and `git push --force`.
 
+/**
+ * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+function shellDenyTable() {
+  return [
+    {
+      id: "force-push",
+      kind: "git",
+      sub: "push",
+      longFlags: ["--force"],
+      shortFlags: ["f"],
+      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
+      refspecPrefix: "+",
+      leaseFlag: "--force-with-lease",
+      what: "git force-push",
+      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+    },
+    {
+      id: "root-delete",
+      kind: "rm-root",
+      program: "rm",
+      shortAll: [["r", "R"], ["f"]],
+      longAll: [["--recursive"], ["--force"]],
+      flagClusters: ["-rf", "-fr"],
+      rootGlobs: ["/*", "~*", "$HOME*", "${HOME}*"],
+      what: "recursive delete of a filesystem root",
+      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+    },
+    {
+      id: "root-chmod",
+      kind: "chmod-root",
+      program: "chmod",
+      shortFlags: ["R"],
+      longFlags: ["--recursive"],
+      sampleMode: "777",
+      rootPath: "/",
+      what: "world-writable chmod -R on the filesystem root",
+      fix: "NEVER make the filesystem root world-writable.",
+    },
+  ];
+}
+
+const SHELL_DENY_TABLE = shellDenyTable();
+
 /** git global options that take the next word as their value (`git -C dir push`). */
 const GIT_GLOBAL_VALUE_OPTS = new Set([
   "-C",
@@ -1845,15 +1890,18 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words force-push with git, else null. */
+/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
-  if (!g || g.sub !== "push") return null;
-  if (g.long.has("--force") || g.short.has("f") || g.args.some((a) => a.startsWith("+"))) {
-    return {
-      what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
-    };
+  if (!g) return null;
+  for (const rule of SHELL_DENY_TABLE) {
+    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
+    const hasLong = rule.longFlags.some((f) => g.long.has(f));
+    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
+    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
+    if (hasLong || hasShort || hasRefspec) {
+      return { what: rule.what, fix: rule.fix };
+    }
   }
   return null;
 }
@@ -1886,82 +1934,166 @@ function optionsAndOperands(words) {
 }
 
 /**
- * Deny tier — matches Claude's settings.json deny rows and OpenCode's bash deny map.
- * `cmds` are the parsed commands (`shellCommands`). `{ what, fix }` for a blocked
- * command, else null.
+ * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
+ * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
+ * `{ what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
-    const { short, long, operands } = optionsAndOperands(c.words);
-    // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
-    // itself. A path below them (~/projects/x) is not matched.
-    if (
-      c.program === "rm" &&
-      (short.has("r") || short.has("R") || long.has("--recursive")) &&
-      (short.has("f") || long.has("--force")) &&
-      operands.some((o) => ROOT_OPERAND.test(o))
-    ) {
-      return {
-        what: "recursive delete of a filesystem root",
-        fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
-      };
-    }
-    if (
-      c.program === "chmod" &&
-      (short.has("R") || long.has("--recursive")) &&
-      worldWritable(operands[0] || "") &&
-      operands.slice(1).some((o) => SYSTEM_ROOT.test(o))
-    ) {
-      return {
-        what: "world-writable chmod -R on the filesystem root",
-        fix: "NEVER make the filesystem root world-writable.",
-      };
+    const { short, long, operands: ops } = optionsAndOperands(c.words);
+    for (const rule of SHELL_DENY_TABLE) {
+      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
+      // itself. A path below them (~/projects/x) is not matched.
+      if (
+        rule.kind === "rm-root" &&
+        c.program === rule.program &&
+        rule.shortAll.every(
+          (group, idx) =>
+            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
+        ) &&
+        ops.some((o) => ROOT_OPERAND.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
+      if (
+        rule.kind === "chmod-root" &&
+        c.program === rule.program &&
+        (rule.shortFlags.some((ch) => short.has(ch)) ||
+          rule.longFlags.some((lf) => long.has(lf))) &&
+        worldWritable(ops[0] || "") &&
+        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
     }
   }
   return null;
 }
 
-// --- Shell tiers: identical in the Cursor, Codex and Google Antigravity guardrails hooks
-// (bkit renders them from one source). Each host maps a tier to its own output shape and
-// wording. Needs `shellCommands` and `usesFetch` from `guardrails-shell.js`, and
-// `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
+// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
+// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
+// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// `guardrails-shell.js`), and `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 
-/** What makes a parsed git invocation ask-tier, else null. */
-function gitAskRule(g) {
-  if (g.long.has("--no-verify") || (g.sub === "commit" && g.short.has("n"))) {
-    return "--no-verify (skips git hooks)";
-  }
-  switch (g.sub) {
-    case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : "git reset";
-    case "clean":
-      return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
-    case "checkout":
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) ? "git checkout of the whole tree" : null;
-    case "restore": {
-      const staged = g.long.has("--staged") || g.short.has("S");
-      const worktree = g.long.has("--worktree") || g.short.has("W");
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) && (!staged || worktree)
-        ? "git restore of the whole tree"
-        : null;
-    }
-    case "stash":
-      return "git stash";
-    case "push":
-      return "git push";
-    case "rebase":
-      return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
-    case "filter-branch":
-      return "git filter-branch";
-    default:
-      return null;
-  }
-}
+/**
+ * Declarative ask-tier rule table shared by runtime `askRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+const SHELL_ASK_TABLE = [
+  {
+    id: "no-verify",
+    kind: "git-no-verify",
+    longFlag: "--no-verify",
+    commitSub: "commit",
+    commitShortFlag: "n",
+    what: "--no-verify (skips git hooks)",
+  },
+  {
+    id: "git-reset",
+    kind: "git-sub",
+    sub: "reset",
+    globalOpts: true,
+    hardFlag: "--hard",
+    what: "git reset",
+    hardWhat: "git reset --hard",
+  },
+  {
+    id: "git-clean",
+    kind: "git-clean",
+    sub: "clean",
+    forceShort: "f",
+    dryRunShort: "n",
+    dryRunLong: "--dry-run",
+    commonClusters: ["-fd", "-fdx"],
+    what: "git clean",
+  },
+  {
+    id: "git-checkout-tree",
+    kind: "git-tree",
+    sub: "checkout",
+    canonical: "-- .",
+    what: "git checkout of the whole tree",
+  },
+  {
+    id: "git-restore-tree",
+    kind: "git-tree",
+    sub: "restore",
+    canonical: ".",
+    stagedLong: "--staged",
+    stagedShort: "S",
+    worktreeLong: "--worktree",
+    worktreeShort: "W",
+    what: "git restore of the whole tree",
+  },
+  {
+    id: "git-stash",
+    kind: "git-sub",
+    sub: "stash",
+    globalOpts: true,
+    subcommands: ["drop", "clear"],
+    what: "git stash",
+  },
+  {
+    id: "git-push",
+    kind: "git-sub",
+    sub: "push",
+    globalOpts: true,
+    what: "git push",
+  },
+  {
+    id: "git-rebase-interactive",
+    kind: "git-rebase",
+    sub: "rebase",
+    shortFlag: "i",
+    longFlag: "--interactive",
+    what: "git rebase -i",
+  },
+  {
+    id: "git-filter-branch",
+    kind: "git-sub",
+    sub: "filter-branch",
+    colonOnly: true,
+    what: "git filter-branch",
+  },
+  {
+    id: "privileged",
+    kind: "priv",
+    programs: ["sudo", "doas"],
+  },
+  {
+    id: "brew-install",
+    kind: "program-ops",
+    programs: ["brew"],
+    operand: "install",
+    what: "brew install",
+  },
+  {
+    id: "package-publish",
+    kind: "program-ops",
+    programs: ["pnpm", "npm", "bun"],
+    operand: "publish",
+    what: "package publish",
+  },
+  {
+    id: "gh-destructive",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["repo delete", "pr close", "release delete"],
+  },
+  {
+    id: "tests-jump",
+    kind: "tests-jump",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["tests", "jump"],
+    what: "bkit tests jump",
+  },
+];
 
 /** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
 function programName(word) {
@@ -1970,12 +2102,13 @@ function programName(word) {
 
 /** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
 function isTestsJump(words) {
-  return words.some(
-    (w, i) =>
-      (programName(w) === "bkit" || /^cli\.[jt]s$/.test(programName(w))) &&
-      words[i + 1] === "tests" &&
-      words[i + 2] === "jump",
-  );
+  const rule = SHELL_ASK_TABLE.find((r) => r.kind === "tests-jump");
+  if (!rule) return false;
+  return words.some((w, i) => {
+    const base = programName(w);
+    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
+    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
+  });
 }
 
 /** Whether any parsed command runs `bkit tests jump`. */
@@ -1983,19 +2116,59 @@ function testsJump(cmds) {
   return cmds.some((c) => isTestsJump(c.words));
 }
 
-/** Ask tier, non-git: what makes one parsed command destructive or privileged, else null. */
-function shellAskRule(c) {
-  for (const priv of ["sudo", "doas"]) {
-    if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+/** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
+function gitAskRule(g) {
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "git-no-verify") {
+      if (
+        g.long.has(rule.longFlag) ||
+        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
+      ) {
+        return rule.what;
+      }
+      continue;
+    }
+    if (rule.sub !== g.sub) continue;
+    if (rule.kind === "git-sub") {
+      return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
+    }
+    if (rule.kind === "git-clean") {
+      return g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong) ? null : rule.what;
+    }
+    if (rule.kind === "git-tree") {
+      if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return null;
+      if (rule.stagedLong) {
+        const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
+        const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
+        return !staged || worktree ? rule.what : null;
+      }
+      return rule.what;
+    }
+    if (rule.kind === "git-rebase") {
+      return g.short.has(rule.shortFlag) || g.long.has(rule.longFlag) ? rule.what : null;
+    }
   }
+  return null;
+}
+
+/** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
+function shellAskRule(c) {
   const ops = operands(c.words.slice(1));
-  if (c.program === "brew" && ops[0] === "install") return "brew install";
-  if (["pnpm", "npm", "bun"].includes(c.program) && ops[0] === "publish") return "package publish";
-  if (c.program === "gh") {
-    const sub = `${ops[0] || ""} ${ops[1] || ""}`;
-    if (sub === "repo delete" || sub === "pr close" || sub === "release delete") return `gh ${sub}`;
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "priv") {
+      for (const priv of rule.programs) {
+        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+      }
+    } else if (rule.kind === "program-ops") {
+      if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
+    } else if (rule.kind === "gh-ops" && c.program === rule.program) {
+      const sub = `${ops[0] || ""} ${ops[1] || ""}`;
+      if (rule.subcommands.includes(sub)) return `${rule.program} ${sub}`;
+    } else if (rule.kind === "tests-jump" && isTestsJump(c.words)) {
+      return rule.what;
+    }
   }
-  return isTestsJump(c.words) ? "bkit tests jump" : null;
+  return null;
 }
 
 /** What makes one of the parsed commands ask-tier, else null. */
diff --git a/.claude/settings.json b/.claude/settings.json
index a6e0b983e..4556dc527 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -180,21 +180,6 @@
       "mcp__claude_ai_serena__*"
     ],
     "deny": [
-      "Bash(rm -rf /*)",
-      "Bash(rm -rf ~/*)",
-      "Bash(rm -rf $HOME/*)",
-      "Bash(rm -rf ~)",
-      "Bash(rm -rf $HOME)",
-      "Bash(rm -rf ${HOME})",
-      "Bash(rm -rf ${HOME}/*)",
-      "Bash(rm -fr /*)",
-      "Bash(rm -fr ~)",
-      "Bash(rm -fr ~/*)",
-      "Bash(rm -fr $HOME)",
-      "Bash(rm -fr $HOME/*)",
-      "Bash(rm -fr ${HOME})",
-      "Bash(rm -fr ${HOME}/*)",
-      "Bash(chmod -R 777 /:*)",
       "Bash(git push --force)",
       "Bash(git push --force *)",
       "Bash(git push -f)",
@@ -222,56 +207,65 @@
       "Bash(git -* push* -4f*)",
       "Bash(git push* -6f*)",
       "Bash(git -* push* -6f*)",
+      "Bash(rm -rf /*)",
+      "Bash(rm -rf ~*)",
+      "Bash(rm -rf $HOME*)",
+      "Bash(rm -rf ${HOME}*)",
+      "Bash(rm -fr /*)",
+      "Bash(rm -fr ~*)",
+      "Bash(rm -fr $HOME*)",
+      "Bash(rm -fr ${HOME}*)",
+      "Bash(chmod -R 777 /:*)",
       "Read(./**/*.pem)",
       "Read(./**/*.p12)",
       "Read(./**/id_rsa)"
     ],
     "ask": [
-      "Bash(sudo:*)",
-      "Bash(doas:*)",
-      "Bash(brew install:*)",
-      "Bash(pnpm publish:*)",
-      "Bash(npm publish:*)",
-      "Bash(bun publish:*)",
+      "Bash(git * --no-verify)",
+      "Bash(git * --no-verify *)",
+      "Bash(git commit -n*)",
+      "Bash(git commit * -n)",
+      "Bash(git commit * -n *)",
       "Bash(git reset:*)",
       "Bash(git reset *)",
       "Bash(git -* reset)",
       "Bash(git -* reset *)",
+      "Bash(git reset --hard:*)",
+      "Bash(git reset *--hard*)",
+      "Bash(git -* reset *--hard*)",
+      "Bash(git clean -fd:*)",
+      "Bash(git clean -fdx:*)",
+      "Bash(git clean -*f*)",
+      "Bash(git checkout -- .:*)",
+      "Bash(git checkout *.)",
+      "Bash(git checkout * . *)",
+      "Bash(git restore .:*)",
+      "Bash(git restore *.)",
+      "Bash(git restore * . *)",
       "Bash(git stash:*)",
       "Bash(git stash *)",
       "Bash(git -* stash)",
       "Bash(git -* stash *)",
+      "Bash(git stash drop:*)",
+      "Bash(git stash clear:*)",
       "Bash(git push:*)",
       "Bash(git push *)",
       "Bash(git -* push)",
       "Bash(git -* push *)",
-      "Bash(git reset --hard:*)",
-      "Bash(git clean -fd:*)",
-      "Bash(git clean -fdx:*)",
-      "Bash(git filter-branch:*)",
-      "Bash(git checkout -- .:*)",
-      "Bash(git restore .:*)",
-      "Bash(git stash drop:*)",
-      "Bash(git stash clear:*)",
       "Bash(git rebase -i:*)",
-      "Bash(gh repo delete:*)",
-      "Bash(gh pr close:*)",
-      "Bash(gh release delete:*)",
-      "Bash(git reset *--hard*)",
-      "Bash(git -* reset *--hard*)",
-      "Bash(git clean -*f*)",
-      "Bash(git checkout *.)",
-      "Bash(git checkout * . *)",
-      "Bash(git restore *.)",
-      "Bash(git restore * . *)",
       "Bash(git rebase * -i)",
       "Bash(git rebase * -i *)",
       "Bash(git rebase *--interactive*)",
-      "Bash(git * --no-verify)",
-      "Bash(git * --no-verify *)",
-      "Bash(git commit -n*)",
-      "Bash(git commit * -n)",
-      "Bash(git commit * -n *)",
+      "Bash(git filter-branch:*)",
+      "Bash(sudo:*)",
+      "Bash(doas:*)",
+      "Bash(brew install:*)",
+      "Bash(pnpm publish:*)",
+      "Bash(npm publish:*)",
+      "Bash(bun publish:*)",
+      "Bash(gh repo delete:*)",
+      "Bash(gh pr close:*)",
+      "Bash(gh release delete:*)",
       "Bash(*bkit*tests jump*)",
       "Bash(*cli.js tests jump*)",
       "Bash(*cli.ts tests jump*)",
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 991efdc07..39cba3f33 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -1756,7 +1756,7 @@ function curlWgetHostAllowed(cmds, dirs) {
 }
 
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
-// source). Reads the parsed commands `shellCommands` (`guardrails-shell.js`) returns, and
+// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
 //
 // git commands are classified by their parsed words — subcommand, flag set (any order,
@@ -1764,6 +1764,51 @@ function curlWgetHostAllowed(cmds, dirs) {
 // prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
 // `git reset --hard` and `git push --force`.
 
+/**
+ * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+function shellDenyTable() {
+  return [
+    {
+      id: "force-push",
+      kind: "git",
+      sub: "push",
+      longFlags: ["--force"],
+      shortFlags: ["f"],
+      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
+      refspecPrefix: "+",
+      leaseFlag: "--force-with-lease",
+      what: "git force-push",
+      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+    },
+    {
+      id: "root-delete",
+      kind: "rm-root",
+      program: "rm",
+      shortAll: [["r", "R"], ["f"]],
+      longAll: [["--recursive"], ["--force"]],
+      flagClusters: ["-rf", "-fr"],
+      rootGlobs: ["/*", "~*", "$HOME*", "${HOME}*"],
+      what: "recursive delete of a filesystem root",
+      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+    },
+    {
+      id: "root-chmod",
+      kind: "chmod-root",
+      program: "chmod",
+      shortFlags: ["R"],
+      longFlags: ["--recursive"],
+      sampleMode: "777",
+      rootPath: "/",
+      what: "world-writable chmod -R on the filesystem root",
+      fix: "NEVER make the filesystem root world-writable.",
+    },
+  ];
+}
+
+const SHELL_DENY_TABLE = shellDenyTable();
+
 /** git global options that take the next word as their value (`git -C dir push`). */
 const GIT_GLOBAL_VALUE_OPTS = new Set([
   "-C",
@@ -1846,15 +1891,18 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words force-push with git, else null. */
+/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
-  if (!g || g.sub !== "push") return null;
-  if (g.long.has("--force") || g.short.has("f") || g.args.some((a) => a.startsWith("+"))) {
-    return {
-      what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
-    };
+  if (!g) return null;
+  for (const rule of SHELL_DENY_TABLE) {
+    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
+    const hasLong = rule.longFlags.some((f) => g.long.has(f));
+    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
+    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
+    if (hasLong || hasShort || hasRefspec) {
+      return { what: rule.what, fix: rule.fix };
+    }
   }
   return null;
 }
@@ -1887,82 +1935,166 @@ function optionsAndOperands(words) {
 }
 
 /**
- * Deny tier — matches Claude's settings.json deny rows and OpenCode's bash deny map.
- * `cmds` are the parsed commands (`shellCommands`). `{ what, fix }` for a blocked
- * command, else null.
+ * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
+ * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
+ * `{ what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
-    const { short, long, operands } = optionsAndOperands(c.words);
-    // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
-    // itself. A path below them (~/projects/x) is not matched.
-    if (
-      c.program === "rm" &&
-      (short.has("r") || short.has("R") || long.has("--recursive")) &&
-      (short.has("f") || long.has("--force")) &&
-      operands.some((o) => ROOT_OPERAND.test(o))
-    ) {
-      return {
-        what: "recursive delete of a filesystem root",
-        fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
-      };
-    }
-    if (
-      c.program === "chmod" &&
-      (short.has("R") || long.has("--recursive")) &&
-      worldWritable(operands[0] || "") &&
-      operands.slice(1).some((o) => SYSTEM_ROOT.test(o))
-    ) {
-      return {
-        what: "world-writable chmod -R on the filesystem root",
-        fix: "NEVER make the filesystem root world-writable.",
-      };
+    const { short, long, operands: ops } = optionsAndOperands(c.words);
+    for (const rule of SHELL_DENY_TABLE) {
+      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
+      // itself. A path below them (~/projects/x) is not matched.
+      if (
+        rule.kind === "rm-root" &&
+        c.program === rule.program &&
+        rule.shortAll.every(
+          (group, idx) =>
+            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
+        ) &&
+        ops.some((o) => ROOT_OPERAND.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
+      if (
+        rule.kind === "chmod-root" &&
+        c.program === rule.program &&
+        (rule.shortFlags.some((ch) => short.has(ch)) ||
+          rule.longFlags.some((lf) => long.has(lf))) &&
+        worldWritable(ops[0] || "") &&
+        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
     }
   }
   return null;
 }
 
-// --- Shell tiers: identical in the Cursor, Codex and Google Antigravity guardrails hooks
-// (bkit renders them from one source). Each host maps a tier to its own output shape and
-// wording. Needs `shellCommands` and `usesFetch` from `guardrails-shell.js`, and
-// `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
+// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
+// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
+// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// `guardrails-shell.js`), and `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 
-/** What makes a parsed git invocation ask-tier, else null. */
-function gitAskRule(g) {
-  if (g.long.has("--no-verify") || (g.sub === "commit" && g.short.has("n"))) {
-    return "--no-verify (skips git hooks)";
-  }
-  switch (g.sub) {
-    case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : "git reset";
-    case "clean":
-      return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
-    case "checkout":
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) ? "git checkout of the whole tree" : null;
-    case "restore": {
-      const staged = g.long.has("--staged") || g.short.has("S");
-      const worktree = g.long.has("--worktree") || g.short.has("W");
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) && (!staged || worktree)
-        ? "git restore of the whole tree"
-        : null;
-    }
-    case "stash":
-      return "git stash";
-    case "push":
-      return "git push";
-    case "rebase":
-      return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
-    case "filter-branch":
-      return "git filter-branch";
-    default:
-      return null;
-  }
-}
+/**
+ * Declarative ask-tier rule table shared by runtime `askRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+const SHELL_ASK_TABLE = [
+  {
+    id: "no-verify",
+    kind: "git-no-verify",
+    longFlag: "--no-verify",
+    commitSub: "commit",
+    commitShortFlag: "n",
+    what: "--no-verify (skips git hooks)",
+  },
+  {
+    id: "git-reset",
+    kind: "git-sub",
+    sub: "reset",
+    globalOpts: true,
+    hardFlag: "--hard",
+    what: "git reset",
+    hardWhat: "git reset --hard",
+  },
+  {
+    id: "git-clean",
+    kind: "git-clean",
+    sub: "clean",
+    forceShort: "f",
+    dryRunShort: "n",
+    dryRunLong: "--dry-run",
+    commonClusters: ["-fd", "-fdx"],
+    what: "git clean",
+  },
+  {
+    id: "git-checkout-tree",
+    kind: "git-tree",
+    sub: "checkout",
+    canonical: "-- .",
+    what: "git checkout of the whole tree",
+  },
+  {
+    id: "git-restore-tree",
+    kind: "git-tree",
+    sub: "restore",
+    canonical: ".",
+    stagedLong: "--staged",
+    stagedShort: "S",
+    worktreeLong: "--worktree",
+    worktreeShort: "W",
+    what: "git restore of the whole tree",
+  },
+  {
+    id: "git-stash",
+    kind: "git-sub",
+    sub: "stash",
+    globalOpts: true,
+    subcommands: ["drop", "clear"],
+    what: "git stash",
+  },
+  {
+    id: "git-push",
+    kind: "git-sub",
+    sub: "push",
+    globalOpts: true,
+    what: "git push",
+  },
+  {
+    id: "git-rebase-interactive",
+    kind: "git-rebase",
+    sub: "rebase",
+    shortFlag: "i",
+    longFlag: "--interactive",
+    what: "git rebase -i",
+  },
+  {
+    id: "git-filter-branch",
+    kind: "git-sub",
+    sub: "filter-branch",
+    colonOnly: true,
+    what: "git filter-branch",
+  },
+  {
+    id: "privileged",
+    kind: "priv",
+    programs: ["sudo", "doas"],
+  },
+  {
+    id: "brew-install",
+    kind: "program-ops",
+    programs: ["brew"],
+    operand: "install",
+    what: "brew install",
+  },
+  {
+    id: "package-publish",
+    kind: "program-ops",
+    programs: ["pnpm", "npm", "bun"],
+    operand: "publish",
+    what: "package publish",
+  },
+  {
+    id: "gh-destructive",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["repo delete", "pr close", "release delete"],
+  },
+  {
+    id: "tests-jump",
+    kind: "tests-jump",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["tests", "jump"],
+    what: "bkit tests jump",
+  },
+];
 
 /** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
 function programName(word) {
@@ -1971,12 +2103,13 @@ function programName(word) {
 
 /** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
 function isTestsJump(words) {
-  return words.some(
-    (w, i) =>
-      (programName(w) === "bkit" || /^cli\.[jt]s$/.test(programName(w))) &&
-      words[i + 1] === "tests" &&
-      words[i + 2] === "jump",
-  );
+  const rule = SHELL_ASK_TABLE.find((r) => r.kind === "tests-jump");
+  if (!rule) return false;
+  return words.some((w, i) => {
+    const base = programName(w);
+    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
+    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
+  });
 }
 
 /** Whether any parsed command runs `bkit tests jump`. */
@@ -1984,19 +2117,59 @@ function testsJump(cmds) {
   return cmds.some((c) => isTestsJump(c.words));
 }
 
-/** Ask tier, non-git: what makes one parsed command destructive or privileged, else null. */
-function shellAskRule(c) {
-  for (const priv of ["sudo", "doas"]) {
-    if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+/** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
+function gitAskRule(g) {
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "git-no-verify") {
+      if (
+        g.long.has(rule.longFlag) ||
+        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
+      ) {
+        return rule.what;
+      }
+      continue;
+    }
+    if (rule.sub !== g.sub) continue;
+    if (rule.kind === "git-sub") {
+      return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
+    }
+    if (rule.kind === "git-clean") {
+      return g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong) ? null : rule.what;
+    }
+    if (rule.kind === "git-tree") {
+      if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return null;
+      if (rule.stagedLong) {
+        const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
+        const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
+        return !staged || worktree ? rule.what : null;
+      }
+      return rule.what;
+    }
+    if (rule.kind === "git-rebase") {
+      return g.short.has(rule.shortFlag) || g.long.has(rule.longFlag) ? rule.what : null;
+    }
   }
+  return null;
+}
+
+/** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
+function shellAskRule(c) {
   const ops = operands(c.words.slice(1));
-  if (c.program === "brew" && ops[0] === "install") return "brew install";
-  if (["pnpm", "npm", "bun"].includes(c.program) && ops[0] === "publish") return "package publish";
-  if (c.program === "gh") {
-    const sub = `${ops[0] || ""} ${ops[1] || ""}`;
-    if (sub === "repo delete" || sub === "pr close" || sub === "release delete") return `gh ${sub}`;
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "priv") {
+      for (const priv of rule.programs) {
+        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+      }
+    } else if (rule.kind === "program-ops") {
+      if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
+    } else if (rule.kind === "gh-ops" && c.program === rule.program) {
+      const sub = `${ops[0] || ""} ${ops[1] || ""}`;
+      if (rule.subcommands.includes(sub)) return `${rule.program} ${sub}`;
+    } else if (rule.kind === "tests-jump" && isTestsJump(c.words)) {
+      return rule.what;
+    }
   }
-  return isTestsJump(c.words) ? "bkit tests jump" : null;
+  return null;
 }
 
 /** What makes one of the parsed commands ask-tier, else null. */
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 794309fe1..15d7e5fe4 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -1746,7 +1746,7 @@ function curlWgetHostAllowed(cmds, dirs) {
 }
 
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
-// source). Reads the parsed commands `shellCommands` (`guardrails-shell.js`) returns, and
+// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
 //
 // git commands are classified by their parsed words — subcommand, flag set (any order,
@@ -1754,6 +1754,51 @@ function curlWgetHostAllowed(cmds, dirs) {
 // prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
 // `git reset --hard` and `git push --force`.
 
+/**
+ * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+function shellDenyTable() {
+  return [
+    {
+      id: "force-push",
+      kind: "git",
+      sub: "push",
+      longFlags: ["--force"],
+      shortFlags: ["f"],
+      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
+      refspecPrefix: "+",
+      leaseFlag: "--force-with-lease",
+      what: "git force-push",
+      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+    },
+    {
+      id: "root-delete",
+      kind: "rm-root",
+      program: "rm",
+      shortAll: [["r", "R"], ["f"]],
+      longAll: [["--recursive"], ["--force"]],
+      flagClusters: ["-rf", "-fr"],
+      rootGlobs: ["/*", "~*", "$HOME*", "${HOME}*"],
+      what: "recursive delete of a filesystem root",
+      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+    },
+    {
+      id: "root-chmod",
+      kind: "chmod-root",
+      program: "chmod",
+      shortFlags: ["R"],
+      longFlags: ["--recursive"],
+      sampleMode: "777",
+      rootPath: "/",
+      what: "world-writable chmod -R on the filesystem root",
+      fix: "NEVER make the filesystem root world-writable.",
+    },
+  ];
+}
+
+const SHELL_DENY_TABLE = shellDenyTable();
+
 /** git global options that take the next word as their value (`git -C dir push`). */
 const GIT_GLOBAL_VALUE_OPTS = new Set([
   "-C",
@@ -1836,15 +1881,18 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words force-push with git, else null. */
+/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
-  if (!g || g.sub !== "push") return null;
-  if (g.long.has("--force") || g.short.has("f") || g.args.some((a) => a.startsWith("+"))) {
-    return {
-      what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
-    };
+  if (!g) return null;
+  for (const rule of SHELL_DENY_TABLE) {
+    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
+    const hasLong = rule.longFlags.some((f) => g.long.has(f));
+    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
+    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
+    if (hasLong || hasShort || hasRefspec) {
+      return { what: rule.what, fix: rule.fix };
+    }
   }
   return null;
 }
@@ -1877,82 +1925,166 @@ function optionsAndOperands(words) {
 }
 
 /**
- * Deny tier — matches Claude's settings.json deny rows and OpenCode's bash deny map.
- * `cmds` are the parsed commands (`shellCommands`). `{ what, fix }` for a blocked
- * command, else null.
+ * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
+ * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
+ * `{ what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
-    const { short, long, operands } = optionsAndOperands(c.words);
-    // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
-    // itself. A path below them (~/projects/x) is not matched.
-    if (
-      c.program === "rm" &&
-      (short.has("r") || short.has("R") || long.has("--recursive")) &&
-      (short.has("f") || long.has("--force")) &&
-      operands.some((o) => ROOT_OPERAND.test(o))
-    ) {
-      return {
-        what: "recursive delete of a filesystem root",
-        fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
-      };
-    }
-    if (
-      c.program === "chmod" &&
-      (short.has("R") || long.has("--recursive")) &&
-      worldWritable(operands[0] || "") &&
-      operands.slice(1).some((o) => SYSTEM_ROOT.test(o))
-    ) {
-      return {
-        what: "world-writable chmod -R on the filesystem root",
-        fix: "NEVER make the filesystem root world-writable.",
-      };
+    const { short, long, operands: ops } = optionsAndOperands(c.words);
+    for (const rule of SHELL_DENY_TABLE) {
+      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
+      // itself. A path below them (~/projects/x) is not matched.
+      if (
+        rule.kind === "rm-root" &&
+        c.program === rule.program &&
+        rule.shortAll.every(
+          (group, idx) =>
+            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
+        ) &&
+        ops.some((o) => ROOT_OPERAND.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
+      if (
+        rule.kind === "chmod-root" &&
+        c.program === rule.program &&
+        (rule.shortFlags.some((ch) => short.has(ch)) ||
+          rule.longFlags.some((lf) => long.has(lf))) &&
+        worldWritable(ops[0] || "") &&
+        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
     }
   }
   return null;
 }
 
-// --- Shell tiers: identical in the Cursor, Codex and Google Antigravity guardrails hooks
-// (bkit renders them from one source). Each host maps a tier to its own output shape and
-// wording. Needs `shellCommands` and `usesFetch` from `guardrails-shell.js`, and
-// `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
+// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
+// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
+// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// `guardrails-shell.js`), and `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 
-/** What makes a parsed git invocation ask-tier, else null. */
-function gitAskRule(g) {
-  if (g.long.has("--no-verify") || (g.sub === "commit" && g.short.has("n"))) {
-    return "--no-verify (skips git hooks)";
-  }
-  switch (g.sub) {
-    case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : "git reset";
-    case "clean":
-      return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
-    case "checkout":
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) ? "git checkout of the whole tree" : null;
-    case "restore": {
-      const staged = g.long.has("--staged") || g.short.has("S");
-      const worktree = g.long.has("--worktree") || g.short.has("W");
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) && (!staged || worktree)
-        ? "git restore of the whole tree"
-        : null;
-    }
-    case "stash":
-      return "git stash";
-    case "push":
-      return "git push";
-    case "rebase":
-      return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
-    case "filter-branch":
-      return "git filter-branch";
-    default:
-      return null;
-  }
-}
+/**
+ * Declarative ask-tier rule table shared by runtime `askRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+const SHELL_ASK_TABLE = [
+  {
+    id: "no-verify",
+    kind: "git-no-verify",
+    longFlag: "--no-verify",
+    commitSub: "commit",
+    commitShortFlag: "n",
+    what: "--no-verify (skips git hooks)",
+  },
+  {
+    id: "git-reset",
+    kind: "git-sub",
+    sub: "reset",
+    globalOpts: true,
+    hardFlag: "--hard",
+    what: "git reset",
+    hardWhat: "git reset --hard",
+  },
+  {
+    id: "git-clean",
+    kind: "git-clean",
+    sub: "clean",
+    forceShort: "f",
+    dryRunShort: "n",
+    dryRunLong: "--dry-run",
+    commonClusters: ["-fd", "-fdx"],
+    what: "git clean",
+  },
+  {
+    id: "git-checkout-tree",
+    kind: "git-tree",
+    sub: "checkout",
+    canonical: "-- .",
+    what: "git checkout of the whole tree",
+  },
+  {
+    id: "git-restore-tree",
+    kind: "git-tree",
+    sub: "restore",
+    canonical: ".",
+    stagedLong: "--staged",
+    stagedShort: "S",
+    worktreeLong: "--worktree",
+    worktreeShort: "W",
+    what: "git restore of the whole tree",
+  },
+  {
+    id: "git-stash",
+    kind: "git-sub",
+    sub: "stash",
+    globalOpts: true,
+    subcommands: ["drop", "clear"],
+    what: "git stash",
+  },
+  {
+    id: "git-push",
+    kind: "git-sub",
+    sub: "push",
+    globalOpts: true,
+    what: "git push",
+  },
+  {
+    id: "git-rebase-interactive",
+    kind: "git-rebase",
+    sub: "rebase",
+    shortFlag: "i",
+    longFlag: "--interactive",
+    what: "git rebase -i",
+  },
+  {
+    id: "git-filter-branch",
+    kind: "git-sub",
+    sub: "filter-branch",
+    colonOnly: true,
+    what: "git filter-branch",
+  },
+  {
+    id: "privileged",
+    kind: "priv",
+    programs: ["sudo", "doas"],
+  },
+  {
+    id: "brew-install",
+    kind: "program-ops",
+    programs: ["brew"],
+    operand: "install",
+    what: "brew install",
+  },
+  {
+    id: "package-publish",
+    kind: "program-ops",
+    programs: ["pnpm", "npm", "bun"],
+    operand: "publish",
+    what: "package publish",
+  },
+  {
+    id: "gh-destructive",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["repo delete", "pr close", "release delete"],
+  },
+  {
+    id: "tests-jump",
+    kind: "tests-jump",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["tests", "jump"],
+    what: "bkit tests jump",
+  },
+];
 
 /** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
 function programName(word) {
@@ -1961,12 +2093,13 @@ function programName(word) {
 
 /** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
 function isTestsJump(words) {
-  return words.some(
-    (w, i) =>
-      (programName(w) === "bkit" || /^cli\.[jt]s$/.test(programName(w))) &&
-      words[i + 1] === "tests" &&
-      words[i + 2] === "jump",
-  );
+  const rule = SHELL_ASK_TABLE.find((r) => r.kind === "tests-jump");
+  if (!rule) return false;
+  return words.some((w, i) => {
+    const base = programName(w);
+    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
+    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
+  });
 }
 
 /** Whether any parsed command runs `bkit tests jump`. */
@@ -1974,19 +2107,59 @@ function testsJump(cmds) {
   return cmds.some((c) => isTestsJump(c.words));
 }
 
-/** Ask tier, non-git: what makes one parsed command destructive or privileged, else null. */
-function shellAskRule(c) {
-  for (const priv of ["sudo", "doas"]) {
-    if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+/** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
+function gitAskRule(g) {
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "git-no-verify") {
+      if (
+        g.long.has(rule.longFlag) ||
+        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
+      ) {
+        return rule.what;
+      }
+      continue;
+    }
+    if (rule.sub !== g.sub) continue;
+    if (rule.kind === "git-sub") {
+      return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
+    }
+    if (rule.kind === "git-clean") {
+      return g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong) ? null : rule.what;
+    }
+    if (rule.kind === "git-tree") {
+      if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return null;
+      if (rule.stagedLong) {
+        const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
+        const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
+        return !staged || worktree ? rule.what : null;
+      }
+      return rule.what;
+    }
+    if (rule.kind === "git-rebase") {
+      return g.short.has(rule.shortFlag) || g.long.has(rule.longFlag) ? rule.what : null;
+    }
   }
+  return null;
+}
+
+/** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
+function shellAskRule(c) {
   const ops = operands(c.words.slice(1));
-  if (c.program === "brew" && ops[0] === "install") return "brew install";
-  if (["pnpm", "npm", "bun"].includes(c.program) && ops[0] === "publish") return "package publish";
-  if (c.program === "gh") {
-    const sub = `${ops[0] || ""} ${ops[1] || ""}`;
-    if (sub === "repo delete" || sub === "pr close" || sub === "release delete") return `gh ${sub}`;
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "priv") {
+      for (const priv of rule.programs) {
+        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+      }
+    } else if (rule.kind === "program-ops") {
+      if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
+    } else if (rule.kind === "gh-ops" && c.program === rule.program) {
+      const sub = `${ops[0] || ""} ${ops[1] || ""}`;
+      if (rule.subcommands.includes(sub)) return `${rule.program} ${sub}`;
+    } else if (rule.kind === "tests-jump" && isTestsJump(c.words)) {
+      return rule.what;
+    }
   }
-  return isTestsJump(c.words) ? "bkit tests jump" : null;
+  return null;
 }
 
 /** What makes one of the parsed commands ask-tier, else null. */
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 21b483b58..0c6de7cf4 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -101,74 +101,65 @@
     },
     "bash": {
       "*": "allow",
-      "sudo *": "ask",
-      "doas *": "ask",
-      "brew install*": "ask",
-      "pnpm publish*": "ask",
-      "npm publish*": "ask",
-      "bun publish*": "ask",
       "curl *": "ask",
       "wget *": "ask",
+      "git * --no-verify": "ask",
+      "git * --no-verify *": "ask",
+      "git commit -n*": "ask",
+      "git commit * -n": "ask",
+      "git commit * -n *": "ask",
       "git reset*": "ask",
       "git -* reset*": "ask",
-      "git stash*": "ask",
-      "git -* stash*": "ask",
-      "git push*": "ask",
-      "git -* push*": "ask",
       "git reset --hard*": "ask",
-      "git clean -fd*": "ask",
-      "git clean -fdx*": "ask",
-      "git filter-branch*": "ask",
-      "git checkout -- .*": "ask",
-      "git restore .*": "ask",
-      "git stash drop*": "ask",
-      "git stash clear*": "ask",
-      "git rebase -i*": "ask",
-      "gh repo delete*": "ask",
-      "gh pr close*": "ask",
-      "gh release delete*": "ask",
       "git reset *--hard*": "ask",
       "git -* reset *--hard*": "ask",
+      "git clean -fd*": "ask",
+      "git clean -fdx*": "ask",
       "git clean -*f*": "ask",
+      "git checkout -- .*": "ask",
       "git checkout *.": "ask",
       "git checkout * . *": "ask",
+      "git restore .*": "ask",
       "git restore *.": "ask",
       "git restore * . *": "ask",
+      "git stash*": "ask",
+      "git -* stash*": "ask",
+      "git stash drop*": "ask",
+      "git stash clear*": "ask",
+      "git push*": "ask",
+      "git -* push*": "ask",
+      "git rebase -i*": "ask",
       "git rebase * -i": "ask",
       "git rebase * -i *": "ask",
       "git rebase *--interactive*": "ask",
-      "chmod -R 777 /*": "deny",
-      "rm -rf /*": "deny",
-      "rm -rf ~/*": "deny",
-      "rm -rf $HOME/*": "deny",
-      "rm -rf ~": "deny",
-      "rm -rf $HOME": "deny",
-      "rm -rf ${HOME}": "deny",
-      "rm -rf ${HOME}/*": "deny",
-      "rm -fr /*": "deny",
-      "rm -fr ~": "deny",
-      "rm -fr ~/*": "deny",
-      "rm -fr $HOME": "deny",
-      "rm -fr $HOME/*": "deny",
-      "rm -fr ${HOME}": "deny",
-      "rm -fr ${HOME}/*": "deny",
+      "git filter-branch*": "ask",
+      "sudo *": "ask",
+      "doas *": "ask",
+      "brew install*": "ask",
+      "pnpm publish*": "ask",
+      "npm publish*": "ask",
+      "bun publish*": "ask",
+      "gh repo delete*": "ask",
+      "gh pr close*": "ask",
+      "gh release delete*": "ask",
+      "*bkit*tests jump*": "ask",
+      "*cli.js tests jump*": "ask",
+      "*cli.ts tests jump*": "ask",
       "git push --force*": "deny",
+      "git push *--force*": "deny",
       "git push -f*": "deny",
       "git push --force-with-lease*": "ask",
-      "git * --no-verify": "ask",
-      "git * --no-verify *": "ask",
-      "git commit -n*": "ask",
-      "git commit * -n": "ask",
-      "git commit * -n *": "ask",
+      "git push * --force-with-lease*": "ask",
+      "git push --force": "deny",
       "git push --force *": "deny",
-      "git push -f *": "deny",
       "git push * --force": "deny",
       "git push * --force *": "deny",
-      "git push * -f*": "deny",
-      "git push * +*": "deny",
       "git -* push* --force": "deny",
       "git -* push* --force *": "deny",
+      "git push -f *": "deny",
+      "git push * -f*": "deny",
       "git -* push* -f*": "deny",
+      "git push * +*": "deny",
       "git -* push* +*": "deny",
       "git push* -uf*": "deny",
       "git -* push* -uf*": "deny",
@@ -184,9 +175,15 @@
       "git -* push* -4f*": "deny",
       "git push* -6f*": "deny",
       "git -* push* -6f*": "deny",
-      "*bkit*tests jump*": "ask",
-      "*cli.js tests jump*": "ask",
-      "*cli.ts tests jump*": "ask"
+      "rm -rf /*": "deny",
+      "rm -rf ~*": "deny",
+      "rm -rf $HOME*": "deny",
+      "rm -rf ${HOME}*": "deny",
+      "rm -fr /*": "deny",
+      "rm -fr ~*": "deny",
+      "rm -fr $HOME*": "deny",
+      "rm -fr ${HOME}*": "deny",
+      "chmod -R 777 /*": "deny"
     },
     "github_*": "allow",
     "serena_*": "allow"
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index bb7d8df38..9ce77227e 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -1,24 +1,20 @@
-// bkit-guardrails.js — bkit shell deny tier for opencode.
+// bkit-guardrails.js — bkit shell deny, ask and secret gates for opencode.
 //
-// Fires before every terminal command (`shell` in v2, `bash` before v2) and refuses the
-// commands the other hosts' guardrails hooks refuse: a git force push, `rm -rf` of a
-// filesystem root, `chmod -R 777 /`. The command is read by the same quote-aware parser
-// as every other host (bkit's `core/hooks/guardrails-shell.js` and `guardrails-deny.js`),
-// so a wrapper (`env -u FOO`, `timeout 30`, `nice -n 5`) does not hide the program, and a
-// quoted sentence that only names a dangerous command is not refused.
-//
-// SCOPE — the deny tier only. The ask, secret and fetch tiers stay with opencode's own
-// `permission.bash` map in `.opencode/opencode.json`.
+// Fires before every terminal command (`shell` in v2, `bash` before v2) and evaluates
+// `deny`, `ask` and `secret` tiers through `classifyShell` using the shared quote-aware
+// parser (`shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`).
+// Deny-tier commands throw every time; ask-tier and secret-read commands hold once per
+// `(sessionID, workdir, command)` with the retry line so wrapped destructive or secret
+// commands stop on the first call and allow an intentional retry.
 //
 // CONTRACT — do not regress:
 //   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
 //     throw = block); the thrown message is the reason the model reads.
-//   - FAIL OPEN: every other error is swallowed and the command runs.
+//   - FAIL OPEN: every other runtime error is swallowed and the command runs.
 //
 // OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
-// every `bkit install` / `bkit upgrade`. It is a pure decision engine only — no client
-// calls, no throw — so it composes with your own checks in the exported plugin that
-// follows the managed block.
+// every `bkit install` / `bkit upgrade`. It is a decision engine with no client calls
+// or throws, so it composes with your own checks in the exported plugin below.
 
 // bkit:start
 
@@ -841,7 +837,7 @@ function shellCommands(text, st = newEvidence()) {
 }
 
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
-// source). Reads the parsed commands `shellCommands` (`guardrails-shell.js`) returns, and
+// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
 //
 // git commands are classified by their parsed words — subcommand, flag set (any order,
@@ -849,6 +845,51 @@ function shellCommands(text, st = newEvidence()) {
 // prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
 // `git reset --hard` and `git push --force`.
 
+/**
+ * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+function shellDenyTable() {
+  return [
+    {
+      id: "force-push",
+      kind: "git",
+      sub: "push",
+      longFlags: ["--force"],
+      shortFlags: ["f"],
+      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
+      refspecPrefix: "+",
+      leaseFlag: "--force-with-lease",
+      what: "git force-push",
+      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+    },
+    {
+      id: "root-delete",
+      kind: "rm-root",
+      program: "rm",
+      shortAll: [["r", "R"], ["f"]],
+      longAll: [["--recursive"], ["--force"]],
+      flagClusters: ["-rf", "-fr"],
+      rootGlobs: ["/*", "~*", "$HOME*", "${HOME}*"],
+      what: "recursive delete of a filesystem root",
+      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+    },
+    {
+      id: "root-chmod",
+      kind: "chmod-root",
+      program: "chmod",
+      shortFlags: ["R"],
+      longFlags: ["--recursive"],
+      sampleMode: "777",
+      rootPath: "/",
+      what: "world-writable chmod -R on the filesystem root",
+      fix: "NEVER make the filesystem root world-writable.",
+    },
+  ];
+}
+
+const SHELL_DENY_TABLE = shellDenyTable();
+
 /** git global options that take the next word as their value (`git -C dir push`). */
 const GIT_GLOBAL_VALUE_OPTS = new Set([
   "-C",
@@ -931,15 +972,18 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words force-push with git, else null. */
+/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
-  if (!g || g.sub !== "push") return null;
-  if (g.long.has("--force") || g.short.has("f") || g.args.some((a) => a.startsWith("+"))) {
-    return {
-      what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
-    };
+  if (!g) return null;
+  for (const rule of SHELL_DENY_TABLE) {
+    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
+    const hasLong = rule.longFlags.some((f) => g.long.has(f));
+    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
+    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
+    if (hasLong || hasShort || hasRefspec) {
+      return { what: rule.what, fix: rule.fix };
+    }
   }
   return null;
 }
@@ -972,82 +1016,166 @@ function optionsAndOperands(words) {
 }
 
 /**
- * Deny tier — matches Claude's settings.json deny rows and OpenCode's bash deny map.
- * `cmds` are the parsed commands (`shellCommands`). `{ what, fix }` for a blocked
- * command, else null.
+ * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
+ * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
+ * `{ what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
-    const { short, long, operands } = optionsAndOperands(c.words);
-    // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
-    // itself. A path below them (~/projects/x) is not matched.
-    if (
-      c.program === "rm" &&
-      (short.has("r") || short.has("R") || long.has("--recursive")) &&
-      (short.has("f") || long.has("--force")) &&
-      operands.some((o) => ROOT_OPERAND.test(o))
-    ) {
-      return {
-        what: "recursive delete of a filesystem root",
-        fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
-      };
-    }
-    if (
-      c.program === "chmod" &&
-      (short.has("R") || long.has("--recursive")) &&
-      worldWritable(operands[0] || "") &&
-      operands.slice(1).some((o) => SYSTEM_ROOT.test(o))
-    ) {
-      return {
-        what: "world-writable chmod -R on the filesystem root",
-        fix: "NEVER make the filesystem root world-writable.",
-      };
+    const { short, long, operands: ops } = optionsAndOperands(c.words);
+    for (const rule of SHELL_DENY_TABLE) {
+      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
+      // itself. A path below them (~/projects/x) is not matched.
+      if (
+        rule.kind === "rm-root" &&
+        c.program === rule.program &&
+        rule.shortAll.every(
+          (group, idx) =>
+            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
+        ) &&
+        ops.some((o) => ROOT_OPERAND.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
+      if (
+        rule.kind === "chmod-root" &&
+        c.program === rule.program &&
+        (rule.shortFlags.some((ch) => short.has(ch)) ||
+          rule.longFlags.some((lf) => long.has(lf))) &&
+        worldWritable(ops[0] || "") &&
+        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
+      ) {
+        return { what: rule.what, fix: rule.fix };
+      }
     }
   }
   return null;
 }
 
-// --- Shell tiers: identical in the Cursor, Codex and Google Antigravity guardrails hooks
-// (bkit renders them from one source). Each host maps a tier to its own output shape and
-// wording. Needs `shellCommands` and `usesFetch` from `guardrails-shell.js`, and
-// `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
+// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
+// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
+// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// `guardrails-shell.js`), and `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 
-/** What makes a parsed git invocation ask-tier, else null. */
-function gitAskRule(g) {
-  if (g.long.has("--no-verify") || (g.sub === "commit" && g.short.has("n"))) {
-    return "--no-verify (skips git hooks)";
-  }
-  switch (g.sub) {
-    case "reset":
-      return g.long.has("--hard") ? "git reset --hard" : "git reset";
-    case "clean":
-      return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
-    case "checkout":
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) ? "git checkout of the whole tree" : null;
-    case "restore": {
-      const staged = g.long.has("--staged") || g.short.has("S");
-      const worktree = g.long.has("--worktree") || g.short.has("W");
-      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) && (!staged || worktree)
-        ? "git restore of the whole tree"
-        : null;
-    }
-    case "stash":
-      return "git stash";
-    case "push":
-      return "git push";
-    case "rebase":
-      return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
-    case "filter-branch":
-      return "git filter-branch";
-    default:
-      return null;
-  }
-}
+/**
+ * Declarative ask-tier rule table shared by runtime `askRule` and install-time
+ * `.bkit/core/engine/install/shell-permissions.ts`.
+ */
+const SHELL_ASK_TABLE = [
+  {
+    id: "no-verify",
+    kind: "git-no-verify",
+    longFlag: "--no-verify",
+    commitSub: "commit",
+    commitShortFlag: "n",
+    what: "--no-verify (skips git hooks)",
+  },
+  {
+    id: "git-reset",
+    kind: "git-sub",
+    sub: "reset",
+    globalOpts: true,
+    hardFlag: "--hard",
+    what: "git reset",
+    hardWhat: "git reset --hard",
+  },
+  {
+    id: "git-clean",
+    kind: "git-clean",
+    sub: "clean",
+    forceShort: "f",
+    dryRunShort: "n",
+    dryRunLong: "--dry-run",
+    commonClusters: ["-fd", "-fdx"],
+    what: "git clean",
+  },
+  {
+    id: "git-checkout-tree",
+    kind: "git-tree",
+    sub: "checkout",
+    canonical: "-- .",
+    what: "git checkout of the whole tree",
+  },
+  {
+    id: "git-restore-tree",
+    kind: "git-tree",
+    sub: "restore",
+    canonical: ".",
+    stagedLong: "--staged",
+    stagedShort: "S",
+    worktreeLong: "--worktree",
+    worktreeShort: "W",
+    what: "git restore of the whole tree",
+  },
+  {
+    id: "git-stash",
+    kind: "git-sub",
+    sub: "stash",
+    globalOpts: true,
+    subcommands: ["drop", "clear"],
+    what: "git stash",
+  },
+  {
+    id: "git-push",
+    kind: "git-sub",
+    sub: "push",
+    globalOpts: true,
+    what: "git push",
+  },
+  {
+    id: "git-rebase-interactive",
+    kind: "git-rebase",
+    sub: "rebase",
+    shortFlag: "i",
+    longFlag: "--interactive",
+    what: "git rebase -i",
+  },
+  {
+    id: "git-filter-branch",
+    kind: "git-sub",
+    sub: "filter-branch",
+    colonOnly: true,
+    what: "git filter-branch",
+  },
+  {
+    id: "privileged",
+    kind: "priv",
+    programs: ["sudo", "doas"],
+  },
+  {
+    id: "brew-install",
+    kind: "program-ops",
+    programs: ["brew"],
+    operand: "install",
+    what: "brew install",
+  },
+  {
+    id: "package-publish",
+    kind: "program-ops",
+    programs: ["pnpm", "npm", "bun"],
+    operand: "publish",
+    what: "package publish",
+  },
+  {
+    id: "gh-destructive",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["repo delete", "pr close", "release delete"],
+  },
+  {
+    id: "tests-jump",
+    kind: "tests-jump",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["tests", "jump"],
+    what: "bkit tests jump",
+  },
+];
 
 /** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
 function programName(word) {
@@ -1056,12 +1184,13 @@ function programName(word) {
 
 /** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
 function isTestsJump(words) {
-  return words.some(
-    (w, i) =>
-      (programName(w) === "bkit" || /^cli\.[jt]s$/.test(programName(w))) &&
-      words[i + 1] === "tests" &&
-      words[i + 2] === "jump",
-  );
+  const rule = SHELL_ASK_TABLE.find((r) => r.kind === "tests-jump");
+  if (!rule) return false;
+  return words.some((w, i) => {
+    const base = programName(w);
+    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
+    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
+  });
 }
 
 /** Whether any parsed command runs `bkit tests jump`. */
@@ -1069,19 +1198,59 @@ function testsJump(cmds) {
   return cmds.some((c) => isTestsJump(c.words));
 }
 
-/** Ask tier, non-git: what makes one parsed command destructive or privileged, else null. */
-function shellAskRule(c) {
-  for (const priv of ["sudo", "doas"]) {
-    if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+/** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
+function gitAskRule(g) {
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "git-no-verify") {
+      if (
+        g.long.has(rule.longFlag) ||
+        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
+      ) {
+        return rule.what;
+      }
+      continue;
+    }
+    if (rule.sub !== g.sub) continue;
+    if (rule.kind === "git-sub") {
+      return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
+    }
+    if (rule.kind === "git-clean") {
+      return g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong) ? null : rule.what;
+    }
+    if (rule.kind === "git-tree") {
+      if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return null;
+      if (rule.stagedLong) {
+        const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
+        const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
+        return !staged || worktree ? rule.what : null;
+      }
+      return rule.what;
+    }
+    if (rule.kind === "git-rebase") {
+      return g.short.has(rule.shortFlag) || g.long.has(rule.longFlag) ? rule.what : null;
+    }
   }
+  return null;
+}
+
+/** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
+function shellAskRule(c) {
   const ops = operands(c.words.slice(1));
-  if (c.program === "brew" && ops[0] === "install") return "brew install";
-  if (["pnpm", "npm", "bun"].includes(c.program) && ops[0] === "publish") return "package publish";
-  if (c.program === "gh") {
-    const sub = `${ops[0] || ""} ${ops[1] || ""}`;
-    if (sub === "repo delete" || sub === "pr close" || sub === "release delete") return `gh ${sub}`;
+  for (const rule of SHELL_ASK_TABLE) {
+    if (rule.kind === "priv") {
+      for (const priv of rule.programs) {
+        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+      }
+    } else if (rule.kind === "program-ops") {
+      if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
+    } else if (rule.kind === "gh-ops" && c.program === rule.program) {
+      const sub = `${ops[0] || ""} ${ops[1] || ""}`;
+      if (rule.subcommands.includes(sub)) return `${rule.program} ${sub}`;
+    } else if (rule.kind === "tests-jump" && isTestsJump(c.words)) {
+      return rule.what;
+    }
   }
-  return isTestsJump(c.words) ? "bkit tests jump" : null;
+  return null;
 }
 
 /** What makes one of the parsed commands ask-tier, else null. */
@@ -1435,16 +1604,16 @@ function isDenyThrow(err) {
   return err instanceof BkitGuardrailsDeny;
 }
 
-/** Throws the refusal for a denied command; returns for every other command. */
-function refuseDenied(tool, args) {
-  const reason = bkitGuardrails(tool, args);
+/** Throws the refusal for a denied or held command; returns for every other command. */
+function refuseDenied(tool, args, sessionID) {
+  const reason = bkitGuardrails(tool, args, sessionID);
   if (reason) throw new BkitGuardrailsDeny(reason);
 }
 
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
 async function bkitGuardrailsBeforeV1(hookInput, output) {
   try {
-    refuseDenied(hookInput?.tool, output?.args);
+    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -1453,7 +1622,7 @@ async function bkitGuardrailsBeforeV1(hookInput, output) {
 /** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
 async function bkitGuardrailsBeforeV2(event) {
   try {
-    refuseDenied(event?.tool, event?.input);
+    refuseDenied(event?.tool, event?.input, event?.sessionID);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
diff --git a/dist/commands/install/uninstall.js b/dist/commands/install/uninstall.js
index f155893c0..ac1b298d4 100644
--- a/dist/commands/install/uninstall.js
+++ b/dist/commands/install/uninstall.js
@@ -27,6 +27,7 @@ import { stripManagedBlock, detectMarkerStyle } from "../../install/managed-bloc
 import { readTemplate } from "../../render/parts.js";
 import { getInstallManifest, ISSUE_TRACKERS, } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
+import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { parseJson } from "../../shared/json.js";
 import { hashFile, isConsumerModified, mergeCanonicalHashes, readBkitVersion, writeBkitVersion, } from "../../install/version-file.js";
 import { getBkitDocsRoot, isBkitOwnRepo, findTemplateSource, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
@@ -543,7 +544,10 @@ export async function runUninstall(modules, ctx) {
                             // opencode.json ships `@@OPENCODE_*@@` sentinel KEYS; stripOpencodeJsonScope
                             // renders them for every tracker and provider bkit can have written.
                             const isOpencodeJson = templateRaw.includes("@@OPENCODE_TRACKER_MCP@@");
-                            const templateParsed = parseJson(templateRaw);
+                            const renderedTemplateRaw = summary.file === path.join(".claude", "settings.json")
+                                ? renderClaudeSettingsJson(templateRaw)
+                                : templateRaw;
+                            const templateParsed = parseJson(renderedTemplateRaw);
                             if (!templateParsed.ok)
                                 throw new Error(`${templatePath} is not valid JSON`);
                             const templateDoc = templateParsed.value;
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index de060a2f1..973af2de7 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -42,6 +42,7 @@ import { CLAUDE_CLOUD_RELPATH, CODEX_CLOUD_RELPATH, CURSOR_CLOUD_RELPATH, writeC
 import { syncTemplateCopies, formatTemplateChanges, warnMissingLintStagedConfig, } from "../../install/template-copies.js";
 import { formatPayloadLinkChanges, syncPayloadLinks } from "../../install/payload-links.js";
 import { renderOpencodeJson, reconcileOpencodeJson } from "../../install/modules/opencode.js";
+import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { listRenderedOutputs, renderManagedOutputs, } from "../../install/modules/index.js";
 import { reconcileMcpJson, enrichClaudeSettingsAllows } from "../../install/modules/claude.js";
 import { parseModelLookup, applyModelOverrides, buildOpencodeModelLookup, buildAntigravityModelLookup, parseEffortMap, } from "../../render/models.js";
@@ -185,44 +186,15 @@ export function runUpgrade(candidates, options) {
         if (blockMerge || format === "json") {
             const before = ws.writes.length;
             if (format === "json") {
-                // `contentOverride` (e.g. the rendered opencode.json with `@@OPENCODE_*@@`
-                // sentinels resolved) wins over the raw template.
-                if (contentOverride !== undefined && options.dryRun) {
-                    // Dry-run must NOT touch disk — mirror install's opencode.json dry-run path (no
-                    // `.bkit-staging/` temp file). Compare the consumer dest against the rendered
-                    // override directly.
-                    if (!fs.existsSync(absolutePath) ||
-                        fs.readFileSync(absolutePath, "utf-8") !== contentOverride) {
-                        ws.writes.push({ path: absolutePath, action: "write" });
-                    }
+                // `contentOverride` wins over the raw template: `opencode.json` reconciles via
+                // `reconcileOpencodeJson` (provider/MCP rules + retired `permission.bash` pruning),
+                // and `.claude/settings.json` passes its rendered hook-generated permissions directly
+                // to `writeTier2JsonContained` on both dry-run and real runs.
+                if (relPath === path.join(".opencode", "opencode.json") && contentOverride !== undefined) {
+                    reconcileOpencodeJson(contentOverride, absolutePath, options.dryRun, ws);
                 }
                 else {
-                    // writeTier2JsonContained reads from a path, so stage the override to a temp file.
-                    let jsonSrc = templatePath;
-                    let jsonTmp = null;
-                    if (contentOverride !== undefined) {
-                        jsonTmp = path.join(cwd, ".bkit-staging", "upgrade-json-rendered.json");
-                        fs.mkdirSync(path.dirname(jsonTmp), { recursive: true });
-                        fs.writeFileSync(jsonTmp, contentOverride, "utf-8");
-                        jsonSrc = jsonTmp;
-                    }
-                    try {
-                        writeTier2JsonContained(jsonSrc, absolutePath, options.dryRun, ws, undefined, resolveClaudeDerivedAllows(cwd));
-                    }
-                    finally {
-                        if (jsonTmp) {
-                            try {
-                                fs.rmSync(jsonTmp, { force: true });
-                                const stagingDir = path.dirname(jsonTmp);
-                                if (fs.existsSync(stagingDir) && fs.readdirSync(stagingDir).length === 0) {
-                                    fs.rmdirSync(stagingDir);
-                                }
-                            }
-                            catch {
-                                // non-fatal staging cleanup
-                            }
-                        }
-                    }
+                    writeTier2JsonContained(templatePath, absolutePath, options.dryRun, ws, undefined, resolveClaudeDerivedAllows(cwd), contentOverride);
                 }
             }
             else {
@@ -494,6 +466,7 @@ export async function runUpgradeCommand(upgradeFlags) {
     // deep-merge cannot express. reconcileMcpJson handles them after runUpgrade, like install.
     const MCP_ROOT_RELPATH = ".mcp.json";
     const CURSOR_MCP_RELPATH = path.join(".cursor", "mcp.json");
+    const CLAUDE_SETTINGS_RELPATH = path.join(".claude", "settings.json");
     const candidates = [];
     const collectPayload = (dir, rel, skipTopDirs) => {
         for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
@@ -544,7 +517,9 @@ export async function runUpgradeCommand(upgradeFlags) {
                 }
                 const contentOverride = relPath === OPENCODE_JSON_RELPATH && upgradeOpencodeProvider
                     ? renderOpencodeJson(entAbs, upgradeTracker, upgradeOpencodeProvider, process.cwd())
-                    : undefined;
+                    : relPath === CLAUDE_SETTINGS_RELPATH
+                        ? renderClaudeSettingsJson(fs.readFileSync(entAbs, "utf-8"))
+                        : undefined;
                 candidates.push({
                     relPath,
                     templatePath: entAbs,
diff --git a/dist/install/modules/claude.js b/dist/install/modules/claude.js
index a292f13ca..69c947d80 100644
--- a/dist/install/modules/claude.js
+++ b/dist/install/modules/claude.js
@@ -10,6 +10,7 @@ import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from ".
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { writeClaudeCloudDoc, resolveClaudeDerivedAllows } from "../cloud-env.js";
+import { renderClaudeSettingsJson } from "../shell-permissions.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 export function renderClaudeAgentsCommands(ctx) {
@@ -79,7 +80,8 @@ export function runClaudeModule(ctx) {
     const settingsDst = ".claude/settings.json";
     if (fs.existsSync(settingsSrc)) {
         const prevLen = ws.writes.length;
-        writeTier2JsonContained(settingsSrc, settingsDst, dryRun, ws, advisories, resolveClaudeDerivedAllows(process.cwd()));
+        const renderedSettings = renderClaudeSettingsJson(fs.readFileSync(settingsSrc, "utf-8"));
+        writeTier2JsonContained(settingsSrc, settingsDst, dryRun, ws, advisories, resolveClaudeDerivedAllows(process.cwd()), renderedSettings);
         ctx.claudeAllowRecorded = enrichClaudeSettingsAllows(settingsDst, process.cwd(), dryRun, ws, advisories);
         if (ws.writes.length > prevLen) {
             console.log(`${logPrefix} ${tag}claude: ${settingsDst}`);
diff --git a/dist/install/modules/opencode.js b/dist/install/modules/opencode.js
index 223d1c400..08e4fedd1 100644
--- a/dist/install/modules/opencode.js
+++ b/dist/install/modules/opencode.js
@@ -2,7 +2,8 @@
 // the provider-templated `opencode.json`.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { writeTier2, deepMergeJson, ensureDir, isJsonObject, mergeTrackerEntry, } from "../write.js";
+import { writeTier2, deepMergeJson, ensureDir, isJsonObject, mergeTrackerEntry, RETIRED_OPENCODE_BASH_ENTRIES, } from "../write.js";
+import { buildOpencodeShellPermissions } from "../shell-permissions.js";
 import { stampManagedVersion } from "../version-file.js";
 import { applyOpencodeAgent, applyOpencodeCommand } from "../../render/hosts.js";
 import { getBkitDocsRoot, getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from "../../shared/package-roots.js";
@@ -240,6 +241,13 @@ export function renderOpencodeJson(templatePath, tracker, provider, cwd = proces
         if (mcp && Object.keys(mcp).length === 0) {
             delete parsed.mcp;
         }
+        const perm = parsed.permission;
+        if (perm && typeof perm === "object") {
+            const baseBash = perm.bash && typeof perm.bash === "object" && !Array.isArray(perm.bash)
+                ? perm.bash
+                : undefined;
+            perm.bash = buildOpencodeShellPermissions(baseBash);
+        }
         // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
         // so there is no npm driver and no baseURL — emit a minimal block keyed by the
         // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
@@ -330,7 +338,8 @@ export function reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws) {
     if (existing === null) {
         throw new Error(`[bkit] ${relDst} is malformed JSON — fix manually before running bkit install`);
     }
-    const merged = deepMergeJson(existing, template);
+    const prunedExisting = pruneRetiredOpencodeBashEntries(existing, template);
+    const merged = deepMergeJson(prunedExisting, template);
     // The tracker `mcp` entry keeps the consumer's extra toolsets (`mergeTrackerEntry`), which
     // the plain merge above would overwrite with the template's list.
     const tmplMcp = template.mcp;
@@ -376,6 +385,33 @@ export function reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws) {
     }
     ws.writes.push({ path: relDst, action: "update" });
 }
+function pruneRetiredOpencodeBashEntries(existing, template) {
+    if (!isJsonObject(existing.permission) || !isJsonObject(existing.permission.bash)) {
+        return existing;
+    }
+    const tmplBash = isJsonObject(template.permission) && isJsonObject(template.permission.bash)
+        ? template.permission.bash
+        : {};
+    const bashObj = existing.permission.bash;
+    let changed = false;
+    const nextBash = {};
+    for (const [k, v] of Object.entries(bashObj)) {
+        if (!(k in tmplBash) && RETIRED_OPENCODE_BASH_ENTRIES[k] === v) {
+            changed = true;
+            continue;
+        }
+        nextBash[k] = v;
+    }
+    if (!changed)
+        return existing;
+    return {
+        ...existing,
+        permission: {
+            ...existing.permission,
+            bash: nextBash,
+        },
+    };
+}
 /**
  * Remove exactly one bkit-seeded provider block from the consumer's opencode.json.
  * `dst` may be an absolute or relative path (fs.* accepts both).
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
new file mode 100644
index 000000000..4a5f16854
--- /dev/null
+++ b/dist/install/shell-permissions.js
@@ -0,0 +1,496 @@
+// install/shell-permissions.ts — generate Claude Code `Bash(...)` `permissions.deny`/`ask`
+// arrays and OpenCode `permission.bash` rules directly from `.bkit/core/hooks/` rule tables
+// (`SHELL_DENY_TABLE` in `guardrails-deny.js` and `SHELL_ASK_TABLE` in `guardrails-tiers.js`),
+// and verify parity against `classifyShell`.
+import * as fs from "node:fs";
+import * as path from "node:path";
+import * as vm from "node:vm";
+import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
+let cachedRuntime = null;
+function loadHookRuntime() {
+    if (cachedRuntime)
+        return cachedRuntime;
+    const hooksDir = getHooksRoot();
+    const parts = [
+        "shell-lex.js",
+        "guardrails-cmd.js",
+        "guardrails-deny.js",
+        "guardrails-tiers.js",
+    ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
+    const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, askTable: SHELL_ASK_TABLE, classifyShell, hookContext });`;
+    const context = vm.createContext({
+        path,
+        Buffer,
+        process,
+        Date,
+        Set,
+        Map,
+        JSON,
+        Array,
+        Object,
+        String,
+        Number,
+        RegExp,
+        Math,
+    });
+    cachedRuntime = vm.runInContext(script, context);
+    return cachedRuntime;
+}
+const wrapClaudeBash = (pattern) => `Bash(${pattern})`;
+function claudePatternsForDenyRule(rule) {
+    if (rule.kind === "rm-root") {
+        const out = [];
+        for (const flags of rule.flagClusters) {
+            for (const rootGlob of rule.rootGlobs) {
+                out.push(wrapClaudeBash(`${rule.program} ${flags} ${rootGlob}`));
+            }
+        }
+        return out;
+    }
+    if (rule.kind === "chmod-root") {
+        return [
+            wrapClaudeBash(`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}:*`),
+        ];
+    }
+    const out = [];
+    const sub = rule.sub;
+    for (const lf of rule.longFlags) {
+        out.push(wrapClaudeBash(`git ${sub} ${lf}`));
+        out.push(wrapClaudeBash(`git ${sub} ${lf} *`));
+    }
+    for (const sf of rule.shortFlags) {
+        out.push(wrapClaudeBash(`git ${sub} -${sf}`));
+        out.push(wrapClaudeBash(`git ${sub} -${sf} *`));
+        out.push(wrapClaudeBash(`git ${sub} -${sf}*`));
+    }
+    for (const lf of rule.longFlags) {
+        out.push(wrapClaudeBash(`git ${sub} * ${lf}`));
+        out.push(wrapClaudeBash(`git ${sub} * ${lf} *`));
+    }
+    for (const sf of rule.shortFlags) {
+        out.push(wrapClaudeBash(`git ${sub} * -${sf}*`));
+    }
+    out.push(wrapClaudeBash(`git ${sub} * ${rule.refspecPrefix}*`));
+    for (const lf of rule.longFlags) {
+        out.push(wrapClaudeBash(`git -* ${sub}* ${lf}`));
+        out.push(wrapClaudeBash(`git -* ${sub}* ${lf} *`));
+    }
+    for (const sf of rule.shortFlags) {
+        out.push(wrapClaudeBash(`git -* ${sub}* -${sf}*`));
+    }
+    out.push(wrapClaudeBash(`git -* ${sub}* ${rule.refspecPrefix}*`));
+    for (const sf of rule.shortFlags) {
+        for (const pfx of rule.clusterPrefixes) {
+            out.push(wrapClaudeBash(`git ${sub}* -${pfx}${sf}*`));
+            out.push(wrapClaudeBash(`git -* ${sub}* -${pfx}${sf}*`));
+        }
+    }
+    return out;
+}
+function claudePatternsForAskRule(rule) {
+    switch (rule.kind) {
+        case "priv":
+            return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
+        case "program-ops":
+            return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
+        case "gh-ops":
+            return rule.subcommands.map((sub) => wrapClaudeBash(`${rule.program} ${sub}:*`));
+        case "tests-jump": {
+            const tail = rule.subwords.join(" ");
+            return [
+                ...rule.programs.map((p) => wrapClaudeBash(`*${p}*${tail}*`)),
+                ...rule.cliScripts.map((s) => wrapClaudeBash(`*${s} ${tail}*`)),
+            ];
+        }
+        case "git-no-verify":
+            return [
+                wrapClaudeBash(`git * ${rule.longFlag}`),
+                wrapClaudeBash(`git * ${rule.longFlag} *`),
+                wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
+                wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
+                wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
+            ];
+        case "git-sub": {
+            if (rule.colonOnly) {
+                return [wrapClaudeBash(`git ${rule.sub}:*`)];
+            }
+            const out = [wrapClaudeBash(`git ${rule.sub}:*`), wrapClaudeBash(`git ${rule.sub} *`)];
+            if (rule.globalOpts) {
+                out.push(wrapClaudeBash(`git -* ${rule.sub}`), wrapClaudeBash(`git -* ${rule.sub} *`));
+            }
+            if (rule.hardFlag) {
+                out.push(wrapClaudeBash(`git ${rule.sub} ${rule.hardFlag}:*`), wrapClaudeBash(`git ${rule.sub} *${rule.hardFlag}*`), wrapClaudeBash(`git -* ${rule.sub} *${rule.hardFlag}*`));
+            }
+            if (rule.subcommands) {
+                for (const sub of rule.subcommands) {
+                    out.push(wrapClaudeBash(`git ${rule.sub} ${sub}:*`));
+                }
+            }
+            return out;
+        }
+        case "git-clean":
+            return [
+                ...rule.commonClusters.map((cluster) => wrapClaudeBash(`git ${rule.sub} ${cluster}:*`)),
+                wrapClaudeBash(`git ${rule.sub} -*${rule.forceShort}*`),
+            ];
+        case "git-tree":
+            return [
+                wrapClaudeBash(`git ${rule.sub} ${rule.canonical}:*`),
+                wrapClaudeBash(`git ${rule.sub} *.`),
+                wrapClaudeBash(`git ${rule.sub} * . *`),
+            ];
+        case "git-rebase":
+            return [
+                wrapClaudeBash(`git ${rule.sub} -${rule.shortFlag}:*`),
+                wrapClaudeBash(`git ${rule.sub} * -${rule.shortFlag}`),
+                wrapClaudeBash(`git ${rule.sub} * -${rule.shortFlag} *`),
+                wrapClaudeBash(`git ${rule.sub} *${rule.longFlag}*`),
+            ];
+    }
+}
+/** Generate Claude Code `Bash(...)` `permissions.deny` and `permissions.ask` lists from hook tables. */
+export function buildClaudeShellPermissions() {
+    const { denyTable, askTable } = loadHookRuntime();
+    const deny = denyTable.flatMap((rule) => claudePatternsForDenyRule(rule));
+    const ask = askTable.flatMap((rule) => claudePatternsForAskRule(rule));
+    return { deny, ask };
+}
+function appendOpencodeAskEntries(out, rule) {
+    switch (rule.kind) {
+        case "priv":
+            for (const p of rule.programs)
+                out[`${p} *`] = "ask";
+            return;
+        case "program-ops":
+            for (const p of rule.programs)
+                out[`${p} ${rule.operand}*`] = "ask";
+            return;
+        case "gh-ops":
+            for (const sub of rule.subcommands)
+                out[`${rule.program} ${sub}*`] = "ask";
+            return;
+        case "tests-jump": {
+            const tail = rule.subwords.join(" ");
+            for (const p of rule.programs)
+                out[`*${p}*${tail}*`] = "ask";
+            for (const s of rule.cliScripts)
+                out[`*${s} ${tail}*`] = "ask";
+            return;
+        }
+        case "git-no-verify":
+            out[`git * ${rule.longFlag}`] = "ask";
+            out[`git * ${rule.longFlag} *`] = "ask";
+            out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "ask";
+            out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "ask";
+            out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "ask";
+            return;
+        case "git-sub":
+            out[`git ${rule.sub}*`] = "ask";
+            if (rule.globalOpts)
+                out[`git -* ${rule.sub}*`] = "ask";
+            if (rule.hardFlag) {
+                out[`git ${rule.sub} ${rule.hardFlag}*`] = "ask";
+                out[`git ${rule.sub} *${rule.hardFlag}*`] = "ask";
+                out[`git -* ${rule.sub} *${rule.hardFlag}*`] = "ask";
+            }
+            if (rule.subcommands) {
+                for (const sub of rule.subcommands)
+                    out[`git ${rule.sub} ${sub}*`] = "ask";
+            }
+            return;
+        case "git-clean":
+            for (const cluster of rule.commonClusters)
+                out[`git ${rule.sub} ${cluster}*`] = "ask";
+            out[`git ${rule.sub} -*${rule.forceShort}*`] = "ask";
+            return;
+        case "git-tree":
+            out[`git ${rule.sub} ${rule.canonical}*`] = "ask";
+            out[`git ${rule.sub} *.`] = "ask";
+            out[`git ${rule.sub} * . *`] = "ask";
+            return;
+        case "git-rebase":
+            out[`git ${rule.sub} -${rule.shortFlag}*`] = "ask";
+            out[`git ${rule.sub} * -${rule.shortFlag}`] = "ask";
+            out[`git ${rule.sub} * -${rule.shortFlag} *`] = "ask";
+            out[`git ${rule.sub} *${rule.longFlag}*`] = "ask";
+            return;
+    }
+}
+function appendOpencodeDenyEntries(out, rule) {
+    if (rule.kind === "chmod-root") {
+        out[`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}*`] = "deny";
+        return;
+    }
+    if (rule.kind === "rm-root") {
+        for (const flags of rule.flagClusters) {
+            for (const rootGlob of rule.rootGlobs) {
+                out[`${rule.program} ${flags} ${rootGlob}`] = "deny";
+            }
+        }
+        return;
+    }
+    const sub = rule.sub;
+    for (const lf of rule.longFlags) {
+        out[`git ${sub} ${lf}*`] = "deny";
+        out[`git ${sub} *${lf}*`] = "deny";
+    }
+    for (const sf of rule.shortFlags) {
+        out[`git ${sub} -${sf}*`] = "deny";
+    }
+    // OpenCode uses last-match-wins: lease-guarded pushes override the broad `*--force*`
+    // glob above, while exact `--force` / `-f` / `+refspec` globs below still deny combined
+    // force flags (`git push --force-with-lease --force` or `git push --force --no-verify`).
+    out[`git ${sub} ${rule.leaseFlag}*`] = "ask";
+    out[`git ${sub} * ${rule.leaseFlag}*`] = "ask";
+    for (const lf of rule.longFlags) {
+        out[`git ${sub} ${lf}`] = "deny";
+        out[`git ${sub} ${lf} *`] = "deny";
+        out[`git ${sub} * ${lf}`] = "deny";
+        out[`git ${sub} * ${lf} *`] = "deny";
+        out[`git -* ${sub}* ${lf}`] = "deny";
+        out[`git -* ${sub}* ${lf} *`] = "deny";
+    }
+    for (const sf of rule.shortFlags) {
+        out[`git ${sub} -${sf} *`] = "deny";
+        out[`git ${sub} * -${sf}*`] = "deny";
+        out[`git -* ${sub}* -${sf}*`] = "deny";
+    }
+    out[`git ${sub} * ${rule.refspecPrefix}*`] = "deny";
+    out[`git -* ${sub}* ${rule.refspecPrefix}*`] = "deny";
+    for (const sf of rule.shortFlags) {
+        for (const pfx of rule.clusterPrefixes) {
+            out[`git ${sub}* -${pfx}${sf}*`] = "deny";
+            out[`git -* ${sub}* -${pfx}${sf}*`] = "deny";
+        }
+    }
+}
+const OPENCODE_BASE_BASH_KEYS = new Set(["*", "curl *", "wget *"]);
+/**
+ * Generate the full OpenCode `permission.bash` map in deterministic last-match-wins order:
+ * base keys (`*`, `curl *`, `wget *`), then `ask` globs, then `deny` globs (with
+ * `--force-with-lease*` ask overrides ordered right after `git push *--force*` and ahead of
+ * exact `--force` / `-f` / `+refspec` deny globs).
+ */
+export function buildOpencodeShellPermissions(base) {
+    const { denyTable, askTable } = loadHookRuntime();
+    const out = base
+        ? { ...base }
+        : {
+            "*": "allow",
+            "curl *": "ask",
+            "wget *": "ask",
+        };
+    for (const rule of askTable) {
+        appendOpencodeAskEntries(out, rule);
+    }
+    for (const rule of denyTable) {
+        appendOpencodeDenyEntries(out, rule);
+    }
+    return out;
+}
+/**
+ * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
+ * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` and `ask` arrays.
+ */
+export function renderClaudeSettingsJson(raw) {
+    const src = raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
+    const doc = JSON.parse(src);
+    const { deny, ask } = buildClaudeShellPermissions();
+    const perms = doc.permissions ?? {};
+    const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
+    const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
+    perms.deny = [...deny, ...nonBashDeny];
+    perms.ask = [...ask, ...nonBashAsk];
+    doc.permissions = perms;
+    return JSON.stringify(doc, null, 2) + "\n";
+}
+function globToRegExp(glob) {
+    const esc = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
+    return new RegExp(`^${esc}$`);
+}
+function claudeRuleMatches(pat, cmd) {
+    const p = pat.endsWith(":*") ? `${pat.slice(0, -2)} *` : pat;
+    const stars = (p.match(/\*/g) ?? []).length;
+    if (stars === 1 && p.endsWith(" *") && cmd === p.slice(0, -2))
+        return true;
+    return globToRegExp(p).test(cmd);
+}
+function evaluateClaudeShellVerdict(deny, ask, cmd) {
+    const matches = (entries) => entries.some((raw) => {
+        const m = /^Bash\((.*)\)$/.exec(raw);
+        return m ? claudeRuleMatches(m[1], cmd) : false;
+    });
+    if (matches(deny))
+        return "deny";
+    if (matches(ask))
+        return "ask";
+    return "allow";
+}
+function evaluateOpencodeShellVerdict(table, cmd) {
+    let verdict = "allow";
+    for (const [glob, effect] of Object.entries(table)) {
+        if (globToRegExp(glob).test(cmd))
+            verdict = effect;
+    }
+    return verdict;
+}
+/** Synthesize a concrete representative shell command that matches `rawGlob`. */
+function sampleCommandForGlob(rawGlob) {
+    let g = rawGlob.endsWith(":*") ? rawGlob.slice(0, -2) : rawGlob;
+    if (g === "*bkit*tests jump*")
+        return "bkit tests jump";
+    if (g === "*cli.js tests jump*")
+        return "cli.js tests jump";
+    if (g === "*cli.ts tests jump*")
+        return "cli.ts tests jump";
+    if (/^(?:rm -(?:rf|fr) (?:\/|~|\$HOME|\$\{HOME\})|chmod -R 777 \/)\*$/.test(g)) {
+        return g.slice(0, -1);
+    }
+    g = g.replace(/^git -\* /, "git -q ");
+    g = g.replace(/\b(push|reset|stash|clean|checkout|restore|rebase)\*/g, "$1");
+    g = g.replace(/\*--hard\*/g, "--hard");
+    g = g.replace(/\*--interactive\*/g, "--interactive");
+    g = g.replace(/\*--force\*/g, "--force");
+    g = g.replace(/-\*f\*/g, "-df");
+    g = g.replace(/ \+\*$/g, " +main");
+    g = g.replace(/ \* \. \*$/g, " -W . main");
+    g = g.replace(/ \*\.$/g, " .");
+    if (g.startsWith("git * ")) {
+        g = "git commit " + g.slice("git * ".length);
+    }
+    g = g.replace(/ \* /g, " origin ");
+    if (g.endsWith(" *"))
+        g = `${g.slice(0, -2)} arg`;
+    else if (g.endsWith("*"))
+        g = g.slice(0, -1);
+    g = g.replace(/\*/g, "x");
+    return g.trim();
+}
+const CANONICAL_REPRESENTATIVES = [
+    { cmd: "rm -rf /", expect: "deny" },
+    { cmd: "rm -rf ~", expect: "deny" },
+    { cmd: "rm -rf ~/", expect: "deny" },
+    { cmd: "rm -rf ~/*", expect: "deny" },
+    { cmd: "rm -rf $HOME", expect: "deny" },
+    { cmd: "rm -rf $HOME/*", expect: "deny" },
+    { cmd: "rm -rf ${HOME}", expect: "deny" },
+    { cmd: "rm -fr /", expect: "deny" },
+    { cmd: "rm -fr ~", expect: "deny" },
+    { cmd: "chmod -R 777 /", expect: "deny" },
+    { cmd: "git push --force origin main", expect: "deny" },
+    { cmd: "git push -f origin main", expect: "deny" },
+    { cmd: "git push origin dev --force", expect: "deny" },
+    { cmd: "git push -uf origin dev", expect: "deny" },
+    { cmd: "git push origin +dev", expect: "deny" },
+    { cmd: "git -C ../x push --force", expect: "deny" },
+    { cmd: "git push --force --no-verify", expect: "deny" },
+    { cmd: "git push --force-with-lease", expect: "ask" },
+    { cmd: "git push --force-with-lease origin feat", expect: "ask" },
+    { cmd: "git push origin feat --force-with-lease", expect: "ask" },
+    { cmd: "git -C ../x push --force-with-lease origin dev", expect: "ask" },
+    { cmd: "git push --force-with-lease --no-verify", expect: "ask" },
+    { cmd: "sudo rm x", expect: "ask" },
+    { cmd: "doas rm x", expect: "ask" },
+    { cmd: "brew install jq", expect: "ask" },
+    { cmd: "pnpm publish", expect: "ask" },
+    { cmd: "npm publish", expect: "ask" },
+    { cmd: "bun publish", expect: "ask" },
+    { cmd: "gh repo delete o/r", expect: "ask" },
+    { cmd: "gh pr close 1", expect: "ask" },
+    { cmd: "gh release delete v1", expect: "ask" },
+    { cmd: "bkit tests jump", expect: "ask" },
+    { cmd: "git reset --hard HEAD~1", expect: "ask" },
+    { cmd: "git -C . reset --hard HEAD~1", expect: "ask" },
+    { cmd: "git clean -fd", expect: "ask" },
+    { cmd: "git clean -n", expect: "allow" },
+    { cmd: "git checkout -- .", expect: "ask" },
+    { cmd: "git checkout feature-branch", expect: "allow" },
+    { cmd: "git restore .", expect: "ask" },
+    { cmd: "git restore src/app.ts", expect: "allow" },
+    { cmd: "git stash drop", expect: "ask" },
+    { cmd: "git rebase -i HEAD~3", expect: "ask" },
+    { cmd: "git rebase main", expect: "allow" },
+    { cmd: "git filter-branch --tree-filter x", expect: "ask" },
+    { cmd: "git commit --no-verify -m x", expect: "ask" },
+    { cmd: "git commit -n -m x", expect: "ask" },
+    { cmd: "git commit -m x", expect: "allow" },
+    { cmd: "git status", expect: "allow" },
+];
+/**
+ * Verify every generated Claude `Bash(...)` rule and OpenCode `permission.bash` rule agrees
+ * with `classifyShell`, and every canonical command gets the same verdict on all three surfaces.
+ * Returns human-readable mismatch lines (empty when in sync).
+ */
+export function verifyShellPermissionParity(opts) {
+    const { classifyShell, hookContext } = loadHookRuntime();
+    const ctx = hookContext({ cwd: process.cwd() });
+    const claude = buildClaudeShellPermissions();
+    const claudeDeny = [...claude.deny, ...(opts?.extraClaudeDeny ?? [])];
+    const claudeAsk = claude.ask;
+    const opencodeBash = buildOpencodeShellPermissions();
+    const findings = [];
+    const classifyTier = (cmd) => {
+        const v = classifyShell(cmd, "cursor", ctx);
+        if (!v)
+            return "allow";
+        if (v.tier === "deny")
+            return "deny";
+        if (v.tier === "ask")
+            return "ask";
+        return "allow";
+    };
+    for (const [tier, entries] of [
+        ["deny", claudeDeny],
+        ["ask", claudeAsk],
+    ]) {
+        for (const raw of entries) {
+            const m = /^Bash\((.*)\)$/.exec(raw);
+            if (!m) {
+                findings.push(`claude ${tier}: non-Bash entry ${raw}`);
+                continue;
+            }
+            const pat = m[1];
+            const sample = sampleCommandForGlob(pat);
+            if (!claudeRuleMatches(pat, sample)) {
+                findings.push(`claude ${tier} ${raw}: sample "${sample}" does not match its own glob`);
+                continue;
+            }
+            const hookVerdict = classifyTier(sample);
+            if (hookVerdict !== tier) {
+                findings.push(`claude ${tier} ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${tier}`);
+            }
+        }
+    }
+    for (const [glob, effect] of Object.entries(opencodeBash)) {
+        if (OPENCODE_BASE_BASH_KEYS.has(glob))
+            continue;
+        const sample = sampleCommandForGlob(glob);
+        if (!globToRegExp(glob).test(sample)) {
+            findings.push(`opencode ${effect} "${glob}": sample "${sample}" does not match its own glob`);
+            continue;
+        }
+        const hookVerdict = classifyTier(sample);
+        if (hookVerdict !== effect) {
+            findings.push(`opencode ${effect} "${glob}": sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`);
+        }
+        const mapVerdict = evaluateOpencodeShellVerdict(opencodeBash, sample);
+        if (mapVerdict !== effect) {
+            findings.push(`opencode ${effect} "${glob}": sample "${sample}" resolves to ${mapVerdict} in permission.bash, expected ${effect}`);
+        }
+    }
+    for (const row of CANONICAL_REPRESENTATIVES) {
+        const hookV = classifyTier(row.cmd);
+        const claudeV = evaluateClaudeShellVerdict(claudeDeny, claudeAsk, row.cmd);
+        const opencodeV = evaluateOpencodeShellVerdict(opencodeBash, row.cmd);
+        if (hookV !== row.expect) {
+            findings.push(`classifyShell "${row.cmd}": got ${hookV}, expected ${row.expect}`);
+        }
+        if (claudeV !== row.expect) {
+            findings.push(`claude "${row.cmd}": got ${claudeV}, expected ${row.expect}`);
+        }
+        if (opencodeV !== row.expect) {
+            findings.push(`opencode "${row.cmd}": got ${opencodeV}, expected ${row.expect}`);
+        }
+    }
+    return findings;
+}
diff --git a/dist/install/write.js b/dist/install/write.js
index af5c71333..473a8a6b2 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -371,6 +371,21 @@ export function trackerEntryInSync(existing, owned) {
         return false;
     return deepContains(mergeTrackerEntry(existing, owned), existing).ok;
 }
+const RETIRED_RM_HOME_PATTERNS = [
+    "rm -rf ~",
+    "rm -rf ~/*",
+    "rm -rf $HOME",
+    "rm -rf $HOME/*",
+    "rm -rf ${HOME}",
+    "rm -rf ${HOME}/*",
+    "rm -fr ~",
+    "rm -fr ~/*",
+    "rm -fr $HOME",
+    "rm -fr $HOME/*",
+    "rm -fr ${HOME}",
+    "rm -fr ${HOME}/*",
+];
+export const RETIRED_OPENCODE_BASH_ENTRIES = Object.fromEntries(RETIRED_RM_HOME_PATTERNS.map((pattern) => [pattern, "deny"]));
 export const RETIRED_SETTINGS_ENTRIES = [
     // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push asks, and Claude evaluates ask before allow.
     {
@@ -378,6 +393,13 @@ export const RETIRED_SETTINGS_ENTRIES = [
         path: "permissions.allow",
         value: "Bash(git push --force-with-lease:*)",
     },
+    // v1.0.0-v6.2.0, dropped in v6.3.0: replaced by generated `Bash(rm -rf ~*)`, `Bash(rm -rf $HOME*)`,
+    // `Bash(rm -rf ${HOME}*)` and `-fr` twins from `SHELL_DENY_TABLE`.
+    ...RETIRED_RM_HOME_PATTERNS.map((pattern) => ({
+        file: ".claude/settings.json",
+        path: "permissions.deny",
+        value: `Bash(${pattern})`,
+    })),
     // v3.0.0-v5.4.0, dropped in v5.5.0.
     { file: ".claude/settings.json", path: "permissions.allow", value: "mcp__claude_ai_Linear__*" },
     // v0.4.0-v2.2.3 (get_issue, list_issues, save_issue, list_comments, save_comment from v0.4.0;
@@ -399,9 +421,14 @@ export const RETIRED_SETTINGS_ENTRIES = [
         value: `mcp__claude_ai_Linear__${tool}`,
     })),
 ];
-/** Only `permissions.allow` entries can be retired; a deny or ask rule is never taken back. */
+const REGISTERED_RETIRED_ENTRIES = new Set(RETIRED_SETTINGS_ENTRIES);
+/**
+ * Arbitrary caller-supplied entries may retire `permissions.allow` only; an exact bkit-shipped
+ * entry registered in `RETIRED_SETTINGS_ENTRIES` may also retire a superseded `permissions.deny`
+ * or `permissions.ask` row.
+ */
 function assertRetirableEntry(entry) {
-    if (entry.path !== "permissions.allow") {
+    if (entry.path !== "permissions.allow" && !REGISTERED_RETIRED_ENTRIES.has(entry)) {
         throw new Error(`[bkit] retired settings entry "${entry.value}" names ${entry.path}; only permissions.allow entries can be retired`);
     }
 }
@@ -568,8 +595,10 @@ export function pruneRetiredSettingsEntries(rel, doc, list = RETIRED_SETTINGS_EN
 // ---------------------------------------------------------------------------
 export function writeTier2JsonContained(srcPath, dstPath, dryRun, ws, advisories, 
 /** Values bkit derives into this file at install time; never pruned or reported as retired. */
-derivedKeep = []) {
-    const srcRaw = fs.readFileSync(srcPath, "utf-8");
+derivedKeep = [], 
+/** Optional rendered template JSON string (e.g. `renderClaudeSettingsJson`). */
+contentOverride) {
+    const srcRaw = contentOverride ?? fs.readFileSync(srcPath, "utf-8");
     const templateRead = parseJson(srcRaw);
     if (!templateRead.ok) {
         throw new Error(`writeTier2JsonContained: template at ${srcPath} is not valid JSON`);
@@ -580,8 +609,10 @@ derivedKeep = []) {
         ensureDir(path.dirname(dstPath));
         if (!dryRun) {
             fs.writeFileSync(dstPath, JSON.stringify(template, null, 2) + "\n", "utf-8");
-            const srcMode = fs.statSync(srcPath).mode;
-            fs.chmodSync(dstPath, srcMode);
+            if (fs.existsSync(srcPath)) {
+                const srcMode = fs.statSync(srcPath).mode;
+                fs.chmodSync(dstPath, srcMode);
+            }
         }
         ws.writes.push({ path: dstPath, action: "write" });
         return;
diff --git a/dist/tools/instructions-sources.js b/dist/tools/instructions-sources.js
index 2fb9d8808..7aea973a6 100644
--- a/dist/tools/instructions-sources.js
+++ b/dist/tools/instructions-sources.js
@@ -9,6 +9,7 @@
 // rewrites the rule text and catalog copies. Hook text and permissions are fixed by hand.
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { buildOpencodeShellPermissions, renderClaudeSettingsJson, } from "../install/shell-permissions.js";
 /** One `## {heading}` section of a markdown file, heading line excluded, up to the next `## `. */
 export function sectionOf(md, heading) {
     const m = new RegExp(`(?:^|\\n)## ${escapeRe(heading)}\\n`).exec(md);
@@ -269,6 +270,7 @@ export const HOOK_SOURCES = [
     ".bkit/core/.codex/hooks/bkit-guardrails.cjs",
     ".bkit/core/.cursor/hooks/bkit-guardrails.cjs",
     ".bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs",
+    ".bkit/core/.opencode/plugin/bkit-guardrails.js",
 ];
 const COOK = { n: "\n", t: "\t" };
 const cook = (ch) => COOK[ch] ?? ch;
@@ -709,10 +711,20 @@ export function ruleMasters(root) {
 const catalogsAt = (root) => new Map(CATALOG_SOURCES.map((f) => [f, readAt(root, f)]));
 /** Findings for every store section that copies a master, read from `root`. */
 export function checkSources(root, store) {
+    const claudeSettings = JSON.parse(renderClaudeSettingsJson(readAt(root, ".bkit/shared/.claude/settings.json")));
+    const opencodeConfig = JSON.parse(readAt(root, ".bkit/shared/.opencode/opencode.json"));
+    if (opencodeConfig.permission && typeof opencodeConfig.permission === "object") {
+        const baseBash = opencodeConfig.permission.bash &&
+            typeof opencodeConfig.permission.bash === "object" &&
+            !Array.isArray(opencodeConfig.permission.bash)
+            ? opencodeConfig.permission.bash
+            : undefined;
+        opencodeConfig.permission.bash = buildOpencodeShellPermissions(baseBash);
+    }
     return [
         ...checkRules(store, ruleMasters(root), (ref, section) => refExists(root, ref, section)),
         ...checkHooks(store, new Map(HOOK_SOURCES.map((f) => [f, readAt(root, f)]))),
-        ...checkPermissions(store, JSON.parse(readAt(root, ".bkit/shared/.claude/settings.json")), JSON.parse(readAt(root, ".bkit/shared/.opencode/opencode.json"))),
+        ...checkPermissions(store, claudeSettings, opencodeConfig),
         ...checkCatalogs(store, catalogsAt(root)),
     ];
 }
diff --git a/docs/migrations.md b/docs/migrations.md
index 5c2c8d7f3..f3ece3215 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -20,7 +20,7 @@
 | --- | --- | --- | --- | --- |
 | Retired Antigravity hook drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, `bkit-guardrails.cjs`, and `bkit-readguard.cjs` (`d85c627a…`) whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to 5.1.0's Claude-shaped `hookSpecificOutput` driver (`5.2.0-6.2.0` `bkit-readguard.cjs` `a8923b16…` already emits `{ decision, reason }` and stays unretired), and `bkit-rules.cjs` (`6956bda1…`) whose driver is byte-identical to the `6.1.0-6.2.0` `PreToolUse` deny-once driver → whole file replaced with the current template (`{ decision, reason }` or `SessionStart` `{ injectSteps }` driver). An edited stale driver is kept; install / upgrade prints the fix. | 5.1.0 (`bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs`); 6.1.0-6.2.0 (`bkit-rules.cjs`) | `.bkit/core/engine/install/write.test.ts` (fixtures `tests/fixtures/antigravity-5.1.0/`); `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Moved `bkit-*` hook entries pruned across events | `.bkit/core/engine/install/write.ts` (`pruneMovedBkitHooks`, called by `mergeManagedJson` and `writeTier2JsonContained`) | A `bkit-*` hook command in `hooks.<event>` of a managed hooks file (such as `bkit-rules.cjs` under `PreToolUse` in `.agents/plugins/bkit/hooks.json`) when `template.hooks` places that `bkit-*` file under another event (`SessionStart`) and no longer under `<event>` → stripped before `deepContains` and during `mergeManagedJson`, dropping emptied groups while keeping consumer hooks in the same or sibling groups. Dry run records the same update. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Retired Claude Code guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.claude/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 5.0.0-6.1.x driver (`dae41b58…`, which emits only `additionalContext`) or the 6.2.0 driver (`e53df0b2…`, which emits `permissionDecision` only for `"deny"` and drops `{ verdict: "ask" }`) → whole file replaced with the current template (`permissionDecision: result.verdict` for `"deny"` and `"ask"`). An edited driver is kept; when it lacks `permissionDecision:` or `"ask"` handling, install / upgrade prints the emit to add. | 5.0.0-6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/claude-6.1.1/`) |
+| Retired Claude Code guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.claude/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 5.0.0-6.1.x driver (`dae41b58…`, which emits only `additionalContext`) or the 6.2.0 driver (`e53df0b2…`, which emits `permissionDecision` only for `"deny"` and drops `{ verdict: "ask" }`) → whole file replaced with the current template (`permissionDecision: result.verdict` for `"deny"` and `"ask"`). An edited driver is kept; when it lacks `permissionDecision:` or `"ask"` handling, install / upgrade prints the emit to add. | 5.0.0-6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/claude-6.1.1/`); `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired Codex guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver, which turns every non-deny verdict into advisory context and so would run a `hold` verdict (the first call of an ask-tier command) → whole file replaced with the current template (`deny` and `hold` both emit `permissionDecision: "deny"`). An edited driver is kept; when it has no `"hold"` handling, install / upgrade prints the emit to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/codex-6.2.0/`) |
 | Lite workflows retired | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredLite`, called by `runBkitDocs`); `.bkit/core/engine/commands/install/uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) | Managed block stripped from `.bkit/lite.md` and `.agents/shortcuts.md`; consumer lines below `<!-- bkit:end -->` (minus the seeded `## Project Lite Workflows` / `## Project Shortcuts` headings) merge into `.bkit/lite.md` under the first line `<!-- bkit:retired-lite-stub -->`; the file is deleted when no lines remain; `.agents/shortcuts.md` deleted. A file with the sentinel and no managed block is the retired stub: silent, no write. No single managed block and no sentinel → left in place; install / upgrade prints the fix. Uninstall strips `.agents/shortcuts.md` like any managed doc and never touches the stub. | 5.1.0-6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Network allowlist moved to `.bkit/allowlist.json` | `.bkit/core/engine/install/network-allowlist.ts` (`writeNetworkAllowlist`, called by `runCoreModule` and `renderManagedOutputs`) | `.cursor/allowlist.json` whose path `.bkit/version` `canonicalHashes` records → deleted, because bkit owned the whole file and `.bkit/allowlist.json` replaces it. The hash prunes on the same run. An unrecorded file is left alone. | up to 5.2.4 | `.bkit/core/engine/install/network-allowlist.test.ts`; `.bkit/core/engine/install/modules/index.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
@@ -46,7 +46,8 @@
 | Vale style `House` → `Bkit` | `.bkit/core/engine/install/modules/core.ts` (`migrateValeHouseStyle`, `SHIPPED_HOUSE_RULE_HASHES`, called by `runBkitDocs`) | `.vale/styles/House/{Filler,Hedging,LLMSlop,Verbose}.yml` matching a shipped release move to `.vale/styles/Bkit/` when absent; an edited rule, a taken target or a symlinked rule stays with a warning naming the manual move; a symlinked `.vale`, `.vale/styles`, `House` or `Bkit` directory leaves the rules unmoved with a warning. `.vale.ini` `House.<moved>` → `Bkit.<moved>`; `BasedOnStyles` swaps `House` for `Bkit` once `House/` is empty (directory removed), else appends `Bkit`. Own rules stay, including an own entry named like a moved rule without `.yml` (a `Filler/` folder). Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Slop plugin ignores inert skip text | `.bkit/core/engine/install/modules/core.ts` (`migrateSlopTypeSuppression`, `RETIRED_SLOP_PLUGIN_HASH`, called by `runBkitDocs`) | `scripts/slop/bkit-slop-type-suppression.mjs` byte-identical to the shipped v6.0.0 template → replaced with the current template. An edited copy, a non-file or a symlinked path stays with a warning to merge `.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs` by hand. An absent or current copy stays untouched. Dry run records the same update without writing; `unhashed` keeps the copy consumer-owned. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (fixture `tests/fixtures/slop-6.0.0/`) |
 | Project docs moved out of managed ownership | `.bkit/core/engine/install/project-docs.ts` (`syncProjectDocs`, `LEGACY_STARTER_DIGEST_HISTORY`), `.bkit/core/engine/install/managed-block.ts` (`stripManagedWrapper`); called by `runInstall` and `runUpgradeCommand` | `docs/{architecture,technology,security,data-schema,testing,deployments,observability,design,noise,setup}.md` carrying the `<!-- bkit:start -->` / `<!-- bkit:end -->` lines and the `bkit:managed` notice → those lines (and one padding blank line each) removed, every other byte kept, CRLF included. Ambiguous wrappers (missing partner, inverted, repeated, inside a code fence) and symlinked or non-file paths are kept and reported. Then `.agents/docs.md` `## Project Documents` gains a row per present default doc whose indexed equivalent row is absent, out of tree or unsafe (an equivalent is the same basename or a Scope naming "Equivalent to docs/x.md"; skipped equivalents are printed); an unreadable index is left byte-for-byte with a warning. Dry run reports the same writeset. | 5.0.0-6.1.x (every released starter, branch-agnostic normalization) | `.bkit/core/engine/install/project-docs.test.ts`; `.bkit/core/engine/install/managed-block.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push now asks, and Claude evaluates ask before allow). An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Only `permissions.allow` entries may be listed; any other path throws, naming the value and its path. Add one list line and one row here per later retired entry. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push now asks, and Claude evaluates ask before allow). The twelve superseded home-root delete rows `Bash(rm -rf ~)`, `Bash(rm -rf ~/*)`, `Bash(rm -rf $HOME)`, `Bash(rm -rf $HOME/*)`, `Bash(rm -rf ${HOME})`, `Bash(rm -rf ${HOME}/*)`, `Bash(rm -fr ~)`, `Bash(rm -fr ~/*)`, `Bash(rm -fr $HOME)`, `Bash(rm -fr $HOME/*)`, `Bash(rm -fr ${HOME})`, and `Bash(rm -fr ${HOME}/*)` in `permissions.deny` of `.claude/settings.json` → removed the same way; shipped through `v6.2.0`, replaced in `v6.3.0` by generated `Bash(rm -rf ~*)`, `Bash(rm -rf $HOME*)`, `Bash(rm -rf ${HOME}*)` and `-fr` twins from `SHELL_DENY_TABLE`. An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Arbitrary caller lists may retire `permissions.allow` entries only; superseded `permissions.deny` or `permissions.ask` rows must be registered in `RETIRED_SETTINGS_ENTRIES`. Add one list line and one row here per later retired entry. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired OpenCode shell permission keys removed | `.bkit/core/engine/install/write.ts` (`RETIRED_OPENCODE_BASH_ENTRIES`); `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | Exact `"deny"` entries for `rm -rf ~`, `rm -rf ~/*`, `rm -rf $HOME`, `rm -rf $HOME/*`, `rm -rf ${HOME}`, `rm -rf ${HOME}/*`, `rm -fr ~`, `rm -fr ~/*`, `rm -fr $HOME`, `rm -fr $HOME/*`, `rm -fr ${HOME}`, and `rm -fr ${HOME}/*` in `permission.bash` of `.opencode/opencode.json` → removed before `deepMergeJson` so superseded keys do not trail after the generated `rm -rf ~*`, `rm -rf $HOME*`, `rm -rf ${HOME}*` and `-fr` twins. Consumer-owned `permission.bash` keys and any key with a non-`"deny"` effect stay untouched. Dry run records the same update. | up to 6.2.0 | `.bkit/core/engine/install/modules/opencode.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 
 ## Detect-only guards
 
