diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index dbf4ef674..26ee3017c 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -599,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push (`--force`, `--force-with-lease`, `--force-if-includes` and `-{u,v,q,n,d,4,6}f*` in any argument position, `-f` only directly after `push`, directly after `origin` or at the end, `+refspec` only directly after `origin`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), `-f` and `+refspec` in every other position (Claude checks some commands as one piece, so a wider row would also refuse an ordinary push followed by ` -f` or ` +`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the Claude column's hard-deny rows, with wider `-f` and `+refspec` rows, into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; apart from `-f` and `+refspec`, the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 2e658ada3..208d14abd 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -1279,6 +1279,41 @@ describe("permissions-parity", () => {
     expect(renderedShellGateMismatches()).toEqual([]);
   });
 
+  it("Claude's deny rows let an ordinary push run when a plus or -f stands later in the command", () => {
+    const { deny } = claudePermissions();
+    const ordinary = [
+      "git push origin feat/x 2>&1 | tail -5; date -u +%FT%TZ",
+      "git push origin feat/x; rm -f nothing.txt",
+    ];
+    for (const cmd of ordinary) {
+      // Claude Code checks these as one piece, so each row sees the whole text, unsplit.
+      const refusedBy = deny
+        .filter((row) => row.startsWith("Bash("))
+        .filter((row) => claudeRuleMatches(row.slice("Bash(".length, -1), cmd));
+      expect({ cmd, refusedBy }).toEqual({ cmd, refusedBy: [] });
+    }
+  });
+
+  it("Claude's deny rows hold the narrower force-push patterns and none of the four old ones", () => {
+    const narrower = [
+      "Bash(git push* origin +*)",
+      "Bash(git -* push* origin +*)",
+      "Bash(git push * -f)",
+      "Bash(git push* origin -f *)",
+      "Bash(git -* push -f*)",
+      "Bash(git -* push* -f)",
+      "Bash(git -* push* origin -f *)",
+    ];
+    const old = [
+      "Bash(git push * +*)",
+      "Bash(git -* push* +*)",
+      "Bash(git push * -f*)",
+      "Bash(git -* push* -f*)",
+    ];
+    const held = claudePermissions().deny.filter((row) => [...narrower, ...old].includes(row));
+    expect(held.sort()).toEqual(narrower.sort());
+  });
+
   const RETRY_LINE = /Repeat the same call to proceed/;
   let hostCalls = 0;
   function cursorVerdict(payload: unknown): Verdict {
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index f4c429119..bc2f149b9 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -279,18 +279,23 @@ function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
     out.push(wrapClaudeBash(`git ${sub} * ${lf}`));
     out.push(wrapClaudeBash(`git ${sub} * ${lf} *`));
   }
+  // Claude checks some commands as one piece, so a short flag or refspec row is tied to
+  // `origin`, the subcommand or the end: a later `+` or `-f` in the command does not match.
   for (const sf of rule.shortFlags) {
-    out.push(wrapClaudeBash(`git ${sub} * -${sf}*`));
+    out.push(wrapClaudeBash(`git ${sub} * -${sf}`));
+    out.push(wrapClaudeBash(`git ${sub}* origin -${sf} *`));
   }
-  out.push(wrapClaudeBash(`git ${sub} * ${rule.refspecPrefix}*`));
+  out.push(wrapClaudeBash(`git ${sub}* origin ${rule.refspecPrefix}*`));
   for (const lf of rule.longFlags) {
     out.push(wrapClaudeBash(`git -* ${sub}* ${lf}`));
     out.push(wrapClaudeBash(`git -* ${sub}* ${lf} *`));
   }
   for (const sf of rule.shortFlags) {
-    out.push(wrapClaudeBash(`git -* ${sub}* -${sf}*`));
+    out.push(wrapClaudeBash(`git -* ${sub} -${sf}*`));
+    out.push(wrapClaudeBash(`git -* ${sub}* -${sf}`));
+    out.push(wrapClaudeBash(`git -* ${sub}* origin -${sf} *`));
   }
-  out.push(wrapClaudeBash(`git -* ${sub}* ${rule.refspecPrefix}*`));
+  out.push(wrapClaudeBash(`git -* ${sub}* origin ${rule.refspecPrefix}*`));
   for (const sf of rule.shortFlags) {
     for (const pfx of rule.clusterPrefixes) {
       out.push(wrapClaudeBash(`git ${sub}* -${pfx}${sf}*`));
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 38c087b40..5271ae70c 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -25,6 +25,7 @@ import {
 import { stripManagedBlock, detectMarkerStyle } from "./managed-block";
 import { renderOpencodeJson } from "./modules/opencode";
 import { CURSOR_HOOK_EVENTS } from "./manifest";
+import { renderClaudeSettingsJson } from "./shell-permissions";
 import type { PreflightFinding } from "../checks/before/index";
 
 // ---------------------------------------------------------------------------
@@ -1719,10 +1720,41 @@ it("retired settings entries — find and prune › upgrade removes the v6.3.0 t
   });
 });
 
+it("an upgrade removes the four old force-push rows and keeps the person's rows", () => {
+  const old = [
+    "Bash(git push * +*)",
+    "Bash(git -* push* +*)",
+    "Bash(git push * -f*)",
+    "Bash(git -* push* -f*)",
+  ];
+  const mine = ["Bash(git push * +release*)", "Read(./secrets/**)"];
+  const src = path.join(tmpDir, "template-settings.json");
+  const dst = path.join(tmpDir, ".claude", "settings.json");
+  fs.mkdirSync(path.dirname(dst), { recursive: true });
+  fs.writeFileSync(src, renderClaudeSettingsJson(), "utf-8");
+  fs.writeFileSync(
+    dst,
+    JSON.stringify({ permissions: { deny: [...old, ...mine] } }, null, 2) + "\n",
+    "utf-8",
+  );
+
+  writeTier2JsonContained(src, dst, false, makeWriteSet());
+  const onDisk = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+    permissions: { deny: string[] };
+  };
+  expect(onDisk.permissions.deny.filter((row) => old.includes(row))).toEqual([]);
+  expect(onDisk.permissions.deny).toEqual(expect.arrayContaining(mine));
+
+  // A second upgrade changes nothing.
+  const firstRun = fs.readFileSync(dst, "utf-8");
+  writeTier2JsonContained(src, dst, false, makeWriteSet());
+  expect(fs.readFileSync(dst, "utf-8")).toBe(firstRun);
+});
+
 it("retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row and the v6.3.0 text-ceiling deny", () => {
   const claudeRows = RETIRED_SETTINGS_ENTRIES.filter((e) => e.file === ".claude/settings.json");
   expect(claudeRows).toHaveLength(
-    12 + V620_CLAUDE_ASKS.length + OVER_BROAD_CLAUDE_ROOT_ROWS.length + 1,
+    12 + V620_CLAUDE_ASKS.length + OVER_BROAD_CLAUDE_ROOT_ROWS.length + 1 + 4,
   );
   const keys = claudeRows.map((e) => `${e.file}|${e.path}|${e.value}`);
   expect(keys).toEqual(
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 90e1a05fb..b74684ea7 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -664,6 +664,17 @@ export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
     path: "permissions.deny",
     value: "Bash(pnpm bkit:text:ceiling raise:*)",
   },
+  // Shipped through v6.4.0: `*` matches any text, so these also refused ordinary pushes.
+  ...[
+    "Bash(git push * +*)",
+    "Bash(git -* push* +*)",
+    "Bash(git push * -f*)",
+    "Bash(git -* push* -f*)",
+  ].map((value) => ({
+    file: ".claude/settings.json",
+    path: "permissions.deny",
+    value,
+  })),
   // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push is a hard deny, and Claude evaluates deny before allow.
   {
     file: ".claude/settings.json",
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 69889661e..db96a9501 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10518,7 +10518,7 @@ One `### {name}` section per pattern group: `- tier:`, `- rule:`, `- count:`, th
 
 - tier: deny
 - rule: destructive-git-prohibited, force-push
-- count: 45
+- count: 48
 
 ```text
 Bash(git push --force)
@@ -10542,16 +10542,19 @@ Bash(git push * --force-with-lease)
 Bash(git push * --force-with-lease *)
 Bash(git push * --force-if-includes)
 Bash(git push * --force-if-includes *)
-Bash(git push * -f*)
-Bash(git push * +*)
+Bash(git push * -f)
+Bash(git push* origin -f *)
+Bash(git push* origin +*)
 Bash(git -* push* --force)
 Bash(git -* push* --force *)
 Bash(git -* push* --force-with-lease)
 Bash(git -* push* --force-with-lease *)
 Bash(git -* push* --force-if-includes)
 Bash(git -* push* --force-if-includes *)
-Bash(git -* push* -f*)
-Bash(git -* push* +*)
+Bash(git -* push -f*)
+Bash(git -* push* -f)
+Bash(git -* push* origin -f *)
+Bash(git -* push* origin +*)
 Bash(git push* -uf*)
 Bash(git -* push* -uf*)
 Bash(git push* -vf*)
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 42e7aa262..2210c59fe 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -599,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push (`--force`, `--force-with-lease`, `--force-if-includes` and `-{u,v,q,n,d,4,6}f*` in any argument position, `-f` only directly after `push`, directly after `origin` or at the end, `+refspec` only directly after `origin`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), `-f` and `+refspec` in every other position (Claude checks some commands as one piece, so a wider row would also refuse an ordinary push followed by ` -f` or ` +`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the Claude column's hard-deny rows, with wider `-f` and `+refspec` rows, into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; apart from `-f` and `+refspec`, the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
diff --git a/.bkit/version b/.bkit/version
index e0ac5cd1a..5394dbf83 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.4.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "2b1f2e2e253299128da80f7e6c3846a784e3af80223fa849d3df90ee7c4c2d7c",
+    ".claude/settings.json": "ec872645f413939ba19e772b64b16675e0633e18acf0a4738f6bb20fa2a7a0c5",
     "AGENTS.md": "7d613324e0056f521f4e10a6a2fd395e37b721210622c2138bcaef0abb7b7e37",
     "CLAUDE.md": "53037efeae1de1ba570c753ed8ed0e5a772b1914ed676d91315d505022699758",
     ".gitattributes": "dca245fc9d91bf0a6b7266e07c3325b44287adbfe1a9ca36e99785d4b44c1451",
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "36f4fc87e32e4778bf6ba3d3d6e78aa9c730ac0ff143335c1d280fa5eef6315f",
-    ".bkit/providers.md": "b339da51535aac7b785fb6cc4b055f7a8125b9a839a5dc16ccd242cb546368ab",
+    ".bkit/providers.md": "3fa9ff2f03e5bdf858785b1a763dff9c977fd728f3fa49250b69221f6a2fb5bb",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
     ".bkit/workflows.md": "0bacefe896594de05897f15a4d1580cbbf8558d7587a09dd01dd351615e53e06",
diff --git a/.claude/settings.json b/.claude/settings.json
index 8a076b03c..5c5735003 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -203,16 +203,19 @@
       "Bash(git push * --force-with-lease *)",
       "Bash(git push * --force-if-includes)",
       "Bash(git push * --force-if-includes *)",
-      "Bash(git push * -f*)",
-      "Bash(git push * +*)",
+      "Bash(git push * -f)",
+      "Bash(git push* origin -f *)",
+      "Bash(git push* origin +*)",
       "Bash(git -* push* --force)",
       "Bash(git -* push* --force *)",
       "Bash(git -* push* --force-with-lease)",
       "Bash(git -* push* --force-with-lease *)",
       "Bash(git -* push* --force-if-includes)",
       "Bash(git -* push* --force-if-includes *)",
-      "Bash(git -* push* -f*)",
-      "Bash(git -* push* +*)",
+      "Bash(git -* push -f*)",
+      "Bash(git -* push* -f)",
+      "Bash(git -* push* origin -f *)",
+      "Bash(git -* push* origin +*)",
       "Bash(git push* -uf*)",
       "Bash(git -* push* -uf*)",
       "Bash(git push* -vf*)",
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index 6f15a57f1..aa4d3371b 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -130,18 +130,23 @@ function claudePatternsForDenyRule(rule) {
         out.push(wrapClaudeBash(`git ${sub} * ${lf}`));
         out.push(wrapClaudeBash(`git ${sub} * ${lf} *`));
     }
+    // Claude checks some commands as one piece, so a short flag or refspec row is tied to
+    // `origin`, the subcommand or the end: a later `+` or `-f` in the command does not match.
     for (const sf of rule.shortFlags) {
-        out.push(wrapClaudeBash(`git ${sub} * -${sf}*`));
+        out.push(wrapClaudeBash(`git ${sub} * -${sf}`));
+        out.push(wrapClaudeBash(`git ${sub}* origin -${sf} *`));
     }
-    out.push(wrapClaudeBash(`git ${sub} * ${rule.refspecPrefix}*`));
+    out.push(wrapClaudeBash(`git ${sub}* origin ${rule.refspecPrefix}*`));
     for (const lf of rule.longFlags) {
         out.push(wrapClaudeBash(`git -* ${sub}* ${lf}`));
         out.push(wrapClaudeBash(`git -* ${sub}* ${lf} *`));
     }
     for (const sf of rule.shortFlags) {
-        out.push(wrapClaudeBash(`git -* ${sub}* -${sf}*`));
+        out.push(wrapClaudeBash(`git -* ${sub} -${sf}*`));
+        out.push(wrapClaudeBash(`git -* ${sub}* -${sf}`));
+        out.push(wrapClaudeBash(`git -* ${sub}* origin -${sf} *`));
     }
-    out.push(wrapClaudeBash(`git -* ${sub}* ${rule.refspecPrefix}*`));
+    out.push(wrapClaudeBash(`git -* ${sub}* origin ${rule.refspecPrefix}*`));
     for (const sf of rule.shortFlags) {
         for (const pfx of rule.clusterPrefixes) {
             out.push(wrapClaudeBash(`git ${sub}* -${pfx}${sf}*`));
diff --git a/dist/install/write.js b/dist/install/write.js
index 8d78596d3..e7308ae66 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -542,6 +542,17 @@ export const RETIRED_SETTINGS_ENTRIES = [
         path: "permissions.deny",
         value: "Bash(pnpm bkit:text:ceiling raise:*)",
     },
+    // Shipped through v6.4.0: `*` matches any text, so these also refused ordinary pushes.
+    ...[
+        "Bash(git push * +*)",
+        "Bash(git -* push* +*)",
+        "Bash(git push * -f*)",
+        "Bash(git -* push* -f*)",
+    ].map((value) => ({
+        file: ".claude/settings.json",
+        path: "permissions.deny",
+        value,
+    })),
     // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push is a hard deny, and Claude evaluates deny before allow.
     {
         file: ".claude/settings.json",
diff --git a/docs/migrations.md b/docs/migrations.md
index 78a3029a6..46efeaac2 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -56,6 +56,7 @@
 | Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push is a hard deny, and Claude evaluates deny before allow). The eight root-delete rows `Bash(rm -rf /*)`, `Bash(rm -rf ~/*)`, `Bash(rm -rf $HOME/*)`, `Bash(rm -rf ${HOME}/*)`, `Bash(rm -fr /*)`, `Bash(rm -fr ~/*)`, `Bash(rm -fr $HOME/*)` and `Bash(rm -fr ${HOME}/*)` in `permissions.deny` of `.claude/settings.json` → removed the same way; shipped in `v6.2.0`, dropped in `v6.3.0`, because Claude reads `*` as any text, so they denied a temp-folder delete the hook allows. `Bash(pnpm bkit:text:ceiling raise:*)` in `permissions.deny` of `.claude/settings.json` → removed the same way; shipped in `v6.3.0`, dropped in `v6.4.0`, because `bkit:text:ceiling` has no `raise` command. The bare root rows (`Bash(rm -rf /)`, `Bash(rm -rf ~/)` and the rest) are still generated and stay. An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Arbitrary caller lists may retire `permissions.allow` entries and `bkit-*` hook commands under `hooks.<event>` (a row with `hook: true`, which strips the command from its group, drops an emptied group and keeps the person's hooks) only; superseded `permissions.deny` or `permissions.ask` rows and map keys must be registered in `RETIRED_SETTINGS_ENTRIES`. `bkit check` reports every retired entry of any host file through `retired-settings-entry`, and `bkit upgrade` names each removal. Add one list line and one row here per later retired entry. | up to 6.3.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired v6.2.0 shipped Claude asks removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `pruneRetiredSettingsEntries`) | The 41 `permissions.ask` rows `v6.2.0` shipped in `.claude/settings.json` → removed by exact match: `Bash(sudo:*)`, `Bash(doas:*)`, `Bash(brew install:*)`, `Bash(pnpm publish:*)`, `Bash(npm publish:*)`, `Bash(bun publish:*)`, `Bash(git reset --hard:*)`, `Bash(git clean -fd:*)`, `Bash(git clean -fdx:*)`, `Bash(git filter-branch:*)`, `Bash(git checkout -- .:*)`, `Bash(git restore .:*)`, `Bash(git stash drop:*)`, `Bash(git stash clear:*)`, `Bash(git rebase -i:*)`, `Bash(gh repo delete:*)`, `Bash(gh pr close:*)`, `Bash(gh release delete:*)`, `Bash(git reset *--hard*)`, `Bash(git -* reset *--hard*)`, `Bash(git clean -*f*)`, `Bash(git checkout *.)`, `Bash(git checkout * . *)`, `Bash(git restore *.)`, `Bash(git restore * . *)`, `Bash(git rebase * -i)`, `Bash(git rebase * -i *)`, `Bash(git rebase *--interactive*)`, `Bash(git * --no-verify)`, `Bash(git * --no-verify *)`, `Bash(git commit -n*)`, `Bash(git commit * -n)`, `Bash(git commit * -n *)`, `Bash(*bkit*tests jump*)`, `Bash(*cli.js tests jump*)`, `Bash(*cli.ts tests jump*)`, `Read(./.env)`, `Read(./.env.*)`, `Read(./**/.env)`, `Read(./**/.env.*)`, `Read(./.bkit/.env)`. Shipped through `v6.2.0`, dropped in `v6.3.0`: the shipped permission files carry no ask rule, and the shell guard refuses the commands once or denies them. A person's own ask rows stay. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired OpenCode permission entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, `reportRetiredSettingsEntries`); `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | A map-key row of `RETIRED_SETTINGS_ENTRIES` for `.opencode/opencode.json`: the key held under its `permission.<map>` with exactly the retired value → removed before `deepMergeJson`, unless the rendered template still ships the key (any value). A retired key held with another value is kept, and `bkit upgrade` warns that it holds another value. The exception is a key whose held value the same run replaces with the shipped one (a `permission.webfetch` map of `"allow"` rows): it is neither kept nor warned about. A hook command or event key taken from the person's file is named on one line. `bkit check` names a retired key still held (`retired-settings-entry`), and `bkit upgrade` prints one line per removed key. The `"ask"` keys in `permission.bash` (shipped through `v6.2.0`, `curl *` / `wget *` and every generated shell ask): `sudo *`, `doas *`, `brew install*`, `pnpm publish*`, `npm publish*`, `bun publish*`, `curl *`, `wget *`, `git push*`, `git -* push*`, `git push * --force-with-lease*`, `git reset*`, `git -* reset*`, `git reset --hard*`, `git clean -fd*`, `git clean -fdx*`, `git filter-branch*`, `git checkout -- .*`, `git restore .*`, `git stash*`, `git -* stash*`, `git stash drop*`, `git stash clear*`, `git rebase -i*`, `gh repo delete*`, `gh pr close*`, `gh pr merge*`, `gh release delete*`, `git reset *--hard*`, `git -* reset *--hard*`, `git clean -*f*`, `git checkout *.`, `git checkout * . *`, `git restore *.`, `git restore * . *`, `git rebase * -i`, `git rebase * -i *`, `git rebase *--interactive*`, `git * --no-verify`, `git * --no-verify *`, `git commit -n*`, `git commit * -n`, `git commit * -n *`, `*bkit*tests jump*`, `*cli.js tests jump*`, `*cli.ts tests jump*`. The `"ask"` keys `*.env` and `*.env.*` in `permission.read` and `*` in `permission.webfetch` (shipped through `v6.2.0`); the template now ships `permission.webfetch` as `"allow"`. The `"deny"` keys `rm -rf /*`, `rm -rf ~/*`, `rm -rf $HOME/*`, `rm -rf ${HOME}/*`, `rm -fr /*`, `rm -fr ~/*`, `rm -fr $HOME/*`, `rm -fr ${HOME}/*` and `chmod -R 777 /*` in `permission.bash`, shipped in `v6.2.0` and dropped in `v6.3.0`, because OpenCode reads `*` as any text, so they denied a temp-folder delete or `chmod` the hook allows. The `"deny"` key `pnpm bkit:text:ceiling raise*` in `permission.bash`, shipped in `v6.3.0` and dropped in `v6.4.0`, because `bkit:text:ceiling` has no `raise` command. A `permission` map for a key the template ships as a plain string (`webfetch`) is kept only when it holds a row whose value is not `"allow"`; a map of `"allow"` rows, such as the `*<host>*` rows `v6.1.0` to `v6.2.0` wrote, is replaced by the shipped string. The bare root keys (`rm -rf /`, `rm -rf ~/`, `chmod -R 777 /` and the rest) and every other `"deny"` key are still generated from `SHELL_DENY_TABLE`, so install and upgrade keep them. Consumer-owned keys and any key with another effect stay untouched. Add one list line and one release range here per later retired key. | up to 6.3.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/install/modules/opencode.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired wide Claude force-push rows removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `pruneRetiredSettingsEntries`) | `Bash(git push * +*)`, `Bash(git push * -f*)` (shipped `v5.2.3` through `v6.4.0`), `Bash(git -* push* +*)` and `Bash(git -* push* -f*)` (shipped `v5.3.0` through `v6.4.0`) in `permissions.deny` of `.claude/settings.json` → removed by exact match, and the narrower rows of the current template are added. `*` matches any text, so the wide rows also refused an ordinary push followed by ` +` or ` -f` later in the command. A person's own rows stay, and a second run changes nothing. | 5.2.3-6.4.0 | `.bkit/core/engine/install/write.test.ts` (`an upgrade removes the four old force-push rows and keeps the person's rows`) |
 | Retired Cursor `sessionStop` hook entry removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | The hook command `echo '[bkit] session stopped'` under `hooks.sessionStop` of `.cursor/hooks.json` → removed like the other hook rows, and the `sessionStop` key is dropped once the prune empties it; shipped `v2.0.0` through `v6.3.0`, replaced by the `sessionEnd` entry. `sessionStop` is no Cursor event, so Cursor refused the whole file and ran no bkit hook. A consumer entry under `sessionStop` and an edited echo command stay, and `bkit check` reports any unknown event key (`cursor-hooks-unknown-event`). Install / upgrade prints one removed-entry line; a second run changes nothing. | 2.0.0-6.3.0 | `.bkit/core/engine/install/write.test.ts` (`writeTier2JsonContained — retired Cursor sessionStop echo entry`); `.bkit/core/engine/install/modules/core.integration.test.ts` (fixture `tests/fixtures/shipped-text/da97be38/.cursor/hooks.json`) |
 
 ## Detect-only guards
