diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 33b07a5bc..bb5c5a0b2 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -548,7 +548,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling raise`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` does not cross `/`. Left to the hook: a later force or `--no-verify` flag when an argument before it holds `/`, `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling raise`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index eef39edc0..1129099d8 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -404,7 +404,111 @@ describe("codex rules", () => {
   });
 });
 
+/**
+ * Test copy of the Cursor CLI 2026.10.01 matcher (`ue` glob helper, `zd` entry parser, `matchesShell`):
+ * `*` becomes `.*` (it crosses `/`), and every other character, a backslash included, stays literal.
+ */
+function cursorUe(pattern: string, text: string): boolean {
+  const trimmed = pattern.trim();
+  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+  const source = `^${escaped.replace(/\\\*/g, ".*")}$`;
+  try {
+    return new RegExp(source).test(text);
+  } catch {
+    return trimmed === text;
+  }
+}
+
+function cursorMatchesShell(entry: string, cmd: string): boolean {
+  const m = /^\s*(Shell|Bash)\s*\((.*)\)\s*$/.exec(entry);
+  if (!m) return false;
+  const full = m[2]?.trim() ?? "";
+  const colon = full.indexOf(":");
+  const commandPattern = colon === -1 ? full : full.slice(0, colon).trim();
+  const argsPattern = colon === -1 ? null : full.slice(colon + 1).trim();
+  const trimmed = cmd.trim();
+  const space = trimmed.indexOf(" ");
+  const first = space === -1 ? trimmed : trimmed.substring(0, space);
+  if (argsPattern !== null) {
+    const rest = trimmed.includes(" ") ? trimmed.slice(trimmed.indexOf(" ") + 1).trim() : "";
+    if (
+      (cursorUe(commandPattern, first) || cursorUe(commandPattern, trimmed)) &&
+      cursorUe(argsPattern, rest)
+    ) {
+      return true;
+    }
+  }
+  return (
+    cursorUe(full, trimmed) ||
+    trimmed.startsWith(`${full} `) ||
+    cursorUe(full, first) ||
+    first === full
+  );
+}
+
+function cursorDenies(deny: readonly string[], cmd: string): boolean {
+  return deny.some((entry) => cursorMatchesShell(entry, cmd));
+}
+
 describe("cursor deny", () => {
+  it("cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal", async () => {
+    const perms = await loadShellPerms();
+    const deny = perms.buildCursorShellDeny();
+
+    // A backslash is literal to Cursor, so no entry may escape anything.
+    for (const entry of deny) {
+      expect(entry, `${entry} holds a backslash`).not.toContain("\\");
+    }
+    for (const entry of [
+      "Shell(rm -rf ${HOME})",
+      "Shell(rm -rf ${HOME}/)",
+      "Shell(rm -fr ${HOME})",
+      "Shell(rm -fr ${HOME}/)",
+    ]) {
+      expect(deny).toContain(entry);
+    }
+
+    // Each entry denies the sample it is written for, read by Cursor's own matcher.
+    for (const entry of deny) {
+      const inner = /^Shell\((.*)\)$/.exec(entry)![1]!;
+      const raw = inner.replace(/^([^\s:]+):/, "$1 ");
+      const sample = raw.replace(/\*/g, " ").replace(/\s+/g, " ").trim();
+      expect(cursorMatchesShell(entry, sample), `${entry}: ${sample}`).toBe(true);
+    }
+
+    // The real commands, under Cursor's matcher and the bkit model of it.
+    for (const cmd of ["rm -rf ${HOME}", "rm -rf ${HOME}/", "rm -fr ${HOME}", "rm -fr ${HOME}/"]) {
+      expect(cursorDenies(deny, cmd), `cursor matcher: ${cmd}`).toBe(true);
+      expect(perms.evaluateCursorShellVerdict(deny, cmd), `model: ${cmd}`).toBe("deny");
+    }
+
+    // `*` crosses `/` in Cursor's matcher: a force flag after a path argument is denied.
+    const pushLater = "git push origin feature/x --force";
+    expect(cursorDenies(deny, pushLater), `cursor matcher: ${pushLater}`).toBe(true);
+    expect(perms.evaluateCursorShellVerdict(deny, pushLater), `model: ${pushLater}`).toBe("deny");
+  });
+
+  it("cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone", async () => {
+    const perms = await loadShellPerms();
+    const hookVerdict = loadHookVerdict();
+    const deny = perms.buildCursorShellDeny();
+
+    for (const cmd of ['git commit -m "drop -n"', 'git commit -m "docs: never use --no-verify"']) {
+      expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("allow");
+      expect(perms.evaluateCursorShellVerdict(deny, cmd), `model: ${cmd}`).toBe("allow");
+      expect(cursorDenies(deny, cmd), `cursor matcher: ${cmd}`).toBe(false);
+    }
+    for (const cmd of [
+      "git commit -n -m x",
+      "git commit -nm x",
+      "git commit -m x --no-verify",
+      "git commit --no-verify --allow-empty -m x",
+    ]) {
+      expect(perms.evaluateCursorShellVerdict(deny, cmd), `model: ${cmd}`).toBe("deny");
+      expect(cursorDenies(deny, cmd), `cursor matcher: ${cmd}`).toBe(true);
+    }
+  });
+
   /** The command a `Shell(...)` entry is written to deny: `*` becomes a space, escapes drop. */
   function sampleForEntry(entry: string): string {
     const inner = /^Shell\((.*)\)$/.exec(entry)![1]!;
@@ -523,6 +627,24 @@ describe("shell-permissions — delimited home-root globs", () => {
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
 
+  it("shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand", async () => {
+    const perms = await loadShellPerms();
+    const hookVerdict = loadHookVerdict();
+    const claude = perms.buildClaudeShellPermissions();
+    const opencodeBash = perms.buildOpencodeShellPermissions();
+
+    for (const cmd of ["rm -rf / --no-preserve-root", "rm -fr / --no-preserve-root"]) {
+      expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
+      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("deny");
+      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("deny");
+    }
+    for (const cmd of ["rm -rf /tmp/x", "rm -rf ~/x"]) {
+      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+    }
+    expect(perms.verifyShellPermissionParity()).toEqual([]);
+  });
+
   it("shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index e1c6cb0f4..11d88eacf 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -230,6 +230,7 @@ function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
     for (const flags of rule.flagClusters) {
       for (const root of rmRootLiterals(rule)) {
         out.push(wrapClaudeBash(`${rule.program} ${flags} ${root}`));
+        out.push(wrapClaudeBash(`${rule.program} ${flags} ${root} *`));
       }
     }
     return out;
@@ -353,6 +354,7 @@ function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: Shell
     for (const flags of rule.flagClusters) {
       for (const root of rmRootLiterals(rule)) {
         out[`${rule.program} ${flags} ${root}`] = "deny";
+        out[`${rule.program} ${flags} ${root} *`] = "deny";
       }
     }
     return;
@@ -857,12 +859,10 @@ function codexExampleCommand(example: StarlarkValue): string {
   return example.map(codexExampleCommand).join(" ");
 }
 
-const escapeCursorGlob = (text: string): string => text.replace(/[\\*?{}[\]]/g, "\\$&");
-
 /**
  * The `permissions.deny` entries for `.cursor/cli.json`: `Shell(<command prefix>)` for each
  * first-position spelling, and `Shell(<exe>:<argument glob>)` where a flag may come later.
- * Cursor's `*` does not cross `/`, so an argument glob stops at a path argument and the hook holds that case.
+ * Cursor's glob turns `*` into any text (`/` included) and keeps every other character literal, so no entry escapes anything.
  */
 export function buildCursorShellDeny(): string[] {
   return [...new Set(cursorRowEntries().flatMap((row) => row.entries))];
@@ -874,18 +874,16 @@ function cursorRowEntries(): RowEntries[] {
     ...denyTable.map((rule) => ({ id: rule.id, entries: cursorEntriesForDenyRule(rule) })),
     ...backstopTierRows().map((row) => ({
       id: row.id,
-      entries: (row.arg0 ?? []).map((arg) => `Shell(${escapeCursorGlob(`git ${row.sub} ${arg}`)})`),
+      entries: (row.arg0 ?? []).map((arg) => `Shell(git ${row.sub} ${arg})`),
     })),
   ];
 }
 
 function cursorEntriesForDenyRule(rule: ShellDenyRule): string[] {
   const out = new Set<string>();
-  const prefix = (words: string): void => void out.add(`Shell(${escapeCursorGlob(words)})`);
+  const prefix = (words: string): void => void out.add(`Shell(${words})`);
   const argGlob = (exe: string, args: string[]): void =>
-    void out.add(
-      `Shell(${exe}:${args.map((a) => (a === "*" ? a : escapeCursorGlob(a))).join("")})`,
-    );
+    void out.add(`Shell(${exe}:${args.join("")})`);
   switch (rule.kind) {
     case "git": {
       const sub = rule.sub;
@@ -903,11 +901,11 @@ function cursorEntriesForDenyRule(rule: ShellDenyRule): string[] {
     case "git-no-verify": {
       for (const sub of [rule.commitSub, ...CODEX_NO_VERIFY_SUBS]) {
         prefix(`git ${sub} ${rule.longFlag}`);
-        argGlob("git", [sub, "*", ` ${rule.longFlag}`, "*"]);
+        argGlob("git", [sub, "*", ` ${rule.longFlag}`]);
       }
       const short = `-${rule.commitShortFlag}`;
-      prefix(`git ${rule.commitSub} ${short}`);
-      argGlob("git", [rule.commitSub, "*", ` ${short}`, "*"]);
+      prefix(`git ${rule.commitSub} ${short}*`);
+      argGlob("git", [rule.commitSub, "*", ` ${short}`]);
       break;
     }
     case "priv":
@@ -934,18 +932,12 @@ function cursorEntriesForDenyRule(rule: ShellDenyRule): string[] {
   return [...out];
 }
 
-/** A Cursor glob as a regular expression body: `*` and `?` stay inside one path segment, `\x` is a literal. */
+/** A Cursor glob as a regular expression body: `*` is any text (`/` included), every other character is a literal. */
 function cursorGlobSource(glob: string): string {
-  let out = "";
-  for (let i = 0; i < glob.length; i++) {
-    const ch = glob[i]!;
-    if (ch === "\\" && i + 1 < glob.length)
-      out += glob[++i]!.replace(/[.+^${}()|[\]\\*?]/g, "\\$&");
-    else if (ch === "*") out += "[^/]*";
-    else if (ch === "?") out += "[^/]";
-    else out += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
-  }
-  return out;
+  return glob
+    .split("*")
+    .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
+    .join(".*");
 }
 
 /**
@@ -973,12 +965,12 @@ export function evaluateCursorShellVerdict(deny: readonly string[], cmd: string)
   return denied ? "deny" : "allow";
 }
 
-/** The command a `Shell(...)` entry is written to deny: `*` becomes a space, escapes drop. */
+/** The command a `Shell(...)` entry is written to deny: `*` becomes a space. */
 function sampleCommandForCursorEntry(entry: string): string {
   const inner = /^Shell\((.*)\)$/s.exec(entry)?.[1] ?? entry;
   const colon = /^([^\s:]+):(.*)$/s.exec(inner);
   const raw = colon ? `${colon[1]} ${colon[2]}` : inner;
-  return raw.replace(/\\(.)/g, "$1").replace(/\*/g, " ").replace(/\s+/g, " ").trim();
+  return raw.replace(/\*/g, " ").replace(/\s+/g, " ").trim();
 }
 
 export type ParityHost = "claude" | "opencode" | "codex" | "cursor";
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 4224b59b8..22106b99f 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9888,23 +9888,37 @@ Bash(pnpm bkit manage end:*)
 ### deny-root-delete
 
 - tier: deny
-- count: 14
+- count: 28
 
 ```text
 Bash(rm -rf /)
+Bash(rm -rf / *)
 Bash(rm -rf ~)
+Bash(rm -rf ~ *)
 Bash(rm -rf ~/)
+Bash(rm -rf ~/ *)
 Bash(rm -rf $HOME)
+Bash(rm -rf $HOME *)
 Bash(rm -rf $HOME/)
+Bash(rm -rf $HOME/ *)
 Bash(rm -rf ${HOME})
+Bash(rm -rf ${HOME} *)
 Bash(rm -rf ${HOME}/)
+Bash(rm -rf ${HOME}/ *)
 Bash(rm -fr /)
+Bash(rm -fr / *)
 Bash(rm -fr ~)
+Bash(rm -fr ~ *)
 Bash(rm -fr ~/)
+Bash(rm -fr ~/ *)
 Bash(rm -fr $HOME)
+Bash(rm -fr $HOME *)
 Bash(rm -fr $HOME/)
+Bash(rm -fr $HOME/ *)
 Bash(rm -fr ${HOME})
+Bash(rm -fr ${HOME} *)
 Bash(rm -fr ${HOME}/)
+Bash(rm -fr ${HOME}/ *)
 ```
 
 ### deny-root-chmod
@@ -10046,19 +10060,33 @@ WebSearch
     "bkit manage end*": "deny",
     "pnpm bkit manage end*": "deny",
     "rm -rf /": "deny",
+    "rm -rf / *": "deny",
     "rm -rf ~": "deny",
+    "rm -rf ~ *": "deny",
     "rm -rf ~/": "deny",
+    "rm -rf ~/ *": "deny",
     "rm -rf $HOME": "deny",
+    "rm -rf $HOME *": "deny",
     "rm -rf $HOME/": "deny",
+    "rm -rf $HOME/ *": "deny",
     "rm -rf ${HOME}": "deny",
+    "rm -rf ${HOME} *": "deny",
     "rm -rf ${HOME}/": "deny",
+    "rm -rf ${HOME}/ *": "deny",
     "rm -fr /": "deny",
+    "rm -fr / *": "deny",
     "rm -fr ~": "deny",
+    "rm -fr ~ *": "deny",
     "rm -fr ~/": "deny",
+    "rm -fr ~/ *": "deny",
     "rm -fr $HOME": "deny",
+    "rm -fr $HOME *": "deny",
     "rm -fr $HOME/": "deny",
+    "rm -fr $HOME/ *": "deny",
     "rm -fr ${HOME}": "deny",
+    "rm -fr ${HOME} *": "deny",
     "rm -fr ${HOME}/": "deny",
+    "rm -fr ${HOME}/ *": "deny",
     "chmod -R 777 /": "deny",
     "chmod -R 777 / *": "deny",
     "git stash drop": "deny",
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 1f7185ca1..9417e47f8 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -548,7 +548,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling raise`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` does not cross `/`. Left to the hook: a later force or `--no-verify` flag when an argument before it holds `/`, `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling raise`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
diff --git a/.bkit/version b/.bkit/version
index 71ab202db..7aabee310 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "d34ccb499c3acea69a389dd984007a70e4f92ae44c72d8094f7164eb18edd939",
+    ".claude/settings.json": "077f6b27c2c2770557fee8a48997b266ab5e4c5414b43264a46e9cce167fd4db",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "19e2fb5bef3bf7ea19e3f8408c3fc65ec206be5ca35e42574ac649c3818a0b02",
+    ".opencode/opencode.json": "24ea1ac3c56aad001e4d0561ed1aa9b3020ba28fe0bd13e78cb7401d3da6dcc3",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "1c1e3b779ec580fb4226ff28915edbb19de6ad1faac4b678b27a7d814f31d165",
     ".claude/commands/bkit-debug.md": "862f6ed4e8daa155acb94eaa195e31592f553ea1aca37a1838d0e9e138067c74",
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "c1b34cd55d1e73140812432ec575971a2d417a856ecdff9f5cd23766bad99f9d",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "7152021e43b609811d9738d4f8766afc2075f3da0259f54b08eff1257384791a",
+    ".bkit/providers.md": "af9013b9c17cc5467e40f50c5eebfb1459b2ed981b05a3cba6f884bc554e86d8",
     ".bkit/prompts.md": "fac74cadf0adc5584c3d80c6b78e593954518342c63c4fe62c17e0c4d65a3af8",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "bbcf8d4cc4e61acc75732f66aa9c1ab2dfe7290ecd90b5de55d369a4e354a976",
@@ -261,7 +261,7 @@
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
     ".opencode/plugin/bkit-guardrails.js": "ec9f078eab65aa5a112e0aacac55ed4d16dd11ec2a557fbeef04146b1d99e634",
-    ".cursor/cli.json": "4cf91e949ae2750873d1c3543ca55681452981fb6b2f58a1ea09a6e9c63d6bae",
+    ".cursor/cli.json": "64a460ab930b6021224e2bf32e629667c0e0fb6f7915ba1c28251afe9f4f8eff",
     ".codex/rules/bkit.rules": "52b4063b4c5d8b07710b437b1592701ad38d082ce7d51be8d95fe2d431a8abdb"
   },
   "claudeAllowDerived": [
diff --git a/.claude/settings.json b/.claude/settings.json
index c138b9f01..c1fd968c3 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -240,19 +240,33 @@
       "Bash(bkit manage end:*)",
       "Bash(pnpm bkit manage end:*)",
       "Bash(rm -rf /)",
+      "Bash(rm -rf / *)",
       "Bash(rm -rf ~)",
+      "Bash(rm -rf ~ *)",
       "Bash(rm -rf ~/)",
+      "Bash(rm -rf ~/ *)",
       "Bash(rm -rf $HOME)",
+      "Bash(rm -rf $HOME *)",
       "Bash(rm -rf $HOME/)",
+      "Bash(rm -rf $HOME/ *)",
       "Bash(rm -rf ${HOME})",
+      "Bash(rm -rf ${HOME} *)",
       "Bash(rm -rf ${HOME}/)",
+      "Bash(rm -rf ${HOME}/ *)",
       "Bash(rm -fr /)",
+      "Bash(rm -fr / *)",
       "Bash(rm -fr ~)",
+      "Bash(rm -fr ~ *)",
       "Bash(rm -fr ~/)",
+      "Bash(rm -fr ~/ *)",
       "Bash(rm -fr $HOME)",
+      "Bash(rm -fr $HOME *)",
       "Bash(rm -fr $HOME/)",
+      "Bash(rm -fr $HOME/ *)",
       "Bash(rm -fr ${HOME})",
+      "Bash(rm -fr ${HOME} *)",
       "Bash(rm -fr ${HOME}/)",
+      "Bash(rm -fr ${HOME}/ *)",
       "Bash(chmod -R 777 /:*)",
       "Bash(git stash drop)",
       "Bash(git stash drop *)",
diff --git a/.cursor/cli.json b/.cursor/cli.json
index 2b98bb6cd..f5ef3ea48 100644
--- a/.cursor/cli.json
+++ b/.cursor/cli.json
@@ -29,17 +29,17 @@
       "Shell(git:push* -6f*)",
       "Shell(git:push* +*)",
       "Shell(git commit --no-verify)",
-      "Shell(git:commit* --no-verify*)",
+      "Shell(git:commit* --no-verify)",
       "Shell(git push --no-verify)",
-      "Shell(git:push* --no-verify*)",
+      "Shell(git:push* --no-verify)",
       "Shell(git merge --no-verify)",
-      "Shell(git:merge* --no-verify*)",
+      "Shell(git:merge* --no-verify)",
       "Shell(git rebase --no-verify)",
-      "Shell(git:rebase* --no-verify*)",
+      "Shell(git:rebase* --no-verify)",
       "Shell(git am --no-verify)",
-      "Shell(git:am* --no-verify*)",
-      "Shell(git commit -n)",
-      "Shell(git:commit* -n*)",
+      "Shell(git:am* --no-verify)",
+      "Shell(git commit -n*)",
+      "Shell(git:commit* -n)",
       "Shell(sudo)",
       "Shell(doas)",
       "Shell(pnpm publish)",
@@ -54,15 +54,15 @@
       "Shell(rm -rf ~/)",
       "Shell(rm -rf $HOME)",
       "Shell(rm -rf $HOME/)",
-      "Shell(rm -rf $\\{HOME\\})",
-      "Shell(rm -rf $\\{HOME\\}/)",
+      "Shell(rm -rf ${HOME})",
+      "Shell(rm -rf ${HOME}/)",
       "Shell(rm -fr /)",
       "Shell(rm -fr ~)",
       "Shell(rm -fr ~/)",
       "Shell(rm -fr $HOME)",
       "Shell(rm -fr $HOME/)",
-      "Shell(rm -fr $\\{HOME\\})",
-      "Shell(rm -fr $\\{HOME\\}/)",
+      "Shell(rm -fr ${HOME})",
+      "Shell(rm -fr ${HOME}/)",
       "Shell(chmod -R 777 /)",
       "Shell(git stash drop)",
       "Shell(git stash clear)"
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 39d1670b0..559501d83 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -75,19 +75,33 @@
       "bkit manage end*": "deny",
       "pnpm bkit manage end*": "deny",
       "rm -rf /": "deny",
+      "rm -rf / *": "deny",
       "rm -rf ~": "deny",
+      "rm -rf ~ *": "deny",
       "rm -rf ~/": "deny",
+      "rm -rf ~/ *": "deny",
       "rm -rf $HOME": "deny",
+      "rm -rf $HOME *": "deny",
       "rm -rf $HOME/": "deny",
+      "rm -rf $HOME/ *": "deny",
       "rm -rf ${HOME}": "deny",
+      "rm -rf ${HOME} *": "deny",
       "rm -rf ${HOME}/": "deny",
+      "rm -rf ${HOME}/ *": "deny",
       "rm -fr /": "deny",
+      "rm -fr / *": "deny",
       "rm -fr ~": "deny",
+      "rm -fr ~ *": "deny",
       "rm -fr ~/": "deny",
+      "rm -fr ~/ *": "deny",
       "rm -fr $HOME": "deny",
+      "rm -fr $HOME *": "deny",
       "rm -fr $HOME/": "deny",
+      "rm -fr $HOME/ *": "deny",
       "rm -fr ${HOME}": "deny",
+      "rm -fr ${HOME} *": "deny",
       "rm -fr ${HOME}/": "deny",
+      "rm -fr ${HOME}/ *": "deny",
       "chmod -R 777 /": "deny",
       "chmod -R 777 / *": "deny",
       "git stash drop": "deny",
diff --git a/DETAILS.md b/DETAILS.md
index e0f95d4ac..44c0c4062 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -348,7 +348,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>491 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>490 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index d91ab06d3..bff7d2d26 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -84,6 +84,7 @@ function claudePatternsForDenyRule(rule) {
         for (const flags of rule.flagClusters) {
             for (const root of rmRootLiterals(rule)) {
                 out.push(wrapClaudeBash(`${rule.program} ${flags} ${root}`));
+                out.push(wrapClaudeBash(`${rule.program} ${flags} ${root} *`));
             }
         }
         return out;
@@ -202,6 +203,7 @@ function appendOpencodeDenyEntries(out, rule) {
         for (const flags of rule.flagClusters) {
             for (const root of rmRootLiterals(rule)) {
                 out[`${rule.program} ${flags} ${root}`] = "deny";
+                out[`${rule.program} ${flags} ${root} *`] = "deny";
             }
         }
         return;
@@ -640,11 +642,10 @@ function codexExampleCommand(example) {
         return example;
     return example.map(codexExampleCommand).join(" ");
 }
-const escapeCursorGlob = (text) => text.replace(/[\\*?{}[\]]/g, "\\$&");
 /**
  * The `permissions.deny` entries for `.cursor/cli.json`: `Shell(<command prefix>)` for each
  * first-position spelling, and `Shell(<exe>:<argument glob>)` where a flag may come later.
- * Cursor's `*` does not cross `/`, so an argument glob stops at a path argument and the hook holds that case.
+ * Cursor's glob turns `*` into any text (`/` included) and keeps every other character literal, so no entry escapes anything.
  */
 export function buildCursorShellDeny() {
     return [...new Set(cursorRowEntries().flatMap((row) => row.entries))];
@@ -655,14 +656,14 @@ function cursorRowEntries() {
         ...denyTable.map((rule) => ({ id: rule.id, entries: cursorEntriesForDenyRule(rule) })),
         ...backstopTierRows().map((row) => ({
             id: row.id,
-            entries: (row.arg0 ?? []).map((arg) => `Shell(${escapeCursorGlob(`git ${row.sub} ${arg}`)})`),
+            entries: (row.arg0 ?? []).map((arg) => `Shell(git ${row.sub} ${arg})`),
         })),
     ];
 }
 function cursorEntriesForDenyRule(rule) {
     const out = new Set();
-    const prefix = (words) => void out.add(`Shell(${escapeCursorGlob(words)})`);
-    const argGlob = (exe, args) => void out.add(`Shell(${exe}:${args.map((a) => (a === "*" ? a : escapeCursorGlob(a))).join("")})`);
+    const prefix = (words) => void out.add(`Shell(${words})`);
+    const argGlob = (exe, args) => void out.add(`Shell(${exe}:${args.join("")})`);
     switch (rule.kind) {
         case "git": {
             const sub = rule.sub;
@@ -682,11 +683,11 @@ function cursorEntriesForDenyRule(rule) {
         case "git-no-verify": {
             for (const sub of [rule.commitSub, ...CODEX_NO_VERIFY_SUBS]) {
                 prefix(`git ${sub} ${rule.longFlag}`);
-                argGlob("git", [sub, "*", ` ${rule.longFlag}`, "*"]);
+                argGlob("git", [sub, "*", ` ${rule.longFlag}`]);
             }
             const short = `-${rule.commitShortFlag}`;
-            prefix(`git ${rule.commitSub} ${short}`);
-            argGlob("git", [rule.commitSub, "*", ` ${short}`, "*"]);
+            prefix(`git ${rule.commitSub} ${short}*`);
+            argGlob("git", [rule.commitSub, "*", ` ${short}`]);
             break;
         }
         case "priv":
@@ -717,21 +718,12 @@ function cursorEntriesForDenyRule(rule) {
     }
     return [...out];
 }
-/** A Cursor glob as a regular expression body: `*` and `?` stay inside one path segment, `\x` is a literal. */
+/** A Cursor glob as a regular expression body: `*` is any text (`/` included), every other character is a literal. */
 function cursorGlobSource(glob) {
-    let out = "";
-    for (let i = 0; i < glob.length; i++) {
-        const ch = glob[i];
-        if (ch === "\\" && i + 1 < glob.length)
-            out += glob[++i].replace(/[.+^${}()|[\]\\*?]/g, "\\$&");
-        else if (ch === "*")
-            out += "[^/]*";
-        else if (ch === "?")
-            out += "[^/]";
-        else
-            out += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
-    }
-    return out;
+    return glob
+        .split("*")
+        .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
+        .join(".*");
 }
 /**
  * Mirrors Cursor's shell matcher: `Shell(x)` matches when `x` globs the command, the command starts
@@ -756,12 +748,12 @@ export function evaluateCursorShellVerdict(deny, cmd) {
     });
     return denied ? "deny" : "allow";
 }
-/** The command a `Shell(...)` entry is written to deny: `*` becomes a space, escapes drop. */
+/** The command a `Shell(...)` entry is written to deny: `*` becomes a space. */
 function sampleCommandForCursorEntry(entry) {
     const inner = /^Shell\((.*)\)$/s.exec(entry)?.[1] ?? entry;
     const colon = /^([^\s:]+):(.*)$/s.exec(inner);
     const raw = colon ? `${colon[1]} ${colon[2]}` : inner;
-    return raw.replace(/\\(.)/g, "$1").replace(/\*/g, " ").replace(/\s+/g, " ").trim();
+    return raw.replace(/\*/g, " ").replace(/\s+/g, " ").trim();
 }
 const PARITY_HOSTS = ["claude", "opencode", "codex", "cursor"];
 /** Hook rows the generated permission-file rules never cover: the other lost-work and production tier rows plus the inline hook checks. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 05749f72f..21cf38e19 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>491 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>490 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -324,7 +324,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_opencode["opencode<br/>12 symbols · 1 files"]
       end
       n_bkit_core_engine_install_project_docs["project-docs<br/>64 symbols · 1 files"]
-      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>63 symbols · 1 files"]
+      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>62 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>22 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 42b12d0be..3a3f4873c 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -613,3 +613,6 @@
 {"schema":3,"ts":1796542750617,"firstTs":1796539495238,"updates":2,"kind":"deferral","key":"1173-skip-gateguard-checklists-challenge-low-bkit-core-hooks-guardrails-shell-js-48","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1173-skip-gateguard-checklists","bdcaeec98",".bkit/core/hooks/guardrails-shell.js:39"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent at the repository root runs `prettier --write ..` or `eslint --fix ../`, which rewrites every file of the checkout, and gets no shell advisory, because `scratchTarget` counts a folder that contains the checkout as outside the repository","description":"Closed by bdcaeec98 (1173 task 10). `scratchTarget` in `.bkit/core/hooks/guardrails-shell.js:39` now counts a target outside the checkout as scratch only when it lies in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`), so an ancestor folder such as `..` is no longer scratch and keeps its `unresolved-target` uncertainty.","source":".bkit/core/hooks/guardrails-shell.js:48","status":"CLOSED"}
 {"schema":3,"ts":1796542750618,"firstTs":1796539495239,"updates":2,"kind":"deferral","key":"1173-skip-gateguard-checklists-challenge-low-bkit-core-hooks-guardrails-cmd-js-294","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1173-skip-gateguard-checklists","bdcaeec98","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-3.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent in a linked worktree placed beside the main checkout (`git worktree add ../repo-a`), or in any worktree of a bare repository, runs `sed -i s/a/b/ ../repo-b/src/a.ts` into a sibling worktree of the same repository and gets no output, because only the main checkout is exempt from \"outside the repository\"","description":"Closed by bdcaeec98 (1173 task 10, owner answer in build-decision-1-3.md). Outside the checkout, only the system temp folders count as scratch, and the main-checkout exemption (`mainCheckout`, `editMainCheckout`) is deleted, so a write into a sibling worktree or any other checkout keeps its advisory on both channels.","source":".bkit/core/hooks/guardrails-cmd.js:294","status":"CLOSED"}
 {"schema":3,"ts":1796542750619,"firstTs":1796539495240,"updates":2,"kind":"deferral","key":"1173-skip-gateguard-checklists-challenge-low-bkit-core-hooks-gateguard-engine-js-446","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1173-skip-gateguard-checklists","bdcaeec98"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An archive from outside, extracted into `tmp/pkg`, holds a `.git` file reading `gitdir: .` and a FIFO named `commondir`; while the agent's working directory is inside it, every shell write and every retried edit-tool write to a file outside that folder hangs the guardrails and GateGuard hooks until the host kills them","description":"Closed by bdcaeec98 (1173 task 10). `editMainCheckout` and its `commondir` read are deleted from `.bkit/core/hooks/gateguard-engine.js` and the rendered hooks, so the hooks no longer open `commondir` and cannot wait on a FIFO there.","source":".bkit/core/hooks/gateguard-engine.js:446","status":"CLOSED"}
+{"schema":3,"ts":1796604964254,"firstTs":1796604964254,"updates":1,"kind":"deferral","key":"1171-use-each-host-challenge-low-bkit-core-engine-install-shell-permissions-ts-1129","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1171-use-each-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A table edit that writes a Codex `match` example its own `prefix_rule` does not match passes `verifyShellPermissionParity`, and Codex then refuses to load `.codex/rules/bkit.rules` as a whole (\"expected every example to match at least one rule\")","description":"LOW build challenge finding at .bkit/core/engine/install/shell-permissions.ts:1129: A table edit that writes a Codex `match` example its own `prefix_rule` does not match passes `verifyShellPermissionParity`, and Codex then refuses to load `.codex/rules/bkit.rules` as a whole (\"expected every example to match at least one rule\"). Done when: the Codex example loop (:1129-1142) also runs each `match` example through `evaluateCodexShellVerdict` on that rule's own text (expect `deny`) and each `not_match` example (expect `allow`), and pushes a finding line on a mismatch, so the parity gate fails on every rules file that `codex execpolicy` rejects; `verifyShellPermissionParity()` on the built file still returns no findings","source":".bkit/core/engine/install/shell-permissions.ts:1129","status":"OPEN"}
+{"schema":3,"ts":1796604964256,"firstTs":1796604964256,"updates":1,"kind":"deferral","key":"1171-use-each-host-challenge-low-bkit-core-engine-install-shell-permissions-ts-223","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1171-use-each-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On Claude and OpenCode, `git -C ../wt commit -m \"render the stash drop row\"` is refused, because the new `git -* stash drop*` and `git -* stash clear*` rows match those words inside a commit message after a global option, which the hook allows","description":"LOW build challenge finding at .bkit/core/engine/install/shell-permissions.ts:223: On Claude and OpenCode, `git -C ../wt commit -m \"render the stash drop row\"` is refused, because the new `git -* stash drop*` and `git -* stash clear*` rows match those words inside a commit message after a global option, which the hook allows. Done when: no agent can settle it: Claude's and OpenCode's `*` matches any text, so no row shape keeps `git -C <dir> stash drop` on those host lists without also matching the same words inside a quoted argument after a global option. The owner decides whether `gitSubGlobs` keeps the `git -* <sub> <arg>*` form (the false refusal becomes a declared row in the plan Edge Cases, against Success Criteria \"No host rule denies a command the hook allows\") or drops it and lists `git -C <dir> stash drop` as hook-only on Claude and OpenCode","source":".bkit/core/engine/install/shell-permissions.ts:223","status":"OPEN"}
+{"schema":3,"ts":1796604964257,"firstTs":1796604964257,"updates":1,"kind":"deferral","key":"1171-use-each-host-challenge-low-bkit-core-hooks-guardrails-tiers-js-1115","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1171-use-each-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent that rewrites `.cursor/cli.json` through the shell or an edit tool (for example to add an MCP allow) silently drops Cursor's new hard-deny list, because that file is the only host deny-list file the guard does not treat as a live permission file","description":"LOW build challenge finding at .bkit/core/hooks/guardrails-tiers.js:1115: An agent that rewrites `.cursor/cli.json` through the shell or an edit tool (for example to add an MCP allow) silently drops Cursor's new hard-deny list, because that file is the only host deny-list file the guard does not treat as a live permission file. Done when: the `.cursor` entry of `LIVE_FILE_PATTERNS` in `.bkit/core/hooks/guardrails-tiers.js` (:1115) and of `EDIT_LIVE_PATTERNS` in `.bkit/core/hooks/gateguard-engine.js` (:386) also matches `cli.json`, so a shell write, removal or edit-tool edit of `.cursor/cli.json` gets the `live-file-write` hard deny on all five hosts, the same as `.claude/settings.json`, `.opencode/opencode.json` and `.codex/rules/*`; the two lists stay identical, and `docs/security.md` § Shell-Edit Inspection and `.bkit/core/.bkit/providers.md` name the file among the live permission files. LOW because Cursor's guard hook is `failClosed`, so the deny list matters only when the hook is missing, and `bkit check` reports a changed `.cursor/cli.json` as drift.","source":".bkit/core/hooks/guardrails-tiers.js:1115","status":"OPEN"}
