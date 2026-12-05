// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
// Plain quote-aware tokenization with no host imports or runtime dependencies.

const SHELL_LEX_MAX_DEPTH = 3;

/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
function matchParen(text, from) {
  let depth = 1;
  let quote = "";
  const heredocs = [];
  for (let i = from; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\" && (quote === '"' || quote === "$'")) i++;
      else if (ch === quote[quote.length - 1]) quote = "";
      continue;
    }
    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
        text.slice(i, i + 200),
      );
      if (m) {
        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
        i += m[0].length - 1;
        continue;
      }
    }
    if (ch === "\n" && heredocs.length > 0) {
      // Heredoc bodies are data: skip to the line holding each delimiter.
      let pos = i + 1;
      for (const h of heredocs) {
        while (pos < text.length) {
          let eol = text.indexOf("\n", pos);
          if (eol < 0) eol = text.length;
          let line = text.slice(pos, eol);
          if (h.strip) line = line.replace(/^\t+/, "");
          pos = eol + 1;
          if (line === h.delim) break;
        }
      }
      heredocs.length = 0;
      i = pos - 2;
      continue;
    }
    if (ch === "\\") i++;
    else if (ch === "$" && text[i + 1] === "$") i++;
    else if (ch === "$" && text[i + 1] === "'") {
      quote = "$'";
      i++;
    } else if (ch === "$" && text[i + 1] === '"') {
      quote = '"';
      i++;
    } else if (ch === "'" || ch === '"') quote = ch;
    else if (ch === "(") depth++;
    else if (ch === ")" && --depth === 0) return i;
  }
  return text.length;
}

const ANSI_C_SIMPLE = {
  a: "\x07",
  b: "\b",
  e: "\x1b",
  E: "\x1b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "\t",
  v: "\v",
  "\\": "\\",
  "'": "'",
  '"': '"',
  "?": "?",
};

/** Decode one ANSI-C escape starting at `text[j]` (`text[j - 1] === "\\"`). */
function decodeAnsiCEscape(text, j) {
  const esc = text[j];
  if (Object.hasOwn(ANSI_C_SIMPLE, esc)) return { ch: ANSI_C_SIMPLE[esc], end: j, nul: false };
  if ((esc === "x" || esc === "u" || esc === "U") && /^[0-9A-Fa-f]/.test(text[j + 1] || "")) {
    const max = esc === "x" ? 2 : esc === "u" ? 4 : 8;
    const hex = text.slice(j + 1, j + 1 + max).match(/^[0-9A-Fa-f]+/)[0];
    const code = parseInt(hex, 16);
    const ch =
      code === 0
        ? ""
        : esc === "x"
          ? String.fromCharCode(code)
          : code <= 0x10ffff
            ? String.fromCodePoint(code)
            : "\ufffd";
    return { ch, end: j + hex.length, nul: code === 0 };
  }
  if (/[0-7]/.test(esc)) {
    const oct = text.slice(j, j + 3).match(/^[0-7]+/)[0];
    const code = parseInt(oct, 8) & 0xff;
    return {
      ch: code === 0 ? "" : String.fromCharCode(code),
      end: j + oct.length - 1,
      nul: code === 0,
    };
  }
  if (esc === "c" && j + 1 < text.length) {
    const code = text[j + 1].charCodeAt(0) & 0x1f;
    return { ch: code === 0 ? "" : String.fromCharCode(code), end: j + 1, nul: code === 0 };
  }
  return { ch: "\\" + esc, end: j, nul: false };
}

/** Parse `$'...'` with opening `'` at `quotePos`: `{ value, end, unterminated }`. */
function decodeAnsiCQuote(text, quotePos) {
  let value = "";
  let nul = false;
  for (let j = quotePos + 1; j < text.length; j++) {
    if (text[j] === "'") return { value, end: j, unterminated: false };
    if (text[j] !== "\\") {
      if (!nul) value += text[j];
      continue;
    }
    if (j + 1 >= text.length) break;
    const d = decodeAnsiCEscape(text, j + 1);
    if (d.nul) nul = true;
    else if (!nul) value += d.ch;
    j = d.end;
  }
  return { value, end: text.length, unterminated: true };
}

/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
function findBacktickEnd(text, from) {
  for (let j = from + 1; j < text.length; j++) {
    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
    else if (text[j] === "`") return j;
  }
  return -1;
}

/**
 * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, fdRedirects, heredoc,
 * stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus `open` /
 * `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
 * heredoc bodies and substitutions are honoured. `redirected` is true when the command
 * carries any `<` / `>` operator (fd duplications, closes and dangling operators included),
 * `unterminated` when a quote in it never closes, and `term` is the operator that ended it
 * (`;`, `&`, `&&`, `|`, `||`, `|&`; empty at a newline or the end of the text). `st` and
 * `depth` default when omitted (ReadGuard plain-read checks).
 */
function lexShell(text, st = null, depth = 0) {
  const maxDepth =
    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
      ? EVIDENCE_LIMITS.depth
      : SHELL_LEX_MAX_DEPTH;
  const items = [];
  let cmd = newLexCommand();
  let cur = newLexWord();
  let pending = null;
  let pipedFromPrev = false;
  const heredocs = [];

  function newLexCommand() {
    return {
      kind: "cmd",
      words: [],
      dyn: new Set(),
      redirects: [],
      fdRedirects: [],
      heredoc: null,
      stdinFile: null,
      hereString: null,
      piped: false,
      procSubs: [],
      redirected: false,
      unterminated: false,
      term: "",
    };
  }
  function newLexWord() {
    return { t: "", started: false, dyn: false, quoted: false, digits: true };
  }
  function pushWord() {
    if (!cur.started) return;
    const word = cur;
    cur = newLexWord();
    if (word.dyn) cmd.dyn.add(word.t);
    if (pending) {
      const r = pending;
      pending = null;
      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
      else if (r.op === "<") cmd.stdinFile = word.t;
      else if (r.op === "<<<") cmd.hereString = word.t;
      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
      else if (r.op === ">" && r.fdWrite) cmd.fdRedirects.push(word.t);
      return;
    }
    cmd.words.push(word.t);
  }
  function endCommand(pipe, term = "") {
    pushWord();
    pending = null;
    if (
      cmd.words.length > 0 ||
      cmd.redirects.length > 0 ||
      cmd.fdRedirects.length > 0 ||
      cmd.stdinFile ||
      cmd.heredoc
    ) {
      cmd.piped = pipedFromPrev;
      cmd.term = term;
      items.push(cmd);
    }
    pipedFromPrev = pipe;
    cmd = newLexCommand();
  }
  function subshell(body) {
    if (depth + 1 > maxDepth) {
      // Too deep a nesting skips that body only: the commands after it are still judged.
      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
      return;
    }
    items.push({ kind: "open" });
    items.push(...lexShell(body, st, depth + 1));
    items.push({ kind: "close" });
  }
  function add(ch) {
    cur.t += ch;
    cur.started = true;
    if (!/\d/.test(ch)) cur.digits = false;
  }
  function scanParamExpansion(openBrace, outerDouble) {
    const stack = [outerDouble ? "{d" : "{"];
    for (let j = openBrace + 1; j < text.length; j++) {
      if (st && j % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) {
        return text.length;
      }
      const top = stack[stack.length - 1];
      const c = text[j];
      if (c === "\\") {
        if (j + 1 >= text.length) break;
        j++;
        continue;
      }
      if (top === '"') {
        if (c === '"') stack.pop();
        else if (c === "$" && text[j + 1] === "(") {
          const end = matchParen(text, j + 2);
          if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
          if (end >= text.length) break;
          j = end;
        } else if (c === "$" && text[j + 1] === "{") {
          stack.push("{d");
          j++;
        } else if (c === "`") {
          const end = findBacktickEnd(text, j);
          subshell(text.slice(j + 1, end < 0 ? text.length : end));
          if (end < 0) break;
          j = end;
        }
        continue;
      }
      if (c === "}") {
        stack.pop();
        if (stack.length === 0) return j;
        continue;
      }
      if (c === "'" && top === "{") {
        const end = text.indexOf("'", j + 1);
        if (end < 0) break;
        j = end;
      } else if (c === "$" && text[j + 1] === "'" && top === "{") {
        const q = decodeAnsiCQuote(text, j + 1);
        if (q.unterminated) break;
        j = q.end;
      } else if (c === "$" && text[j + 1] === '"' && top === "{") {
        stack.push('"');
        j++;
      } else if (c === '"') {
        stack.push('"');
      } else if (c === "$" && text[j + 1] === "(") {
        const end = matchParen(text, j + 2);
        if (text[j + 2] !== "(") subshell(text.slice(j + 2, end));
        if (end >= text.length) break;
        j = end;
      } else if (c === "$" && text[j + 1] === "{") {
        stack.push(top);
        j++;
      } else if (c === "`") {
        const end = findBacktickEnd(text, j);
        subshell(text.slice(j + 1, end < 0 ? text.length : end));
        if (end < 0) break;
        j = end;
      }
    }
    cmd.unterminated = true;
    return text.length;
  }
  function expansion(i, inDouble = false) {
    // text[i] === "$"; returns the index of the last consumed char.
    const next = text[i + 1];
    if (next === "(") {
      const end = matchParen(text, i + 2);
      if (end >= text.length) cmd.unterminated = true;
      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
      cur.dyn = true;
      cur.t += "\u0000";
      cur.started = true;
      cur.digits = false;
      return end;
    }
    if (next === "{") {
      const end = scanParamExpansion(i + 1, inDouble);
      cur.dyn = true;
      cur.t += text.slice(i, end + 1);
      cur.started = true;
      cur.digits = false;
      return end;
    }
    if (next === "$") {
      // `$$` is the process id: consume both so the second `$` cannot open `$'...'`.
      cur.dyn = true;
      add("$");
      add("$");
      return i + 1;
    }
    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
    add("$");
    return i;
  }
  function backtick(i) {
    const end = findBacktickEnd(text, i);
    if (end < 0) cmd.unterminated = true;
    subshell(text.slice(i + 1, end < 0 ? text.length : end));
    cur.dyn = true;
    cur.t += "\u0000";
    cur.started = true;
    cur.digits = false;
    return end < 0 ? text.length : end;
  }
  function readDoubleQuote(quotePos) {
    cur.started = true;
    cur.quoted = true;
    cur.digits = false;
    let j = quotePos + 1;
    for (; j < text.length && text[j] !== '"'; j++) {
      const c = text[j];
      if (c === "\\" && j + 1 < text.length) {
        const n = text[j + 1];
        if (n === "\n") j++;
        else if (/["\\$`]/.test(n)) cur.t += text[++j];
        else cur.t += c;
      } else if (c === "$") j = expansion(j, true);
      else if (c === "`") j = backtick(j);
      else cur.t += c;
    }
    if (j >= text.length) cmd.unterminated = true;
    return j;
  }
  function readHeredocBodies(from) {
    let i = from;
    for (const h of heredocs.splice(0)) {
      const lines = [];
      while (i < text.length) {
        let eol = text.indexOf("\n", i);
        if (eol < 0) eol = text.length;
        const line = text.slice(i, eol);
        i = Math.min(eol + 1, text.length);
        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
        lines.push(line);
      }
      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
    }
    return i;
  }

  // Inside `(( ))` and `$[ ]`, `<<` is a shift, not a heredoc; the lexer cannot tell the
  // two apart in every shape, so it reads a shift as plain text and raises a limit.
  let arithParens = 0;
  let arithBrackets = 0;

  for (let i = 0; i < text.length; i++) {
    if (st && i % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) break;
    const ch = text[i];
    if (ch === "\\") {
      if (text[i + 1] === "\n") {
        i++;
        continue;
      }
      if (i + 1 < text.length) add(text[++i]);
      cur.quoted = true;
      continue;
    }
    if (ch === "'") {
      const end = text.indexOf("'", i + 1);
      if (end < 0) cmd.unterminated = true;
      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
      cur.started = true;
      cur.quoted = true;
      cur.digits = false;
      i = end < 0 ? text.length : end;
      continue;
    }
    if (ch === '"') {
      i = readDoubleQuote(i);
      continue;
    }
    if (ch === "`") {
      i = backtick(i);
      continue;
    }
    if (ch === "$") {
      if (text[i + 1] === "'") {
        const q = decodeAnsiCQuote(text, i + 1);
        cur.t += q.value;
        cur.started = true;
        cur.quoted = true;
        cur.digits = false;
        if (q.unterminated) cmd.unterminated = true;
        i = q.end;
      } else if (text[i + 1] === '"') {
        i = readDoubleQuote(i + 1);
      } else {
        i = expansion(i, false);
      }
      continue;
    }
    if (ch === "#" && !cur.started) {
      const eol = text.indexOf("\n", i);
      i = eol < 0 ? text.length : eol - 1;
      continue;
    }
    if (ch === "\n") {
      endCommand(false);
      i = readHeredocBodies(i + 1) - 1;
      continue;
    }
    if (/\s/.test(ch)) {
      pushWord();
      continue;
    }
    if (ch === ";") {
      endCommand(false, ";");
      continue;
    }
    if (ch === "&") {
      if (text[i + 1] === "&") {
        endCommand(false, "&&");
        i++;
      } else if (text[i + 1] === ">") {
        pushWord();
        cmd.redirected = true;
        pending = { op: ">", ignore: false };
        i += text[i + 2] === ">" ? 2 : 1;
      } else {
        endCommand(false, "&");
      }
      continue;
    }
    if (ch === "|") {
      const term = text[i + 1] === "|" ? "||" : text[i + 1] === "&" ? "|&" : "|";
      endCommand(true, term);
      if (term === "||") {
        pipedFromPrev = false;
        i++;
      } else if (term === "|&") i++;
      continue;
    }
    if (ch === "(" || ch === ")") {
      if (ch === ")") arithParens = Math.max(0, arithParens - 1);
      else if (arithParens > 0 || (text[i + 1] === "(" && !cur.started)) arithParens++;
      endCommand(false);
      items.push({ kind: ch === "(" ? "open" : "close" });
      continue;
    }
    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
      // Process substitution: its body runs, and the word is a path to its output.
      const end = matchParen(text, i + 2);
      subshell(text.slice(i + 2, end));
      cmd.procSubs.push(text.slice(i + 2, end));
      cur.dyn = true;
      cur.t += "\u0000";
      cur.started = true;
      cur.digits = false;
      i = end;
      continue;
    }
    if (ch === "<" && text[i + 1] === "<" && (arithParens > 0 || arithBrackets > 0)) {
      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "arith-heredoc", false);
      add("<");
      add("<");
      i++;
      continue;
    }
    if (ch === ">" || ch === "<") {
      cmd.redirected = true;
      let fd = false;
      let stdoutFd = false;
      if (cur.started && cur.digits && !cur.quoted) {
        fd = true;
        stdoutFd = ch === ">" && cur.t === "1";
        cur = newLexWord();
      } else pushWord();
      let op = ch;
      let strip = false;
      let ignore = fd && !stdoutFd;
      let dup = false;
      let fdWrite = ch === ">" && fd && !stdoutFd;
      let j = i + 1;
      if (ch === ">") {
        if (text[j] === ">" || text[j] === "|") j++;
        else if (text[j] === "&") {
          ignore = true;
          fdWrite = false;
          dup = !fd || stdoutFd;
          j++;
        }
      } else if (text[j] === "<") {
        j++;
        if (text[j] === "<") {
          op = "<<<";
          j++;
        } else {
          op = "<<";
          if (text[j] === "-") {
            strip = true;
            j++;
          }
        }
      } else if (text[j] === "&") {
        op = ">";
        ignore = true;
        j++;
      } else if (text[j] === ">") {
        j++;
      }
      i = j - 1;
      pending = { op, strip, ignore, dup, fdWrite };
      continue;
    }
    if (!cur.started && ch === "~") cur.dyn = true;
    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
    if (ch === "[" && (arithBrackets > 0 || cur.t.endsWith("$"))) arithBrackets++;
    else if (ch === "]" && arithBrackets > 0) arithBrackets--;
    add(ch);
  }
  endCommand(false);
  readHeredocBodies(text.length);
  return items;
}
