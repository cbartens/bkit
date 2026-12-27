diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 9c8a4f5b4..38e0278f3 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -655,16 +655,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -691,7 +707,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 7fd305540..f8b5dc6b7 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -635,16 +635,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -671,7 +687,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
@@ -708,7 +724,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 }
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -1165,6 +1182,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- Shell command unwrapping: shared across all five guardrails hooks.
 // Needs `path` in scope and `matchParen` / `lexShell` from `shell-lex.js`.
 
@@ -3484,19 +3588,6 @@ function hitTier(hit, location, ctx) {
   return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
-/**
- * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
- * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
- */
-function secretFileKind(filePath) {
-  const p = String(filePath || "").replace(/\\/g, "/");
-  if (!p) return null;
-  if (mayNameKeyFile(p)) return "key";
-  const base = p.split("/").pop() || p;
-  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
-  return null;
-}
-
 /** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
 const NON_READING_HEADS = new Set([
   "ls",
@@ -3583,8 +3674,6 @@ function shellSecretRead(cmds) {
   return null;
 }
 
-/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
-const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
 /** Programs that print the content of the files they are given. */
 const CONTENT_READERS = new Set(
   "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
@@ -3595,77 +3684,6 @@ const CONTENT_READERS = new Set(
 const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
 /** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
 const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
-/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
-const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
-  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
-);
-const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
-
-/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
-function globClassSource(raw) {
-  const negated = raw.startsWith("!") || raw.startsWith("^");
-  const body = negated ? raw.slice(1) : raw;
-  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
-  if (!body) return "\\[" + esc(raw) + "\\]";
-  let out = "";
-  for (let i = 0; i < body.length; i++) {
-    if (i + 2 < body.length && body[i + 1] === "-") {
-      const lo = body[i];
-      const hi = body[i + 2];
-      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
-      i += 2;
-    } else {
-      out += esc(body[i]);
-    }
-  }
-  if (!out) return negated ? "." : "(?!.)";
-  return `[${negated ? "^" : ""}${out}]`;
-}
-
-/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
-function globSource(glob) {
-  let re = "";
-  for (let i = 0; i < glob.length; i++) {
-    const ch = glob[i];
-    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
-    if (ch === "*") re += ".*";
-    else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
-    else if (ch === "{" && close > 0) {
-      re +=
-        "(?:" +
-        glob
-          .slice(i + 1, close)
-          .split(",")
-          .map(globSource)
-          .join("|") +
-        ")";
-    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
-    if (close > 0 && (ch === "[" || ch === "{")) i = close;
-  }
-  return re;
-}
-
-/**
- * Whether a file word names a private-key file, or is a glob that can match one: a glob
- * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
- * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
- */
-function mayNameKeyFile(word) {
-  const p = String(word || "").replace(/\\/g, "/");
-  if (PRIVATE_KEY_RE.test(p)) return true;
-  if (!/[*?[{]/.test(p)) return false;
-  let base = null;
-  try {
-    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
-  } catch {
-    base = null;
-  }
-  if (!base) return false;
-  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
-  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
-}
-
 /** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
 function namesEnvFile(word) {
   return secretFileKind(word) === "env";
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index cc1ff5906..cd19b7c09 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -43,7 +43,8 @@ const path = require("node:path");
 const crypto = require("node:crypto");
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -500,6 +501,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -722,7 +810,8 @@ function repeatReadMessage(repeats, cwd) {
 /**
  * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
  * trackable, or no target repeats an earlier read of the same unchanged file by the
- * same (session, agent). Records every trackable target. Fail-open: a log write error
+ * same (session, agent). Records every trackable target except an env or private-key file:
+ * guardrails refuses those, so a refused read must not count as read. Fail-open: a log write error
  * still returns the note and the process keeps the log, so a long-lived host (opencode)
  * still sees its repeats.
  */
@@ -736,6 +825,8 @@ function repeatReadAdvice(targets, sessionId, agentId, cwd) {
   let changed = false;
 
   for (const target of targets) {
+    const secret = secretFileKind(target.file);
+    if (secret === "env" || secret === "key") continue;
     const stat = fs.statSync(target.file, { throwIfNoEntry: false });
     if (!stat || !stat.isFile()) continue;
     const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 859d615a6..027bdc8dc 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -318,12 +318,12 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex on the session plus the `agent_id` its subagent payloads carry, Cursor on the session because its payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
-| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); ReadGuard never logs an `.env` or private-key read, so a guardrails refusal never blocks the retry on any host (Antigravity CLI 1.6.1 included). Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once, except Claude plan mode's own plan file under `~/.claude/plans/` | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold exempts only Claude Code's `~/.claude/plans/` files; the Antigravity App `/swarm` coordinator's `plan.json` path is not verified (no probe has recorded it), so on Antigravity the hold still applies to it |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
@@ -335,7 +335,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Host | Refused once, then the retry | Production ask | User-level permission file |
 | --- | --- | --- | --- |
 | Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
-| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id, so it consumes a hold the parent's call set | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
+| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id but carries its own `agent_id`, so its first refused-once call is held after the parent's | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
 | Cursor IDE 3.35.11 | With the shipped `.cursor/hooks.json`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
 | Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
@@ -463,7 +463,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once.
+- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once. The one exemption is a real path under Claude's own `~/.claude/plans/` on Claude Code; the Antigravity coordinator `plan.json` path is unverified and not exempt.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
@@ -500,13 +500,13 @@ Uninstall strips the block and leaves the consumer's driver working. `bkit-guard
 **Subagents:** not exempt on any host. Dedup is per (session, agent, file) wherever the host names the agent.
 
 - Claude: a subagent shares its parent's `session_id`. Its `agent_id` keys its own dedup, so it gets its own checklist.
-- Codex: tool payloads carry the parent's `session_id` inside a subagent, and no agent id.
+- Codex: tool payloads carry the parent's `session_id` inside a subagent, plus the subagent's own `agent_id` and `agent_type` (measured on Codex CLI 0.179.0 with a `spawn_agent` subagent: the parent's payload has neither field, the subagent's `agent_id` and `transcript_path` stay the same across its calls, `turn_id` is per turn and is not used). The hold and dedup keys use `agent_id`.
 - Antigravity: each `invoke_subagent` child runs in its own fresh conversation (`conversationId`), so it gets its own checklist.
-- Cursor: no subagent marker.
+- Cursor: no subagent marker. No Cursor `Task` probe has run (the `cursor-agent` binary here is Grok Build 2.0.25, not Cursor IDE), so Cursor holds stay keyed on the conversation.
 - OpenCode: a subagent runs in its own session.
 - Antigravity App `/swarm` workers run no bkit hook at all (§ Antigravity).
 
-On Codex and Cursor a subagent editing a file its parent already touched gets no checklist.
+On Cursor a subagent editing a file its parent already touched gets no checklist.
 
 **Deny mode, per host:**
 
@@ -564,6 +564,17 @@ These are conservative limits, not measured visibility guarantees. A target whos
 
 `BKIT_GATEGUARD=off` silences the advice and leaves the independent shell protections in place.
 
+### Subagent payload probes
+
+Measured 2026-12-26 in a throwaway scratch consumer with synthetic data and a payload-logging hook, since removed.
+
+<!-- prettier-ignore -->
+| Host | Result |
+| --- | --- |
+| Codex CLI 0.179.0 (`codex exec`, `spawn_agent` subagent) | The subagent's `PreToolUse` payload adds `agent_id` and `agent_type`; the parent's has neither. `session_id` is the parent's. `agent_id` and `transcript_path` stay the same across the subagent's calls; `turn_id` is a per-turn id, so it is not used as a key. Hold keys use `agent_id` |
+| Antigravity App 2.41.3 `/swarm` | Not probed: it needs a person in the app (steps in the build log). The coordinator `plan.json` path is unverified, so no Antigravity exemption exists |
+| Cursor | Not probed: the `cursor-agent` binary on the build machine is Grok Build 2.0.25, which is not Cursor IDE. Cursor's documented hooks name `subagent_id` only on `subagentStart`, so Cursor holds stay keyed on the conversation until a probe proves a discriminator |
+
 ### ReadGuard
 
 An advisory repeat-read hook, on all five hosts. When the same agent reads a line range it already read in this conversation, and the file is unchanged since (same mtime and size), the read gets a note: use the earlier output, and re-read only if it left context (summarised, or read by another agent).
@@ -571,6 +582,7 @@ An advisory repeat-read hook, on all five hosts. When the same agent reads a lin
 - It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines; Antigravity App 2.0 `read_file` caps each call at 800 lines, and `ByteOffset > 0` byte-continuation calls pass straight through untracked; OpenCode → whole file).
 - It tracks plain shell reads via shared `lexShell` (`shell-lex.js`): `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count, backslash-escaped spaces included. Pipes, lists, a trailing `;` / `&` / `|` / `&&` / `||`, any redirect (`2>err`, `>&-`, `>&2` and a dangling `>` / `<` included), an unclosed quote, substitutions, globs and other programs are not tracked.
 - Ranges merge per file. A changed file starts a fresh log.
+- A target that `secretFileKind` classifies as an `.env` / `.env.*` file (not `.env.example`) or a private-key file is never logged: guardrails refuses it, so a refused read does not count as read and its identical retry gets no repeat-read note. Example files and ordinary files repeat as before.
 
 It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readguard-<uid>/`; kept in memory when that cannot be written), with a 24h TTL. `BKIT_READGUARD=off` → disabled.
 
@@ -587,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 - Codex has no read tool, so it tracks shell reads only.
 - Cursor runs `.cursor/hooks/bkit-readguard.cjs` only once `.cursor/hooks.json` loads, and on Grok Build only with `cursor_hook_entries` on (§ Guardrails). In a repo that also installs Claude, Cursor shows the note from the `.claude/settings.json` hook instead.
-- Codex and Cursor tool payloads carry no subagent id, and Codex subagents share the parent `session_id`, so a subagent can be told about its parent's read. The note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
+- Codex payloads carry a subagent's own `agent_id`, so its read log is separate. Cursor tool payloads carry no subagent id, so a Cursor subagent can be told about its parent's read; the note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
 
diff --git a/.bkit/core/.codex/hooks/bkit-gateguard.cjs b/.bkit/core/.codex/hooks/bkit-gateguard.cjs
index 9f38cb7aa..8ec00e18c 100644
--- a/.bkit/core/.codex/hooks/bkit-gateguard.cjs
+++ b/.bkit/core/.codex/hooks/bkit-gateguard.cjs
@@ -22,8 +22,8 @@
 //     flips it to a deny ramp; that is a config change, NOT a code change.
 //   - FAIL OPEN: one top-level catch swallows every error and exits 0.
 //   - SUBAGENTS INCLUDED: a subagent edit is an edit. Codex reports the parent's
-//     session_id inside a subagent and no agent id, so dedup cannot separate them.
-//   - DEDUP: warns once per (session, file), state in the OS temp dir, GC'd after 24h.
+//     session_id inside a subagent plus the subagent's own agent_id, so each agent keeps its own dedup.
+//   - DEDUP: warns once per (session, agent, file), state in the OS temp dir, GC'd after 24h.
 //
 // MODES (BKIT_GATEGUARD): unset → advisory [DEFAULT] | "off" → no-op | "deny" → block first
 // touch per file, then allow the retry.  BKIT_ALLOW_CONFIG_EDIT=1 suppresses the gate-config
@@ -79,8 +79,8 @@ function parseApplyPatchTargets(command, cwd) {
 // Pure: takes the already-parsed hook payload, returns the advisory to emit or
 // null. Never touches process.stdin / process.stdout — the driver below owns both.
 // Subagents are NOT exempt: dedup is per (session, agent, file). Codex tool payloads
-// carry the parent's session_id inside a subagent and no agent id, so a Codex subagent
-// is not told apart from its parent.
+// carry the parent's session_id inside a subagent plus its own agent_id, which keys the
+// subagent apart from its parent.
 function bkitGateguard(payload) {
   if (process.env.BKIT_GATEGUARD === "off") return null;
   if (!EDIT_TOOLS.has(payload.tool_name)) return null;
diff --git a/.bkit/core/.codex/hooks/bkit-guardrails.cjs b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
index 44e1a3abc..cbc64f43e 100644
--- a/.bkit/core/.codex/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
@@ -204,7 +204,7 @@ function bkitGuardrails(payload) {
     ...hookContext(payload),
     approvalsReviewer: () => latestReviewer(payload.transcript_path),
   };
-  const decision = decideShell(cmd, ctx, payload.session_id);
+  const decision = decideShell(cmd, ctx, dedupKey(payload.session_id, payload.agent_id));
   return decision.verdict === "allow" ? null : decision;
 }
 
diff --git a/.bkit/core/.codex/hooks/bkit-readguard.cjs b/.bkit/core/.codex/hooks/bkit-readguard.cjs
index 0aa0553f9..5e2d3d409 100644
--- a/.bkit/core/.codex/hooks/bkit-readguard.cjs
+++ b/.bkit/core/.codex/hooks/bkit-readguard.cjs
@@ -17,9 +17,8 @@
 //   - ADVISORY ONLY: emits `additionalContext`, never blocks.
 //   - FAIL OPEN: one top-level catch swallows every error and exits 0.
 //   - PER AGENT: keyed by (session_id, agent_id when present). Codex tool payloads
-//     carry the parent's session_id inside subagents and no agent id, so a subagent can
-//     see the parent's reads; the note tells the agent to re-read when the earlier
-//     output is not in its context.
+//     carry the parent's session_id inside a subagent plus the subagent's own
+//     agent_id, so a subagent never inherits its parent's reads.
 //   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.
 //
 // MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.
diff --git a/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts b/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts
index 1acd01b55..d8cc1f4be 100644
--- a/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts
@@ -157,6 +157,34 @@ describe("installed Codex hook commands", () => {
     expect((r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision).toBe("deny");
   });
 
+  it("a subagent's first cat .env is held after the parent's hold", () => {
+    // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
+    // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json;
+    // https://developers.openai.com/codex/hooks, Subagent hooks use the parent session id).
+    const command = commandFor("PreToolUse", "bkit-guardrails.cjs");
+    const cwd = path.join(consumer, "src");
+    const session = newSession();
+    const catEnv = {
+      session_id: session,
+      hook_event_name: "PreToolUse",
+      tool_name: "Bash",
+      tool_input: { command: "cat .env" },
+    };
+    const decision = (r: ReturnType<typeof runCommand>) =>
+      (r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision;
+
+    const parentFirst = runCommand(command, cwd, catEnv);
+    expect(decision(parentFirst), parentFirst.stdout).toBe("deny");
+
+    // The subagent shares the parent's session id: its own first call is still held.
+    const subagentFirst = runCommand(command, cwd, { ...catEnv, agent_id: "sub-1" });
+    expect(decision(subagentFirst)).toBe("deny");
+
+    // The subagent's identical retry runs; the parent's retry runs too.
+    expect(decision(runCommand(command, cwd, { ...catEnv, agent_id: "sub-1" }))).not.toBe("deny");
+    expect(decision(runCommand(command, cwd, catEnv))).not.toBe("deny");
+  });
+
   it("control: with the scripts missing at the git root every command prints nothing and exits 0", () => {
     const cwd = path.join(control, "src");
     const commands = Object.values(hooksJson.hooks)
diff --git a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
index 0f360336d..f073b5e47 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
@@ -420,3 +420,28 @@ describe("gateguard hook — shell and notebook advice (shared identity)", () =>
     ).toBe("");
   });
 });
+
+describe("gateguard hook — host plan file", () => {
+  it("plan-mode write under ~/.claude/plans is not held", () => {
+    // Claude plan mode writes its own plan file under `~/.claude/plans/`, outside the repository.
+    // Only real paths there are exempt; every other outside-repo write is still refused once.
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(GENERATED, "plan-repo-")));
+    fs.writeFileSync(path.join(repo, "package.json"), JSON.stringify({ name: "plan-scratch" }));
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    expect(spawnSync("git", ["init", "-q"], { cwd: repo, env }).status).toBe(0);
+
+    const plan = path.join(os.homedir(), ".claude", "plans", "bkit-plan-mode-test.md");
+    const planned = run(editPayload(plan, newSession(), { tool_name: "Write", cwd: repo }));
+    expect(planned.status).toBe(0);
+    const plannedHso = hookOutput(planned);
+    expect(plannedHso["permissionDecision"]).toBeUndefined();
+    expect(JSON.stringify(plannedHso)).not.toContain("lies outside the repository");
+
+    // A sibling folder that only shares the prefix is no plan file: it is held once.
+    const sibling = path.join(os.homedir(), ".claude", "plans-other", "x.md");
+    const held = hookOutput(run(editPayload(sibling, newSession(), { cwd: repo })));
+    expect(held["permissionDecision"]).toBe("deny");
+    expect(String(held["permissionDecisionReason"])).toContain("lies outside the repository");
+  });
+});
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index be4128f29..fed2c0d27 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -1869,3 +1869,61 @@ it("shell advice › every gateguard bundle holds what shellTargetBlocks calls",
     process.env.TMPDIR = saved;
   }
 });
+
+it("each host exempts only its own plan file", async () => {
+  // Claude plan mode writes under `~/.claude/plans/`. No other host, and no other outside-repo
+  // path on Claude, is exempt: those are still refused once.
+  await inEditTierRepo(async () => {
+    const claudePlan = path.join(os.homedir(), ".claude", "plans", "bkit-parity-plan.md");
+    const notPlan = path.join(os.homedir(), ".claude", "plans-other", "bkit-parity-plan.md");
+
+    const own = await editCalls("claude", claudePlan, 2);
+    expect(own[0].blocked, "claude plan file").toBe(false);
+    expect(own[0].advisory, "claude plan file").not.toContain("lies outside the repository");
+
+    for (const host of HOSTS) {
+      const other = await editCalls(host, notPlan, 1);
+      expect(other[0].blocked, `${host}: another outside-repo path`).toBe(true);
+      expect(other[0].advisory, `${host}: another outside-repo path`).toContain(
+        "lies outside the repository",
+      );
+    }
+    for (const host of HOSTS.filter((h) => h !== "claude")) {
+      const foreign = await editCalls(host, claudePlan, 1);
+      expect(foreign[0].blocked, `${host}: Claude's plan path`).toBe(true);
+      expect(foreign[0].advisory, `${host}: Claude's plan path`).toContain(
+        "lies outside the repository",
+      );
+    }
+  });
+});
+
+it("a Codex subagent gets its own first-edit checklist", async () => {
+  // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
+  // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json).
+  await inEditTierRepo(async () => {
+    const file = "src/subagent-checklist.ts";
+    touchInRepo(file);
+    const session = newSession();
+    const spawnCodex = (agentId?: string) => {
+      const res = spawnSync("node", [CODEX_HOOK], {
+        input: JSON.stringify({
+          tool_name: "apply_patch",
+          tool_input: {
+            command: `*** Begin Patch\n*** Update File: ${file}\n@@\n-before\n+after\n*** End Patch`,
+          },
+          session_id: session,
+          agent_id: agentId,
+          cwd: process.cwd(),
+        }),
+        encoding: "utf-8",
+        env: { ...process.env, BKIT_GATEGUARD: undefined },
+      });
+      return res.stdout;
+    };
+    expect(spawnCodex(), "parent first edit").toContain("First edit to");
+    expect(spawnCodex(), "parent second edit").not.toContain("First edit to");
+    expect(spawnCodex("sub-1"), "subagent first edit").toContain("First edit to");
+    expect(spawnCodex("sub-1"), "subagent second edit").not.toContain("First edit to");
+  });
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index 9659b91da..9ae7597f0 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -104,6 +104,41 @@ describe("antigravity guardrails.cjs — secret-file reads (view_file + read_fil
         }
       });
 
+      it("the identical .env retry passes guardrails and ReadGuard", () => {
+        // Both hooks see every call: the refusal must leave nothing ReadGuard reads as a repeat.
+        const readguard = path.join(GENERATED, "readguard.cjs");
+        fs.writeFileSync(
+          readguard,
+          readTemplate(path.resolve(".bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs")),
+        );
+        const dir = fs.mkdtempSync(path.join(GENERATED, "rg-env-"));
+        const envFile = path.join(dir, ".env");
+        fs.writeFileSync(
+          envFile,
+          Array.from({ length: 50 }, (_, i) => `K${i}=v`).join("\n") + "\n",
+        );
+        const conversation = newConversation();
+        const args = { Path: envFile, AbsolutePath: envFile, StartLine: 1, EndLine: 20 };
+        const both = () => {
+          const input = JSON.stringify({
+            conversationId: conversation,
+            toolCall: { name: tool, args },
+            workspacePaths: [dir],
+          });
+          const call = (hook: string) => {
+            const res = spawnSync("node", [hook], { input, encoding: "utf-8" });
+            expect(res.status).toBe(0);
+            return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
+          };
+          return { guardrails: call(HOOK), readguard: call(readguard) };
+        };
+        const first = both();
+        expect(first.guardrails.decision).toBe("deny");
+        const retry = both();
+        expect(retry.guardrails.decision).toBe("allow");
+        expect(retry.readguard).toEqual({ decision: "allow" });
+      });
+
       it("allows ordinary files and the documented .env.example", () => {
         expect(view(path.join(GENERATED, "src", "index.ts"), newConversation(), tool)).toEqual({
           decision: "allow",
diff --git a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
index 8efe8024b..b88b64c08 100644
--- a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
@@ -154,6 +154,7 @@ function runCodex(c: Call): string {
         session_id: c.session,
         cwd: WORK,
         hook_event_name: "PreToolUse",
+        agent_id: c.agentId,
       },
       c.env,
     ),
@@ -536,8 +537,45 @@ describe("readguard behaviour parity — state folders", () => {
   });
 });
 
+describe("readguard parity — secret files and Codex subagents", () => {
+  it("a secret-file read is never logged as read", async () => {
+    // A `.env` or private-key read is refused by guardrails and never recorded, so the
+    // identical retry gets no repeat-read note on any host.
+    for (const name of [".env", "id_rsa"]) {
+      for (const host of HOSTS) {
+        counter += 1;
+        const dir = path.join(WORK, `secrets-${counter}`);
+        fs.mkdirSync(dir);
+        const file = path.join(dir, name);
+        fs.writeFileSync(file, Array.from({ length: 100 }, (_, i) => `K${i}=v`).join("\n") + "\n");
+        const session = newSession();
+        const call: Call = { session, read: { file, start: 1, end: 30 } };
+        expect(await run(host, call), `${host} ${name} first read`).toBe("");
+        expect(await run(host, call), `${host} ${name} identical second read`).toBe("");
+      }
+    }
+  });
+
+  it("a Codex subagent's read log is separate from its parent's", async () => {
+    // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
+    // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json).
+    const session = newSession();
+    const file = newFile();
+    await run("codex", { session, read: { file, start: 1, end: 30 } });
+    expect(
+      await run("codex", { session, agentId: "sub-1", read: { file, start: 1, end: 30 } }),
+    ).toBe("");
+    expect(
+      await run("codex", { session, agentId: "sub-1", read: { file, start: 1, end: 30 } }),
+    ).toContain("lines 1-30");
+    expect(await run("codex", { session, read: { file, start: 1, end: 30 } })).toContain(
+      "lines 1-30",
+    );
+  });
+});
+
 describe("readguard parity — documented deviations", () => {
-  it("only Claude separates a subagent sharing its parent's session id", async () => {
+  it("Claude separates a subagent sharing its parent's session id", async () => {
     const session = newSession();
     const file = newFile();
     await run("claude", { session, read: { file, start: 1, end: 30 } });
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 7072ec594..e2bee9710 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -493,16 +493,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -529,7 +545,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 5477e0562..226907125 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -687,19 +687,6 @@ function hitTier(hit, location, ctx) {
   return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
-/**
- * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
- * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
- */
-function secretFileKind(filePath) {
-  const p = String(filePath || "").replace(/\\/g, "/");
-  if (!p) return null;
-  if (mayNameKeyFile(p)) return "key";
-  const base = p.split("/").pop() || p;
-  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
-  return null;
-}
-
 /** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
 const NON_READING_HEADS = new Set([
   "ls",
@@ -786,8 +773,6 @@ function shellSecretRead(cmds) {
   return null;
 }
 
-/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
-const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
 /** Programs that print the content of the files they are given. */
 const CONTENT_READERS = new Set(
   "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
@@ -798,77 +783,6 @@ const CONTENT_READERS = new Set(
 const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
 /** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
 const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
-/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
-const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
-  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
-);
-const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
-
-/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
-function globClassSource(raw) {
-  const negated = raw.startsWith("!") || raw.startsWith("^");
-  const body = negated ? raw.slice(1) : raw;
-  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
-  if (!body) return "\\[" + esc(raw) + "\\]";
-  let out = "";
-  for (let i = 0; i < body.length; i++) {
-    if (i + 2 < body.length && body[i + 1] === "-") {
-      const lo = body[i];
-      const hi = body[i + 2];
-      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
-      i += 2;
-    } else {
-      out += esc(body[i]);
-    }
-  }
-  if (!out) return negated ? "." : "(?!.)";
-  return `[${negated ? "^" : ""}${out}]`;
-}
-
-/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
-function globSource(glob) {
-  let re = "";
-  for (let i = 0; i < glob.length; i++) {
-    const ch = glob[i];
-    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
-    if (ch === "*") re += ".*";
-    else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
-    else if (ch === "{" && close > 0) {
-      re +=
-        "(?:" +
-        glob
-          .slice(i + 1, close)
-          .split(",")
-          .map(globSource)
-          .join("|") +
-        ")";
-    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
-    if (close > 0 && (ch === "[" || ch === "{")) i = close;
-  }
-  return re;
-}
-
-/**
- * Whether a file word names a private-key file, or is a glob that can match one: a glob
- * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
- * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
- */
-function mayNameKeyFile(word) {
-  const p = String(word || "").replace(/\\/g, "/");
-  if (PRIVATE_KEY_RE.test(p)) return true;
-  if (!/[*?[{]/.test(p)) return false;
-  let base = null;
-  try {
-    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
-  } catch {
-    base = null;
-  }
-  if (!base) return false;
-  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
-  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
-}
-
 /** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
 function namesEnvFile(word) {
   return secretFileKind(word) === "env";
diff --git a/.bkit/core/hooks/readguard-engine.js b/.bkit/core/hooks/readguard-engine.js
index 808280bdb..4a69eb675 100644
--- a/.bkit/core/hooks/readguard-engine.js
+++ b/.bkit/core/hooks/readguard-engine.js
@@ -220,7 +220,8 @@ function repeatReadMessage(repeats, cwd) {
 /**
  * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
  * trackable, or no target repeats an earlier read of the same unchanged file by the
- * same (session, agent). Records every trackable target. Fail-open: a log write error
+ * same (session, agent). Records every trackable target except an env or private-key file:
+ * guardrails refuses those, so a refused read must not count as read. Fail-open: a log write error
  * still returns the note and the process keeps the log, so a long-lived host (opencode)
  * still sees its repeats.
  */
@@ -234,6 +235,8 @@ function repeatReadAdvice(targets, sessionId, agentId, cwd) {
   let changed = false;
 
   for (const target of targets) {
+    const secret = secretFileKind(target.file);
+    if (secret === "env" || secret === "key") continue;
     const stat = fs.statSync(target.file, { throwIfNoEntry: false });
     if (!stat || !stat.isFile()) continue;
     const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
diff --git a/.bkit/core/hooks/shell-lex.js b/.bkit/core/hooks/shell-lex.js
index 3d411af91..687239592 100644
--- a/.bkit/core/hooks/shell-lex.js
+++ b/.bkit/core/hooks/shell-lex.js
@@ -1,5 +1,6 @@
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -455,3 +456,90 @@ function lexShell(text, st = null, depth = 0) {
   readHeredocBodies(text.length);
   return items;
 }
+
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d16a77312..87328f65b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -409,3 +409,4 @@
 {"schema":3,"ts":1798212113865,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":33,"lastConfirmed":1798212113865}
 {"schema":3,"ts":1798211695879,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":6,"lastConfirmed":1798211695879}
 {"schema":3,"ts":1798211750998,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":5,"lastConfirmed":1798211750998}
+{"schema":3,"ts":1798271469399,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798271469399}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 119c9efef..367bad68c 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -318,12 +318,12 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex on the session plus the `agent_id` its subagent payloads carry, Cursor on the session because its payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
-| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); ReadGuard never logs an `.env` or private-key read, so a guardrails refusal never blocks the retry on any host (Antigravity CLI 1.6.1 included). Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once, except Claude plan mode's own plan file under `~/.claude/plans/` | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold exempts only Claude Code's `~/.claude/plans/` files; the Antigravity App `/swarm` coordinator's `plan.json` path is not verified (no probe has recorded it), so on Antigravity the hold still applies to it |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
@@ -335,7 +335,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Host | Refused once, then the retry | Production ask | User-level permission file |
 | --- | --- | --- | --- |
 | Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
-| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id, so it consumes a hold the parent's call set | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
+| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id but carries its own `agent_id`, so its first refused-once call is held after the parent's | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
 | Cursor IDE 3.35.11 | With the shipped `.cursor/hooks.json`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
 | Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
@@ -463,7 +463,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once.
+- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once. The one exemption is a real path under Claude's own `~/.claude/plans/` on Claude Code; the Antigravity coordinator `plan.json` path is unverified and not exempt.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
@@ -500,13 +500,13 @@ Uninstall strips the block and leaves the consumer's driver working. `bkit-guard
 **Subagents:** not exempt on any host. Dedup is per (session, agent, file) wherever the host names the agent.
 
 - Claude: a subagent shares its parent's `session_id`. Its `agent_id` keys its own dedup, so it gets its own checklist.
-- Codex: tool payloads carry the parent's `session_id` inside a subagent, and no agent id.
+- Codex: tool payloads carry the parent's `session_id` inside a subagent, plus the subagent's own `agent_id` and `agent_type` (measured on Codex CLI 0.179.0 with a `spawn_agent` subagent: the parent's payload has neither field, the subagent's `agent_id` and `transcript_path` stay the same across its calls, `turn_id` is per turn and is not used). The hold and dedup keys use `agent_id`.
 - Antigravity: each `invoke_subagent` child runs in its own fresh conversation (`conversationId`), so it gets its own checklist.
-- Cursor: no subagent marker.
+- Cursor: no subagent marker. No Cursor `Task` probe has run (the `cursor-agent` binary here is Grok Build 2.0.25, not Cursor IDE), so Cursor holds stay keyed on the conversation.
 - OpenCode: a subagent runs in its own session.
 - Antigravity App `/swarm` workers run no bkit hook at all (§ Antigravity).
 
-On Codex and Cursor a subagent editing a file its parent already touched gets no checklist.
+On Cursor a subagent editing a file its parent already touched gets no checklist.
 
 **Deny mode, per host:**
 
@@ -564,6 +564,17 @@ These are conservative limits, not measured visibility guarantees. A target whos
 
 `BKIT_GATEGUARD=off` silences the advice and leaves the independent shell protections in place.
 
+### Subagent payload probes
+
+Measured 2026-12-26 in a throwaway scratch consumer with synthetic data and a payload-logging hook, since removed.
+
+<!-- prettier-ignore -->
+| Host | Result |
+| --- | --- |
+| Codex CLI 0.179.0 (`codex exec`, `spawn_agent` subagent) | The subagent's `PreToolUse` payload adds `agent_id` and `agent_type`; the parent's has neither. `session_id` is the parent's. `agent_id` and `transcript_path` stay the same across the subagent's calls; `turn_id` is a per-turn id, so it is not used as a key. Hold keys use `agent_id` |
+| Antigravity App 2.41.3 `/swarm` | Not probed: it needs a person in the app (steps in the build log). The coordinator `plan.json` path is unverified, so no Antigravity exemption exists |
+| Cursor | Not probed: the `cursor-agent` binary on the build machine is Grok Build 2.0.25, which is not Cursor IDE. Cursor's documented hooks name `subagent_id` only on `subagentStart`, so Cursor holds stay keyed on the conversation until a probe proves a discriminator |
+
 ### ReadGuard
 
 An advisory repeat-read hook, on all five hosts. When the same agent reads a line range it already read in this conversation, and the file is unchanged since (same mtime and size), the read gets a note: use the earlier output, and re-read only if it left context (summarised, or read by another agent).
@@ -571,6 +582,7 @@ An advisory repeat-read hook, on all five hosts. When the same agent reads a lin
 - It tracks read-tool calls (`offset` / `limit`, `StartLine` / `EndLine`; no limit → first 2000 lines; Antigravity App 2.0 `read_file` caps each call at 800 lines, and `ByteOffset > 0` byte-continuation calls pass straight through untracked; OpenCode → whole file).
 - It tracks plain shell reads via shared `lexShell` (`shell-lex.js`): `cat FILE`, `sed -n 'A,Bp' FILE`, and `head` / `tail` with a line count, backslash-escaped spaces included. Pipes, lists, a trailing `;` / `&` / `|` / `&&` / `||`, any redirect (`2>err`, `>&-`, `>&2` and a dangling `>` / `<` included), an unclosed quote, substitutions, globs and other programs are not tracked.
 - Ranges merge per file. A changed file starts a fresh log.
+- A target that `secretFileKind` classifies as an `.env` / `.env.*` file (not `.env.example`) or a private-key file is never logged: guardrails refuses it, so a refused read does not count as read and its identical retry gets no repeat-read note. Example files and ordinary files repeat as before.
 
 It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readguard-<uid>/`; kept in memory when that cannot be written), with a 24h TTL. `BKIT_READGUARD=off` → disabled.
 
@@ -587,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 - Codex has no read tool, so it tracks shell reads only.
 - Cursor runs `.cursor/hooks/bkit-readguard.cjs` only once `.cursor/hooks.json` loads, and on Grok Build only with `cursor_hook_entries` on (§ Guardrails). In a repo that also installs Claude, Cursor shows the note from the `.claude/settings.json` hook instead.
-- Codex and Cursor tool payloads carry no subagent id, and Codex subagents share the parent `session_id`, so a subagent can be told about its parent's read. The note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
+- Codex payloads carry a subagent's own `agent_id`, so its read log is separate. Cursor tool payloads carry no subagent id, so a Cursor subagent can be told about its parent's read; the note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
 
diff --git a/.bkit/version b/.bkit/version
index ef755634a..d396d2565 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,27 +208,27 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "5f18e95edb30fbaeb20b0a35cc6ed392446668b8bdad7ed738a0848abeb24e26",
     ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
-    ".bkit/providers.md": "d63d554846791876ac5819e3ae55716bc13bc5fa478329b5915171542c73d12f",
+    ".bkit/providers.md": "aa24c63d220479a1cf83f428ee39410bc923bbcbf57afd105ea645ffd58b0c60",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
     ".bkit/workflows.md": "570eadb9c1298117f3bcb6c69a119333dce05c82f759491185afd87aed7bbcc8",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
-    ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
-    ".claude/hooks/bkit-guardrails.cjs": "b4bab5905aa09755a1853b341755a82a7d4fef4f066314939df003a0b2b79758",
+    ".claude/hooks/bkit-gateguard.cjs": "ef490a0f13ddb4ed56d7082724f9e078db6527cc61e8d4786d90b1cd60c5bf7d",
+    ".claude/hooks/bkit-guardrails.cjs": "760d10ac6d589475a6101338979fb3745b9a1e7321fa91fed40dccc954718781",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
-    ".codex/hooks/bkit-gateguard.cjs": "6c0ecdd4ad8b803bf2f0d28b3037fa8ea029cd765b7ae82f943b8865413a1e10",
-    ".codex/hooks/bkit-guardrails.cjs": "3e8ac06e0184bd5ddc72cf7dc626788eca230d98ea9bd32132cce2b7ef6713ad",
-    ".cursor/hooks/bkit-gateguard.cjs": "d3f5d19cee40c8e03666f8c902de6cfdcef14262c7d4d7bab82c2907453f9469",
-    ".cursor/hooks/bkit-guardrails.cjs": "9d6e5cfe22206010d59df25930d62a2c1a8525cd3b8a49c34c6787a726a451c6",
+    ".codex/hooks/bkit-gateguard.cjs": "e4ce8aeed290666251fe82b22b3d2b983dcd5b69a22a5ec06ee388a1374a389c",
+    ".codex/hooks/bkit-guardrails.cjs": "85f40559830ade2dc16eaf6327aae87710a062eaf2d76f51e3f05e971c1e8091",
+    ".cursor/hooks/bkit-gateguard.cjs": "d1cf21a7f81624ef6c82c9600d7b57fdf326268ce2c9b069bca48905dd95600c",
+    ".cursor/hooks/bkit-guardrails.cjs": "4054e7cc71f738229440e482a2bc53184cf37b020d1aefaa03db29b592b3aeb9",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "bc520c9063dac5b8daabc784a8126b46b40c84f60d597f2d70ed73e8a62a22fa",
+    ".opencode/plugin/bkit-gateguard.js": "9c43a0cf553ec924bf816a196419f4e5ad3bf5c912b43c41f4358fccd19b1ab9",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
-    ".claude/hooks/bkit-readguard.cjs": "937c7a16a032af8868a95832a1450e3ef9b311d2b022be591c4bab424a5c742d",
-    ".cursor/hooks/bkit-readguard.cjs": "8779f07cc6a95b89c9f487c7010972dcf1f785b64c19b40c8dd1003629f382dd",
-    ".opencode/plugin/bkit-readguard.js": "3d96c54c72de91d99b8526e8d8e65792374f5bef94702a9889cdaf316463638e",
-    ".codex/hooks/bkit-readguard.cjs": "8eee344a3ba6b73ceedbc846b80883645a9a08715d3461233ff496f57c0d9b89",
+    ".claude/hooks/bkit-readguard.cjs": "98dc69990d6f49fd9bfff1a3ecb715a4a0804a4735c84d817382fbb7794f1e4d",
+    ".cursor/hooks/bkit-readguard.cjs": "d4564a1541d905a83148bdf9d2836d99b3b3e8e46a0db94d7e32bff4a2c48901",
+    ".opencode/plugin/bkit-readguard.js": "b5a2fc7f0daea93f9728b20e59d2a5530e88c2678c92ad18a0231a8b6a5d5684",
+    ".codex/hooks/bkit-readguard.cjs": "649b93aebfa37f5c143fd608c036933f2dd6575f3031e0e61c01b20159b15e6c",
     ".bkit/pipeline.md": "397205f9b306c33d0957998d427a63cc60239da9c9bf581e64a07f7ef866bb97",
     ".claude/agents/bkit-debug-failure-reproduce.md": "acdc170c0aebe6c2fdae453fa4d83697a41ba0ae5a6086bb0c217a75cefb0dbf",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "2958de95c107fabb8ea7cc330c03c80fc432d2a093216a9bbf1a8d68f47c6121",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "b3d19199380537bae5440de2bdce06b81d71c58a9e8b9d9c979d386377c07d8b",
     ".opencode/agents/bkit-build-plan-tasks.md": "d011f3d383687bc08d875b4c45cceb096af3301748342960bc7d40ea83cecb28",
     ".codex/agents/bkit-build-plan-tasks.toml": "314a1dcfc520cb00f2b751f46afc58054f95f40baad6b379f339986d08bc5572",
-    ".opencode/plugin/bkit-guardrails.js": "c73497cf1435ea113a4d59cf3621b138ca0c50cb5f28699f8d1c75b67f6574ba",
+    ".opencode/plugin/bkit-guardrails.js": "76ee8607568b4835f50b73cba77c51124ebb54c9c74d00f944e587933e3d4f22",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
   "claudeAllowDerived": [
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 0358c7da5..37cc5bf55 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -643,16 +643,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -679,7 +695,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index a0a4b9131..2a4194575 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -636,16 +636,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -672,7 +688,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
@@ -709,7 +725,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 }
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -1166,6 +1183,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- Shell command unwrapping: shared across all five guardrails hooks.
 // Needs `path` in scope and `matchParen` / `lexShell` from `shell-lex.js`.
 
@@ -3485,19 +3589,6 @@ function hitTier(hit, location, ctx) {
   return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
-/**
- * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
- * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
- */
-function secretFileKind(filePath) {
-  const p = String(filePath || "").replace(/\\/g, "/");
-  if (!p) return null;
-  if (mayNameKeyFile(p)) return "key";
-  const base = p.split("/").pop() || p;
-  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
-  return null;
-}
-
 /** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
 const NON_READING_HEADS = new Set([
   "ls",
@@ -3584,8 +3675,6 @@ function shellSecretRead(cmds) {
   return null;
 }
 
-/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
-const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
 /** Programs that print the content of the files they are given. */
 const CONTENT_READERS = new Set(
   "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
@@ -3596,77 +3685,6 @@ const CONTENT_READERS = new Set(
 const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
 /** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
 const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
-/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
-const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
-  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
-);
-const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
-
-/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
-function globClassSource(raw) {
-  const negated = raw.startsWith("!") || raw.startsWith("^");
-  const body = negated ? raw.slice(1) : raw;
-  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
-  if (!body) return "\\[" + esc(raw) + "\\]";
-  let out = "";
-  for (let i = 0; i < body.length; i++) {
-    if (i + 2 < body.length && body[i + 1] === "-") {
-      const lo = body[i];
-      const hi = body[i + 2];
-      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
-      i += 2;
-    } else {
-      out += esc(body[i]);
-    }
-  }
-  if (!out) return negated ? "." : "(?!.)";
-  return `[${negated ? "^" : ""}${out}]`;
-}
-
-/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
-function globSource(glob) {
-  let re = "";
-  for (let i = 0; i < glob.length; i++) {
-    const ch = glob[i];
-    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
-    if (ch === "*") re += ".*";
-    else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
-    else if (ch === "{" && close > 0) {
-      re +=
-        "(?:" +
-        glob
-          .slice(i + 1, close)
-          .split(",")
-          .map(globSource)
-          .join("|") +
-        ")";
-    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
-    if (close > 0 && (ch === "[" || ch === "{")) i = close;
-  }
-  return re;
-}
-
-/**
- * Whether a file word names a private-key file, or is a glob that can match one: a glob
- * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
- * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
- */
-function mayNameKeyFile(word) {
-  const p = String(word || "").replace(/\\/g, "/");
-  if (PRIVATE_KEY_RE.test(p)) return true;
-  if (!/[*?[{]/.test(p)) return false;
-  let base = null;
-  try {
-    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
-  } catch {
-    base = null;
-  }
-  if (!base) return false;
-  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
-  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
-}
-
 /** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
 function namesEnvFile(word) {
   return secretFileKind(word) === "env";
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index a008b9022..159df4a1f 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -40,7 +40,8 @@ const os = require("node:os");
 const path = require("node:path");
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -497,6 +498,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -719,7 +807,8 @@ function repeatReadMessage(repeats, cwd) {
 /**
  * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
  * trackable, or no target repeats an earlier read of the same unchanged file by the
- * same (session, agent). Records every trackable target. Fail-open: a log write error
+ * same (session, agent). Records every trackable target except an env or private-key file:
+ * guardrails refuses those, so a refused read must not count as read. Fail-open: a log write error
  * still returns the note and the process keeps the log, so a long-lived host (opencode)
  * still sees its repeats.
  */
@@ -733,6 +822,8 @@ function repeatReadAdvice(targets, sessionId, agentId, cwd) {
   let changed = false;
 
   for (const target of targets) {
+    const secret = secretFileKind(target.file);
+    if (secret === "env" || secret === "key") continue;
     const stat = fs.statSync(target.file, { throwIfNoEntry: false });
     if (!stat || !stat.isFile()) continue;
     const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 7b6e5749a..5a52ea226 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -657,16 +657,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -693,7 +709,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
@@ -1429,8 +1445,8 @@ function holdOrRetry(hook, key, signature, text, entry, guard) {
 // Pure: takes the already-parsed hook payload, returns the advisory to emit or
 // null. Never touches process.stdin / process.stdout — the driver below owns both.
 // Subagents are NOT exempt: dedup is per (session, agent, file). Codex tool payloads
-// carry the parent's session_id inside a subagent and no agent id, so a Codex subagent
-// is not told apart from its parent.
+// carry the parent's session_id inside a subagent plus its own agent_id, which keys the
+// subagent apart from its parent.
 function bkitGateguard(payload) {
   if (process.env.BKIT_GATEGUARD === "off") return null;
   if (!EDIT_TOOLS.has(payload.tool_name)) return null;
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 9ad0ccb1f..844073b90 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -634,16 +634,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -670,7 +686,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
@@ -707,7 +723,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 }
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -1164,6 +1181,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- Shell command unwrapping: shared across all five guardrails hooks.
 // Needs `path` in scope and `matchParen` / `lexShell` from `shell-lex.js`.
 
@@ -3483,19 +3587,6 @@ function hitTier(hit, location, ctx) {
   return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
-/**
- * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
- * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
- */
-function secretFileKind(filePath) {
-  const p = String(filePath || "").replace(/\\/g, "/");
-  if (!p) return null;
-  if (mayNameKeyFile(p)) return "key";
-  const base = p.split("/").pop() || p;
-  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
-  return null;
-}
-
 /** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
 const NON_READING_HEADS = new Set([
   "ls",
@@ -3582,8 +3673,6 @@ function shellSecretRead(cmds) {
   return null;
 }
 
-/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
-const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
 /** Programs that print the content of the files they are given. */
 const CONTENT_READERS = new Set(
   "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
@@ -3594,77 +3683,6 @@ const CONTENT_READERS = new Set(
 const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
 /** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
 const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
-/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
-const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
-  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
-);
-const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
-
-/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
-function globClassSource(raw) {
-  const negated = raw.startsWith("!") || raw.startsWith("^");
-  const body = negated ? raw.slice(1) : raw;
-  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
-  if (!body) return "\\[" + esc(raw) + "\\]";
-  let out = "";
-  for (let i = 0; i < body.length; i++) {
-    if (i + 2 < body.length && body[i + 1] === "-") {
-      const lo = body[i];
-      const hi = body[i + 2];
-      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
-      i += 2;
-    } else {
-      out += esc(body[i]);
-    }
-  }
-  if (!out) return negated ? "." : "(?!.)";
-  return `[${negated ? "^" : ""}${out}]`;
-}
-
-/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
-function globSource(glob) {
-  let re = "";
-  for (let i = 0; i < glob.length; i++) {
-    const ch = glob[i];
-    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
-    if (ch === "*") re += ".*";
-    else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
-    else if (ch === "{" && close > 0) {
-      re +=
-        "(?:" +
-        glob
-          .slice(i + 1, close)
-          .split(",")
-          .map(globSource)
-          .join("|") +
-        ")";
-    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
-    if (close > 0 && (ch === "[" || ch === "{")) i = close;
-  }
-  return re;
-}
-
-/**
- * Whether a file word names a private-key file, or is a glob that can match one: a glob
- * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
- * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
- */
-function mayNameKeyFile(word) {
-  const p = String(word || "").replace(/\\/g, "/");
-  if (PRIVATE_KEY_RE.test(p)) return true;
-  if (!/[*?[{]/.test(p)) return false;
-  let base = null;
-  try {
-    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
-  } catch {
-    base = null;
-  }
-  if (!base) return false;
-  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
-  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
-}
-
 /** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
 function namesEnvFile(word) {
   return secretFileKind(word) === "env";
@@ -5391,7 +5409,7 @@ function bkitGuardrails(payload) {
     ...hookContext(payload),
     approvalsReviewer: () => latestReviewer(payload.transcript_path),
   };
-  const decision = decideShell(cmd, ctx, payload.session_id);
+  const decision = decideShell(cmd, ctx, dedupKey(payload.session_id, payload.agent_id));
   return decision.verdict === "allow" ? null : decision;
 }
 
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index cfcf76e6e..e9da90e8b 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -38,7 +38,8 @@ const os = require("node:os");
 const path = require("node:path");
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -495,6 +496,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -717,7 +805,8 @@ function repeatReadMessage(repeats, cwd) {
 /**
  * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
  * trackable, or no target repeats an earlier read of the same unchanged file by the
- * same (session, agent). Records every trackable target. Fail-open: a log write error
+ * same (session, agent). Records every trackable target except an env or private-key file:
+ * guardrails refuses those, so a refused read must not count as read. Fail-open: a log write error
  * still returns the note and the process keeps the log, so a long-lived host (opencode)
  * still sees its repeats.
  */
@@ -731,6 +820,8 @@ function repeatReadAdvice(targets, sessionId, agentId, cwd) {
   let changed = false;
 
   for (const target of targets) {
+    const secret = secretFileKind(target.file);
+    if (secret === "env" || secret === "key") continue;
     const stat = fs.statSync(target.file, { throwIfNoEntry: false });
     if (!stat || !stat.isFile()) continue;
     const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 983daca21..9d3135ce7 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -645,16 +645,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -681,7 +697,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index ff021f209..8ea3c161a 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -624,16 +624,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -660,7 +676,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
@@ -697,7 +713,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 }
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -1154,6 +1171,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- Shell command unwrapping: shared across all five guardrails hooks.
 // Needs `path` in scope and `matchParen` / `lexShell` from `shell-lex.js`.
 
@@ -3473,19 +3577,6 @@ function hitTier(hit, location, ctx) {
   return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
-/**
- * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
- * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
- */
-function secretFileKind(filePath) {
-  const p = String(filePath || "").replace(/\\/g, "/");
-  if (!p) return null;
-  if (mayNameKeyFile(p)) return "key";
-  const base = p.split("/").pop() || p;
-  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
-  return null;
-}
-
 /** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
 const NON_READING_HEADS = new Set([
   "ls",
@@ -3572,8 +3663,6 @@ function shellSecretRead(cmds) {
   return null;
 }
 
-/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
-const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
 /** Programs that print the content of the files they are given. */
 const CONTENT_READERS = new Set(
   "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
@@ -3584,77 +3673,6 @@ const CONTENT_READERS = new Set(
 const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
 /** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
 const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
-/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
-const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
-  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
-);
-const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
-
-/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
-function globClassSource(raw) {
-  const negated = raw.startsWith("!") || raw.startsWith("^");
-  const body = negated ? raw.slice(1) : raw;
-  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
-  if (!body) return "\\[" + esc(raw) + "\\]";
-  let out = "";
-  for (let i = 0; i < body.length; i++) {
-    if (i + 2 < body.length && body[i + 1] === "-") {
-      const lo = body[i];
-      const hi = body[i + 2];
-      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
-      i += 2;
-    } else {
-      out += esc(body[i]);
-    }
-  }
-  if (!out) return negated ? "." : "(?!.)";
-  return `[${negated ? "^" : ""}${out}]`;
-}
-
-/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
-function globSource(glob) {
-  let re = "";
-  for (let i = 0; i < glob.length; i++) {
-    const ch = glob[i];
-    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
-    if (ch === "*") re += ".*";
-    else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
-    else if (ch === "{" && close > 0) {
-      re +=
-        "(?:" +
-        glob
-          .slice(i + 1, close)
-          .split(",")
-          .map(globSource)
-          .join("|") +
-        ")";
-    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
-    if (close > 0 && (ch === "[" || ch === "{")) i = close;
-  }
-  return re;
-}
-
-/**
- * Whether a file word names a private-key file, or is a glob that can match one: a glob
- * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
- * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
- */
-function mayNameKeyFile(word) {
-  const p = String(word || "").replace(/\\/g, "/");
-  if (PRIVATE_KEY_RE.test(p)) return true;
-  if (!/[*?[{]/.test(p)) return false;
-  let base = null;
-  try {
-    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
-  } catch {
-    base = null;
-  }
-  if (!base) return false;
-  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
-  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
-}
-
 /** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
 function namesEnvFile(word) {
   return secretFileKind(word) === "env";
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index e396c5178..d66a9a51a 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -38,7 +38,8 @@ const os = require("node:os");
 const path = require("node:path");
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -495,6 +496,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -717,7 +805,8 @@ function repeatReadMessage(repeats, cwd) {
 /**
  * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
  * trackable, or no target repeats an earlier read of the same unchanged file by the
- * same (session, agent). Records every trackable target. Fail-open: a log write error
+ * same (session, agent). Records every trackable target except an env or private-key file:
+ * guardrails refuses those, so a refused read must not count as read. Fail-open: a log write error
  * still returns the note and the process keeps the log, so a long-lived host (opencode)
  * still sees its repeats.
  */
@@ -731,6 +820,8 @@ function repeatReadAdvice(targets, sessionId, agentId, cwd) {
   let changed = false;
 
   for (const target of targets) {
+    const secret = secretFileKind(target.file);
+    if (secret === "env" || secret === "key") continue;
     const stat = fs.statSync(target.file, { throwIfNoEntry: false });
     if (!stat || !stat.isFile()) continue;
     const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 484533ed9..5e34bebe5 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -667,16 +667,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -703,7 +719,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 7c6bd9ab0..433f27df3 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -642,16 +642,32 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
+// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
+// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
+// under `.cursor/` or named `cursor.*` is never treated as Claude.
+function isHostPlanFile(abs, host) {
+  if (
+    host !== "claude" ||
+    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
+  )
+    return false;
+  const rel = path.relative(editRealPath(path.join(os.homedir(), ".claude", "plans")), abs);
+  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
-// outside the repository. No repository above `cwd` means no tier.
-function editTier(filePath, cwd) {
+// outside the repository. No repository above `cwd` means no tier, and neither does the
+// host's own plan file (`isHostPlanFile`).
+function editTier(filePath, cwd, host) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
+    if (isHostPlanFile(abs, host)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -678,7 +694,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd);
+  const found = editTier(filePath, cwd, host);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
@@ -715,7 +731,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 }
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -1172,6 +1189,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- Shell command unwrapping: shared across all five guardrails hooks.
 // Needs `path` in scope and `matchParen` / `lexShell` from `shell-lex.js`.
 
@@ -3491,19 +3595,6 @@ function hitTier(hit, location, ctx) {
   return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
-/**
- * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
- * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
- */
-function secretFileKind(filePath) {
-  const p = String(filePath || "").replace(/\\/g, "/");
-  if (!p) return null;
-  if (mayNameKeyFile(p)) return "key";
-  const base = p.split("/").pop() || p;
-  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
-  return null;
-}
-
 /** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
 const NON_READING_HEADS = new Set([
   "ls",
@@ -3590,8 +3681,6 @@ function shellSecretRead(cmds) {
   return null;
 }
 
-/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
-const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
 /** Programs that print the content of the files they are given. */
 const CONTENT_READERS = new Set(
   "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
@@ -3602,77 +3691,6 @@ const CONTENT_READERS = new Set(
 const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
 /** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
 const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
-/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
-const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
-  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
-);
-const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
-
-/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
-function globClassSource(raw) {
-  const negated = raw.startsWith("!") || raw.startsWith("^");
-  const body = negated ? raw.slice(1) : raw;
-  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
-  if (!body) return "\\[" + esc(raw) + "\\]";
-  let out = "";
-  for (let i = 0; i < body.length; i++) {
-    if (i + 2 < body.length && body[i + 1] === "-") {
-      const lo = body[i];
-      const hi = body[i + 2];
-      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
-      i += 2;
-    } else {
-      out += esc(body[i]);
-    }
-  }
-  if (!out) return negated ? "." : "(?!.)";
-  return `[${negated ? "^" : ""}${out}]`;
-}
-
-/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
-function globSource(glob) {
-  let re = "";
-  for (let i = 0; i < glob.length; i++) {
-    const ch = glob[i];
-    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
-    if (ch === "*") re += ".*";
-    else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
-    else if (ch === "{" && close > 0) {
-      re +=
-        "(?:" +
-        glob
-          .slice(i + 1, close)
-          .split(",")
-          .map(globSource)
-          .join("|") +
-        ")";
-    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
-    if (close > 0 && (ch === "[" || ch === "{")) i = close;
-  }
-  return re;
-}
-
-/**
- * Whether a file word names a private-key file, or is a glob that can match one: a glob
- * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
- * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
- */
-function mayNameKeyFile(word) {
-  const p = String(word || "").replace(/\\/g, "/");
-  if (PRIVATE_KEY_RE.test(p)) return true;
-  if (!/[*?[{]/.test(p)) return false;
-  let base = null;
-  try {
-    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
-  } catch {
-    base = null;
-  }
-  if (!base) return false;
-  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
-  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
-}
-
 /** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
 function namesEnvFile(word) {
   return secretFileKind(word) === "env";
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index 3252ff318..24d19bd74 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -42,7 +42,8 @@ const READ_TOOLS = new Set(["read"]);
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
-// Plain quote-aware tokenization with no host imports or runtime dependencies.
+// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
+// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.
 
 const SHELL_LEX_MAX_DEPTH = 3;
 
@@ -499,6 +500,93 @@ function lexShell(text, st = null, depth = 0) {
   return items;
 }
 
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
+function globClassSource(raw) {
+  const negated = raw.startsWith("!") || raw.startsWith("^");
+  const body = negated ? raw.slice(1) : raw;
+  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
+  if (!body) return "\\[" + esc(raw) + "\\]";
+  let out = "";
+  for (let i = 0; i < body.length; i++) {
+    if (i + 2 < body.length && body[i + 1] === "-") {
+      const lo = body[i];
+      const hi = body[i + 2];
+      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
+      i += 2;
+    } else {
+      out += esc(body[i]);
+    }
+  }
+  if (!out) return negated ? "." : "(?!.)";
+  return `[${negated ? "^" : ""}${out}]`;
+}
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  let base = null;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    base = null;
+  }
+  if (!base) return false;
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -721,7 +809,8 @@ function repeatReadMessage(repeats, cwd) {
 /**
  * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
  * trackable, or no target repeats an earlier read of the same unchanged file by the
- * same (session, agent). Records every trackable target. Fail-open: a log write error
+ * same (session, agent). Records every trackable target except an env or private-key file:
+ * guardrails refuses those, so a refused read must not count as read. Fail-open: a log write error
  * still returns the note and the process keeps the log, so a long-lived host (opencode)
  * still sees its repeats.
  */
@@ -735,6 +824,8 @@ function repeatReadAdvice(targets, sessionId, agentId, cwd) {
   let changed = false;
 
   for (const target of targets) {
+    const secret = secretFileKind(target.file);
+    if (secret === "env" || secret === "key") continue;
     const stat = fs.statSync(target.file, { throwIfNoEntry: false });
     if (!stat || !stat.isFile()) continue;
     const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
