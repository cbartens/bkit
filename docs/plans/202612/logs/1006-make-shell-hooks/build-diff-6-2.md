diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 3a76ef1f2..b1b09aeec 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -517,8 +517,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -549,13 +549,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -640,11 +724,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -653,19 +805,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -673,6 +826,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -713,23 +885,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -737,7 +893,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
@@ -917,20 +1085,51 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
+  xargs: [
+    "InPLsdEaJ",
+    [
+      "--max-args",
+      "--max-procs",
+      "--max-chars",
+      "--delimiter",
+      "--arg-file",
+    ],
+  ],
+  sudo: [
+    "ughpCDRTUrt",
+    [
+      "--user",
+      "--group",
+      "--host",
+      "--prompt",
+      "--chdir",
+      "--chroot",
+      "--close-from",
+      "--other-user",
+      "--role",
+      "--type",
+    ],
+  ],
   doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
+  nice: ["n", ["--adjustment"]],
+  env: [
+    "uCS",
+    [
+      "--unset",
+      "--chdir",
+      "--split-string",
+      "--argv0",
+    ],
+  ],
+  timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
-  stdbuf: ["ioe", []],
+  stdbuf: ["ioe", ["--input", "--output", "--error"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
 /** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
 function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
+  if (!spec || w.length < 2 || w.includes("=")) return false;
   if (w.startsWith("--")) return spec[1].includes(w);
   // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
   // word is its value only when that letter ends the cluster (`-Eu root`).
@@ -1133,7 +1332,10 @@ function stripCommandPrefix(words) {
     // `function NAME` heads a definition; its body is the command.
     i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
-    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+    while (
+      i < words.length &&
+      ((words[i].startsWith("-") && words[i].length > 1) || (wrapper === "env" && words[i] === "-"))
+    ) {
       const opt = words[i++];
       if (opt === "--") break;
       if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
@@ -1143,6 +1345,43 @@ function stripCommandPrefix(words) {
   return { words: words.slice(i), prefix: words.slice(0, i) };
 }
 
+/** Extract the inline or next-word script of an `env` `-S` / `--split-string` option. */
+function envSplitValue(opt, next) {
+  if (opt === "--split-string") return next || "";
+  if (opt.startsWith("--split-string=")) return opt.slice("--split-string=".length);
+  if (opt.startsWith("--") || opt === "-") return null;
+  const idx = [...opt.slice(1)].findIndex((ch) => VALUE_OPTIONS.env[0].includes(ch));
+  if (idx < 0 || opt[idx + 1] !== "S") return null;
+  return opt.slice(idx + 2) || next || "";
+}
+
+/** The command text `env -S` / `env --split-string` runs from `prefix` and `words`, else null. */
+function envSplitScript(prefix, words) {
+  let i = 0;
+  while (i < prefix.length) {
+    const word = prefix[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    i += word === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (
+      i < prefix.length &&
+      ((prefix[i].startsWith("-") && prefix[i].length > 1) ||
+        (wrapper === "env" && prefix[i] === "-"))
+    ) {
+      const opt = prefix[i++];
+      if (opt === "--") break;
+      if (wrapper === "env") {
+        const script = envSplitValue(opt, prefix[i]);
+        if (script !== null) return [script, ...words].filter(Boolean).join(" ");
+      }
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < prefix.length) i++;
+  }
+  return null;
+}
+
 /**
  * Positional operands of `args` (a command's words after its program): non-option words and
  * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
@@ -1196,21 +1435,12 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex(
-      (w, i) =>
-        w === "-S" &&
-        prefix
-          .slice(0, i)
-          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
-    );
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
+    const envScript = envSplitScript(prefix, words);
+    if (envScript) scripts.push(envScript.replace(/\u0000/g, ""));
+    if (program === "eval") {
+      const evalArgs = words[1] === "--" ? words.slice(2) : words.slice(1);
+      scripts.push(evalArgs.join(" ").replace(/\u0000/g, ""));
+    }
     if (program === "find") {
       for (let i = 1; i < words.length; i++) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
@@ -2300,6 +2530,27 @@ const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25
 );
 const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
 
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
 /** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
 function globSource(glob) {
   let re = "";
@@ -2308,7 +2559,7 @@ function globSource(glob) {
     const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
     if (ch === "*") re += ".*";
     else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += "[" + glob.slice(i + 1, close).replace(/^!/, "^") + "]";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
     else if (ch === "{" && close > 0) {
       re +=
         "(?:" +
@@ -2333,7 +2584,12 @@ function mayNameKeyFile(word) {
   const p = String(word || "").replace(/\\/g, "/");
   if (PRIVATE_KEY_RE.test(p)) return true;
   if (!/[*?[{]/.test(p)) return false;
-  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  let base;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    return false;
+  }
   if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
   return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
 }
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index 654db85f3..e2543eb2e 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -55,8 +55,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -87,13 +87,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -178,11 +262,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -191,19 +343,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -211,6 +364,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -251,23 +423,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -275,7 +431,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 59216d5f0..28d8191ab 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -1006,3 +1006,112 @@ describe("guardrails wrapper basename and dynamic subshell parity — all five h
     }
   });
 });
+
+describe("guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts", () => {
+  it("wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts", async () => {
+    const prompted: Hosts = ALL("ask");
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
+    const table: [string, Hosts][] = [
+      ["env -iS 'git push --force origin main'", ALL("deny")],
+      ["env -S'rm -rf /'", ALL("deny")],
+      ["env --split-string='git push --force origin main'", ALL("deny")],
+      ["env --unset FOO git push --force origin main", ALL("deny")],
+      ["env - git reset --hard", prompted],
+      ["timeout --signal KILL 30 git push --force origin main", ALL("deny")],
+      ["sudo --user root git push --force origin main", ALL("deny")],
+      ['eval -- "git push --force origin main"', ALL("deny")],
+      ['eval -- "cat ~/.ssh/id_rsa"', secretKey],
+      ["env --block-signal git push --force origin main", ALL("deny")],
+      ["env --default-signal git push --force origin main", ALL("deny")],
+      ["env --ignore-signal git push --force origin main", ALL("deny")],
+      ["xargs --replace git push --force origin main", ALL("deny")],
+      ["xargs --eof git push --force origin main", ALL("deny")],
+      ["xargs --max-lines git push --force origin main", ALL("deny")],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
+
+  it("parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers", async () => {
+    const prompted: Hosts = ALL("ask");
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
+    const table: [string, Hosts][] = [
+      [": ${X:=$(git push --force origin main)}", ALL("deny")],
+      ["echo ${X:-$(rm -rf /)}", ALL("deny")],
+      ["echo ${X:-$(git reset --hard)}", prompted],
+      [": ${X:=$(cat ~/.ssh/id_rsa)}", secretKey],
+      ['echo ${X:-"}"}; git push --force origin main', ALL("deny")],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
+
+  it("malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses", async () => {
+    const prompted: Hosts = ALL("ask");
+    const secretEnv: Hosts = { ...ALL("ask"), codex: "allow" };
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
+    const table: [string, Hosts][] = [
+      ["cat '[z-a]' ~/.ssh/id_rsa", secretKey],
+      ["cat '[z-a]' .env", secretEnv],
+      ["cat '[z-a]'; env -u FOO git reset --hard", prompted],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
+
+  it("ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers", async () => {
+    const prompted: Hosts = ALL("ask");
+    const secretEnv: Hosts = { ...ALL("ask"), codex: "allow" };
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
+    const table: [string, Hosts][] = [
+      ["bash -c $'git push --force origin main'", ALL("deny")],
+      ["bash -c $'rm -rf /'", ALL("deny")],
+      ["rm -rf $'/'", ALL("deny")],
+      ["$'git' push --force origin main", ALL("deny")],
+      ["bash -c $'git reset --hard'", prompted],
+      ['bash -c $"git push --force origin main"', ALL("deny")],
+      ["cat $'.env'", secretEnv],
+      ["cat $'id_rsa'", secretKey],
+      ["bash -c $'cat ~/.ssh/id_rsa'", secretKey],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
+
+  it("env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers", async () => {
+    const prompted: Hosts = ALL("ask");
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny", opencode: "deny" };
+    const table: [string, Hosts][] = [
+      ["env -S'git push --force origin main'", ALL("deny")],
+      ["env -iS 'rm -rf /'", ALL("deny")],
+      ["env --split-string='git push --force origin main'", ALL("deny")],
+      ["env --split-string 'git reset --hard'", prompted],
+      ["env --unset FOO git push --force origin main", ALL("deny")],
+      ["timeout --signal TERM 10 git reset --hard", prompted],
+      ["sudo --user root git push --force origin main", ALL("deny")],
+      ["env --unset FOO cat ~/.ssh/id_rsa", secretKey],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
+});
diff --git a/.bkit/core/hooks/guardrails-cmd.js b/.bkit/core/hooks/guardrails-cmd.js
index dba21264d..c5595e724 100644
--- a/.bkit/core/hooks/guardrails-cmd.js
+++ b/.bkit/core/hooks/guardrails-cmd.js
@@ -64,20 +64,34 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
+  xargs: ["InPLsdEaJ", ["--max-args", "--max-procs", "--max-chars", "--delimiter", "--arg-file"]],
+  sudo: [
+    "ughpCDRTUrt",
+    [
+      "--user",
+      "--group",
+      "--host",
+      "--prompt",
+      "--chdir",
+      "--chroot",
+      "--close-from",
+      "--other-user",
+      "--role",
+      "--type",
+    ],
+  ],
   doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
+  nice: ["n", ["--adjustment"]],
+  env: ["uCS", ["--unset", "--chdir", "--split-string", "--argv0"]],
+  timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
-  stdbuf: ["ioe", []],
+  stdbuf: ["ioe", ["--input", "--output", "--error"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
 /** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
 function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
+  if (!spec || w.length < 2 || w.includes("=")) return false;
   if (w.startsWith("--")) return spec[1].includes(w);
   // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
   // word is its value only when that letter ends the cluster (`-Eu root`).
@@ -280,7 +294,10 @@ function stripCommandPrefix(words) {
     // `function NAME` heads a definition; its body is the command.
     i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
-    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+    while (
+      i < words.length &&
+      ((words[i].startsWith("-") && words[i].length > 1) || (wrapper === "env" && words[i] === "-"))
+    ) {
       const opt = words[i++];
       if (opt === "--") break;
       if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
@@ -290,6 +307,43 @@ function stripCommandPrefix(words) {
   return { words: words.slice(i), prefix: words.slice(0, i) };
 }
 
+/** Extract the inline or next-word script of an `env` `-S` / `--split-string` option. */
+function envSplitValue(opt, next) {
+  if (opt === "--split-string") return next || "";
+  if (opt.startsWith("--split-string=")) return opt.slice("--split-string=".length);
+  if (opt.startsWith("--") || opt === "-") return null;
+  const idx = [...opt.slice(1)].findIndex((ch) => VALUE_OPTIONS.env[0].includes(ch));
+  if (idx < 0 || opt[idx + 1] !== "S") return null;
+  return opt.slice(idx + 2) || next || "";
+}
+
+/** The command text `env -S` / `env --split-string` runs from `prefix` and `words`, else null. */
+function envSplitScript(prefix, words) {
+  let i = 0;
+  while (i < prefix.length) {
+    const word = prefix[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    i += word === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (
+      i < prefix.length &&
+      ((prefix[i].startsWith("-") && prefix[i].length > 1) ||
+        (wrapper === "env" && prefix[i] === "-"))
+    ) {
+      const opt = prefix[i++];
+      if (opt === "--") break;
+      if (wrapper === "env") {
+        const script = envSplitValue(opt, prefix[i]);
+        if (script !== null) return [script, ...words].filter(Boolean).join(" ");
+      }
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < prefix.length) i++;
+  }
+  return null;
+}
+
 /**
  * Positional operands of `args` (a command's words after its program): non-option words and
  * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
@@ -343,21 +397,12 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex(
-      (w, i) =>
-        w === "-S" &&
-        prefix
-          .slice(0, i)
-          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
-    );
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
+    const envScript = envSplitScript(prefix, words);
+    if (envScript) scripts.push(envScript.replace(/\u0000/g, ""));
+    if (program === "eval") {
+      const evalArgs = words[1] === "--" ? words.slice(2) : words.slice(1);
+      scripts.push(evalArgs.join(" ").replace(/\u0000/g, ""));
+    }
     if (program === "find") {
       for (let i = 1; i < words.length; i++) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index d0c6d25b1..ebc82bef9 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -301,6 +301,27 @@ const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25
 );
 const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
 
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
 /** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
 function globSource(glob) {
   let re = "";
@@ -309,7 +330,7 @@ function globSource(glob) {
     const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
     if (ch === "*") re += ".*";
     else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += "[" + glob.slice(i + 1, close).replace(/^!/, "^") + "]";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
     else if (ch === "{" && close > 0) {
       re +=
         "(?:" +
@@ -334,7 +355,12 @@ function mayNameKeyFile(word) {
   const p = String(word || "").replace(/\\/g, "/");
   if (PRIVATE_KEY_RE.test(p)) return true;
   if (!/[*?[{]/.test(p)) return false;
-  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  let base;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    return false;
+  }
   if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
   return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
 }
diff --git a/.bkit/core/hooks/shell-lex.js b/.bkit/core/hooks/shell-lex.js
index de1f3cf16..c33b3ed64 100644
--- a/.bkit/core/hooks/shell-lex.js
+++ b/.bkit/core/hooks/shell-lex.js
@@ -11,8 +11,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -43,13 +43,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -134,11 +218,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -147,19 +299,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -167,6 +320,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -207,23 +379,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -231,7 +387,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d6a0146fe..af6385a3d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -28,3 +28,5 @@
 {"schema":3,"ts":1796172628954,"kind":"friction","key":"1019-generated-instructions-blocks-hand-written-not-synced","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1019","1019-git-rules-shell",".bkit/instructions.md",".bkit/core/engine/tools/instructions.ts"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"the code agent wrote the generated blocks of .bkit/instructions.md by hand instead of running pnpm instructions:sync","description":"Build 1019 group 2 TASK 5: the plan said to regenerate the guardrails-ask, ask-destructive-git and OpenCode blocks with pnpm instructions:sync after the no-flag check. The code agent logged that the sync only rewrites near-copies and hand-edited the blocks instead, also deleting the empty allow-force-with-lease group and its applies: carrier line. The no-flag check then exited 0 with no drift and the three instructions test files passed, but the orchestrator had to review the hand-written diff hunk by hunk before the commit. The agent also overran its 20-minute fallback timer with the log still PENDING, so the code step was stopped and run again.","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1796193609254,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":3,"lastConfirmed":1796193609254}
 {"schema":3,"ts":1796207307376,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"all five installed hooks give one verdict for the same command table\", `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers\", `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3b87aade46471361f4a852cf2950a05fcd4bc878"},"recurrenceCount":1}
+{"schema":3,"ts":1796251640865,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":1}
+{"schema":3,"ts":1796251703479,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":2,"lastConfirmed":1796251703479}
diff --git a/.bkit/version b/.bkit/version
index c340fd86c..ad723e44a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -215,20 +215,20 @@
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "fbb73972bc3bc51a9306f34cf09e7564570724e20a0be206730d3df9e2a31254",
-    ".claude/hooks/bkit-guardrails.cjs": "100dbf776a801f5b4b3537881a03452337da980dca2420cec76a0eb683db660c",
+    ".claude/hooks/bkit-guardrails.cjs": "3bb35ed9188b91014e7349be01e121164cb4a997bd9eaf0ce7b999711781bf98",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "b9a8c9f4a267e25cbdec0d788a9cb8f1e72a9f0ef69bcac5de2c93ae052d62ec",
-    ".codex/hooks/bkit-guardrails.cjs": "81f3db479fe7b16d27e35f02c3abbb11328fd3c8ceffc1827ae91cc5b16712ce",
+    ".codex/hooks/bkit-guardrails.cjs": "f10efe5e9ab9fa053dea9e0388d97de9f50cb0333cdbcb50b8220099580fdd72",
     ".cursor/hooks/bkit-gateguard.cjs": "ec5ce733cf258dd9bad9bec2d4cbd3695fc9ae0dfb381d852272182412ac6bc7",
-    ".cursor/hooks/bkit-guardrails.cjs": "cd06ef3355dfe7711d1bc5171a28d46cdd27f8e1bcd000d013f5b172ab1436e3",
+    ".cursor/hooks/bkit-guardrails.cjs": "13331d77f491a96bff2102a9bf7bedb4096b85803a28b0d57f5c78964d5f48c6",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "879cc7680fd480f140d180c9152fd3bc283c901538aa9b8fe7a86d130fdb7129",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
-    ".claude/hooks/bkit-readguard.cjs": "6359868463877f81f416c0ffd7d1d6b3af9ebaf3b99b4d2be0dbb3399f3b2a27",
-    ".cursor/hooks/bkit-readguard.cjs": "a5fbc2e49ff4b61f53275aaed9b833301f7f2484905e4f7e49c74e7b726a2292",
-    ".opencode/plugin/bkit-readguard.js": "0a90c4d0368c755b86b172fee3c8d8df9447fa717fed4db37c178372ef48e25b",
-    ".codex/hooks/bkit-readguard.cjs": "17aa175b2fbba112331b988803e94a1c5bf0aae2532db84f08f14fde851058b5",
+    ".claude/hooks/bkit-readguard.cjs": "aaee85296467f2f3f474f82492aa6a053fcb57e839ff240e7642c1924622914c",
+    ".cursor/hooks/bkit-readguard.cjs": "f43df81e730493177477bcc0d8687f71af3bd19c66dbb02e0fdbf5c9d464a92c",
+    ".opencode/plugin/bkit-readguard.js": "e9351b637a2f107fd66646c4f9b4743ec0b52d107a4ce9f3feef53e2ce2ce3f6",
+    ".codex/hooks/bkit-readguard.cjs": "cecb8a6b04dc47eb41535aeac7edf31160792851e33c91d814b31afdf9f29bb6",
     ".bkit/pipeline.md": "d7111f2e7b4b082b5e7a4d94bddb02ea6411bb92ba600cc0771d82034008bb27",
     ".claude/agents/bkit-debug-failure-reproduce.md": "c78f54e3538ed2ce8ab8c087bb42bcaadd56cab4243d03947713ebedf2a1cb2d",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "037a4523d724744b3e60320d35b1ccf884c385831cca8ee615b9ff661d3d62c3",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "c4a0b50f983105a6302fb9f9b75a7f69ae7c0654ee5775bf602dc596cfecc3b0",
     ".opencode/agents/bkit-build-plan-tasks.md": "7153cbef655b83c233f24f68980fdd51ec714dd5efe78c721a9f82a1b2f61a1e",
     ".codex/agents/bkit-build-plan-tasks.toml": "398143966eb76e73c23f1a274d0383733a197c60b9162bd142490a5041b67971",
-    ".opencode/plugin/bkit-guardrails.js": "c39dbfdf1ee99e6badb99f5fbc8de61d2a68ad005007cbd8a89037c22388db3f"
+    ".opencode/plugin/bkit-guardrails.js": "5b96ab513d1d1b375b44e543b28511f00958e1ea4ed031e8db2ed33be1fe5a29"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 41e8f8a20..4f2e473e4 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -515,8 +515,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -547,13 +547,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -638,11 +722,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -651,19 +803,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -671,6 +824,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -711,23 +883,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -735,7 +891,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
@@ -915,20 +1083,51 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
+  xargs: [
+    "InPLsdEaJ",
+    [
+      "--max-args",
+      "--max-procs",
+      "--max-chars",
+      "--delimiter",
+      "--arg-file",
+    ],
+  ],
+  sudo: [
+    "ughpCDRTUrt",
+    [
+      "--user",
+      "--group",
+      "--host",
+      "--prompt",
+      "--chdir",
+      "--chroot",
+      "--close-from",
+      "--other-user",
+      "--role",
+      "--type",
+    ],
+  ],
   doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
+  nice: ["n", ["--adjustment"]],
+  env: [
+    "uCS",
+    [
+      "--unset",
+      "--chdir",
+      "--split-string",
+      "--argv0",
+    ],
+  ],
+  timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
-  stdbuf: ["ioe", []],
+  stdbuf: ["ioe", ["--input", "--output", "--error"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
 /** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
 function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
+  if (!spec || w.length < 2 || w.includes("=")) return false;
   if (w.startsWith("--")) return spec[1].includes(w);
   // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
   // word is its value only when that letter ends the cluster (`-Eu root`).
@@ -1131,7 +1330,10 @@ function stripCommandPrefix(words) {
     // `function NAME` heads a definition; its body is the command.
     i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
-    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+    while (
+      i < words.length &&
+      ((words[i].startsWith("-") && words[i].length > 1) || (wrapper === "env" && words[i] === "-"))
+    ) {
       const opt = words[i++];
       if (opt === "--") break;
       if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
@@ -1141,6 +1343,43 @@ function stripCommandPrefix(words) {
   return { words: words.slice(i), prefix: words.slice(0, i) };
 }
 
+/** Extract the inline or next-word script of an `env` `-S` / `--split-string` option. */
+function envSplitValue(opt, next) {
+  if (opt === "--split-string") return next || "";
+  if (opt.startsWith("--split-string=")) return opt.slice("--split-string=".length);
+  if (opt.startsWith("--") || opt === "-") return null;
+  const idx = [...opt.slice(1)].findIndex((ch) => VALUE_OPTIONS.env[0].includes(ch));
+  if (idx < 0 || opt[idx + 1] !== "S") return null;
+  return opt.slice(idx + 2) || next || "";
+}
+
+/** The command text `env -S` / `env --split-string` runs from `prefix` and `words`, else null. */
+function envSplitScript(prefix, words) {
+  let i = 0;
+  while (i < prefix.length) {
+    const word = prefix[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    i += word === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (
+      i < prefix.length &&
+      ((prefix[i].startsWith("-") && prefix[i].length > 1) ||
+        (wrapper === "env" && prefix[i] === "-"))
+    ) {
+      const opt = prefix[i++];
+      if (opt === "--") break;
+      if (wrapper === "env") {
+        const script = envSplitValue(opt, prefix[i]);
+        if (script !== null) return [script, ...words].filter(Boolean).join(" ");
+      }
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < prefix.length) i++;
+  }
+  return null;
+}
+
 /**
  * Positional operands of `args` (a command's words after its program): non-option words and
  * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
@@ -1194,21 +1433,12 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex(
-      (w, i) =>
-        w === "-S" &&
-        prefix
-          .slice(0, i)
-          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
-    );
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
+    const envScript = envSplitScript(prefix, words);
+    if (envScript) scripts.push(envScript.replace(/\u0000/g, ""));
+    if (program === "eval") {
+      const evalArgs = words[1] === "--" ? words.slice(2) : words.slice(1);
+      scripts.push(evalArgs.join(" ").replace(/\u0000/g, ""));
+    }
     if (program === "find") {
       for (let i = 1; i < words.length; i++) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
@@ -2298,6 +2528,27 @@ const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25
 );
 const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
 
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
 /** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
 function globSource(glob) {
   let re = "";
@@ -2306,7 +2557,7 @@ function globSource(glob) {
     const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
     if (ch === "*") re += ".*";
     else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += "[" + glob.slice(i + 1, close).replace(/^!/, "^") + "]";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
     else if (ch === "{" && close > 0) {
       re +=
         "(?:" +
@@ -2331,7 +2582,12 @@ function mayNameKeyFile(word) {
   const p = String(word || "").replace(/\\/g, "/");
   if (PRIVATE_KEY_RE.test(p)) return true;
   if (!/[*?[{]/.test(p)) return false;
-  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  let base;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    return false;
+  }
   if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
   return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
 }
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index 9201f7bc0..1587092f4 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -52,8 +52,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -84,13 +84,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -175,11 +259,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -188,19 +340,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -208,6 +361,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -248,23 +420,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -272,7 +428,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index c0de71e65..4f1a83ea4 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -516,8 +516,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -548,13 +548,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -639,11 +723,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -652,19 +804,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -672,6 +825,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -712,23 +884,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -736,7 +892,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
@@ -916,20 +1084,51 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
+  xargs: [
+    "InPLsdEaJ",
+    [
+      "--max-args",
+      "--max-procs",
+      "--max-chars",
+      "--delimiter",
+      "--arg-file",
+    ],
+  ],
+  sudo: [
+    "ughpCDRTUrt",
+    [
+      "--user",
+      "--group",
+      "--host",
+      "--prompt",
+      "--chdir",
+      "--chroot",
+      "--close-from",
+      "--other-user",
+      "--role",
+      "--type",
+    ],
+  ],
   doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
+  nice: ["n", ["--adjustment"]],
+  env: [
+    "uCS",
+    [
+      "--unset",
+      "--chdir",
+      "--split-string",
+      "--argv0",
+    ],
+  ],
+  timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
-  stdbuf: ["ioe", []],
+  stdbuf: ["ioe", ["--input", "--output", "--error"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
 /** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
 function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
+  if (!spec || w.length < 2 || w.includes("=")) return false;
   if (w.startsWith("--")) return spec[1].includes(w);
   // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
   // word is its value only when that letter ends the cluster (`-Eu root`).
@@ -1132,7 +1331,10 @@ function stripCommandPrefix(words) {
     // `function NAME` heads a definition; its body is the command.
     i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
-    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+    while (
+      i < words.length &&
+      ((words[i].startsWith("-") && words[i].length > 1) || (wrapper === "env" && words[i] === "-"))
+    ) {
       const opt = words[i++];
       if (opt === "--") break;
       if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
@@ -1142,6 +1344,43 @@ function stripCommandPrefix(words) {
   return { words: words.slice(i), prefix: words.slice(0, i) };
 }
 
+/** Extract the inline or next-word script of an `env` `-S` / `--split-string` option. */
+function envSplitValue(opt, next) {
+  if (opt === "--split-string") return next || "";
+  if (opt.startsWith("--split-string=")) return opt.slice("--split-string=".length);
+  if (opt.startsWith("--") || opt === "-") return null;
+  const idx = [...opt.slice(1)].findIndex((ch) => VALUE_OPTIONS.env[0].includes(ch));
+  if (idx < 0 || opt[idx + 1] !== "S") return null;
+  return opt.slice(idx + 2) || next || "";
+}
+
+/** The command text `env -S` / `env --split-string` runs from `prefix` and `words`, else null. */
+function envSplitScript(prefix, words) {
+  let i = 0;
+  while (i < prefix.length) {
+    const word = prefix[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    i += word === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (
+      i < prefix.length &&
+      ((prefix[i].startsWith("-") && prefix[i].length > 1) ||
+        (wrapper === "env" && prefix[i] === "-"))
+    ) {
+      const opt = prefix[i++];
+      if (opt === "--") break;
+      if (wrapper === "env") {
+        const script = envSplitValue(opt, prefix[i]);
+        if (script !== null) return [script, ...words].filter(Boolean).join(" ");
+      }
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < prefix.length) i++;
+  }
+  return null;
+}
+
 /**
  * Positional operands of `args` (a command's words after its program): non-option words and
  * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
@@ -1195,21 +1434,12 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex(
-      (w, i) =>
-        w === "-S" &&
-        prefix
-          .slice(0, i)
-          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
-    );
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
+    const envScript = envSplitScript(prefix, words);
+    if (envScript) scripts.push(envScript.replace(/\u0000/g, ""));
+    if (program === "eval") {
+      const evalArgs = words[1] === "--" ? words.slice(2) : words.slice(1);
+      scripts.push(evalArgs.join(" ").replace(/\u0000/g, ""));
+    }
     if (program === "find") {
       for (let i = 1; i < words.length; i++) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
@@ -2299,6 +2529,27 @@ const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25
 );
 const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
 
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
 /** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
 function globSource(glob) {
   let re = "";
@@ -2307,7 +2558,7 @@ function globSource(glob) {
     const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
     if (ch === "*") re += ".*";
     else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += "[" + glob.slice(i + 1, close).replace(/^!/, "^") + "]";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
     else if (ch === "{" && close > 0) {
       re +=
         "(?:" +
@@ -2332,7 +2583,12 @@ function mayNameKeyFile(word) {
   const p = String(word || "").replace(/\\/g, "/");
   if (PRIVATE_KEY_RE.test(p)) return true;
   if (!/[*?[{]/.test(p)) return false;
-  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  let base;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    return false;
+  }
   if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
   return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
 }
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index f47eab0b0..cd0324ec1 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -50,8 +50,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -82,13 +82,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -173,11 +257,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -186,19 +338,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -206,6 +359,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -246,23 +418,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -270,7 +426,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index e03d6ee16..ccadb4b20 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -506,8 +506,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -538,13 +538,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -629,11 +713,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -642,19 +794,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -662,6 +815,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -702,23 +874,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -726,7 +882,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
@@ -906,20 +1074,51 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
+  xargs: [
+    "InPLsdEaJ",
+    [
+      "--max-args",
+      "--max-procs",
+      "--max-chars",
+      "--delimiter",
+      "--arg-file",
+    ],
+  ],
+  sudo: [
+    "ughpCDRTUrt",
+    [
+      "--user",
+      "--group",
+      "--host",
+      "--prompt",
+      "--chdir",
+      "--chroot",
+      "--close-from",
+      "--other-user",
+      "--role",
+      "--type",
+    ],
+  ],
   doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
+  nice: ["n", ["--adjustment"]],
+  env: [
+    "uCS",
+    [
+      "--unset",
+      "--chdir",
+      "--split-string",
+      "--argv0",
+    ],
+  ],
+  timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
-  stdbuf: ["ioe", []],
+  stdbuf: ["ioe", ["--input", "--output", "--error"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
 /** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
 function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
+  if (!spec || w.length < 2 || w.includes("=")) return false;
   if (w.startsWith("--")) return spec[1].includes(w);
   // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
   // word is its value only when that letter ends the cluster (`-Eu root`).
@@ -1122,7 +1321,10 @@ function stripCommandPrefix(words) {
     // `function NAME` heads a definition; its body is the command.
     i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
-    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+    while (
+      i < words.length &&
+      ((words[i].startsWith("-") && words[i].length > 1) || (wrapper === "env" && words[i] === "-"))
+    ) {
       const opt = words[i++];
       if (opt === "--") break;
       if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
@@ -1132,6 +1334,43 @@ function stripCommandPrefix(words) {
   return { words: words.slice(i), prefix: words.slice(0, i) };
 }
 
+/** Extract the inline or next-word script of an `env` `-S` / `--split-string` option. */
+function envSplitValue(opt, next) {
+  if (opt === "--split-string") return next || "";
+  if (opt.startsWith("--split-string=")) return opt.slice("--split-string=".length);
+  if (opt.startsWith("--") || opt === "-") return null;
+  const idx = [...opt.slice(1)].findIndex((ch) => VALUE_OPTIONS.env[0].includes(ch));
+  if (idx < 0 || opt[idx + 1] !== "S") return null;
+  return opt.slice(idx + 2) || next || "";
+}
+
+/** The command text `env -S` / `env --split-string` runs from `prefix` and `words`, else null. */
+function envSplitScript(prefix, words) {
+  let i = 0;
+  while (i < prefix.length) {
+    const word = prefix[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    i += word === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (
+      i < prefix.length &&
+      ((prefix[i].startsWith("-") && prefix[i].length > 1) ||
+        (wrapper === "env" && prefix[i] === "-"))
+    ) {
+      const opt = prefix[i++];
+      if (opt === "--") break;
+      if (wrapper === "env") {
+        const script = envSplitValue(opt, prefix[i]);
+        if (script !== null) return [script, ...words].filter(Boolean).join(" ");
+      }
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < prefix.length) i++;
+  }
+  return null;
+}
+
 /**
  * Positional operands of `args` (a command's words after its program): non-option words and
  * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
@@ -1185,21 +1424,12 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex(
-      (w, i) =>
-        w === "-S" &&
-        prefix
-          .slice(0, i)
-          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
-    );
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
+    const envScript = envSplitScript(prefix, words);
+    if (envScript) scripts.push(envScript.replace(/\u0000/g, ""));
+    if (program === "eval") {
+      const evalArgs = words[1] === "--" ? words.slice(2) : words.slice(1);
+      scripts.push(evalArgs.join(" ").replace(/\u0000/g, ""));
+    }
     if (program === "find") {
       for (let i = 1; i < words.length; i++) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
@@ -2289,6 +2519,27 @@ const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25
 );
 const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
 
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
 /** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
 function globSource(glob) {
   let re = "";
@@ -2297,7 +2548,7 @@ function globSource(glob) {
     const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
     if (ch === "*") re += ".*";
     else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += "[" + glob.slice(i + 1, close).replace(/^!/, "^") + "]";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
     else if (ch === "{" && close > 0) {
       re +=
         "(?:" +
@@ -2322,7 +2573,12 @@ function mayNameKeyFile(word) {
   const p = String(word || "").replace(/\\/g, "/");
   if (PRIVATE_KEY_RE.test(p)) return true;
   if (!/[*?[{]/.test(p)) return false;
-  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  let base;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    return false;
+  }
   if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
   return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
 }
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index 5093ea49a..7ee8f20f0 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -50,8 +50,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -82,13 +82,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -173,11 +257,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -186,19 +338,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -206,6 +359,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -246,23 +418,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -270,7 +426,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 6396864b3..d1c376dfd 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -122,8 +122,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -154,13 +154,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -245,11 +329,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -258,19 +410,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -278,6 +431,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -318,23 +490,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -342,7 +498,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
@@ -522,20 +690,51 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
+  xargs: [
+    "InPLsdEaJ",
+    [
+      "--max-args",
+      "--max-procs",
+      "--max-chars",
+      "--delimiter",
+      "--arg-file",
+    ],
+  ],
+  sudo: [
+    "ughpCDRTUrt",
+    [
+      "--user",
+      "--group",
+      "--host",
+      "--prompt",
+      "--chdir",
+      "--chroot",
+      "--close-from",
+      "--other-user",
+      "--role",
+      "--type",
+    ],
+  ],
   doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
+  nice: ["n", ["--adjustment"]],
+  env: [
+    "uCS",
+    [
+      "--unset",
+      "--chdir",
+      "--split-string",
+      "--argv0",
+    ],
+  ],
+  timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
-  stdbuf: ["ioe", []],
+  stdbuf: ["ioe", ["--input", "--output", "--error"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
 /** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
 function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
+  if (!spec || w.length < 2 || w.includes("=")) return false;
   if (w.startsWith("--")) return spec[1].includes(w);
   // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
   // word is its value only when that letter ends the cluster (`-Eu root`).
@@ -738,7 +937,10 @@ function stripCommandPrefix(words) {
     // `function NAME` heads a definition; its body is the command.
     i += word === "function" ? 2 : 1;
     if (!CMD_WRAPPERS.has(wrapper)) continue;
-    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+    while (
+      i < words.length &&
+      ((words[i].startsWith("-") && words[i].length > 1) || (wrapper === "env" && words[i] === "-"))
+    ) {
       const opt = words[i++];
       if (opt === "--") break;
       if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
@@ -748,6 +950,43 @@ function stripCommandPrefix(words) {
   return { words: words.slice(i), prefix: words.slice(0, i) };
 }
 
+/** Extract the inline or next-word script of an `env` `-S` / `--split-string` option. */
+function envSplitValue(opt, next) {
+  if (opt === "--split-string") return next || "";
+  if (opt.startsWith("--split-string=")) return opt.slice("--split-string=".length);
+  if (opt.startsWith("--") || opt === "-") return null;
+  const idx = [...opt.slice(1)].findIndex((ch) => VALUE_OPTIONS.env[0].includes(ch));
+  if (idx < 0 || opt[idx + 1] !== "S") return null;
+  return opt.slice(idx + 2) || next || "";
+}
+
+/** The command text `env -S` / `env --split-string` runs from `prefix` and `words`, else null. */
+function envSplitScript(prefix, words) {
+  let i = 0;
+  while (i < prefix.length) {
+    const word = prefix[i];
+    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
+    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
+    i += word === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (
+      i < prefix.length &&
+      ((prefix[i].startsWith("-") && prefix[i].length > 1) ||
+        (wrapper === "env" && prefix[i] === "-"))
+    ) {
+      const opt = prefix[i++];
+      if (opt === "--") break;
+      if (wrapper === "env") {
+        const script = envSplitValue(opt, prefix[i]);
+        if (script !== null) return [script, ...words].filter(Boolean).join(" ");
+      }
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < prefix.length) i++;
+  }
+  return null;
+}
+
 /**
  * Positional operands of `args` (a command's words after its program): non-option words and
  * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
@@ -801,21 +1040,12 @@ function shellCommands(text, st = newEvidence()) {
       for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
     }
     const scripts = [];
-    const split = prefix.findIndex(
-      (w, i) =>
-        w === "-S" &&
-        prefix
-          .slice(0, i)
-          .some((p) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(p) && p.replace(/^.*\//, "") === "env"),
-    );
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
+    const envScript = envSplitScript(prefix, words);
+    if (envScript) scripts.push(envScript.replace(/\u0000/g, ""));
+    if (program === "eval") {
+      const evalArgs = words[1] === "--" ? words.slice(2) : words.slice(1);
+      scripts.push(evalArgs.join(" ").replace(/\u0000/g, ""));
+    }
     if (program === "find") {
       for (let i = 1; i < words.length; i++) {
         if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
@@ -1380,6 +1610,27 @@ const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25
 );
 const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
 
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
 /** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
 function globSource(glob) {
   let re = "";
@@ -1388,7 +1639,7 @@ function globSource(glob) {
     const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
     if (ch === "*") re += ".*";
     else if (ch === "?") re += ".";
-    else if (ch === "[" && close > 0) re += "[" + glob.slice(i + 1, close).replace(/^!/, "^") + "]";
+    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
     else if (ch === "{" && close > 0) {
       re +=
         "(?:" +
@@ -1413,7 +1664,12 @@ function mayNameKeyFile(word) {
   const p = String(word || "").replace(/\\/g, "/");
   if (PRIVATE_KEY_RE.test(p)) return true;
   if (!/[*?[{]/.test(p)) return false;
-  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  let base;
+  try {
+    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  } catch {
+    return false;
+  }
   if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
   return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
 }
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index 1fc5d32d0..c1c367235 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -54,8 +54,8 @@ function matchParen(text, from) {
   for (let i = from; i < text.length; i++) {
     const ch = text[i];
     if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
+      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
+      else if (ch === quote[quote.length - 1]) quote = "";
       continue;
     }
     if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
@@ -86,13 +86,97 @@ function matchParen(text, from) {
       continue;
     }
     if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "$" && text[i + 1] === "'") {
+      quote = "$'";
+      i++;
+    } else if (ch === "$" && text[i + 1] === '"') {
+      quote = '"';
+      i++;
+    } else if (ch === "'" || ch === '"') quote = ch;
     else if (ch === "(") depth++;
     else if (ch === ")" && --depth === 0) return i;
   }
   return text.length;
 }
 
+const ANSI_C_SIMPLE = {
+  a: "\x07",
+  b: "\b",
+  e: "\x1b",
+  E: "\x1b",
+  f: "\f",
+  n: "\n",
+  r: "\r",
+  t: "\t",
+  v: "\v",
+  "\\": "\\",
+  "'": "'",
+  '"': '"',
+  "?": "?",
+};
+
+/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
+function decodeAnsiCEscape(text, j) {
+  const esc = text[j];
+  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
+  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
+    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
+    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
+    const code = parseInt(hex, 16);
+    const ch =
+      code === 0
+        ? ""
+        : esc === "x"
+          ? String.fromCharCode(code)
+          : code <= 0x10ffff
+            ? String.fromCodePoint(code)
+            : "\ufffd";
+    return { ch, end: j + hex.length, nul: code === 0 };
+  }
+  if (/[0-7]/.test(esc)) {
+    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
+    const code = parseInt(oct, 8) & 0xff;
+    return {
+      ch: code === 0 ? "" : String.fromCharCode(code),
+      end: j + oct.length - 1,
+      nul: code === 0,
+    };
+  }
+  if (esc === "c" && j + 1 < text.length) {
+    const code = text[j + 1].charCodeAt(0) & 0x1f;
+    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
+  }
+  return { ch: "\\" + esc, end: j, nul: false };
+}
+
+/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
+function decodeAnsiCQuote(text, quotePos) {
+  let value = "";
+  let nul = false;
+  for (let j = quotePos + 1; j < text.length; j++) {
+    if (text[j] === "'") return { value, end: j, unterminated: false };
+    if (text[j] !== "\\") {
+      if (!nul) value += text[j];
+      continue;
+    }
+    if (j + 1 >= text.length) break;
+    const d = decodeAnsiCEscape(text, j + 1);
+    if (d.nul) nul = true;
+    else if (!nul) value += d.ch;
+    j = d.end;
+  }
+  return { value, end: text.length, unterminated: true };
+}
+
+/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
+function findBacktickEnd(text, from) {
+  for (let j = from + 1; j < text.length; j++) {
+    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
+    else if (text[j] === "`") return j;
+  }
+  return -1;
+}
+
 /**
  * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
  * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
@@ -177,11 +261,79 @@ function lexShell(text, st = null, depth = 0) {
     cur.started = true;
     if (!/\d/.test(ch)) cur.digits = false;
   }
-  function expansion(i) {
+  function scanParamExpansion(openBrace, outerDouble) {
+    const stack = [outerDouble ? "{d" : "{"];
+    for (let j = openBrace + 1; j < text.length; j++) {
+      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
+        return text.length;
+      }
+      const top = stack[stack.length - 1];
+      const c = text[j];
+      if (c === "\\") {
+        if (j + 1 >= text.length) break;
+        j++;
+        continue;
+      }
+      if (top === '"') {
+        if (c === '"') stack.pop();
+        else if (c === "$" && text[j + 1] === "(") {
+          const end = matchParen(text, j + 2);
+          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+          if (end >= text.length) break;
+          j = end;
+        } else if (c === "$" && text[j + 1] === "{") {
+          stack.push("{d");
+          j++;
+        } else if (c === "`") {
+          const end = findBacktickEnd(text, j);
+          subshell(text.slice(j + 1, end < 0 ? text.length : end));
+          if (end < 0) break;
+          j = end;
+        }
+        continue;
+      }
+      if (c === "}") {
+        stack.pop();
+        if (stack.length === 0) return j;
+        continue;
+      }
+      if (c === "'" && top === "{") {
+        const end = text.indexOf("'", j + 1);
+        if (end < 0) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
+        const q = decodeAnsiCQuote(text, j + 1);
+        if (q.unterminated) break;
+        j = q.end;
+      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
+        stack.push('"');
+        j++;
+      } else if (c === '"') {
+        stack.push('"');
+      } else if (c === "$" && text[j + 1] === "(") {
+        const end = matchParen(text, j + 2);
+        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
+        if (end >= text.length) break;
+        j = end;
+      } else if (c === "$" && text[j + 1] === "{") {
+        stack.push(top);
+        j++;
+      } else if (c === "`") {
+        const end = findBacktickEnd(text, j);
+        subshell(text.slice(j + 1, end < 0 ? text.length : end));
+        if (end < 0) break;
+        j = end;
+      }
+    }
+    cmd.unterminated = true;
+    return text.length;
+  }
+  function expansion(i, inDouble = false) {
     // text[i] === "$"; returns the index of the last consumed char.
     const next = text[i + 1];
     if (next === "(") {
       const end = matchParen(text, i + 2);
+      if (end >= text.length) cmd.unterminated = true;
       if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
       cur.dyn = true;
       cur.t += "\u0000";
@@ -190,19 +342,20 @@ function lexShell(text, st = null, depth = 0) {
       return end;
     }
     if (next === "{") {
-      const end = text.indexOf("}", i + 2);
+      const end = scanParamExpansion(i + 1, inDouble);
       cur.dyn = true;
-      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.t += text.slice(i, end + 1);
       cur.started = true;
       cur.digits = false;
-      return end < 0 ? text.length : end;
+      return end;
     }
     if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
     add("$");
     return i;
   }
   function backtick(i) {
-    const end = text.indexOf("`", i + 1);
+    const end = findBacktickEnd(text, i);
+    if (end < 0) cmd.unterminated = true;
     subshell(text.slice(i + 1, end < 0 ? text.length : end));
     cur.dyn = true;
     cur.t += "\u0000";
@@ -210,6 +363,25 @@ function lexShell(text, st = null, depth = 0) {
     cur.digits = false;
     return end < 0 ? text.length : end;
   }
+  function readDoubleQuote(quotePos) {
+    cur.started = true;
+    cur.quoted = true;
+    cur.digits = false;
+    let j = quotePos + 1;
+    for (; j < text.length && text[j] !== '"'; j++) {
+      const c = text[j];
+      if (c === "\\" && j + 1 < text.length) {
+        const n = text[j + 1];
+        if (n === "\n") j++;
+        else if (/["\\$`]/.test(n)) cur.t += text[++j];
+        else cur.t += c;
+      } else if (c === "$") j = expansion(j, true);
+      else if (c === "`") j = backtick(j);
+      else cur.t += c;
+    }
+    if (j >= text.length) cmd.unterminated = true;
+    return j;
+  }
   function readHeredocBodies(from) {
     let i = from;
     for (const h of heredocs.splice(0)) {
@@ -250,23 +422,7 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === '"') {
-      cur.started = true;
-      cur.quoted = true;
-      cur.digits = false;
-      let j = i + 1;
-      for (; j < text.length && text[j] !== '"'; j++) {
-        const c = text[j];
-        if (c === "\\" && j + 1 < text.length) {
-          const n = text[j + 1];
-          if (n === "\n") j++;
-          else if (/["\\$`]/.test(n)) cur.t += text[++j];
-          else cur.t += c;
-        } else if (c === "$") j = expansion(j);
-        else if (c === "`") j = backtick(j);
-        else cur.t += c;
-      }
-      if (j >= text.length) cmd.unterminated = true;
-      i = j;
+      i = readDoubleQuote(i);
       continue;
     }
     if (ch === "`") {
@@ -274,7 +430,19 @@ function lexShell(text, st = null, depth = 0) {
       continue;
     }
     if (ch === "$") {
-      i = expansion(i);
+      if (text[i + 1] === "'") {
+        const q = decodeAnsiCQuote(text, i + 1);
+        cur.t += q.value;
+        cur.started = true;
+        cur.quoted = true;
+        cur.digits = false;
+        if (q.unterminated) cmd.unterminated = true;
+        i = q.end;
+      } else if (text[i + 1] === '"') {
+        i = readDoubleQuote(i + 1);
+      } else {
+        i = expansion(i, false);
+      }
       continue;
     }
     if (ch === "#" && !cur.started) {
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d3411bdf5..db772f4b5 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -308,3 +308,4 @@
 {"schema":3,"ts":1796169886233,"firstTs":1795074817793,"updates":2,"kind":"failure","key":"machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-run-tests"},"references":[".bkit/core/engine/audits/templates/machine-lock.integration.test.ts","1012","1052-helper-timers-build","59c3e1e52444d0b92d294814fff7f3ce0772b1b8","tracker-test-comment-budget-flaky-under-machine-load"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Flaky: the machine-lock test for the lock-order refusal fails its 2000 ms limit while other builds run their gates","description":"Re-observed in build 1052-helper-timers-build Step 12 attempt 2 (`59c3e1e52`, integration tier, 64 of 65 files and 2593 of 2594 tests passed): `machine lock slots, order and wait budgets > taking the tests lock while holding another named lock is refused, naming the lock order` failed at `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:470` with `expected 2478 to be less than 2000` while peer builds ran concurrently. Both stderr message assertions before the timing check passed, `tests base` passed at `037758d32`, and Step 12 attempt 3 (`356cd0cd2`) passed 65/65 files (2594/2594 tests) with no code change.","rootCause":"The test asserts a 2000 ms wall-clock limit on a spawned shell script, so concurrent machine load alone can push process startup and refusal output slightly above 2000 ms.","remediation":"Re-run when fewer concurrent builds contend for CPU/process startup; a lasting fix would assert immediate refusal without waiting on the held lock rather than a fixed 2000 ms wall-clock bound."}
 {"schema":3,"ts":1796109004727,"firstTs":1795066518084,"updates":3,"kind":"failure","key":"test-file-script-corepack-could-not-fetch-pnpm-under-parallel-gates","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":[".bkit/core/engine/audits/repo/test-file-script.integration.test.ts",".bkit/core/engine/audits/repo/vitest-corepack-cache.integration.test.ts","vitest.setup.ts","1113"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"Flaky: 16 tests of test-file-script.integration.test.ts fail with corepack could not fetch pnpm while other builds run their gates","description":"Fixed in `vitest.setup.ts`: before redirecting `XDG_CACHE_HOME` to a per-worker empty temp folder, pin `COREPACK_HOME` (when unset) to Corepack's real cache directory and set `COREPACK_ENABLE_NETWORK=0` and `COREPACK_DEFAULT_TO_LATEST=0`. Verified with `vitest-corepack-cache.integration.test.ts` and `test-file-script.integration.test.ts` (all 17 tests passing offline against the host cache).","rootCause":"vitest.setup.ts pointed XDG_CACHE_HOME of every test worker at an empty temp folder without preserving COREPACK_HOME, forcing Corepack to download pnpm over the network on every worker.","remediation":"Pin COREPACK_HOME before overriding XDG_CACHE_HOME and set COREPACK_ENABLE_NETWORK=0 and COREPACK_DEFAULT_TO_LATEST=0 in vitest.setup.ts."}
 {"schema":3,"ts":1796110870077,"firstTs":1795943458982,"updates":2,"kind":"failure","key":"issues-related-exits-80-on-an-unreadable-hit-instead-of-skipping-it","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":[".bkit/core/engine/commands/workflow/issues.ts:relatedVerb",".bkit/core/engine/commands/workflow/issues.test.ts",".bkit/core/.bkit/workflows.md","467-design-related-issue-parse-skip-and-note","1113","https://github.com/cbartens/bkit/issues/1113"],"category":"workflow","severity":"LOW","status":"CLOSED","summary":"bkit issues related exits 80 and writes nothing when one hit cannot be read, while the docs and decision 467-design-related-issue-parse-skip-and-note say the hit is named and skipped","description":"Fixed in `relatedVerb` (`.bkit/core/engine/commands/workflow/issues.ts`) per owner decision of 2026-12-01 (Question 19A of #1113): per-hit read/parse/404/403/500 errors now log a redacted line, write `## {ref}` with `Skipped: could not read this issue ({reason}).` inside the fenced output, and continue reading the remaining hits. Tracker-level auth/config unavailability and all-hit transport failures still exit 80 (`useMcp`) without writing. Verified by unit tests (`issues.test.ts`, 108/108) and a dogfood run of `node dist/cli.js issues related` on a scratch repo.","rootCause":"relatedVerb returned useMcp (exit 80) on the first fetchIssue catch before writing any hits.","remediation":"Distinguish immediate tracker-level auth/config/transport unavailability from per-hit read errors; skip and name unreadable hits while continuing the loop."}
+{"schema":3,"ts":1796250864694,"firstTs":1796250864694,"updates":1,"kind":"failure","key":"guardrails-env-short-argv0-option-not-value-taking","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":[".bkit/core/hooks/guardrails-cmd.js","1006"],"category":"security","severity":"HIGH","status":"OPEN","summary":"Shell guardrails: `env -a NAME CMD` hides CMD from deny, ask and private-key tiers on all hosts","description":"`VALUE_OPTIONS.env` short letters are `uCS`, without `a` (GNU env `-a, --argv0=ARG`). `env -a foo git push --force origin main` is allowed by the installed Codex hook, because `foo` is taken as the program; GNU env consumes `foo` as argv0 and runs `git push --force origin main`. Found during group 6 plan verification of 1006; existed before group 6.","rootCause":"The env row of VALUE_OPTIONS lists the long --argv0 option but not its short -a letter.","remediation":"Add `a` to the env short value letters and cover `env -a foo git push --force origin main` in the five-host parity test."}
