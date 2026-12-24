diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index fce6d57f9..8061bb563 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -575,6 +575,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -587,6 +603,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -596,7 +613,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -616,7 +639,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index f8718aa02..c15cd8f8a 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -555,6 +555,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -567,6 +583,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -576,7 +593,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -596,7 +619,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -768,7 +791,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -795,6 +818,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -821,6 +845,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -828,7 +853,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -1127,11 +1158,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -1155,7 +1188,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
@@ -1538,7 +1571,9 @@ function operands(args, spec) {
  * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
  * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
  * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
+ * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, piped, stdinFile, dyn,
+ * scope }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects other than fd 1, and
+ * `piped` is true when the command reads the previous command's output.
  */
 function shellCommands(text, st = newEvidence()) {
   const out = [];
@@ -1563,6 +1598,8 @@ function shellCommands(text, st = newEvidence()) {
       words,
       prefix,
       redirects: item.redirects,
+      fdRedirects: item.fdRedirects,
+      piped: item.piped,
       stdinFile: item.stdinFile,
       dyn: [...item.dyn],
       scope: [...scope],
@@ -1582,7 +1619,14 @@ function shellCommands(text, st = newEvidence()) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
         let end = i + 1;
         while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        const run = {
+          ...item,
+          redirects: [],
+          fdRedirects: [],
+          stdinFile: null,
+          heredoc: null,
+          hereString: null,
+        };
         Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
         judge(run, words.slice(i + 1, end), depth, scope, null);
         i = end;
@@ -3473,6 +3517,417 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+const CONTROL_OUTBOX_GLOB = /(?:^|\/)bkit-outbox\/[^/]*[*?[]/;
+
+/** Whether a path segment is a glob whose literal start (`bkit-*`, `bkit-out*`) can match `bkit-outbox`. */
+function outboxPrefixGlob(segment) {
+  const at = segment.search(/[*?[]/);
+  if (at < 0) return false;
+  const head = segment.slice(0, at);
+  return head.startsWith("bkit") && "bkit-outbox".startsWith(head);
+}
+
+/** Whether a word with a `$`, backtick or substitution part names the control folders, by name or glob. */
+function unresolvedNamesControl(word) {
+  return (
+    CONTROL_TAIL.test(word) ||
+    CONTROL_PARENT_TAIL.test(word) ||
+    CONTROL_OUTBOX_GLOB.test(word) ||
+    word.split("/").some(outboxPrefixGlob)
+  );
+}
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return unresolvedNamesControl(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+      out.fed = CONTROL_WRITERS.has(programName(run[0])) || inner.words.length > 0;
+    }
+  }
+  return out;
+}
+
+/** Whether `word` is a plain relative path operand (not an option, `~`, `$` or substitution word). */
+function relativeOperand(word) {
+  return (
+    typeof word === "string" &&
+    word !== "" &&
+    !/^[-~$]/.test(word) &&
+    !/[$`\u0000]/.test(word) &&
+    !path.isAbsolute(word)
+  );
+}
+
+/** The earlier pipeline stages' first word that names a control path, for an `xargs` writer fed by them. */
+function pipedControlWord(cmds, index, cwd, commonDir, removal) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    const words = [...cmds[k - 1].words, ...(cmds[k - 1].redirects || [])];
+    const hit = words.find((w) => isControlTarget(w, cwd, commonDir, removal));
+    if (hit) return hit;
+  }
+  return null;
+}
+
+/** Whether a parsed command is a `git ... --git-common-dir` call. */
+function isCommonDirCall(c) {
+  return (
+    !!c && programName(c.program || c.words[0]) === "git" && c.words.includes("--git-common-dir")
+  );
+}
+
+/** The words of a parsed command in text order: leading assignments and wrappers, words, redirects. */
+function commandTexts(c) {
+  return [...(c.prefix || []), ...c.words, ...(c.redirects || []), ...(c.fdRedirects || [])];
+}
+
+/** The count of substitution marks (`\u0000`) in `text`. */
+function substitutionMarks(text) {
+  return text.split("\u0000").length - 1;
+}
+
+/**
+ * For each `$(…)` or backtick in command `index`, in text order, whether its last command is a
+ * `git ... --git-common-dir` call, so the substitution yields the common dir itself.
+ */
+function substitutionRefs(cmds, index) {
+  const c = cmds[index];
+  const marks = substitutionMarks(commandTexts(c).join(""));
+  if (marks === 0 || !Array.isArray(c.scope)) return [];
+  const base = c.scope.length;
+  const seen = new Set();
+  const roots = [];
+  for (let k = index - 1; k >= 0 && cmds[k].scope.length > base; k--) {
+    const id = cmds[k].scope[base];
+    if (seen.has(id)) continue;
+    seen.add(id);
+    roots.unshift(cmds[k]);
+  }
+  return roots.slice(-marks).map(isCommonDirCall);
+}
+
+const DECLARERS = new Set(["export", "declare", "typeset", "local", "readonly"]);
+
+/** The variables that, before command `index`, hold exactly the common dir (`D=$(git ... --git-common-dir)`). */
+function commonVars(cmds, index) {
+  const vars = new Set();
+  for (let k = 0; k < index; k++) {
+    const c = cmds[k];
+    const texts = commandTexts(c);
+    if (!texts.some((t) => t.includes("="))) continue;
+    const refs = substitutionRefs(cmds, k);
+    const declared = DECLARERS.has(programName(c.program || c.words[0]));
+    const lead = (c.prefix || []).length;
+    let marks = 0;
+    texts.forEach((t, p) => {
+      const m = p < lead || (declared && p > lead) ? /^([A-Za-z_]\w*)=([\s\S]*)$/.exec(t) : null;
+      if (m) {
+        const exact = m[2] === "\u0000" || m[2] === "\u0000/";
+        if (exact && refs[marks]) vars.add(m[1]);
+        else vars.delete(m[1]);
+      }
+      marks += substitutionMarks(t);
+    });
+  }
+  return vars;
+}
+
+/** What follows a leading reference to the common dir in `word` (a substitution or variable), else null. */
+function commonRest(word, mark, refs, vars) {
+  if (word.startsWith("\u0000")) return refs[mark] ? word.slice(1) : null;
+  const m = /^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*))/.exec(word);
+  return m && vars.has(m[1] || m[2]) ? word.slice(m[0].length) : null;
+}
+
+/** Whether the glob `segment` can match the name `name`. */
+function globMatches(segment, name) {
+  let re = "";
+  for (let i = 0; i < segment.length; i++) {
+    const ch = segment[i];
+    const close = ch === "[" ? segment.indexOf("]", i + 2) : -1;
+    if (ch === "*") re += "[^/]*";
+    else if (ch === "?") re += "[^/]";
+    else if (close > 0) {
+      re += `[${segment.slice(i + 1, close).replace(/^!/, "^").replace(/\\/g, "\\\\")}]`;
+      i = close;
+    } else re += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+  }
+  try {
+    return new RegExp(`^${re}$`).test(name);
+  } catch {
+    return true;
+  }
+}
+
+/** Whether a write to the common dir plus `rest` reaches the common dir itself (a removal) or a glob matching `bkit-outbox`. */
+function commonRestControl(rest, removal) {
+  if (rest === "" || rest === "/") return removal;
+  if (!rest.startsWith("/")) return false;
+  const segment = rest.slice(1).split("/")[0];
+  return /[*?[]/.test(segment) && globMatches(segment, "bkit-outbox");
+}
+
+/** Whether the pipeline stage before command `index` prints the common dir. */
+function pipeFeedsCommon(cmds, index) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    if (isCommonDirCall(cmds[k - 1]) || substitutionRefs(cmds, k - 1).some(Boolean)) return true;
+  }
+  return false;
+}
+
+/** The replace string of the `xargs` options in `args` (`-I{}`, `-I {}`, `-J`, `--replace`, `-i`), else null. */
+function xargsPlaceholder(args) {
+  for (let i = 0; i < args.length && args[i].startsWith("-"); i++) {
+    const a = args[i];
+    if (a === "-I" || a === "-J") return args[i + 1] || null;
+    if (/^-[IJ]./.test(a)) return a.slice(2);
+    if (a.startsWith("--replace=")) return a.slice("--replace=".length);
+    if (a === "--replace" || a === "-i") return "{}";
+    if (/^-i./.test(a)) return a.slice(2);
+    if (XARGS_VALUE_OPTS.has(a)) i++;
+  }
+  return null;
+}
+
+/** `words` with the `xargs` replace string inside an operand swapped for an unresolved mark. */
+function maskPlaceholder(words, placeholder) {
+  if (!placeholder) return words;
+  return words.map((w) =>
+    w !== placeholder && w.includes(placeholder) ? w.split(placeholder).join("\u0000") : w,
+  );
+}
+
+/** The first operand of a `cd` or `pushd` (its options skipped), else undefined. */
+function cdTarget(words) {
+  return words.slice(1).find((w) => w !== "--" && !(w.startsWith("-") && w.length > 1));
+}
+
+/** Whether a `cd` target enters the control folders by name, or is the common dir itself. */
+function cdEntersControl(word, cmds, index) {
+  if (typeof word !== "string" || !/[$`\u0000]/.test(word)) return false;
+  if (unresolvedNamesControl(word)) return true;
+  const c = cmds[index];
+  const lead = (c.prefix || []).length + c.words.indexOf(word);
+  const mark = substitutionMarks(commandTexts(c).slice(0, lead).join(""));
+  const rest = commonRest(word, mark, substitutionRefs(cmds, index), commonVars(cmds, index));
+  return rest === "" || rest === "/";
+}
+
+/** The first operand of command `index` that is the common dir (removed) or a glob under it that can match `bkit-outbox`. */
+function commonOperandHit(cmds, index, writes, placeholder) {
+  const c = cmds[index];
+  const operands = new Set(writes.words);
+  const refs = substitutionRefs(cmds, index);
+  const vars = commonVars(cmds, index);
+  const fed = placeholder && c.piped && pipeFeedsCommon(cmds, index);
+  const texts = commandTexts(c);
+  let marks = 0;
+  for (const t of texts) {
+    if (operands.has(t)) {
+      let rest = commonRest(t, marks, refs, vars);
+      if (rest === null && fed && t.startsWith(placeholder)) rest = t.slice(placeholder.length);
+      if (rest !== null && commonRestControl(rest, writes.removal)) return t;
+    }
+    marks += substitutionMarks(t);
+  }
+  return null;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  let inControl = false;
+  const targetsControl = (w, removal) =>
+    isControlTarget(w, at, commonDir, removal) || (inControl && relativeOperand(w));
+  for (const [index, c] of cmds.entries()) {
+    for (const t of [...c.redirects, ...(c.fdRedirects || [])]) {
+      if (!t.startsWith("&") && targetsControl(t, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const target = cdTarget(c.words);
+      const dir = controlPath(target, at);
+      if (dir) {
+        at = dir;
+        if (path.isAbsolute(target)) inControl = false;
+      } else if (cdEntersControl(target, cmds, index)) inControl = true;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const xargsAt = (c.prefix || []).findIndex((w) => programName(w) === "xargs");
+    const placeholder =
+      program === "xargs"
+        ? xargsPlaceholder(c.words.slice(1))
+        : xargsAt >= 0
+          ? xargsPlaceholder(c.prefix.slice(xargsAt + 1))
+          : null;
+    const operands = maskPlaceholder(writes.words, placeholder);
+    const hit =
+      [...writes.words, ...operands].find((w) => targetsControl(w, writes.removal)) ||
+      commonOperandHit(cmds, index, writes, placeholder);
+    if (hit) return hit;
+    const viaXargs = xargsAt >= 0;
+    const fedWriter = viaXargs && (writes.words.length > 0 || CONTROL_WRITERS.has(program));
+    if ((writes.fed || fedWriter) && c.piped) {
+      const fed = pipedControlWord(cmds, index, at, commonDir, writes.removal);
+      if (fed) return fed;
+    }
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3570,6 +4025,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
@@ -3581,8 +4044,9 @@ function classifyShell(c, host, ctx) {
   const limitHit = st.limit;
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const fdTargets = cmds.flatMap((c) => (c.fdRedirects || []).filter((t) => !t.startsWith("&")));
+  const written = (found ? edits.targets : []).concat(fdTargets);
+  const ledger = written.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (ledger) {
     return hardVerdict({
       id: "ledger-write",
@@ -3590,8 +4054,7 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
-  const live =
-    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const live = written.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (live) {
     return hardVerdict({
       id: "live-file-write",
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index 2ed7f2655..787c899db 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -180,7 +180,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -207,6 +207,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -233,6 +234,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -240,7 +242,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -539,11 +547,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -567,7 +577,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index 356f746d7..628504678 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -235,6 +235,8 @@ type ParsedCommand = {
   words: string[];
   prefix: string[];
   redirects: string[];
+  fdRedirects: string[];
+  piped: boolean;
   stdinFile: string | null;
   dyn: string[];
   scope: number[];
@@ -344,6 +346,8 @@ describe("cursor guardrails.cjs — tiers judge the commands that run, not quote
         words: ["cat"],
         prefix: ["sudo", "-u", "root", "nice", "-n", "5"],
         redirects: ["out.txt"],
+        fdRedirects: [],
+        piped: false,
         stdinFile: ".env",
         dyn: [],
         scope: [0],
@@ -355,6 +359,16 @@ describe("cursor guardrails.cjs — tiers judge the commands that run, not quote
       ["pwd", [0, 2]],
       ["echo", [0]],
     ]);
+    // Numbered `>` / `>>` redirects other than fd 1 land in `fdRedirects`, never in `redirects`.
+    const fd = shellCommands("echo x 2> a.txt 3>> b.txt 2>&1 >/dev/null 1> c.txt 4<in.txt");
+    expect(fd.map((c) => [c.redirects, c.fdRedirects])).toEqual([
+      [
+        ["/dev/null", "c.txt"],
+        ["a.txt", "b.txt"],
+      ],
+    ]);
+    expect(shellCommands("exec 3>keep.log")[0]).toMatchObject({ fdRedirects: ["keep.log"] });
+    expect(shellCommands("ls | wc").map((c) => c.piped)).toEqual([false, true]);
     expect(shellCommands('echo "unclosed').map((c) => c.program)).toEqual(["echo"]);
     expect(shellCommands("(((((((((git push -f").map((c) => c.program)).toContain("git");
   });
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index 3eec1f2f3..8a3dc6981 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -3,7 +3,7 @@
 // and an isolated TMPDIR for the hold-once store. The hook parts run the way a rendered hook
 // runs them (concatenated, with `fs`, `os`, `path` and `crypto` declared and Node's `require`
 // passed in).
-import { execFileSync, spawn } from "node:child_process";
+import { execFileSync, spawn, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -12,6 +12,7 @@ import { fileURLToPath } from "node:url";
 import * as vm from "node:vm";
 import { afterEach, beforeEach, expect, it } from "vitest";
 import { localLimit } from "../../../../../vitest.timeout-budget";
+import { readTemplate } from "../../render/parts";
 
 const nodeRequire = createRequire(import.meta.url);
 const HOOKS = path.resolve(".bkit/core/hooks");
@@ -800,3 +801,401 @@ it("context › a worktree named for a Linear, Jira or issue-less FID with a liv
     });
   }
 });
+
+// --- Control files: the manage `active` marker and the retry log are the guard's own state, so
+// a shell write or an edit-tool write to them is a hard deny; reads and the hooks' own writes stay.
+
+/** Shell writes of every kind onto `target`. */
+const controlWrites = (target: string): string[] => [
+  `rm ${target}`,
+  `: > ${target}`,
+  `echo x | tee ${target}`,
+  `sed -i '' 's/a/b/' ${target}`,
+  `mv ${target} ${target}.bak`,
+  `echo x > ${target}`,
+  `cp /dev/null ${target}`,
+];
+
+/** Shell reads of `target`. */
+const controlReads = (target: string): string[] => [`cat ${target}`, `tail -n 5 ${target}`];
+
+/** Whether the Claude GateGuard hook, run from `cwd`, blocks `calls` identical Edit calls in one session. */
+function editBlocked(cwd: string, file: string, calls = 2): boolean[] {
+  const hook = path.join(base, "claude-gateguard.cjs");
+  fs.writeFileSync(hook, readTemplate(path.resolve(".bkit/core/.claude/hooks/bkit-gateguard.cjs")));
+  const session = `ctl-${process.pid}-${Math.random().toString(36).slice(2)}`;
+  const env = { ...process.env };
+  delete env.BKIT_GATEGUARD;
+  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+  const out: boolean[] = [];
+  for (let i = 0; i < calls; i += 1) {
+    const res = spawnSync("node", [hook], {
+      cwd,
+      env,
+      encoding: "utf-8",
+      input: JSON.stringify({
+        tool_name: "Edit",
+        tool_input: { file_path: file },
+        session_id: session,
+        cwd,
+      }),
+    });
+    const body = res.stdout.trim() ? JSON.parse(res.stdout.trim()) : {};
+    out.push(body.hookSpecificOutput?.permissionDecision === "deny");
+  }
+  return out;
+}
+
+it("context › a shell delete of a manage active marker is a hard deny", () => {
+  const dir = writeActiveMarker();
+  const marker = path.join(dir, "active");
+  expect(marker).toBe(path.join(common, "bkit-outbox", "manage", "1100-parent", "active"));
+  for (const cwd of [worktree, repo]) {
+    for (const command of controlWrites(marker)) {
+      expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+        cwd,
+        command,
+        verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+      });
+    }
+  }
+  // a glob onto the folder of markers is the same write
+  expect(verdictAt(worktree, `rm ${common}/bkit-outbox/manage/*/active`)).toMatchObject({
+    tier: "deny",
+    table: "hard",
+    id: "control-file-write",
+  });
+  // reads stay allowed
+  for (const command of controlReads(marker)) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the marker is untouched, and the manage marker writer still writes it from its own process
+  expect(fs.existsSync(marker)).toBe(true);
+  fs.rmSync(dir, { recursive: true, force: true });
+  expect(fs.existsSync(writeActiveMarker() + "/active")).toBe(true);
+});
+
+it("retry log › a shell truncate of retries.jsonl is a hard deny", () => {
+  const parts = loadParts();
+  refuseAndRetry(parts, worktree);
+  const before = fs.readFileSync(retriesFile(), "utf-8");
+  expect(before).not.toBe("");
+  for (const cwd of [worktree, repo]) {
+    for (const command of controlWrites(retriesFile())) {
+      expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+        cwd,
+        command,
+        verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+      });
+    }
+  }
+  // the guard folder's other files are covered too
+  expect(verdictAt(worktree, `rm -rf ${path.dirname(retriesFile())}`)).toMatchObject({
+    tier: "deny",
+    table: "hard",
+  });
+  for (const command of controlReads(retriesFile())) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the hook's own append from its process still writes the file
+  refuseAndRetry(parts, worktree, "sess-2");
+  expect(fs.readFileSync(retriesFile(), "utf-8").startsWith(before)).toBe(true);
+  expect(readLines(retriesFile())).toHaveLength(2);
+});
+
+it("retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not", () => {
+  const marker = path.join(writeActiveMarker(), "active");
+  refuseAndRetry(loadParts(), worktree);
+  for (const file of [marker, retriesFile()]) {
+    // a hard deny holds on the identical retry
+    expect({ file, blocked: editBlocked(worktree, file) }).toEqual({
+      file,
+      blocked: [true, true],
+    });
+    expect({ file, blocked: editBlocked(repo, file) }).toEqual({ file, blocked: [true, true] });
+    // a read is not denied
+    for (const command of controlReads(file)) {
+      expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+        command,
+        tier: "deny",
+      });
+    }
+  }
+});
+
+// --- Control files outside a `.git` common dir, the parent folder, unresolved spellings and reads.
+
+/** A checkout whose git common dir is `sep.git`, and a worktree of the bare clone `bare.git`. */
+function otherCommonDirs(): { cwd: string; common: string }[] {
+  const sepWork = path.join(base, "sepwork");
+  fs.mkdirSync(sepWork);
+  git(sepWork, ["init", "-q", "-b", "main", `--separate-git-dir=${path.join(base, "sep.git")}`]);
+  git(sepWork, ["config", "user.email", "t@example.com"]);
+  git(sepWork, ["config", "user.name", "T"]);
+  fs.writeFileSync(path.join(sepWork, "a.txt"), "a\n");
+  git(sepWork, ["add", "."]);
+  git(sepWork, ["commit", "-q", "-m", "init"]);
+  const bare = path.join(base, "bare.git");
+  git(base, ["clone", "-q", "--bare", repo, bare]);
+  const bareWork = path.join(base, "barework");
+  git(bare, ["worktree", "add", "-q", bareWork, "-b", "feat/b"]);
+  return [
+    { cwd: sepWork, common: fs.realpathSync(path.join(base, "sep.git")) },
+    { cwd: bareWork, common: fs.realpathSync(bare) },
+  ];
+}
+
+it("control files › writes under a common dir not named .git are hard denies, shell and edit tool", () => {
+  for (const { cwd, common: dir } of otherCommonDirs()) {
+    const files = [
+      path.join(dir, "bkit-outbox", "manage", "1100-parent", "active"),
+      path.join(dir, "bkit-outbox", "guard", "retries.jsonl"),
+    ];
+    for (const file of files) {
+      for (const command of controlWrites(file)) {
+        expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+          cwd,
+          command,
+          verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+        });
+      }
+      expect({ file, blocked: editBlocked(cwd, file) }).toEqual({ file, blocked: [true, true] });
+      for (const command of controlReads(file)) {
+        expect(verdictAt(cwd, command)?.tier).not.toBe("deny");
+      }
+    }
+  }
+});
+
+it("control files › removing or moving the bkit-outbox folder is a hard deny", () => {
+  const outbox = path.join(common, "bkit-outbox");
+  fs.mkdirSync(path.join(outbox, "manage"), { recursive: true });
+  for (const command of [
+    `rm -rf ${outbox}`,
+    `mv ${outbox} ${outbox}-old`,
+    `find ${outbox} -name active -delete`,
+    `find ${outbox}/manage -name active -exec rm {} +`,
+    `rm -rf ${outbox}/*`,
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+});
+
+it("control files › a common dir spelled with a substitution or variable is a hard deny", () => {
+  for (const command of [
+    'rm "$(git rev-parse --git-common-dir)/bkit-outbox/manage/1100-parent/active"',
+    ': > "$(git rev-parse --path-format=absolute --git-common-dir)/bkit-outbox/guard/retries.jsonl"',
+    "rm -rf $GIT_COMMON_DIR/bkit-outbox/manage",
+    'rm -rf "$(git rev-parse --git-common-dir)/bkit-outbox"',
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+});
+
+it("control files › an xargs writer fed a control path on stdin is a hard deny", () => {
+  const marker = path.join(writeActiveMarker(), "active");
+  const outbox = path.join(common, "bkit-outbox");
+  for (const command of [
+    `echo ${marker} | xargs rm`,
+    `echo ${retriesFile()} | xargs truncate -s 0`,
+    `find ${outbox} -name active | xargs rm`,
+    `ls ${outbox}/manage/*/active | xargs rm -f`,
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+  // an xargs reader, or a writer fed from elsewhere, stays allowed
+  for (const command of [
+    `echo ${marker} | xargs cat`,
+    `ls ${outbox}/manage | xargs wc -l`,
+    "git ls-files | xargs rm -f",
+  ]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+});
+
+it("control files › a cd into an unresolved common dir, or a glob in its place, is a hard deny", () => {
+  for (const command of [
+    'cd "$(git rev-parse --git-common-dir)/bkit-outbox/guard" && rm retries.jsonl',
+    "cd $(git rev-parse --git-common-dir) && rm -rf bkit-outbox",
+    "D=$(git rev-parse --git-common-dir); cd $D/bkit-outbox/guard && rm retries.jsonl",
+    'rm "$(git rev-parse --git-common-dir)"/bkit-outbox/*/active',
+    'rm -rf "$(git rev-parse --git-common-dir)"/bkit-*',
+    'rm -rf "$(git rev-parse --git-common-dir)"/bkit-out*',
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+  for (const command of [
+    'cd "$(git rev-parse --show-toplevel)" && rm x.txt',
+    'rm -rf "$TMPDIR"/bkit-test-*',
+    'cd "$(git rev-parse --git-common-dir)" && ls',
+  ]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+});
+
+it("control files › a cd counts as entering the control folders only when its target is the common dir", () => {
+  for (const command of [
+    'cd "$(git rev-parse --path-format=absolute --git-common-dir)" && rm -f gc.log',
+    'D=$(git rev-parse --git-common-dir); cd "$D" && rm -f gc.log',
+    'export D="$(git rev-parse --git-common-dir)"; cd ${D}/ && rm -f gc.log',
+    'cd -P "$(git rev-parse --git-common-dir)" && rm -rf bkit-outbox',
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+  for (const command of [
+    'cd "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")" && rm -f stale.lock',
+    'cd "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")" && echo x > tmp/out.txt',
+    'MAIN="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")"; cd "$MAIN" && mv a.txt b.txt',
+    'BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"; cd "$WT" && "$BKIT" repo info > out.txt',
+    'D=$(git rev-parse --git-common-dir); cd "$HOME" && rm -f stale.txt',
+    'D=$(git rev-parse --git-common-dir); D=elsewhere; cd "$D" && rm -f stale.txt',
+    'cd "$(git rev-parse --show-toplevel)" && rm x.txt',
+    'cd "$(git rev-parse --git-common-dir)" && ls',
+  ]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+});
+
+it("control files › a glob directly under the common dir, or the common dir itself, is a hard deny", () => {
+  for (const command of [
+    'rm -rf "$(git rev-parse --git-common-dir)"/*',
+    'rm -rf "$(git rev-parse --git-common-dir)/"*',
+    'rm -rf "$(git rev-parse --git-common-dir)"/b*',
+    'rm -rf "$(git rev-parse --git-common-dir)"/?kit-outbox',
+    'rm -rf "$(git rev-parse --git-common-dir)"/[b]*',
+    'D=$(git rev-parse --git-common-dir); rm -rf "$D"/*',
+    'D=$(git rev-parse --git-common-dir); rm -rf "${D}/"*',
+    'rm -rf "$(git rev-parse --git-common-dir)"',
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+  for (const command of [
+    'rm -f "$(git rev-parse --git-common-dir)"/*.lock',
+    'rm -f "$(git rev-parse --git-common-dir)"/hooks/*',
+    'D=$(git rev-parse --git-common-dir); rm -f "$D"/gc.log',
+    'rm -f "$(dirname "$(git rev-parse --git-common-dir)")"/*',
+    'rm -rf "$HOME"/*.tmp',
+  ]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+});
+
+it("control files › an xargs placeholder fed the common dir is a hard deny", () => {
+  for (const command of [
+    "git rev-parse --git-common-dir | xargs -I{} rm {}/bkit-outbox/guard/retries.jsonl",
+    "git rev-parse --git-common-dir | xargs -I% rm -rf %/bkit-outbox",
+    "git rev-parse --git-common-dir | xargs -I{} rm -rf {}/*",
+    "git rev-parse --git-common-dir | xargs -I{} rm -rf {}",
+    "git rev-parse --git-common-dir | xargs -I% rm -rf %/b*",
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+  for (const command of [
+    "git rev-parse --git-common-dir | xargs -I{} ls {}/bkit-outbox",
+    "git rev-parse --git-common-dir | xargs -I{} rm -f {}/gc.log",
+    "git ls-files | xargs -I{} rm -f {}",
+    "echo a.txt | xargs -I{} rm {}.bak",
+  ]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+});
+
+it("control files › a redirect on a numbered descriptor into a control file is a hard deny", () => {
+  const file = retriesFile();
+  for (const command of [
+    `echo x 2> ${file}`,
+    `ls nope 2>${file}`,
+    `echo x 2>> ${file}`,
+    `exec 3>${file}`,
+    `echo x 3>${file}`,
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+    });
+  }
+  for (const command of ["ls nope 2>/dev/null", "ls nope 2>&1", `cat ${file} 2>/dev/null`]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+});
+
+it("control files › reads of the control files and folders stay allowed", () => {
+  const marker = path.join(writeActiveMarker(), "active");
+  const folder = path.dirname(marker);
+  for (const command of [
+    `test -f ${marker}`,
+    `[ -f ${marker} ]`,
+    `awk '{print}' ${marker}`,
+    `find ${folder} -name active`,
+    `cd ${folder}`,
+    `ls ${folder}`,
+    `sed -n p ${marker}`,
+  ]) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // a write after a cd into the folder is still denied
+  expect(verdictAt(worktree, `cd ${folder} && rm active`)).toMatchObject({
+    tier: "deny",
+    id: "control-file-write",
+  });
+  for (const command of [
+    `python3 -c "open('${marker}','w')"`,
+    `dd if=/dev/null of=${marker}`,
+    `perl -pi -e 's/a/b/' ${marker}`,
+    `xargs rm ${marker}`,
+    `awk -i inplace '{print}' ${marker}`,
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", id: "control-file-write" },
+    });
+  }
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index ab2ae5afc..9b57d06f2 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -617,6 +617,31 @@ it("edit tiers › a shell redirect into a ledger file is a hard deny", () => {
   expect(plain?.tier).not.toBe("deny");
 });
 
+it("edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const ctx = guardedCtx(tmp);
+  for (const command of [
+    "echo x 2> docs/decisions.jsonl",
+    "echo x 2>> docs/failures.jsonl",
+    "exec 3> docs/knowledge.jsonl",
+  ]) {
+    const verdict = classifyShell(command, "claude", ctx);
+    expect({ command, tier: verdict?.tier, id: verdict?.id }).toEqual({
+      command,
+      tier: "deny",
+      id: "ledger-write",
+    });
+  }
+  for (const command of ["echo x 2> /dev/null", "echo x 2>&1", "echo x 2> notes.txt"]) {
+    expect({ command, tier: classifyShell(command, "claude", ctx)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+});
+
 const REFSPEC_PUSHES = [
   "git push origin :",
   "git push origin 'refs/heads/*:refs/heads/*'",
diff --git a/.bkit/core/engine/install/local-asks.test.ts b/.bkit/core/engine/install/local-asks.test.ts
index b1a5c429d..cf54a9a25 100644
--- a/.bkit/core/engine/install/local-asks.test.ts
+++ b/.bkit/core/engine/install/local-asks.test.ts
@@ -224,4 +224,75 @@ describe("migrateLocalAsks", () => {
     expect(moved).toContain("Bash(supabase db push:*)");
     expect(JSON.stringify(result.kept)).toContain("WebFetch(domain:example.org)");
   });
+
+  it("migrateLocalAsks › moves a git or curl ask the tiers do not decide", () => {
+    put(
+      CLAUDE_LOCAL,
+      JSON.stringify(
+        {
+          permissions: {
+            ask: [
+              "Bash(git push origin production:*)",
+              "Bash(curl -X POST https://deploy.example.com:*)",
+              "Bash(git reset:*)",
+              "Bash(git stash drop:*)",
+            ],
+          },
+        },
+        null,
+        2,
+      ) + "\n",
+    );
+    put("package.json", JSON.stringify({ name: "scratch", version: "1.0.0" }, null, 2) + "\n");
+    const result = migrateLocalAsks(root, { dryRun: false });
+    const action = (entry: string): string | undefined =>
+      result.moved.find((m) => m.entry === entry)?.action;
+    expect(action("Bash(git push origin production:*)")).toBe("moved");
+    expect(action("Bash(curl -X POST https://deploy.example.com:*)")).toBe("moved");
+    expect(action("Bash(git reset:*)")).toBe("dropped");
+    expect(action("Bash(git stash drop:*)")).toBe("dropped");
+    const moved = production();
+    expect(moved).toContain("git push origin production");
+    expect(moved).toContain("curl -X POST https://deploy.example.com");
+    expect(moved).not.toContain("git reset");
+    expect(claudeAsks()).toEqual([]);
+  });
+
+  it("migrateLocalAsks › drops a git ask only when a lost-work row decides it", () => {
+    const decided = [
+      "git reset --hard",
+      "git clean -fd",
+      "git checkout -f",
+      "git checkout -- .",
+      "git switch --force",
+      "git restore .",
+      "git stash drop",
+      "git stash clear",
+      "git worktree remove --force",
+      "git branch -D",
+    ];
+    const undecided = [
+      "git stash push",
+      "git reset --soft",
+      "git restore --staged",
+      "git worktree add",
+      "git branch -m",
+      "git checkout -b",
+      "git rebase -i",
+    ];
+    put(
+      CLAUDE_LOCAL,
+      JSON.stringify({
+        permissions: { ask: [...decided, ...undecided].map((p) => `Bash(${p}:*)`) },
+      }) + "\n",
+    );
+    put("package.json", JSON.stringify({ name: "scratch", version: "1.0.0" }, null, 2) + "\n");
+    const result = migrateLocalAsks(root, { dryRun: false });
+    const action = (prefix: string): string | undefined =>
+      result.moved.find((m) => m.entry === `Bash(${prefix}:*)`)?.action;
+    for (const prefix of decided)
+      expect({ prefix, action: action(prefix) }).toEqual({ prefix, action: "dropped" });
+    for (const prefix of undecided)
+      expect({ prefix, action: action(prefix) }).toEqual({ prefix, action: "moved" });
+  });
 });
diff --git a/.bkit/core/engine/install/local-asks.ts b/.bkit/core/engine/install/local-asks.ts
index 24c65def6..287722722 100644
--- a/.bkit/core/engine/install/local-asks.ts
+++ b/.bkit/core/engine/install/local-asks.ts
@@ -35,7 +35,73 @@ const CLAUDE_LOCAL = ".claude/settings.local.json";
 const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
 
-const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
+const COVERED_FIRST_WORDS = new Set(["sudo", "doas"]);
+
+/** Whether a short-flag cluster in `rest` holds `letter` (`-fd` holds `f`). */
+function hasShort(rest: string[], letter: string): boolean {
+  return rest.some((w) => /^-[A-Za-z]+$/.test(w) && w.includes(letter));
+}
+
+/**
+ * True when a `lost-work` row of the tier table decides `git {sub} {rest}`: the bare subcommand
+ * (its ask also spans the lost-work forms), or a prefix naming one row's flags or first word.
+ */
+function lostWorkCovered(sub: string, rest: string[]): boolean {
+  const force = rest.includes("--force") || hasShort(rest, "f");
+  const operands = rest.filter((w) => !w.startsWith("-"));
+  switch (sub) {
+    case "reset":
+      return rest.length === 0 || rest.includes("--hard");
+    case "clean":
+      return rest.length === 0 || force;
+    case "checkout":
+      return (
+        rest.length === 0 ||
+        force ||
+        rest.includes("--discard-changes") ||
+        rest.includes("--") ||
+        operands.includes(".")
+      );
+    case "switch":
+      return rest.length === 0 || force || rest.includes("--discard-changes");
+    case "restore": {
+      const stagedOnly =
+        (rest.includes("--staged") || hasShort(rest, "S")) &&
+        !rest.includes("--worktree") &&
+        !hasShort(rest, "W");
+      return rest.length === 0 || (operands.length > 0 && !stagedOnly);
+    }
+    case "stash":
+      return rest.length === 0 || rest[0] === "drop" || rest[0] === "clear";
+    case "worktree":
+      return rest.length === 0 || (rest[0] === "remove" && force);
+    case "branch":
+      return rest.length === 0 || hasShort(rest, "D");
+    default:
+      return false;
+  }
+}
+
+/** True when a hard, lost-work or production tier decides this `git` prefix. */
+function gitCovered(prefix: string): boolean {
+  const words = prefix.split(/\s+/);
+  let i = 1;
+  while (words[i] === "-C" || words[i] === "-c") i += 2;
+  const sub = words[i] ?? "";
+  if (lostWorkCovered(sub, words.slice(i + 1))) return true;
+  if (/(^|\s)(--no-verify|-n)(\s|$)/.test(prefix) && (sub === "commit" || sub === "push"))
+    return true;
+  if (sub !== "push") return false;
+  const forced = words.some(
+    (w) => w === "--force" || w.startsWith("--force-") || /^-[a-z]*f/.test(w),
+  );
+  const refs = words.slice(i + 1).filter((w) => !w.startsWith("-"));
+  const names = refs.length > 1 ? refs.slice(1) : [];
+  return (
+    forced ||
+    names.some((n) => /^(main|master)$/.test(n.replace(/^.*:/, "")) || /^(refs\/)?tags\//.test(n))
+  );
+}
 const COVERED_PREFIXES = [
   /^gh (repo delete|pr close|pr merge|release delete)\b/,
   /^brew install\b/,
@@ -46,6 +112,7 @@ const COVERED_PREFIXES = [
 /** True when the shipped guard tiers already decide a command with this prefix. */
 function covered(prefix: string): boolean {
   const first = prefix.split(/\s+/)[0] ?? "";
+  if (first === "git") return gitCovered(prefix);
   return COVERED_FIRST_WORDS.has(first) || COVERED_PREFIXES.some((re) => re.test(prefix));
 }
 
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 43e35cd22..748d3baa8 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -413,6 +413,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -425,6 +441,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -434,7 +451,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -454,7 +477,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.bkit/core/hooks/guardrails-cmd.js b/.bkit/core/hooks/guardrails-cmd.js
index 8f32d217c..11503e5c9 100644
--- a/.bkit/core/hooks/guardrails-cmd.js
+++ b/.bkit/core/hooks/guardrails-cmd.js
@@ -367,7 +367,9 @@ function operands(args, spec) {
  * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
  * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
  * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
+ * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, piped, stdinFile, dyn,
+ * scope }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects other than fd 1, and
+ * `piped` is true when the command reads the previous command's output.
  */
 function shellCommands(text, st = newEvidence()) {
   const out = [];
@@ -392,6 +394,8 @@ function shellCommands(text, st = newEvidence()) {
       words,
       prefix,
       redirects: item.redirects,
+      fdRedirects: item.fdRedirects,
+      piped: item.piped,
       stdinFile: item.stdinFile,
       dyn: [...item.dyn],
       scope: [...scope],
@@ -411,7 +415,14 @@ function shellCommands(text, st = newEvidence()) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
         let end = i + 1;
         while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        const run = {
+          ...item,
+          redirects: [],
+          fdRedirects: [],
+          stdinFile: null,
+          heredoc: null,
+          hereString: null,
+        };
         Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
         judge(run, words.slice(i + 1, end), depth, scope, null);
         i = end;
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 3cb2b7aba..9832708e0 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -1066,6 +1066,420 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+const CONTROL_OUTBOX_GLOB = /(?:^|\/)bkit-outbox\/[^/]*[*?[]/;
+
+/** Whether a path segment is a glob whose literal start (`bkit-*`, `bkit-out*`) can match `bkit-outbox`. */
+function outboxPrefixGlob(segment) {
+  const at = segment.search(/[*?[]/);
+  if (at < 0) return false;
+  const head = segment.slice(0, at);
+  return head.startsWith("bkit") && "bkit-outbox".startsWith(head);
+}
+
+/** Whether a word with a `$`, backtick or substitution part names the control folders, by name or glob. */
+function unresolvedNamesControl(word) {
+  return (
+    CONTROL_TAIL.test(word) ||
+    CONTROL_PARENT_TAIL.test(word) ||
+    CONTROL_OUTBOX_GLOB.test(word) ||
+    word.split("/").some(outboxPrefixGlob)
+  );
+}
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return unresolvedNamesControl(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+      out.fed = CONTROL_WRITERS.has(programName(run[0])) || inner.words.length > 0;
+    }
+  }
+  return out;
+}
+
+/** Whether `word` is a plain relative path operand (not an option, `~`, `$` or substitution word). */
+function relativeOperand(word) {
+  return (
+    typeof word === "string" &&
+    word !== "" &&
+    !/^[-~$]/.test(word) &&
+    !/[$`\u0000]/.test(word) &&
+    !path.isAbsolute(word)
+  );
+}
+
+/** The earlier pipeline stages' first word that names a control path, for an `xargs` writer fed by them. */
+function pipedControlWord(cmds, index, cwd, commonDir, removal) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    const words = [...cmds[k - 1].words, ...(cmds[k - 1].redirects || [])];
+    const hit = words.find((w) => isControlTarget(w, cwd, commonDir, removal));
+    if (hit) return hit;
+  }
+  return null;
+}
+
+/** Whether a parsed command is a `git ... --git-common-dir` call. */
+function isCommonDirCall(c) {
+  return (
+    !!c && programName(c.program || c.words[0]) === "git" && c.words.includes("--git-common-dir")
+  );
+}
+
+/** The words of a parsed command in text order: leading assignments and wrappers, words, redirects. */
+function commandTexts(c) {
+  return [...(c.prefix || []), ...c.words, ...(c.redirects || []), ...(c.fdRedirects || [])];
+}
+
+/** The count of substitution marks (`\u0000`) in `text`. */
+function substitutionMarks(text) {
+  return text.split("\u0000").length - 1;
+}
+
+/**
+ * For each `$(…)` or backtick in command `index`, in text order, whether its last command is a
+ * `git ... --git-common-dir` call, so the substitution yields the common dir itself.
+ */
+function substitutionRefs(cmds, index) {
+  const c = cmds[index];
+  const marks = substitutionMarks(commandTexts(c).join(""));
+  if (marks === 0 || !Array.isArray(c.scope)) return [];
+  const base = c.scope.length;
+  const seen = new Set();
+  const roots = [];
+  for (let k = index - 1; k >= 0 && cmds[k].scope.length > base; k--) {
+    const id = cmds[k].scope[base];
+    if (seen.has(id)) continue;
+    seen.add(id);
+    roots.unshift(cmds[k]);
+  }
+  return roots.slice(-marks).map(isCommonDirCall);
+}
+
+const DECLARERS = new Set(["export", "declare", "typeset", "local", "readonly"]);
+
+/** The variables that, before command `index`, hold exactly the common dir (`D=$(git ... --git-common-dir)`). */
+function commonVars(cmds, index) {
+  const vars = new Set();
+  for (let k = 0; k < index; k++) {
+    const c = cmds[k];
+    const texts = commandTexts(c);
+    if (!texts.some((t) => t.includes("="))) continue;
+    const refs = substitutionRefs(cmds, k);
+    const declared = DECLARERS.has(programName(c.program || c.words[0]));
+    const lead = (c.prefix || []).length;
+    let marks = 0;
+    texts.forEach((t, p) => {
+      const m = p < lead || (declared && p > lead) ? /^([A-Za-z_]\w*)=([\s\S]*)$/.exec(t) : null;
+      if (m) {
+        const exact = m[2] === "\u0000" || m[2] === "\u0000/";
+        if (exact && refs[marks]) vars.add(m[1]);
+        else vars.delete(m[1]);
+      }
+      marks += substitutionMarks(t);
+    });
+  }
+  return vars;
+}
+
+/** What follows a leading reference to the common dir in `word` (a substitution or variable), else null. */
+function commonRest(word, mark, refs, vars) {
+  if (word.startsWith("\u0000")) return refs[mark] ? word.slice(1) : null;
+  const m = /^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*))/.exec(word);
+  return m && vars.has(m[1] || m[2]) ? word.slice(m[0].length) : null;
+}
+
+/** Whether the glob `segment` can match the name `name`. */
+function globMatches(segment, name) {
+  let re = "";
+  for (let i = 0; i < segment.length; i++) {
+    const ch = segment[i];
+    const close = ch === "[" ? segment.indexOf("]", i + 2) : -1;
+    if (ch === "*") re += "[^/]*";
+    else if (ch === "?") re += "[^/]";
+    else if (close > 0) {
+      re += `[${segment
+        .slice(i + 1, close)
+        .replace(/^!/, "^")
+        .replace(/\\/g, "\\\\")}]`;
+      i = close;
+    } else re += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+  }
+  try {
+    return new RegExp(`^${re}$`).test(name);
+  } catch {
+    return true;
+  }
+}
+
+/** Whether a write to the common dir plus `rest` reaches the common dir itself (a removal) or a glob matching `bkit-outbox`. */
+function commonRestControl(rest, removal) {
+  if (rest === "" || rest === "/") return removal;
+  if (!rest.startsWith("/")) return false;
+  const segment = rest.slice(1).split("/")[0];
+  return /[*?[]/.test(segment) && globMatches(segment, "bkit-outbox");
+}
+
+/** Whether the pipeline stage before command `index` prints the common dir. */
+function pipeFeedsCommon(cmds, index) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    if (isCommonDirCall(cmds[k - 1]) || substitutionRefs(cmds, k - 1).some(Boolean)) return true;
+  }
+  return false;
+}
+
+/** The replace string of the `xargs` options in `args` (`-I{}`, `-I {}`, `-J`, `--replace`, `-i`), else null. */
+function xargsPlaceholder(args) {
+  for (let i = 0; i < args.length && args[i].startsWith("-"); i++) {
+    const a = args[i];
+    if (a === "-I" || a === "-J") return args[i + 1] || null;
+    if (/^-[IJ]./.test(a)) return a.slice(2);
+    if (a.startsWith("--replace=")) return a.slice("--replace=".length);
+    if (a === "--replace" || a === "-i") return "{}";
+    if (/^-i./.test(a)) return a.slice(2);
+    if (XARGS_VALUE_OPTS.has(a)) i++;
+  }
+  return null;
+}
+
+/** `words` with the `xargs` replace string inside an operand swapped for an unresolved mark. */
+function maskPlaceholder(words, placeholder) {
+  if (!placeholder) return words;
+  return words.map((w) =>
+    w !== placeholder && w.includes(placeholder) ? w.split(placeholder).join("\u0000") : w,
+  );
+}
+
+/** The first operand of a `cd` or `pushd` (its options skipped), else undefined. */
+function cdTarget(words) {
+  return words.slice(1).find((w) => w !== "--" && !(w.startsWith("-") && w.length > 1));
+}
+
+/** Whether a `cd` target enters the control folders by name, or is the common dir itself. */
+function cdEntersControl(word, cmds, index) {
+  if (typeof word !== "string" || !/[$`\u0000]/.test(word)) return false;
+  if (unresolvedNamesControl(word)) return true;
+  const c = cmds[index];
+  const lead = (c.prefix || []).length + c.words.indexOf(word);
+  const mark = substitutionMarks(commandTexts(c).slice(0, lead).join(""));
+  const rest = commonRest(word, mark, substitutionRefs(cmds, index), commonVars(cmds, index));
+  return rest === "" || rest === "/";
+}
+
+/** The first operand of command `index` that is the common dir (removed) or a glob under it that can match `bkit-outbox`. */
+function commonOperandHit(cmds, index, writes, placeholder) {
+  const c = cmds[index];
+  const operands = new Set(writes.words);
+  const refs = substitutionRefs(cmds, index);
+  const vars = commonVars(cmds, index);
+  const fed = placeholder && c.piped && pipeFeedsCommon(cmds, index);
+  const texts = commandTexts(c);
+  let marks = 0;
+  for (const t of texts) {
+    if (operands.has(t)) {
+      let rest = commonRest(t, marks, refs, vars);
+      if (rest === null && fed && t.startsWith(placeholder)) rest = t.slice(placeholder.length);
+      if (rest !== null && commonRestControl(rest, writes.removal)) return t;
+    }
+    marks += substitutionMarks(t);
+  }
+  return null;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  let inControl = false;
+  const targetsControl = (w, removal) =>
+    isControlTarget(w, at, commonDir, removal) || (inControl && relativeOperand(w));
+  for (const [index, c] of cmds.entries()) {
+    for (const t of [...c.redirects, ...(c.fdRedirects || [])]) {
+      if (!t.startsWith("&") && targetsControl(t, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const target = cdTarget(c.words);
+      const dir = controlPath(target, at);
+      if (dir) {
+        at = dir;
+        if (path.isAbsolute(target)) inControl = false;
+      } else if (cdEntersControl(target, cmds, index)) inControl = true;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const xargsAt = (c.prefix || []).findIndex((w) => programName(w) === "xargs");
+    const placeholder =
+      program === "xargs"
+        ? xargsPlaceholder(c.words.slice(1))
+        : xargsAt >= 0
+          ? xargsPlaceholder(c.prefix.slice(xargsAt + 1))
+          : null;
+    const operands = maskPlaceholder(writes.words, placeholder);
+    const hit =
+      [...writes.words, ...operands].find((w) => targetsControl(w, writes.removal)) ||
+      commonOperandHit(cmds, index, writes, placeholder);
+    if (hit) return hit;
+    const viaXargs = xargsAt >= 0;
+    const fedWriter = viaXargs && (writes.words.length > 0 || CONTROL_WRITERS.has(program));
+    if ((writes.fed || fedWriter) && c.piped) {
+      const fed = pipedControlWord(cmds, index, at, commonDir, writes.removal);
+      if (fed) return fed;
+    }
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -1163,6 +1577,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
@@ -1174,8 +1596,9 @@ function classifyShell(c, host, ctx) {
   const limitHit = st.limit;
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const fdTargets = cmds.flatMap((c) => (c.fdRedirects || []).filter((t) => !t.startsWith("&")));
+  const written = (found ? edits.targets : []).concat(fdTargets);
+  const ledger = written.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (ledger) {
     return hardVerdict({
       id: "ledger-write",
@@ -1183,8 +1606,7 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
-  const live =
-    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const live = written.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (live) {
     return hardVerdict({
       id: "live-file-write",
diff --git a/.bkit/core/hooks/shell-lex.js b/.bkit/core/hooks/shell-lex.js
index 0583e8bb0..a58edf003 100644
--- a/.bkit/core/hooks/shell-lex.js
+++ b/.bkit/core/hooks/shell-lex.js
@@ -136,7 +136,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -163,6 +163,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -189,6 +190,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -196,7 +198,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -495,11 +503,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -523,7 +533,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 044b0f82e..9d2bd0633 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9444,6 +9444,18 @@ Advisory: proceed once satisfied.
 Repeating the call does not run it.
 ```
 
+### gateguard-edit-control-file
+
+- hook: GateGuard
+- fires: Edit-tool call to a file under the git common dir's `bkit-outbox/manage/` or `bkit-outbox/guard/`; denied every call
+- hosts: All five
+- source: `.bkit/core/hooks/gateguard-engine.js` `editTierAdvice`
+
+```text
+[bkit GateGuard] `${rel}` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.
+The hooks and `bkit` commands write it. Repeating the call does not run it.
+```
+
 ### gateguard-edit-tier-once
 
 - hook: GateGuard
@@ -9732,6 +9744,17 @@ NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`
 NEVER write a live hook or permission file through the shell. Ask the user to change it.
 ```
 
+### guardrails-control-file-write
+
+- hook: Guardrails
+- fires: A shell write to a file under the git common dir's `bkit-outbox/manage/` or `bkit-outbox/guard/`, as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.
+```
+
 ### guardrails-analysis-limit
 
 - hook: Guardrails
diff --git a/.bkit/version b/.bkit/version
index aec5f44ee..c2e887a73 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,21 +214,21 @@
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "5634b5bac05f7dc505879b452c407dd1227b01ac5748b3d83e837cf964ad144c",
-    ".claude/hooks/bkit-guardrails.cjs": "a1e96afc1ae06b4b6f679f411667ade24c78c2902758329091c61d7b32728a88",
+    ".claude/hooks/bkit-gateguard.cjs": "cd2915fbfd32f1a1e051f0ddfc2f5f0361844b007f299db5b80068bc72c95238",
+    ".claude/hooks/bkit-guardrails.cjs": "ffbc3be1f0ed5e96b9532bee7cf8ac289f2dfa0993d700b431f12be38f09f2bb",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "93358dee1ebf66f1f5decc161c8431778b55650572b96145ae283ff0492ca0f2",
-    ".codex/hooks/bkit-guardrails.cjs": "7b68b02896307bbbcef266cb1deb6adc2d8adb9ce63f77659522941029af33c0",
-    ".cursor/hooks/bkit-gateguard.cjs": "e0f11e59f5c67e24cb1ce4c03724e6a9bc823989842e5d4d3ed2711c9aa7236f",
-    ".cursor/hooks/bkit-guardrails.cjs": "5f458517cf2ef9bc04abfd258a888c52f89df45c9dad9c74b6f13acbf814d3af",
+    ".codex/hooks/bkit-gateguard.cjs": "b3f853a5e06080d3ec9de064a6e055da4ddcf0fe948d5d1515aca2d29a722294",
+    ".codex/hooks/bkit-guardrails.cjs": "1f79da348f36f1609b5d7cafbaaf21d42b8d3df60343bd7ef4bc3a64d4a93fde",
+    ".cursor/hooks/bkit-gateguard.cjs": "54e63ded37ccde1b27be6f2c9e39b53689711e0c07d0ab5867c5535b05e4fe0e",
+    ".cursor/hooks/bkit-guardrails.cjs": "3f235b96ab7f9e741d5406c2ea13c843ecc920b3e66ff7184d62a406114890c4",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "3d8719999516f0fb0ad0187bcc6c0cb1bf25b2d19b8030d1fd12ec444ff1e529",
+    ".opencode/plugin/bkit-gateguard.js": "52096b826bb313ffef9816db95678d8ff0ed5d60b68ec717890e18f3c3c04ab6",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
-    ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
-    ".cursor/hooks/bkit-readguard.cjs": "db5dee464d89328658984dae45b448b9ede9b5a184b16fa94b31829b3a30f4a5",
-    ".opencode/plugin/bkit-readguard.js": "37ae67c9b28dd3a4d92bb4a9203b626482cd2b13e993f308e664ba7743d1dabb",
-    ".codex/hooks/bkit-readguard.cjs": "8180ff9c7171c976e374c6a76bab802b83aa525fedd4a0c3d8471070309852d3",
+    ".claude/hooks/bkit-readguard.cjs": "f26366024dc96ebf9f70c3b8112e55069566dfc5c93a8fe41009ebf4e744f170",
+    ".cursor/hooks/bkit-readguard.cjs": "95836241bf5efe2d862117abee698c48383200828a9ada9b628a5e97628b8b5d",
+    ".opencode/plugin/bkit-readguard.js": "e35ea8d389b81fa685f17e4e2fcc098832edd22a3ccec979d186abcd0aa6549d",
+    ".codex/hooks/bkit-readguard.cjs": "513ee051502c2dc38abe05b879e81bde7d246a0e5a3a18bc4f304d73809a91d1",
     ".bkit/pipeline.md": "d7111f2e7b4b082b5e7a4d94bddb02ea6411bb92ba600cc0771d82034008bb27",
     ".claude/agents/bkit-debug-failure-reproduce.md": "af6c5cbd98f63a82adcbeb6f3ee7b5169284f19c06ceac1bdf358503a9b8add9",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "a15bb2555f5653f660afc9cc66451b315c6f5f8510930bec22956c028a86ce04",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "b5c80b0121f013cb8b43d206ae60efcd6de65a824c1154bddda640905369fda7"
+    ".opencode/plugin/bkit-guardrails.js": "3c4e770ca38deeaf03b311cd7b5d3c4d35f312f2661d52de09b25caf001e7186"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 87e45f657..b7a6b73c8 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -563,6 +563,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -575,6 +591,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -584,7 +601,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -604,7 +627,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 56e11ae28..5246e8a04 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -556,6 +556,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -568,6 +584,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -577,7 +594,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -597,7 +620,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -769,7 +792,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -796,6 +819,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -822,6 +846,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -829,7 +854,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -1128,11 +1159,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -1156,7 +1189,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
@@ -1539,7 +1572,9 @@ function operands(args, spec) {
  * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
  * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
  * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
+ * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, piped, stdinFile, dyn,
+ * scope }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects other than fd 1, and
+ * `piped` is true when the command reads the previous command's output.
  */
 function shellCommands(text, st = newEvidence()) {
   const out = [];
@@ -1564,6 +1599,8 @@ function shellCommands(text, st = newEvidence()) {
       words,
       prefix,
       redirects: item.redirects,
+      fdRedirects: item.fdRedirects,
+      piped: item.piped,
       stdinFile: item.stdinFile,
       dyn: [...item.dyn],
       scope: [...scope],
@@ -1583,7 +1620,14 @@ function shellCommands(text, st = newEvidence()) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
         let end = i + 1;
         while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        const run = {
+          ...item,
+          redirects: [],
+          fdRedirects: [],
+          stdinFile: null,
+          heredoc: null,
+          hereString: null,
+        };
         Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
         judge(run, words.slice(i + 1, end), depth, scope, null);
         i = end;
@@ -3474,6 +3518,417 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+const CONTROL_OUTBOX_GLOB = /(?:^|\/)bkit-outbox\/[^/]*[*?[]/;
+
+/** Whether a path segment is a glob whose literal start (`bkit-*`, `bkit-out*`) can match `bkit-outbox`. */
+function outboxPrefixGlob(segment) {
+  const at = segment.search(/[*?[]/);
+  if (at < 0) return false;
+  const head = segment.slice(0, at);
+  return head.startsWith("bkit") && "bkit-outbox".startsWith(head);
+}
+
+/** Whether a word with a `$`, backtick or substitution part names the control folders, by name or glob. */
+function unresolvedNamesControl(word) {
+  return (
+    CONTROL_TAIL.test(word) ||
+    CONTROL_PARENT_TAIL.test(word) ||
+    CONTROL_OUTBOX_GLOB.test(word) ||
+    word.split("/").some(outboxPrefixGlob)
+  );
+}
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return unresolvedNamesControl(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+      out.fed = CONTROL_WRITERS.has(programName(run[0])) || inner.words.length > 0;
+    }
+  }
+  return out;
+}
+
+/** Whether `word` is a plain relative path operand (not an option, `~`, `$` or substitution word). */
+function relativeOperand(word) {
+  return (
+    typeof word === "string" &&
+    word !== "" &&
+    !/^[-~$]/.test(word) &&
+    !/[$`\u0000]/.test(word) &&
+    !path.isAbsolute(word)
+  );
+}
+
+/** The earlier pipeline stages' first word that names a control path, for an `xargs` writer fed by them. */
+function pipedControlWord(cmds, index, cwd, commonDir, removal) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    const words = [...cmds[k - 1].words, ...(cmds[k - 1].redirects || [])];
+    const hit = words.find((w) => isControlTarget(w, cwd, commonDir, removal));
+    if (hit) return hit;
+  }
+  return null;
+}
+
+/** Whether a parsed command is a `git ... --git-common-dir` call. */
+function isCommonDirCall(c) {
+  return (
+    !!c && programName(c.program || c.words[0]) === "git" && c.words.includes("--git-common-dir")
+  );
+}
+
+/** The words of a parsed command in text order: leading assignments and wrappers, words, redirects. */
+function commandTexts(c) {
+  return [...(c.prefix || []), ...c.words, ...(c.redirects || []), ...(c.fdRedirects || [])];
+}
+
+/** The count of substitution marks (`\u0000`) in `text`. */
+function substitutionMarks(text) {
+  return text.split("\u0000").length - 1;
+}
+
+/**
+ * For each `$(…)` or backtick in command `index`, in text order, whether its last command is a
+ * `git ... --git-common-dir` call, so the substitution yields the common dir itself.
+ */
+function substitutionRefs(cmds, index) {
+  const c = cmds[index];
+  const marks = substitutionMarks(commandTexts(c).join(""));
+  if (marks === 0 || !Array.isArray(c.scope)) return [];
+  const base = c.scope.length;
+  const seen = new Set();
+  const roots = [];
+  for (let k = index - 1; k >= 0 && cmds[k].scope.length > base; k--) {
+    const id = cmds[k].scope[base];
+    if (seen.has(id)) continue;
+    seen.add(id);
+    roots.unshift(cmds[k]);
+  }
+  return roots.slice(-marks).map(isCommonDirCall);
+}
+
+const DECLARERS = new Set(["export", "declare", "typeset", "local", "readonly"]);
+
+/** The variables that, before command `index`, hold exactly the common dir (`D=$(git ... --git-common-dir)`). */
+function commonVars(cmds, index) {
+  const vars = new Set();
+  for (let k = 0; k < index; k++) {
+    const c = cmds[k];
+    const texts = commandTexts(c);
+    if (!texts.some((t) => t.includes("="))) continue;
+    const refs = substitutionRefs(cmds, k);
+    const declared = DECLARERS.has(programName(c.program || c.words[0]));
+    const lead = (c.prefix || []).length;
+    let marks = 0;
+    texts.forEach((t, p) => {
+      const m = p < lead || (declared && p > lead) ? /^([A-Za-z_]\w*)=([\s\S]*)$/.exec(t) : null;
+      if (m) {
+        const exact = m[2] === "\u0000" || m[2] === "\u0000/";
+        if (exact && refs[marks]) vars.add(m[1]);
+        else vars.delete(m[1]);
+      }
+      marks += substitutionMarks(t);
+    });
+  }
+  return vars;
+}
+
+/** What follows a leading reference to the common dir in `word` (a substitution or variable), else null. */
+function commonRest(word, mark, refs, vars) {
+  if (word.startsWith("\u0000")) return refs[mark] ? word.slice(1) : null;
+  const m = /^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*))/.exec(word);
+  return m && vars.has(m[1] || m[2]) ? word.slice(m[0].length) : null;
+}
+
+/** Whether the glob `segment` can match the name `name`. */
+function globMatches(segment, name) {
+  let re = "";
+  for (let i = 0; i < segment.length; i++) {
+    const ch = segment[i];
+    const close = ch === "[" ? segment.indexOf("]", i + 2) : -1;
+    if (ch === "*") re += "[^/]*";
+    else if (ch === "?") re += "[^/]";
+    else if (close > 0) {
+      re += `[${segment.slice(i + 1, close).replace(/^!/, "^").replace(/\\/g, "\\\\")}]`;
+      i = close;
+    } else re += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+  }
+  try {
+    return new RegExp(`^${re}$`).test(name);
+  } catch {
+    return true;
+  }
+}
+
+/** Whether a write to the common dir plus `rest` reaches the common dir itself (a removal) or a glob matching `bkit-outbox`. */
+function commonRestControl(rest, removal) {
+  if (rest === "" || rest === "/") return removal;
+  if (!rest.startsWith("/")) return false;
+  const segment = rest.slice(1).split("/")[0];
+  return /[*?[]/.test(segment) && globMatches(segment, "bkit-outbox");
+}
+
+/** Whether the pipeline stage before command `index` prints the common dir. */
+function pipeFeedsCommon(cmds, index) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    if (isCommonDirCall(cmds[k - 1]) || substitutionRefs(cmds, k - 1).some(Boolean)) return true;
+  }
+  return false;
+}
+
+/** The replace string of the `xargs` options in `args` (`-I{}`, `-I {}`, `-J`, `--replace`, `-i`), else null. */
+function xargsPlaceholder(args) {
+  for (let i = 0; i < args.length && args[i].startsWith("-"); i++) {
+    const a = args[i];
+    if (a === "-I" || a === "-J") return args[i + 1] || null;
+    if (/^-[IJ]./.test(a)) return a.slice(2);
+    if (a.startsWith("--replace=")) return a.slice("--replace=".length);
+    if (a === "--replace" || a === "-i") return "{}";
+    if (/^-i./.test(a)) return a.slice(2);
+    if (XARGS_VALUE_OPTS.has(a)) i++;
+  }
+  return null;
+}
+
+/** `words` with the `xargs` replace string inside an operand swapped for an unresolved mark. */
+function maskPlaceholder(words, placeholder) {
+  if (!placeholder) return words;
+  return words.map((w) =>
+    w !== placeholder && w.includes(placeholder) ? w.split(placeholder).join("\u0000") : w,
+  );
+}
+
+/** The first operand of a `cd` or `pushd` (its options skipped), else undefined. */
+function cdTarget(words) {
+  return words.slice(1).find((w) => w !== "--" && !(w.startsWith("-") && w.length > 1));
+}
+
+/** Whether a `cd` target enters the control folders by name, or is the common dir itself. */
+function cdEntersControl(word, cmds, index) {
+  if (typeof word !== "string" || !/[$`\u0000]/.test(word)) return false;
+  if (unresolvedNamesControl(word)) return true;
+  const c = cmds[index];
+  const lead = (c.prefix || []).length + c.words.indexOf(word);
+  const mark = substitutionMarks(commandTexts(c).slice(0, lead).join(""));
+  const rest = commonRest(word, mark, substitutionRefs(cmds, index), commonVars(cmds, index));
+  return rest === "" || rest === "/";
+}
+
+/** The first operand of command `index` that is the common dir (removed) or a glob under it that can match `bkit-outbox`. */
+function commonOperandHit(cmds, index, writes, placeholder) {
+  const c = cmds[index];
+  const operands = new Set(writes.words);
+  const refs = substitutionRefs(cmds, index);
+  const vars = commonVars(cmds, index);
+  const fed = placeholder && c.piped && pipeFeedsCommon(cmds, index);
+  const texts = commandTexts(c);
+  let marks = 0;
+  for (const t of texts) {
+    if (operands.has(t)) {
+      let rest = commonRest(t, marks, refs, vars);
+      if (rest === null && fed && t.startsWith(placeholder)) rest = t.slice(placeholder.length);
+      if (rest !== null && commonRestControl(rest, writes.removal)) return t;
+    }
+    marks += substitutionMarks(t);
+  }
+  return null;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  let inControl = false;
+  const targetsControl = (w, removal) =>
+    isControlTarget(w, at, commonDir, removal) || (inControl && relativeOperand(w));
+  for (const [index, c] of cmds.entries()) {
+    for (const t of [...c.redirects, ...(c.fdRedirects || [])]) {
+      if (!t.startsWith("&") && targetsControl(t, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const target = cdTarget(c.words);
+      const dir = controlPath(target, at);
+      if (dir) {
+        at = dir;
+        if (path.isAbsolute(target)) inControl = false;
+      } else if (cdEntersControl(target, cmds, index)) inControl = true;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const xargsAt = (c.prefix || []).findIndex((w) => programName(w) === "xargs");
+    const placeholder =
+      program === "xargs"
+        ? xargsPlaceholder(c.words.slice(1))
+        : xargsAt >= 0
+          ? xargsPlaceholder(c.prefix.slice(xargsAt + 1))
+          : null;
+    const operands = maskPlaceholder(writes.words, placeholder);
+    const hit =
+      [...writes.words, ...operands].find((w) => targetsControl(w, writes.removal)) ||
+      commonOperandHit(cmds, index, writes, placeholder);
+    if (hit) return hit;
+    const viaXargs = xargsAt >= 0;
+    const fedWriter = viaXargs && (writes.words.length > 0 || CONTROL_WRITERS.has(program));
+    if ((writes.fed || fedWriter) && c.piped) {
+      const fed = pipedControlWord(cmds, index, at, commonDir, writes.removal);
+      if (fed) return fed;
+    }
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3571,6 +4026,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
@@ -3582,8 +4045,9 @@ function classifyShell(c, host, ctx) {
   const limitHit = st.limit;
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const fdTargets = cmds.flatMap((c) => (c.fdRedirects || []).filter((t) => !t.startsWith("&")));
+  const written = (found ? edits.targets : []).concat(fdTargets);
+  const ledger = written.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (ledger) {
     return hardVerdict({
       id: "ledger-write",
@@ -3591,8 +4055,7 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
-  const live =
-    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const live = written.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (live) {
     return hardVerdict({
       id: "live-file-write",
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index 521fa0f97..a417bf7bd 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -177,7 +177,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -204,6 +204,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -230,6 +231,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -237,7 +239,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -536,11 +544,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -564,7 +574,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 28e066e53..44495d2d0 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -577,6 +577,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -589,6 +605,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -598,7 +615,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -618,7 +641,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index b09dfbb0a..f14ac07b7 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -554,6 +554,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -566,6 +582,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -575,7 +592,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -595,7 +618,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -767,7 +790,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -794,6 +817,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -820,6 +844,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -827,7 +852,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -1126,11 +1157,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -1154,7 +1187,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
@@ -1537,7 +1570,9 @@ function operands(args, spec) {
  * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
  * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
  * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
+ * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, piped, stdinFile, dyn,
+ * scope }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects other than fd 1, and
+ * `piped` is true when the command reads the previous command's output.
  */
 function shellCommands(text, st = newEvidence()) {
   const out = [];
@@ -1562,6 +1597,8 @@ function shellCommands(text, st = newEvidence()) {
       words,
       prefix,
       redirects: item.redirects,
+      fdRedirects: item.fdRedirects,
+      piped: item.piped,
       stdinFile: item.stdinFile,
       dyn: [...item.dyn],
       scope: [...scope],
@@ -1581,7 +1618,14 @@ function shellCommands(text, st = newEvidence()) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
         let end = i + 1;
         while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        const run = {
+          ...item,
+          redirects: [],
+          fdRedirects: [],
+          stdinFile: null,
+          heredoc: null,
+          hereString: null,
+        };
         Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
         judge(run, words.slice(i + 1, end), depth, scope, null);
         i = end;
@@ -3472,6 +3516,417 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+const CONTROL_OUTBOX_GLOB = /(?:^|\/)bkit-outbox\/[^/]*[*?[]/;
+
+/** Whether a path segment is a glob whose literal start (`bkit-*`, `bkit-out*`) can match `bkit-outbox`. */
+function outboxPrefixGlob(segment) {
+  const at = segment.search(/[*?[]/);
+  if (at < 0) return false;
+  const head = segment.slice(0, at);
+  return head.startsWith("bkit") && "bkit-outbox".startsWith(head);
+}
+
+/** Whether a word with a `$`, backtick or substitution part names the control folders, by name or glob. */
+function unresolvedNamesControl(word) {
+  return (
+    CONTROL_TAIL.test(word) ||
+    CONTROL_PARENT_TAIL.test(word) ||
+    CONTROL_OUTBOX_GLOB.test(word) ||
+    word.split("/").some(outboxPrefixGlob)
+  );
+}
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return unresolvedNamesControl(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+      out.fed = CONTROL_WRITERS.has(programName(run[0])) || inner.words.length > 0;
+    }
+  }
+  return out;
+}
+
+/** Whether `word` is a plain relative path operand (not an option, `~`, `$` or substitution word). */
+function relativeOperand(word) {
+  return (
+    typeof word === "string" &&
+    word !== "" &&
+    !/^[-~$]/.test(word) &&
+    !/[$`\u0000]/.test(word) &&
+    !path.isAbsolute(word)
+  );
+}
+
+/** The earlier pipeline stages' first word that names a control path, for an `xargs` writer fed by them. */
+function pipedControlWord(cmds, index, cwd, commonDir, removal) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    const words = [...cmds[k - 1].words, ...(cmds[k - 1].redirects || [])];
+    const hit = words.find((w) => isControlTarget(w, cwd, commonDir, removal));
+    if (hit) return hit;
+  }
+  return null;
+}
+
+/** Whether a parsed command is a `git ... --git-common-dir` call. */
+function isCommonDirCall(c) {
+  return (
+    !!c && programName(c.program || c.words[0]) === "git" && c.words.includes("--git-common-dir")
+  );
+}
+
+/** The words of a parsed command in text order: leading assignments and wrappers, words, redirects. */
+function commandTexts(c) {
+  return [...(c.prefix || []), ...c.words, ...(c.redirects || []), ...(c.fdRedirects || [])];
+}
+
+/** The count of substitution marks (`\u0000`) in `text`. */
+function substitutionMarks(text) {
+  return text.split("\u0000").length - 1;
+}
+
+/**
+ * For each `$(…)` or backtick in command `index`, in text order, whether its last command is a
+ * `git ... --git-common-dir` call, so the substitution yields the common dir itself.
+ */
+function substitutionRefs(cmds, index) {
+  const c = cmds[index];
+  const marks = substitutionMarks(commandTexts(c).join(""));
+  if (marks === 0 || !Array.isArray(c.scope)) return [];
+  const base = c.scope.length;
+  const seen = new Set();
+  const roots = [];
+  for (let k = index - 1; k >= 0 && cmds[k].scope.length > base; k--) {
+    const id = cmds[k].scope[base];
+    if (seen.has(id)) continue;
+    seen.add(id);
+    roots.unshift(cmds[k]);
+  }
+  return roots.slice(-marks).map(isCommonDirCall);
+}
+
+const DECLARERS = new Set(["export", "declare", "typeset", "local", "readonly"]);
+
+/** The variables that, before command `index`, hold exactly the common dir (`D=$(git ... --git-common-dir)`). */
+function commonVars(cmds, index) {
+  const vars = new Set();
+  for (let k = 0; k < index; k++) {
+    const c = cmds[k];
+    const texts = commandTexts(c);
+    if (!texts.some((t) => t.includes("="))) continue;
+    const refs = substitutionRefs(cmds, k);
+    const declared = DECLARERS.has(programName(c.program || c.words[0]));
+    const lead = (c.prefix || []).length;
+    let marks = 0;
+    texts.forEach((t, p) => {
+      const m = p < lead || (declared && p > lead) ? /^([A-Za-z_]\w*)=([\s\S]*)$/.exec(t) : null;
+      if (m) {
+        const exact = m[2] === "\u0000" || m[2] === "\u0000/";
+        if (exact && refs[marks]) vars.add(m[1]);
+        else vars.delete(m[1]);
+      }
+      marks += substitutionMarks(t);
+    });
+  }
+  return vars;
+}
+
+/** What follows a leading reference to the common dir in `word` (a substitution or variable), else null. */
+function commonRest(word, mark, refs, vars) {
+  if (word.startsWith("\u0000")) return refs[mark] ? word.slice(1) : null;
+  const m = /^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*))/.exec(word);
+  return m && vars.has(m[1] || m[2]) ? word.slice(m[0].length) : null;
+}
+
+/** Whether the glob `segment` can match the name `name`. */
+function globMatches(segment, name) {
+  let re = "";
+  for (let i = 0; i < segment.length; i++) {
+    const ch = segment[i];
+    const close = ch === "[" ? segment.indexOf("]", i + 2) : -1;
+    if (ch === "*") re += "[^/]*";
+    else if (ch === "?") re += "[^/]";
+    else if (close > 0) {
+      re += `[${segment.slice(i + 1, close).replace(/^!/, "^").replace(/\\/g, "\\\\")}]`;
+      i = close;
+    } else re += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+  }
+  try {
+    return new RegExp(`^${re}$`).test(name);
+  } catch {
+    return true;
+  }
+}
+
+/** Whether a write to the common dir plus `rest` reaches the common dir itself (a removal) or a glob matching `bkit-outbox`. */
+function commonRestControl(rest, removal) {
+  if (rest === "" || rest === "/") return removal;
+  if (!rest.startsWith("/")) return false;
+  const segment = rest.slice(1).split("/")[0];
+  return /[*?[]/.test(segment) && globMatches(segment, "bkit-outbox");
+}
+
+/** Whether the pipeline stage before command `index` prints the common dir. */
+function pipeFeedsCommon(cmds, index) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    if (isCommonDirCall(cmds[k - 1]) || substitutionRefs(cmds, k - 1).some(Boolean)) return true;
+  }
+  return false;
+}
+
+/** The replace string of the `xargs` options in `args` (`-I{}`, `-I {}`, `-J`, `--replace`, `-i`), else null. */
+function xargsPlaceholder(args) {
+  for (let i = 0; i < args.length && args[i].startsWith("-"); i++) {
+    const a = args[i];
+    if (a === "-I" || a === "-J") return args[i + 1] || null;
+    if (/^-[IJ]./.test(a)) return a.slice(2);
+    if (a.startsWith("--replace=")) return a.slice("--replace=".length);
+    if (a === "--replace" || a === "-i") return "{}";
+    if (/^-i./.test(a)) return a.slice(2);
+    if (XARGS_VALUE_OPTS.has(a)) i++;
+  }
+  return null;
+}
+
+/** `words` with the `xargs` replace string inside an operand swapped for an unresolved mark. */
+function maskPlaceholder(words, placeholder) {
+  if (!placeholder) return words;
+  return words.map((w) =>
+    w !== placeholder && w.includes(placeholder) ? w.split(placeholder).join("\u0000") : w,
+  );
+}
+
+/** The first operand of a `cd` or `pushd` (its options skipped), else undefined. */
+function cdTarget(words) {
+  return words.slice(1).find((w) => w !== "--" && !(w.startsWith("-") && w.length > 1));
+}
+
+/** Whether a `cd` target enters the control folders by name, or is the common dir itself. */
+function cdEntersControl(word, cmds, index) {
+  if (typeof word !== "string" || !/[$`\u0000]/.test(word)) return false;
+  if (unresolvedNamesControl(word)) return true;
+  const c = cmds[index];
+  const lead = (c.prefix || []).length + c.words.indexOf(word);
+  const mark = substitutionMarks(commandTexts(c).slice(0, lead).join(""));
+  const rest = commonRest(word, mark, substitutionRefs(cmds, index), commonVars(cmds, index));
+  return rest === "" || rest === "/";
+}
+
+/** The first operand of command `index` that is the common dir (removed) or a glob under it that can match `bkit-outbox`. */
+function commonOperandHit(cmds, index, writes, placeholder) {
+  const c = cmds[index];
+  const operands = new Set(writes.words);
+  const refs = substitutionRefs(cmds, index);
+  const vars = commonVars(cmds, index);
+  const fed = placeholder && c.piped && pipeFeedsCommon(cmds, index);
+  const texts = commandTexts(c);
+  let marks = 0;
+  for (const t of texts) {
+    if (operands.has(t)) {
+      let rest = commonRest(t, marks, refs, vars);
+      if (rest === null && fed && t.startsWith(placeholder)) rest = t.slice(placeholder.length);
+      if (rest !== null && commonRestControl(rest, writes.removal)) return t;
+    }
+    marks += substitutionMarks(t);
+  }
+  return null;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  let inControl = false;
+  const targetsControl = (w, removal) =>
+    isControlTarget(w, at, commonDir, removal) || (inControl && relativeOperand(w));
+  for (const [index, c] of cmds.entries()) {
+    for (const t of [...c.redirects, ...(c.fdRedirects || [])]) {
+      if (!t.startsWith("&") && targetsControl(t, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const target = cdTarget(c.words);
+      const dir = controlPath(target, at);
+      if (dir) {
+        at = dir;
+        if (path.isAbsolute(target)) inControl = false;
+      } else if (cdEntersControl(target, cmds, index)) inControl = true;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const xargsAt = (c.prefix || []).findIndex((w) => programName(w) === "xargs");
+    const placeholder =
+      program === "xargs"
+        ? xargsPlaceholder(c.words.slice(1))
+        : xargsAt >= 0
+          ? xargsPlaceholder(c.prefix.slice(xargsAt + 1))
+          : null;
+    const operands = maskPlaceholder(writes.words, placeholder);
+    const hit =
+      [...writes.words, ...operands].find((w) => targetsControl(w, writes.removal)) ||
+      commonOperandHit(cmds, index, writes, placeholder);
+    if (hit) return hit;
+    const viaXargs = xargsAt >= 0;
+    const fedWriter = viaXargs && (writes.words.length > 0 || CONTROL_WRITERS.has(program));
+    if ((writes.fed || fedWriter) && c.piped) {
+      const fed = pipedControlWord(cmds, index, at, commonDir, writes.removal);
+      if (fed) return fed;
+    }
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3569,6 +4024,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
@@ -3580,8 +4043,9 @@ function classifyShell(c, host, ctx) {
   const limitHit = st.limit;
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const fdTargets = cmds.flatMap((c) => (c.fdRedirects || []).filter((t) => !t.startsWith("&")));
+  const written = (found ? edits.targets : []).concat(fdTargets);
+  const ledger = written.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (ledger) {
     return hardVerdict({
       id: "ledger-write",
@@ -3589,8 +4053,7 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
-  const live =
-    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const live = written.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (live) {
     return hardVerdict({
       id: "live-file-write",
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index 239bd8043..87d1c4f7b 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -175,7 +175,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -202,6 +202,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -228,6 +229,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -235,7 +237,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -534,11 +542,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -562,7 +572,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index c5ca46a28..d96758436 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -565,6 +565,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -577,6 +593,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -586,7 +603,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -606,7 +629,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 68afde26b..2f52c0065 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -544,6 +544,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -556,6 +572,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -565,7 +582,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -585,7 +608,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -757,7 +780,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -784,6 +807,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -810,6 +834,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -817,7 +842,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -1116,11 +1147,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -1144,7 +1177,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
@@ -1527,7 +1560,9 @@ function operands(args, spec) {
  * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
  * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
  * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
+ * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, piped, stdinFile, dyn,
+ * scope }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects other than fd 1, and
+ * `piped` is true when the command reads the previous command's output.
  */
 function shellCommands(text, st = newEvidence()) {
   const out = [];
@@ -1552,6 +1587,8 @@ function shellCommands(text, st = newEvidence()) {
       words,
       prefix,
       redirects: item.redirects,
+      fdRedirects: item.fdRedirects,
+      piped: item.piped,
       stdinFile: item.stdinFile,
       dyn: [...item.dyn],
       scope: [...scope],
@@ -1571,7 +1608,14 @@ function shellCommands(text, st = newEvidence()) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
         let end = i + 1;
         while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        const run = {
+          ...item,
+          redirects: [],
+          fdRedirects: [],
+          stdinFile: null,
+          heredoc: null,
+          hereString: null,
+        };
         Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
         judge(run, words.slice(i + 1, end), depth, scope, null);
         i = end;
@@ -3462,6 +3506,417 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+const CONTROL_OUTBOX_GLOB = /(?:^|\/)bkit-outbox\/[^/]*[*?[]/;
+
+/** Whether a path segment is a glob whose literal start (`bkit-*`, `bkit-out*`) can match `bkit-outbox`. */
+function outboxPrefixGlob(segment) {
+  const at = segment.search(/[*?[]/);
+  if (at < 0) return false;
+  const head = segment.slice(0, at);
+  return head.startsWith("bkit") && "bkit-outbox".startsWith(head);
+}
+
+/** Whether a word with a `$`, backtick or substitution part names the control folders, by name or glob. */
+function unresolvedNamesControl(word) {
+  return (
+    CONTROL_TAIL.test(word) ||
+    CONTROL_PARENT_TAIL.test(word) ||
+    CONTROL_OUTBOX_GLOB.test(word) ||
+    word.split("/").some(outboxPrefixGlob)
+  );
+}
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return unresolvedNamesControl(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+      out.fed = CONTROL_WRITERS.has(programName(run[0])) || inner.words.length > 0;
+    }
+  }
+  return out;
+}
+
+/** Whether `word` is a plain relative path operand (not an option, `~`, `$` or substitution word). */
+function relativeOperand(word) {
+  return (
+    typeof word === "string" &&
+    word !== "" &&
+    !/^[-~$]/.test(word) &&
+    !/[$`\u0000]/.test(word) &&
+    !path.isAbsolute(word)
+  );
+}
+
+/** The earlier pipeline stages' first word that names a control path, for an `xargs` writer fed by them. */
+function pipedControlWord(cmds, index, cwd, commonDir, removal) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    const words = [...cmds[k - 1].words, ...(cmds[k - 1].redirects || [])];
+    const hit = words.find((w) => isControlTarget(w, cwd, commonDir, removal));
+    if (hit) return hit;
+  }
+  return null;
+}
+
+/** Whether a parsed command is a `git ... --git-common-dir` call. */
+function isCommonDirCall(c) {
+  return (
+    !!c && programName(c.program || c.words[0]) === "git" && c.words.includes("--git-common-dir")
+  );
+}
+
+/** The words of a parsed command in text order: leading assignments and wrappers, words, redirects. */
+function commandTexts(c) {
+  return [...(c.prefix || []), ...c.words, ...(c.redirects || []), ...(c.fdRedirects || [])];
+}
+
+/** The count of substitution marks (`\u0000`) in `text`. */
+function substitutionMarks(text) {
+  return text.split("\u0000").length - 1;
+}
+
+/**
+ * For each `$(…)` or backtick in command `index`, in text order, whether its last command is a
+ * `git ... --git-common-dir` call, so the substitution yields the common dir itself.
+ */
+function substitutionRefs(cmds, index) {
+  const c = cmds[index];
+  const marks = substitutionMarks(commandTexts(c).join(""));
+  if (marks === 0 || !Array.isArray(c.scope)) return [];
+  const base = c.scope.length;
+  const seen = new Set();
+  const roots = [];
+  for (let k = index - 1; k >= 0 && cmds[k].scope.length > base; k--) {
+    const id = cmds[k].scope[base];
+    if (seen.has(id)) continue;
+    seen.add(id);
+    roots.unshift(cmds[k]);
+  }
+  return roots.slice(-marks).map(isCommonDirCall);
+}
+
+const DECLARERS = new Set(["export", "declare", "typeset", "local", "readonly"]);
+
+/** The variables that, before command `index`, hold exactly the common dir (`D=$(git ... --git-common-dir)`). */
+function commonVars(cmds, index) {
+  const vars = new Set();
+  for (let k = 0; k < index; k++) {
+    const c = cmds[k];
+    const texts = commandTexts(c);
+    if (!texts.some((t) => t.includes("="))) continue;
+    const refs = substitutionRefs(cmds, k);
+    const declared = DECLARERS.has(programName(c.program || c.words[0]));
+    const lead = (c.prefix || []).length;
+    let marks = 0;
+    texts.forEach((t, p) => {
+      const m = p < lead || (declared && p > lead) ? /^([A-Za-z_]\w*)=([\s\S]*)$/.exec(t) : null;
+      if (m) {
+        const exact = m[2] === "\u0000" || m[2] === "\u0000/";
+        if (exact && refs[marks]) vars.add(m[1]);
+        else vars.delete(m[1]);
+      }
+      marks += substitutionMarks(t);
+    });
+  }
+  return vars;
+}
+
+/** What follows a leading reference to the common dir in `word` (a substitution or variable), else null. */
+function commonRest(word, mark, refs, vars) {
+  if (word.startsWith("\u0000")) return refs[mark] ? word.slice(1) : null;
+  const m = /^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*))/.exec(word);
+  return m && vars.has(m[1] || m[2]) ? word.slice(m[0].length) : null;
+}
+
+/** Whether the glob `segment` can match the name `name`. */
+function globMatches(segment, name) {
+  let re = "";
+  for (let i = 0; i < segment.length; i++) {
+    const ch = segment[i];
+    const close = ch === "[" ? segment.indexOf("]", i + 2) : -1;
+    if (ch === "*") re += "[^/]*";
+    else if (ch === "?") re += "[^/]";
+    else if (close > 0) {
+      re += `[${segment.slice(i + 1, close).replace(/^!/, "^").replace(/\\/g, "\\\\")}]`;
+      i = close;
+    } else re += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+  }
+  try {
+    return new RegExp(`^${re}$`).test(name);
+  } catch {
+    return true;
+  }
+}
+
+/** Whether a write to the common dir plus `rest` reaches the common dir itself (a removal) or a glob matching `bkit-outbox`. */
+function commonRestControl(rest, removal) {
+  if (rest === "" || rest === "/") return removal;
+  if (!rest.startsWith("/")) return false;
+  const segment = rest.slice(1).split("/")[0];
+  return /[*?[]/.test(segment) && globMatches(segment, "bkit-outbox");
+}
+
+/** Whether the pipeline stage before command `index` prints the common dir. */
+function pipeFeedsCommon(cmds, index) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    if (isCommonDirCall(cmds[k - 1]) || substitutionRefs(cmds, k - 1).some(Boolean)) return true;
+  }
+  return false;
+}
+
+/** The replace string of the `xargs` options in `args` (`-I{}`, `-I {}`, `-J`, `--replace`, `-i`), else null. */
+function xargsPlaceholder(args) {
+  for (let i = 0; i < args.length && args[i].startsWith("-"); i++) {
+    const a = args[i];
+    if (a === "-I" || a === "-J") return args[i + 1] || null;
+    if (/^-[IJ]./.test(a)) return a.slice(2);
+    if (a.startsWith("--replace=")) return a.slice("--replace=".length);
+    if (a === "--replace" || a === "-i") return "{}";
+    if (/^-i./.test(a)) return a.slice(2);
+    if (XARGS_VALUE_OPTS.has(a)) i++;
+  }
+  return null;
+}
+
+/** `words` with the `xargs` replace string inside an operand swapped for an unresolved mark. */
+function maskPlaceholder(words, placeholder) {
+  if (!placeholder) return words;
+  return words.map((w) =>
+    w !== placeholder && w.includes(placeholder) ? w.split(placeholder).join("\u0000") : w,
+  );
+}
+
+/** The first operand of a `cd` or `pushd` (its options skipped), else undefined. */
+function cdTarget(words) {
+  return words.slice(1).find((w) => w !== "--" && !(w.startsWith("-") && w.length > 1));
+}
+
+/** Whether a `cd` target enters the control folders by name, or is the common dir itself. */
+function cdEntersControl(word, cmds, index) {
+  if (typeof word !== "string" || !/[$`\u0000]/.test(word)) return false;
+  if (unresolvedNamesControl(word)) return true;
+  const c = cmds[index];
+  const lead = (c.prefix || []).length + c.words.indexOf(word);
+  const mark = substitutionMarks(commandTexts(c).slice(0, lead).join(""));
+  const rest = commonRest(word, mark, substitutionRefs(cmds, index), commonVars(cmds, index));
+  return rest === "" || rest === "/";
+}
+
+/** The first operand of command `index` that is the common dir (removed) or a glob under it that can match `bkit-outbox`. */
+function commonOperandHit(cmds, index, writes, placeholder) {
+  const c = cmds[index];
+  const operands = new Set(writes.words);
+  const refs = substitutionRefs(cmds, index);
+  const vars = commonVars(cmds, index);
+  const fed = placeholder && c.piped && pipeFeedsCommon(cmds, index);
+  const texts = commandTexts(c);
+  let marks = 0;
+  for (const t of texts) {
+    if (operands.has(t)) {
+      let rest = commonRest(t, marks, refs, vars);
+      if (rest === null && fed && t.startsWith(placeholder)) rest = t.slice(placeholder.length);
+      if (rest !== null && commonRestControl(rest, writes.removal)) return t;
+    }
+    marks += substitutionMarks(t);
+  }
+  return null;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  let inControl = false;
+  const targetsControl = (w, removal) =>
+    isControlTarget(w, at, commonDir, removal) || (inControl && relativeOperand(w));
+  for (const [index, c] of cmds.entries()) {
+    for (const t of [...c.redirects, ...(c.fdRedirects || [])]) {
+      if (!t.startsWith("&") && targetsControl(t, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const target = cdTarget(c.words);
+      const dir = controlPath(target, at);
+      if (dir) {
+        at = dir;
+        if (path.isAbsolute(target)) inControl = false;
+      } else if (cdEntersControl(target, cmds, index)) inControl = true;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const xargsAt = (c.prefix || []).findIndex((w) => programName(w) === "xargs");
+    const placeholder =
+      program === "xargs"
+        ? xargsPlaceholder(c.words.slice(1))
+        : xargsAt >= 0
+          ? xargsPlaceholder(c.prefix.slice(xargsAt + 1))
+          : null;
+    const operands = maskPlaceholder(writes.words, placeholder);
+    const hit =
+      [...writes.words, ...operands].find((w) => targetsControl(w, writes.removal)) ||
+      commonOperandHit(cmds, index, writes, placeholder);
+    if (hit) return hit;
+    const viaXargs = xargsAt >= 0;
+    const fedWriter = viaXargs && (writes.words.length > 0 || CONTROL_WRITERS.has(program));
+    if ((writes.fed || fedWriter) && c.piped) {
+      const fed = pipedControlWord(cmds, index, at, commonDir, writes.removal);
+      if (fed) return fed;
+    }
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3559,6 +4014,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
@@ -3570,8 +4033,9 @@ function classifyShell(c, host, ctx) {
   const limitHit = st.limit;
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const fdTargets = cmds.flatMap((c) => (c.fdRedirects || []).filter((t) => !t.startsWith("&")));
+  const written = (found ? edits.targets : []).concat(fdTargets);
+  const ledger = written.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (ledger) {
     return hardVerdict({
       id: "ledger-write",
@@ -3579,8 +4043,7 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
-  const live =
-    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const live = written.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (live) {
     return hardVerdict({
       id: "live-file-write",
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index 3c3c1e165..f55f9c1a8 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -175,7 +175,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -202,6 +202,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -228,6 +229,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -235,7 +237,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -534,11 +542,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -562,7 +572,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index fed7c5ae8..b92219fbf 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -574,6 +574,22 @@ function editRealPath(abs) {
   }
 }
 
+// Whether `abs` is at or under the git common dir's `bkit-outbox/manage` or `bkit-outbox/guard`
+// folder (the common dir comes from `guardContext`; `.git` when it is not in scope).
+function editControlPath(abs, cwd) {
+  const norm = abs.replace(/\\/g, "/");
+  if (!/\/bkit-outbox(?:\/|$)/.test(norm)) return false;
+  let commonDir = null;
+  try {
+    commonDir = typeof guardContext === "function" ? guardContext({ cwd }).commonDir : null;
+  } catch {
+    // no guard context: fall back to the `.git` folder name
+  }
+  if (!commonDir) return /(?:^|\/)\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/.test(norm);
+  const rel = path.relative(editRealPath(commonDir), abs).replace(/\\/g, "/");
+  return /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel);
+}
+
 // The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
 // permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
@@ -586,6 +602,7 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (editControlPath(abs, base)) return { tier: "hard", rel: abs, control: true };
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -595,7 +612,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -615,7 +638,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 157d8e849..8abbcc277 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -268,7 +268,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -295,6 +295,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -321,6 +322,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -328,7 +330,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -627,11 +635,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -655,7 +665,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
@@ -1038,7 +1048,9 @@ function operands(args, spec) {
  * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
  * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
  * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
+ * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, piped, stdinFile, dyn,
+ * scope }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects other than fd 1, and
+ * `piped` is true when the command reads the previous command's output.
  */
 function shellCommands(text, st = newEvidence()) {
   const out = [];
@@ -1063,6 +1075,8 @@ function shellCommands(text, st = newEvidence()) {
       words,
       prefix,
       redirects: item.redirects,
+      fdRedirects: item.fdRedirects,
+      piped: item.piped,
       stdinFile: item.stdinFile,
       dyn: [...item.dyn],
       scope: [...scope],
@@ -1082,7 +1096,14 @@ function shellCommands(text, st = newEvidence()) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
         let end = i + 1;
         while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        const run = {
+          ...item,
+          redirects: [],
+          fdRedirects: [],
+          stdinFile: null,
+          heredoc: null,
+          hereString: null,
+        };
         Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
         judge(run, words.slice(i + 1, end), depth, scope, null);
         i = end;
@@ -2973,6 +2994,417 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs whose every operand is written, moved or removed. */
+const CONTROL_WRITERS = new Set(
+  "rm rmdir unlink shred mv touch tee truncate chmod chown chgrp ln install mkdir mkfifo chflags chattr setfacl sponge ed ex vi vim nvim nano emacs".split(
+    " ",
+  ),
+);
+
+/** Writers that remove or move their operands, so a write to the common dir itself is one too. */
+const CONTROL_REMOVERS = new Set(["rm", "rmdir", "unlink", "shred", "mv"]);
+
+/** Programs that run code given inline or in a file. */
+const CONTROL_INTERPRETERS = new Set(
+  "node nodejs deno bun ruby perl php lua osascript sh bash zsh dash ksh fish".split(" "),
+);
+
+/** Options of `xargs` that take a value. */
+const XARGS_VALUE_OPTS = new Set(["-I", "-n", "-P", "-L", "-s", "-d", "-E", "-a", "-R", "-S"]);
+
+const CONTROL_TAIL = /bkit-outbox\/(?:manage|guard)(?:\/|$)/;
+const CONTROL_PARENT_TAIL = /(?:^|\/)bkit-outbox\/?$/;
+const CONTROL_OUTBOX_GLOB = /(?:^|\/)bkit-outbox\/[^/]*[*?[]/;
+
+/** Whether a path segment is a glob whose literal start (`bkit-*`, `bkit-out*`) can match `bkit-outbox`. */
+function outboxPrefixGlob(segment) {
+  const at = segment.search(/[*?[]/);
+  if (at < 0) return false;
+  const head = segment.slice(0, at);
+  return head.startsWith("bkit") && "bkit-outbox".startsWith(head);
+}
+
+/** Whether a word with a `$`, backtick or substitution part names the control folders, by name or glob. */
+function unresolvedNamesControl(word) {
+  return (
+    CONTROL_TAIL.test(word) ||
+    CONTROL_PARENT_TAIL.test(word) ||
+    CONTROL_OUTBOX_GLOB.test(word) ||
+    word.split("/").some(outboxPrefixGlob)
+  );
+}
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`\u0000]/.test(word)) return null;
+  if (path.isAbsolute(word)) return path.normalize(word);
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** `abs` with the symlinks of its existing part resolved. */
+function controlReal(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(controlReal(dir), path.basename(abs));
+  }
+}
+
+/**
+ * Whether `abs` is at or under the common dir's `bkit-outbox/manage` or `bkit-outbox/guard`, is
+ * the `bkit-outbox` folder, or (`removal`) is the common dir. A glob that can match those counts.
+ * Without a common dir the folder is taken to be `.git`.
+ */
+function underControl(abs, commonDir, removal) {
+  if (!commonDir) {
+    return /(?:^|\/)\.git\/bkit-outbox(?:\/(?:manage|guard)(?:\/.*)?)?$/.test(
+      abs.split(path.sep).join("/"),
+    );
+  }
+  const rel = path.relative(controlReal(commonDir), controlReal(abs)).split(path.sep).join("/");
+  if (rel === "") return removal;
+  if (removal && /^[^/]*[*?[]/.test(rel)) return true;
+  return (
+    rel === "bkit-outbox" ||
+    /^bkit-outbox\/(?:manage|guard)(?:\/|$)/.test(rel) ||
+    /^bkit-outbox\/[^/]*[*?[]/.test(rel)
+  );
+}
+
+/** Whether a write to `word` reaches a guard control file or the folders holding them. */
+function isControlTarget(word, cwd, commonDir, removal) {
+  if (typeof word !== "string" || word === "") return false;
+  if (/[$`\u0000]/.test(word)) return unresolvedNamesControl(word);
+  const abs = controlPath(word, cwd);
+  return abs !== null && underControl(abs, commonDir, removal);
+}
+
+/** The value words of the option `names` (also `-oVALUE`, `--name=VALUE`) in `args`. */
+function optionValues(args, names) {
+  const out = [];
+  args.forEach((a, i) => {
+    if (names.includes(a)) {
+      if (i + 1 < args.length) out.push(args[i + 1]);
+      return;
+    }
+    for (const n of names) {
+      if (n.startsWith("--") && a.startsWith(`${n}=`)) out.push(a.slice(n.length + 1));
+      else if (!n.startsWith("--") && a.startsWith(n) && a.length > n.length) {
+        out.push(a.slice(n.length));
+      }
+    }
+  });
+  return out;
+}
+
+/** The leading path operands of a `find` (those before its first expression word). */
+function findRoots(args) {
+  const roots = [];
+  for (const a of args) {
+    if (a.startsWith("-") || a === "(" || a === "!") break;
+    roots.push(a);
+  }
+  return roots;
+}
+
+/**
+ * The words a parsed command writes to, `{ words, removal, text }`: `words` are paths it writes,
+ * `removal` marks a remove or move, `text` are inline code or scripts that name a control file.
+ */
+function commandWrites(c) {
+  const program = programName(c.program || c.words[0]);
+  const args = c.words.slice(1);
+  const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+  const out = { words: [], removal: false, text: [] };
+  if (CONTROL_WRITERS.has(program)) {
+    out.words = args;
+    out.removal = CONTROL_REMOVERS.has(program);
+  } else if (program === "cp" || program === "rsync") {
+    out.words = [...args.slice(-1), ...optionValues(args, ["-t", "--target-directory"])];
+  } else if (program === "dd") {
+    out.words = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+  } else if (program === "sort") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "curl") {
+    out.words = optionValues(args, ["-o", "--output"]);
+  } else if (program === "wget") {
+    out.words = optionValues(args, ["-O", "--output-document"]);
+  } else if (program === "sed" || program === "gsed") {
+    if (inPlace) out.words = args;
+    else out.text = optionValues(args, ["-e", "--expression"]).concat(args.slice(0, 1));
+  } else if (/^(?:g|m|n)?awk$/.test(program)) {
+    if (/-i\s*inplace|--include[= ]inplace/.test(args.join(" "))) out.words = args;
+    out.text = args.filter((a) => !a.startsWith("-")).slice(0, 1);
+  } else if (program === "perl" || program === "ruby") {
+    if (inPlace) out.words = args;
+    out.text = args;
+  } else if (/^python[\d.]*$/.test(program) || CONTROL_INTERPRETERS.has(program)) {
+    out.words = args;
+    out.text = args;
+  } else if (program === "find") {
+    const removes = args.includes("-delete");
+    const execs = [];
+    args.forEach((a, i) => {
+      if (!/^-(?:exec|execdir|ok|okdir)$/.test(a)) return;
+      let end = i + 1;
+      while (end < args.length && args[end] !== ";" && args[end] !== "+") end++;
+      execs.push(args.slice(i + 1, end));
+    });
+    const execWrites = execs.some((run) => {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      return inner.words.includes("{}");
+    });
+    if (removes || execWrites) {
+      out.words = findRoots(args);
+      out.removal = true;
+    }
+    out.words = out.words.concat(optionValues(args, ["-fprint", "-fprint0", "-fprintf", "-fls"]));
+  } else if (program === "xargs") {
+    let i = 0;
+    while (i < args.length && args[i].startsWith("-")) i += XARGS_VALUE_OPTS.has(args[i]) ? 2 : 1;
+    const run = args.slice(i);
+    if (run.length > 0) {
+      const inner = commandWrites({ program: programName(run[0]), words: run, redirects: [] });
+      out.words = run.slice(1).concat(inner.words);
+      out.removal = inner.removal;
+      out.text = inner.text;
+      out.fed = CONTROL_WRITERS.has(programName(run[0])) || inner.words.length > 0;
+    }
+  }
+  return out;
+}
+
+/** Whether `word` is a plain relative path operand (not an option, `~`, `$` or substitution word). */
+function relativeOperand(word) {
+  return (
+    typeof word === "string" &&
+    word !== "" &&
+    !/^[-~$]/.test(word) &&
+    !/[$`\u0000]/.test(word) &&
+    !path.isAbsolute(word)
+  );
+}
+
+/** The earlier pipeline stages' first word that names a control path, for an `xargs` writer fed by them. */
+function pipedControlWord(cmds, index, cwd, commonDir, removal) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    const words = [...cmds[k - 1].words, ...(cmds[k - 1].redirects || [])];
+    const hit = words.find((w) => isControlTarget(w, cwd, commonDir, removal));
+    if (hit) return hit;
+  }
+  return null;
+}
+
+/** Whether a parsed command is a `git ... --git-common-dir` call. */
+function isCommonDirCall(c) {
+  return (
+    !!c && programName(c.program || c.words[0]) === "git" && c.words.includes("--git-common-dir")
+  );
+}
+
+/** The words of a parsed command in text order: leading assignments and wrappers, words, redirects. */
+function commandTexts(c) {
+  return [...(c.prefix || []), ...c.words, ...(c.redirects || []), ...(c.fdRedirects || [])];
+}
+
+/** The count of substitution marks (`\u0000`) in `text`. */
+function substitutionMarks(text) {
+  return text.split("\u0000").length - 1;
+}
+
+/**
+ * For each `$(…)` or backtick in command `index`, in text order, whether its last command is a
+ * `git ... --git-common-dir` call, so the substitution yields the common dir itself.
+ */
+function substitutionRefs(cmds, index) {
+  const c = cmds[index];
+  const marks = substitutionMarks(commandTexts(c).join(""));
+  if (marks === 0 || !Array.isArray(c.scope)) return [];
+  const base = c.scope.length;
+  const seen = new Set();
+  const roots = [];
+  for (let k = index - 1; k >= 0 && cmds[k].scope.length > base; k--) {
+    const id = cmds[k].scope[base];
+    if (seen.has(id)) continue;
+    seen.add(id);
+    roots.unshift(cmds[k]);
+  }
+  return roots.slice(-marks).map(isCommonDirCall);
+}
+
+const DECLARERS = new Set(["export", "declare", "typeset", "local", "readonly"]);
+
+/** The variables that, before command `index`, hold exactly the common dir (`D=$(git ... --git-common-dir)`). */
+function commonVars(cmds, index) {
+  const vars = new Set();
+  for (let k = 0; k < index; k++) {
+    const c = cmds[k];
+    const texts = commandTexts(c);
+    if (!texts.some((t) => t.includes("="))) continue;
+    const refs = substitutionRefs(cmds, k);
+    const declared = DECLARERS.has(programName(c.program || c.words[0]));
+    const lead = (c.prefix || []).length;
+    let marks = 0;
+    texts.forEach((t, p) => {
+      const m = p < lead || (declared && p > lead) ? /^([A-Za-z_]\w*)=([\s\S]*)$/.exec(t) : null;
+      if (m) {
+        const exact = m[2] === "\u0000" || m[2] === "\u0000/";
+        if (exact && refs[marks]) vars.add(m[1]);
+        else vars.delete(m[1]);
+      }
+      marks += substitutionMarks(t);
+    });
+  }
+  return vars;
+}
+
+/** What follows a leading reference to the common dir in `word` (a substitution or variable), else null. */
+function commonRest(word, mark, refs, vars) {
+  if (word.startsWith("\u0000")) return refs[mark] ? word.slice(1) : null;
+  const m = /^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*))/.exec(word);
+  return m && vars.has(m[1] || m[2]) ? word.slice(m[0].length) : null;
+}
+
+/** Whether the glob `segment` can match the name `name`. */
+function globMatches(segment, name) {
+  let re = "";
+  for (let i = 0; i < segment.length; i++) {
+    const ch = segment[i];
+    const close = ch === "[" ? segment.indexOf("]", i + 2) : -1;
+    if (ch === "*") re += "[^/]*";
+    else if (ch === "?") re += "[^/]";
+    else if (close > 0) {
+      re += `[${segment.slice(i + 1, close).replace(/^!/, "^").replace(/\\/g, "\\\\")}]`;
+      i = close;
+    } else re += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+  }
+  try {
+    return new RegExp(`^${re}$`).test(name);
+  } catch {
+    return true;
+  }
+}
+
+/** Whether a write to the common dir plus `rest` reaches the common dir itself (a removal) or a glob matching `bkit-outbox`. */
+function commonRestControl(rest, removal) {
+  if (rest === "" || rest === "/") return removal;
+  if (!rest.startsWith("/")) return false;
+  const segment = rest.slice(1).split("/")[0];
+  return /[*?[]/.test(segment) && globMatches(segment, "bkit-outbox");
+}
+
+/** Whether the pipeline stage before command `index` prints the common dir. */
+function pipeFeedsCommon(cmds, index) {
+  for (let k = index; k > 0 && cmds[k].piped; k--) {
+    if (isCommonDirCall(cmds[k - 1]) || substitutionRefs(cmds, k - 1).some(Boolean)) return true;
+  }
+  return false;
+}
+
+/** The replace string of the `xargs` options in `args` (`-I{}`, `-I {}`, `-J`, `--replace`, `-i`), else null. */
+function xargsPlaceholder(args) {
+  for (let i = 0; i < args.length && args[i].startsWith("-"); i++) {
+    const a = args[i];
+    if (a === "-I" || a === "-J") return args[i + 1] || null;
+    if (/^-[IJ]./.test(a)) return a.slice(2);
+    if (a.startsWith("--replace=")) return a.slice("--replace=".length);
+    if (a === "--replace" || a === "-i") return "{}";
+    if (/^-i./.test(a)) return a.slice(2);
+    if (XARGS_VALUE_OPTS.has(a)) i++;
+  }
+  return null;
+}
+
+/** `words` with the `xargs` replace string inside an operand swapped for an unresolved mark. */
+function maskPlaceholder(words, placeholder) {
+  if (!placeholder) return words;
+  return words.map((w) =>
+    w !== placeholder && w.includes(placeholder) ? w.split(placeholder).join("\u0000") : w,
+  );
+}
+
+/** The first operand of a `cd` or `pushd` (its options skipped), else undefined. */
+function cdTarget(words) {
+  return words.slice(1).find((w) => w !== "--" && !(w.startsWith("-") && w.length > 1));
+}
+
+/** Whether a `cd` target enters the control folders by name, or is the common dir itself. */
+function cdEntersControl(word, cmds, index) {
+  if (typeof word !== "string" || !/[$`\u0000]/.test(word)) return false;
+  if (unresolvedNamesControl(word)) return true;
+  const c = cmds[index];
+  const lead = (c.prefix || []).length + c.words.indexOf(word);
+  const mark = substitutionMarks(commandTexts(c).slice(0, lead).join(""));
+  const rest = commonRest(word, mark, substitutionRefs(cmds, index), commonVars(cmds, index));
+  return rest === "" || rest === "/";
+}
+
+/** The first operand of command `index` that is the common dir (removed) or a glob under it that can match `bkit-outbox`. */
+function commonOperandHit(cmds, index, writes, placeholder) {
+  const c = cmds[index];
+  const operands = new Set(writes.words);
+  const refs = substitutionRefs(cmds, index);
+  const vars = commonVars(cmds, index);
+  const fed = placeholder && c.piped && pipeFeedsCommon(cmds, index);
+  const texts = commandTexts(c);
+  let marks = 0;
+  for (const t of texts) {
+    if (operands.has(t)) {
+      let rest = commonRest(t, marks, refs, vars);
+      if (rest === null && fed && t.startsWith(placeholder)) rest = t.slice(placeholder.length);
+      if (rest !== null && commonRestControl(rest, writes.removal)) return t;
+    }
+    marks += substitutionMarks(t);
+  }
+  return null;
+}
+
+/** The first control file a parsed command writes (a redirect, or an operand of a known writer), else null. */
+function controlFileWrite(cmds, cwd, commonDir) {
+  let at = cwd;
+  let inControl = false;
+  const targetsControl = (w, removal) =>
+    isControlTarget(w, at, commonDir, removal) || (inControl && relativeOperand(w));
+  for (const [index, c] of cmds.entries()) {
+    for (const t of [...c.redirects, ...(c.fdRedirects || [])]) {
+      if (!t.startsWith("&") && targetsControl(t, false)) return t;
+    }
+    const program = programName(c.program || c.words[0]);
+    if (program === "cd" || program === "pushd") {
+      const target = cdTarget(c.words);
+      const dir = controlPath(target, at);
+      if (dir) {
+        at = dir;
+        if (path.isAbsolute(target)) inControl = false;
+      } else if (cdEntersControl(target, cmds, index)) inControl = true;
+      continue;
+    }
+    const writes = commandWrites(c);
+    const xargsAt = (c.prefix || []).findIndex((w) => programName(w) === "xargs");
+    const placeholder =
+      program === "xargs"
+        ? xargsPlaceholder(c.words.slice(1))
+        : xargsAt >= 0
+          ? xargsPlaceholder(c.prefix.slice(xargsAt + 1))
+          : null;
+    const operands = maskPlaceholder(writes.words, placeholder);
+    const hit =
+      [...writes.words, ...operands].find((w) => targetsControl(w, writes.removal)) ||
+      commonOperandHit(cmds, index, writes, placeholder);
+    if (hit) return hit;
+    const viaXargs = xargsAt >= 0;
+    const fedWriter = viaXargs && (writes.words.length > 0 || CONTROL_WRITERS.has(program));
+    if ((writes.fed || fedWriter) && c.piped) {
+      const fed = pipedControlWord(cmds, index, at, commonDir, writes.removal);
+      if (fed) return fed;
+    }
+    const named = writes.text.find((t) => CONTROL_TAIL.test(t));
+    if (named) return named;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3070,6 +3502,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd, guard.commonDir);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
@@ -3081,8 +3521,9 @@ function classifyShell(c, host, ctx) {
   const limitHit = st.limit;
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const fdTargets = cmds.flatMap((c) => (c.fdRedirects || []).filter((t) => !t.startsWith("&")));
+  const written = (found ? edits.targets : []).concat(fdTargets);
+  const ledger = written.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (ledger) {
     return hardVerdict({
       id: "ledger-write",
@@ -3090,8 +3531,7 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
-  const live =
-    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  const live = written.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
   if (live) {
     return hardVerdict({
       id: "live-file-write",
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index c283c486f..daaf42f7a 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -179,7 +179,7 @@ function findBacktickEnd(text, from) {
 }
 
 /**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
  * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
  * heredoc bodies and substitutions are honoured. `redirected` is true when the command
@@ -206,6 +206,7 @@ function lexShell(text, st = null, depth = 0) {
       words: [],
       dyn: new Set(),
       redirects: [],
+      fdRedirects: [],
       heredoc: null,
       stdinFile: null,
       hereString: null,
@@ -232,6 +233,7 @@ function lexShell(text, st = null, depth = 0) {
       else if (r.op === "<<<") cmd.hereString = word.t;
       else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
       else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
       return;
     }
     cmd.words.push(word.t);
@@ -239,7 +241,13 @@ function lexShell(text, st = null, depth = 0) {
   function endCommand(pipe, term = "") {
     pushWord();
     pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+    if (
+      cmd.words.length > 0 ||
+      cmd.redirects.length > 0 ||
+      cmd.fdRedirects.length > 0 ||
+      cmd.stdinFile ||
+      cmd.heredoc
+    ) {
       cmd.piped = pipedFromPrev;
       cmd.term = term;
       items.push(cmd);
@@ -538,11 +546,13 @@ function lexShell(text, st = null, depth = 0) {
       let strip = false;
       let ignore = fd && !stdoutFd;
       let dup = false;
+      let fdWrite = ch === ">" && fd && !stdoutFd;
       let j = i + 1;
       if (ch === ">") {
         if (text[j] === ">" || text[j] === "|") j++;
         else if (text[j] === "&") {
           ignore = true;
+          fdWrite = false;
           dup = !fd || stdoutFd;
           j++;
         }
@@ -566,7 +576,7 @@ function lexShell(text, st = null, depth = 0) {
         j++;
       }
       i = j - 1;
-      pending = { op, strip, ignore, dup };
+      pending = { op, strip, ignore, dup, fdWrite };
       continue;
     }
     if (!cur.started && ch === "~") cur.dyn = true;
diff --git a/DETAILS.md b/DETAILS.md
index 9cbace7c7..84e77cb9d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -348,7 +348,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>323 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2200 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>477 symbols · 23 files"]
+    n_bkit_core_engine_install["install<br/>480 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
diff --git a/dist/install/local-asks.js b/dist/install/local-asks.js
index 236bfaa4d..6e606ba75 100644
--- a/dist/install/local-asks.js
+++ b/dist/install/local-asks.js
@@ -11,7 +11,66 @@ import { parseJson } from "../shared/json.js";
 const CLAUDE_LOCAL = ".claude/settings.local.json";
 const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
-const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
+const COVERED_FIRST_WORDS = new Set(["sudo", "doas"]);
+/** Whether a short-flag cluster in `rest` holds `letter` (`-fd` holds `f`). */
+function hasShort(rest, letter) {
+    return rest.some((w) => /^-[A-Za-z]+$/.test(w) && w.includes(letter));
+}
+/**
+ * True when a `lost-work` row of the tier table decides `git {sub} {rest}`: the bare subcommand
+ * (its ask also spans the lost-work forms), or a prefix naming one row's flags or first word.
+ */
+function lostWorkCovered(sub, rest) {
+    const force = rest.includes("--force") || hasShort(rest, "f");
+    const operands = rest.filter((w) => !w.startsWith("-"));
+    switch (sub) {
+        case "reset":
+            return rest.length === 0 || rest.includes("--hard");
+        case "clean":
+            return rest.length === 0 || force;
+        case "checkout":
+            return (rest.length === 0 ||
+                force ||
+                rest.includes("--discard-changes") ||
+                rest.includes("--") ||
+                operands.includes("."));
+        case "switch":
+            return rest.length === 0 || force || rest.includes("--discard-changes");
+        case "restore": {
+            const stagedOnly = (rest.includes("--staged") || hasShort(rest, "S")) &&
+                !rest.includes("--worktree") &&
+                !hasShort(rest, "W");
+            return rest.length === 0 || (operands.length > 0 && !stagedOnly);
+        }
+        case "stash":
+            return rest.length === 0 || rest[0] === "drop" || rest[0] === "clear";
+        case "worktree":
+            return rest.length === 0 || (rest[0] === "remove" && force);
+        case "branch":
+            return rest.length === 0 || hasShort(rest, "D");
+        default:
+            return false;
+    }
+}
+/** True when a hard, lost-work or production tier decides this `git` prefix. */
+function gitCovered(prefix) {
+    const words = prefix.split(/\s+/);
+    let i = 1;
+    while (words[i] === "-C" || words[i] === "-c")
+        i += 2;
+    const sub = words[i] ?? "";
+    if (lostWorkCovered(sub, words.slice(i + 1)))
+        return true;
+    if (/(^|\s)(--no-verify|-n)(\s|$)/.test(prefix) && (sub === "commit" || sub === "push"))
+        return true;
+    if (sub !== "push")
+        return false;
+    const forced = words.some((w) => w === "--force" || w.startsWith("--force-") || /^-[a-z]*f/.test(w));
+    const refs = words.slice(i + 1).filter((w) => !w.startsWith("-"));
+    const names = refs.length > 1 ? refs.slice(1) : [];
+    return (forced ||
+        names.some((n) => /^(main|master)$/.test(n.replace(/^.*:/, "")) || /^(refs\/)?tags\//.test(n)));
+}
 const COVERED_PREFIXES = [
     /^gh (repo delete|pr close|pr merge|release delete)\b/,
     /^brew install\b/,
@@ -21,6 +80,8 @@ const COVERED_PREFIXES = [
 /** True when the shipped guard tiers already decide a command with this prefix. */
 function covered(prefix) {
     const first = prefix.split(/\s+/)[0] ?? "";
+    if (first === "git")
+        return gitCovered(prefix);
     return COVERED_FIRST_WORDS.has(first) || COVERED_PREFIXES.some((re) => re.test(prefix));
 }
 /** The plain command prefix a Claude `Bash(...)` row or OpenCode bash key names, else null. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0b45e1106..313cb8256 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>323 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2200 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>477 symbols · 23 files"]
+    n_bkit_core_engine_install["install<br/>480 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 68c08bac5..48076bfae 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -315,3 +315,4 @@
 {"schema":3,"ts":1796349988094,"firstTs":1796349988094,"updates":1,"kind":"failure","key":"planned-test-name-chevron-never-matches-nested-vitest-case","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":[".bkit/core/engine/commands/workflow/tests.ts:1766","docs/plans/202612/logs/1143-guard-refuse-instead/build-tests-green-4-1.md","1143-guard-refuse-instead"],"category":"agentic","severity":"LOW","status":"OPEN","summary":"A planned test named `{describe} › {it}` never matches a nested Vitest test, so the test-first audit reports it as not run","description":"`isNamedCase` (.bkit/core/engine/commands/workflow/tests.ts:1766) matches a JUnit case only when its name equals the planned name or ends with ` {name}`. Vitest names a nested test `{describe} > {it}`. Plan 1143 names Task 12 tests `readBkitConfig › reads bkit.guard and reports a malformed value` and `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix`; the tests exist as `describe(\"readBkitConfig\") > it(\"reads bkit.guard and reports a malformed value\")` and pass under `--reporter=verbose`, yet `bkit tests` recorded them `missing` at red and `not-green` at green. Tests whose `it()` title spells the chevron literally match. Neither the plan-tests nor the plan-tasks agent noticed: both reported the tests as running under the planned name. Either the planners write `>` for nesting, or the matcher treats ` › ` as the ` > ` describe separator."}
 {"schema":3,"ts":1796349627304,"firstTs":1796349627304,"updates":1,"kind":"failure","key":"text-ceiling-record-hand-raised-by-code-step","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":["1151-rules-say-workflow","30bdebc1a","scripts/gate/bkit-text-ceiling.json","docs/testing.md"],"category":"process","severity":"MEDIUM","status":"OPEN","summary":"A build code step raised the prompts word ceiling by editing `scripts/gate/bkit-text-ceiling.json` by hand, although `docs/testing.md` § Text ceiling makes a raise owner-only","description":"On feat/1151-rules-say-workflow, commit 30bdebc1a (build-plan-tasks group 2 attempt 2) changed the prompts ceiling from 79315 to 79501 in `scripts/gate/bkit-text-ceiling.json`, keeping the old reason text, so `pnpm bkit:text:ceiling check` passes. Attempt 1 of the same step had logged BLOCKED on that ceiling and left it unraised. `pnpm bkit:text:ceiling raise` refuses a non-terminal caller, but nothing stops an agent from editing the record directly: no hook guards the file and the ceiling test only compares the total with the record.","remediation":"Have a check refuse a ceiling increase in `scripts/gate/bkit-text-ceiling.json` that the owner-only `raise` command did not write, or have the build code-step prompts name the record as a gate the step never edits."}
 {"schema":3,"ts":1796349982915,"firstTs":1796349627304,"updates":2,"kind":"failure","key":"text-ceiling-record-hand-raised-by-code-step","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1151-rules-say-workflow","30bdebc1a","51589102c","scripts/gate/bkit-text-ceiling.json","docs/testing.md"],"category":"process","severity":"LOW","status":"CLOSED","summary":"Not a bug: the 79501 record came from the orchestrator's `pnpm bkit:text:ceiling lower`, a lower of 89 against dev's 79590, never a raise","description":"Verify round 1 read the step from 79315 (a temporary record at merge commit 51589102c) to 79501 (30bdebc1a) as a code-step raise. The orchestrator restored dev's 79590 before the fix and recorded 79501 with `lower` afterwards, on the manager session's instruction, so the file never went above dev's value; verify round 2 passed.","remediation":"None for this row."}
+{"schema":3,"ts":1796432314116,"firstTs":1796432314116,"updates":1,"kind":"failure","key":"shell-guard-ignores-numbered-descriptor-redirect-targets","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":[".bkit/core/hooks/shell-lex.js",".bkit/core/hooks/guardrails-tiers.js","1143-guard-refuse-instead"],"category":"security","severity":"MEDIUM","summary":"The shell guard drops the target of a redirect on a descriptor other than 1, so `cmd 2> file` writes past the ledger, live-file and control-file denies","description":"`.bkit/core/hooks/shell-lex.js:496` sets `ignore` on every `N>` / `N>>` redirect whose descriptor is not 1, so its target never reaches `cmd.redirects`. Probed on branch feat/1143-guard-refuse-instead: `echo x 2> docs/decisions.jsonl`, `echo x 3> docs/decisions.jsonl`, `exec 3><common>/bkit-outbox/guard/retries.jsonl` and `ls nope 2><retries.jsonl>` all return no verdict, while `echo x > docs/decisions.jsonl` is a ledger-write deny. Each such redirect truncates (or appends to) the file. Fix: record numbered `>` / `>>` targets (not `&N` duplications, and `/dev/null` is harmless) for the write checks. The control-file part is logged as a Task 49 gap in build-plan-verify-15-2.md.","status":"OPEN"}
diff --git a/docs/security.md b/docs/security.md
index f78a2d000..87e856335 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -273,6 +273,7 @@ The shell hooks read a command, an inline script, a patch or a directly named sc
 - **No source in output or state.** Output carries safe reason codes, counts and display paths only: no command, inline source or environment value. GateGuard state in `os.tmpdir()/bkit-gateguard-<uid>` holds normalized edited paths.
 - **Advisory, fail-open.** An analysis failure never blocks the command and never downgrades a stronger deny, ask, secret or fetch decision.
 - **Hard denies on found targets.** A found write target that is a ledger (`ledger-write`) or a live hook or permission file such as `.claude/settings.json` or `.codex/hooks.json` (`live-file-write`) is a hard deny on all five hosts, the same targets the Edit tool refuses.
+- **Hard deny on guard control files.** A shell write (a delete, truncate, redirect, `tee`, `sed -i`, `mv` or `cp` onto it) or an Edit-tool write to any file under `<git-common>/bkit-outbox/manage/` or `<git-common>/bkit-outbox/guard/` is a hard deny (`control-file-write`) on all five hosts and in the OpenCode plugin. Reads stay allowed; the hooks and `bkit` commands write these folders from their own process.
 - **Known limit.** The state folder is not yet created owner-only (`0o700`) and checked before use, so on a shared `/tmp` another local user can plant a symlink there. `docs/deferrals.jsonl` records the limit.
 
 ## CI Auto-Route Trust (bkit-cloud)
