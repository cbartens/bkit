// bkit-guardrails.js — bkit shell deny, ask and secret gates for opencode.
//
// Fires before every terminal command (`shell` in v2, `bash` before v2) and evaluates
// `deny`, `ask` and `secret` tiers through `classifyShell` using the shared quote-aware
// parser (`shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`).
// Deny-tier commands throw every time; ask-tier and secret-read commands hold once per
// `(sessionID, workdir, command)` with the retry line so wrapped destructive or secret
// commands stop on the first call and allow an intentional retry.
//
// CONTRACT — do not regress:
//   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
//     throw = block); the thrown message is the reason the model reads.
//   - FAIL OPEN: every other runtime error is swallowed and the command runs.
//
// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
// every `bkit install` / `bkit upgrade`. It is a decision engine with no client calls
// or throws, so it composes with your own checks in the exported plugin below.

// bkit:start

// bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh

import * as path from "node:path";

// opencode terminal tool names: `shell` in v2, `bash` before v2.
const SHELL_TOOLS = new Set(["shell", "bash"]);

// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.

// Conservative per-host output budgets for delivered advice (reviewed under decision
// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
const ADVICE_BUDGETS = {
  claude: { limit: 8000, unit: "chars" },
  codex: { limit: 2000, unit: "bytes" },
  cursor: { limit: 2000, unit: "bytes" },
  antigravity: { limit: 2000, unit: "bytes" },
  opencode: { limit: 8000, unit: "chars" },
};

function adviceSize(text, unit) {
  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
}

// The name each host's guardrails advice carries in its deny line.
const ADVICE_HOST_LABELS = {
  claude: "Claude Code",
  codex: "Codex",
  cursor: "Cursor",
  antigravity: "Antigravity",
  opencode: "OpenCode",
};
// The most characters of a command the advice echoes back.
const ADVICE_COMMAND_CHARS = 300;

// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
function adviceCommand(command) {
  const chars = Array.from(String(command || ""));
  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
}

// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
// apart from the host name in the deny line and the Codex-only line that its secret tier ran
// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
function composeAdvice(v, host, budget, call = {}) {
  const label = ADVICE_HOST_LABELS[host] || host;
  const shown = adviceCommand(call.command);
  const noPrompt =
    host === "codex"
      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
      : "";
  switch (v.tier) {
    case "deny":
      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
    case "ask":
      return {
        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
        selected: [],
      };
    case "secret":
      return {
        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
        selected: [],
      };
    default:
      break;
  }
  const fetchNote =
    v.tier === "fetch"
      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
      : "";
  const notice =
    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
  const blocks =
    v.edits && typeof shellTargetBlocks === "function"
      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
      : [];
  if (blocks.length === 0 || typeof selectAdvice !== "function") {
    return { text: fixed, selected: [] };
  }
  const sep = "\n\n";
  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
  return { text: `${fixed}${sep}${context}`, selected };
}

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
 * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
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
      return;
    }
    cmd.words.push(word.t);
  }
  function endCommand(pipe, term = "") {
    pushWord();
    pending = null;
    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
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
      let j = i + 1;
      if (ch === ">") {
        if (text[j] === ">" || text[j] === "|") j++;
        else if (text[j] === "&") {
          ignore = true;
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
      pending = { op, strip, ignore, dup };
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

// --- Shell command unwrapping: shared across all five guardrails hooks.
// Needs `path` in scope and `matchParen` / `lexShell` from `shell-lex.js`.

/** Wrappers that precede the real command; skipped when finding a command's program. */
const CMD_WRAPPERS = new Set([
  "sudo",
  "env",
  "time",
  "nohup",
  "nice",
  "command",
  "exec",
  "xargs",
  "timeout",
  "stdbuf",
  "builtin",
  "noglob",
  "doas",
  "setsid",
  "busybox",
]);

/** Per program (wrappers too): the short letters and long options whose value is the next word. */
const VALUE_OPTIONS = {
  grep: [
    "ABCDdefm",
    [
      "--regexp",
      "--file",
      "--after-context",
      "--before-context",
      "--context",
      "--max-count",
      "--include",
      "--exclude",
      "--exclude-dir",
      "--label",
    ],
  ],
  rg: [
    "ABCMTefgjmrt",
    [
      "--regexp",
      "--file",
      "--glob",
      "--iglob",
      "--type",
      "--type-not",
      "--max-count",
      "--after-context",
      "--before-context",
      "--context",
      "--replace",
      "--max-depth",
      "--threads",
    ],
  ],
  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
  sed: ["efl", ["--expression", "--file", "--line-length"]],
  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
  sort: ["kotST", ["--key", "--output", "--field-separator"]],
  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
  head: ["cn", ["--bytes", "--lines"]],
  tail: ["cn", ["--bytes", "--lines"]],
  scp: ["cFiJloPS", []],
  rsync: ["e", ["--rsh"]],
  xargs: ["InPLsdEaJ", ["--max-args", "--max-procs", "--max-chars", "--delimiter", "--arg-file"]],
  sudo: [
    "ughpCDRTUrt",
    [
      "--user",
      "--group",
      "--host",
      "--prompt",
      "--chdir",
      "--chroot",
      "--close-from",
      "--other-user",
      "--role",
      "--type",
    ],
  ],
  doas: ["uC", []],
  nice: ["n", ["--adjustment"]],
  env: ["uCSa", ["--unset", "--chdir", "--split-string", "--argv0"]],
  timeout: ["ks", ["--kill-after", "--signal"]],
  exec: ["a", []],
  stdbuf: ["ioe", ["--input", "--output", "--error"]],
  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
  bun: ["", ["--cwd", "--config"]],
};
VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;

/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
function takesValue(spec, w) {
  if (!spec || w.length < 2 || w.includes("=")) return false;
  if (w.startsWith("--")) return spec[1].includes(w);
  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
  // word is its value only when that letter ends the cluster (`-Eu root`).
  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
}

const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);

/** A word that is safe to pass to a shell unquoted. */
const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;

/**
 * A host's command field as shell text: a string as is; an argv array with each element
 * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
 */
function shellCommandText(command) {
  if (typeof command === "string") return command;
  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
  return command
    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
    .join(" ");
}

/**
 * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
 * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
 * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
 * `--` or `-` ends the options.
 */
function shellScriptSource(words) {
  let dashC = false;
  let dashS = false;
  let i = 1;
  for (; i < words.length; i++) {
    const w = words[i];
    if (w === "--" || w === "-") {
      i++;
      break;
    }
    if (!/^[-+]/.test(w)) break;
    if (w.startsWith("--")) {
      if (w === "--rcfile" || w === "--init-file") i++;
      continue;
    }
    if (w[0] === "-" && w.includes("c")) dashC = true;
    if (w[0] === "-" && w.includes("s")) dashS = true;
    if (/[oO]/.test(w)) i++;
  }
  if (dashC) return { script: words[i] };
  if (dashS || i >= words.length) return { stdin: true };
  return { operand: words[i] };
}

/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
function literalOutput(item, words) {
  const program = (words[0] || "").replace(/^.*\//, "");
  if (program === "cat" && words.length === 1) {
    if (item.heredoc) return item.heredoc.body;
    if (item.hereString !== null) return item.hereString;
    return null;
  }
  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
  if (program === "echo") {
    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
    return args.join(" ");
  }
  if (program === "printf" && args.length > 0) {
    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
  }
  return null;
}

/** `text` cut to at most `limit` bytes of UTF-8, at the last whole character. */
function cutUtf8(text, limit) {
  const buf = Buffer.from(text, "utf8");
  if (buf.length <= limit) return text;
  let end = limit;
  // A continuation byte (10xxxxxx) at the cut belongs to a character that does not fit.
  while (end > 0 && (buf[end] & 0xc0) === 0x80) end--;
  return buf.subarray(0, end).toString("utf8");
}

/** Each `$(…)` and backtick body in an unquoted heredoc body, which the shell expands. */
function heredocSubstitutions(body) {
  const out = [];
  for (let i = 0; i < body.length; i++) {
    if (body[i] === "\\") i++;
    else if (body[i] === "$" && body[i + 1] === "(" && body[i + 2] !== "(") {
      const end = matchParen(body, i + 2);
      out.push(body.slice(i + 2, end));
      i = end;
    } else if (body[i] === "`") {
      const end = body.indexOf("`", i + 1);
      out.push(body.slice(i + 1, end < 0 ? body.length : end));
      i = end < 0 ? body.length : end;
    }
  }
  return out;
}

const EVIDENCE_LIMITS = {
  commandBytes: 256 * 1024,
  depth: 3,
  targets: 64,
  targetChars: 160,
  deadlineMs: 200,
};

/**
 * The call context a hook passes: the effective directory, the workspace root, and `dirs`,
 * the directories that locate the network allowlist, most authoritative first: the workspace
 * roots (Cursor `workspace_roots`; Antigravity `workspacePaths`, carried over by its payload
 * adapter), the payload `cwd` (Claude, Codex, Cursor), then the hook process's own cwd —
 * which on Antigravity is the plugin dir, not the repo.
 */
function hookContext(payload) {
  const p = payload && typeof payload === "object" ? payload : {};
  const roots = Array.isArray(p.workspace_roots) ? p.workspace_roots : [];
  const root = roots.find((r) => typeof r === "string" && r) || undefined;
  const cwd = typeof p.cwd === "string" && p.cwd ? p.cwd : undefined;
  const dirs = [...roots, cwd, process.cwd()].filter((d) => typeof d === "string" && d !== "");
  return { cwd, root, dirs };
}

/** This process's own CPU time in ms; scheduler contention does not inflate it. */
function cpuMs() {
  const u = process.cpuUsage();
  return (u.user + u.system) / 1000;
}

function newEvidence(ctx) {
  const cwd = path.resolve((ctx && ctx.cwd) || process.cwd());
  const root = path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
  return {
    root,
    baseCwd: cwd,
    targets: [],
    seen: new Set(),
    uncertain: new Set(),
    limit: null,
    halted: false,
    startWall: Date.now(),
    startCpu: cpuMs(),
  };
}

/** Record the first limit; `halt` stops all further analysis (a prefix is kept). */
function evidenceLimit(st, reason, halt = true) {
  if (!st.limit) st.limit = reason;
  if (halt) st.halted = true;
}

function evidenceExpired(st) {
  if (st.halted) return true;
  // The deadline counts the process's own CPU time, so machine load cannot trip it;
  // a wall-clock backstop (4x) still bounds a stalled process.
  if (
    cpuMs() - st.startCpu > EVIDENCE_LIMITS.deadlineMs ||
    Date.now() - st.startWall > EVIDENCE_LIMITS.deadlineMs * 4
  ) {
    evidenceLimit(st, "deadline");
    return true;
  }
  return false;
}

const KEYWORD_PREFIX = new Set([
  "then",
  "do",
  "else",
  "elif",
  "if",
  "while",
  "until",
  "!",
  "{",
  "}",
  "time",
]);

/**
 * Strip assignments, wrappers (with their options, the arguments those options take and
 * the `timeout` duration), reserved words and a `function NAME` head ahead of the real program.
 * `prefix` is the stripped words.
 */
function stripCommandPrefix(words) {
  let i = 0;
  while (i < words.length) {
    const word = words[i];
    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
    if (
      !isAssign &&
      !CMD_WRAPPERS.has(wrapper) &&
      !KEYWORD_PREFIX.has(word) &&
      word !== "function"
    ) {
      break;
    }
    // `function NAME` heads a definition; its body is the command.
    i += word === "function" ? 2 : 1;
    if (!CMD_WRAPPERS.has(wrapper)) continue;
    while (
      i < words.length &&
      ((words[i].startsWith("-") && words[i].length > 1) || (wrapper === "env" && words[i] === "-"))
    ) {
      const opt = words[i++];
      if (opt === "--") break;
      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
    }
    if (wrapper === "timeout" && i < words.length) i++;
  }
  return { words: words.slice(i), prefix: words.slice(0, i) };
}

/** Extract the inline or next-word script of an `env` `-S` / `--split-string` option. */
function envSplitValue(opt, next) {
  if (opt === "--split-string") return next || "";
  if (opt.startsWith("--split-string=")) return opt.slice("--split-string=".length);
  if (opt.startsWith("--") || opt === "-") return null;
  const idx = [...opt.slice(1)].findIndex((ch) => VALUE_OPTIONS.env[0].includes(ch));
  if (idx < 0 || opt[idx + 1] !== "S") return null;
  return opt.slice(idx + 2) || next || "";
}

/** The command text `env -S` / `env --split-string` runs from `prefix` and `words`, else null. */
function envSplitScript(prefix, words) {
  let i = 0;
  while (i < prefix.length) {
    const word = prefix[i];
    const isAssign = /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
    const wrapper = isAssign ? "" : word.replace(/^.*\//, "");
    i += word === "function" ? 2 : 1;
    if (!CMD_WRAPPERS.has(wrapper)) continue;
    while (
      i < prefix.length &&
      ((prefix[i].startsWith("-") && prefix[i].length > 1) ||
        (wrapper === "env" && prefix[i] === "-"))
    ) {
      const opt = prefix[i++];
      if (opt === "--") break;
      if (wrapper === "env") {
        const script = envSplitValue(opt, prefix[i]);
        if (script !== null) return [script, ...words].filter(Boolean).join(" ");
      }
      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
    }
    if (wrapper === "timeout" && i < prefix.length) i++;
  }
  return null;
}

/**
 * Positional operands of `args` (a command's words after its program): non-option words and
 * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
 */
function operands(args, spec) {
  const out = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--") return out.concat(args.slice(i + 1));
    if (args[i] === "-" || !args[i].startsWith("-")) out.push(args[i]);
    else if (takesValue(spec, args[i])) i++;
  }
  return out;
}

/**
 * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
 * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
 * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
 * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
 * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
 * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
 */
function shellCommands(text, st = newEvidence()) {
  const out = [];
  let nextScope = 0;
  const collect = (src, depth, outer) => {
    const scope = [...outer, nextScope++];
    let prev = null;
    for (const item of lexShell(src, st, depth)) {
      if (item.kind === "open") scope.push(nextScope++);
      else if (item.kind === "close" && scope.length > outer.length + 1) scope.pop();
      if (item.kind !== "cmd") continue;
      const before = prev;
      prev = item;
      judge(item, item.words, depth, scope, before);
    }
  };
  const judge = (item, rawWords, depth, scope, before) => {
    const { words, prefix } = stripCommandPrefix(rawWords);
    const program = (words[0] || "").replace(/^.*\//, "");
    out.push({
      program,
      words,
      prefix,
      redirects: item.redirects,
      stdinFile: item.stdinFile,
      dyn: [...item.dyn],
      scope: [...scope],
    });
    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
    }
    const scripts = [];
    const envScript = envSplitScript(prefix, words);
    if (envScript) scripts.push(envScript.replace(/\u0000/g, ""));
    if (program === "eval") {
      const evalArgs = words[1] === "--" ? words.slice(2) : words.slice(1);
      scripts.push(evalArgs.join(" ").replace(/\u0000/g, ""));
    }
    if (program === "find") {
      for (let i = 1; i < words.length; i++) {
        if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
        let end = i + 1;
        while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
        judge(run, words.slice(i + 1, end), depth, scope, null);
        i = end;
      }
    }
    if (SHELLS.has(program) || program === "source" || program === ".") {
      const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
      if (src.script !== undefined) scripts.push(src.script.replace(/\u0000/g, ""));
      else if (src.operand === "\u0000" && item.procSubs.length > 0) {
        for (const body of item.procSubs) {
          const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
          const last = inner[inner.length - 1];
          const text = last && literalOutput(last, stripCommandPrefix(last.words).words);
          if (text) scripts.push(text);
        }
      } else if (src.stdin) {
        if (item.heredoc) scripts.push(item.heredoc.body);
        else if (item.hereString !== null) scripts.push(item.hereString);
        else if (item.piped && before) {
          const text = literalOutput(before, stripCommandPrefix(before.words).words);
          if (text) scripts.push(text);
        }
      }
    }
    if (!scripts.some(Boolean)) return;
    if (depth >= EVIDENCE_LIMITS.depth) {
      evidenceLimit(st, "depth", false);
      return;
    }
    for (const script of scripts.filter(Boolean)) collect(script, depth + 1, scope);
  };
  const cut = cutUtf8(String(text), EVIDENCE_LIMITS.commandBytes);
  if (cut.length < String(text).length) evidenceLimit(st, "command-size", false);
  collect(cut, 0, []);
  return out;
}

// --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
// splits their words with `operands` from the same file.
//
// git commands are classified by their parsed words — subcommand, flag set (any order,
// short clusters such as `-fdx` expanded), positionals, `+refspec` — never by a literal
// prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
// `git reset --hard` and `git push --force`.

/**
 * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
 * `.bkit/core/engine/install/shell-permissions.ts`.
 */
function shellDenyTable() {
  return [
    {
      id: "force-push",
      kind: "git",
      sub: "push",
      longFlags: ["--force"],
      shortFlags: ["f"],
      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
      refspecPrefix: "+",
      leaseFlag: "--force-with-lease",
      what: "git force-push",
      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
    },
    {
      id: "root-delete",
      kind: "rm-root",
      program: "rm",
      shortAll: [["r", "R"], ["f"]],
      longAll: [["--recursive"], ["--force"]],
      flagClusters: ["-rf", "-fr"],
      rootGlobs: ["/*", "~", "~/*", "$HOME", "$HOME/*", "${HOME}", "${HOME}/*"],
      what: "recursive delete of a filesystem root",
      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
    },
    {
      id: "root-chmod",
      kind: "chmod-root",
      program: "chmod",
      shortFlags: ["R"],
      longFlags: ["--recursive"],
      sampleMode: "777",
      rootPath: "/",
      what: "world-writable chmod -R on the filesystem root",
      fix: "NEVER make the filesystem root world-writable.",
    },
  ];
}

const SHELL_DENY_TABLE = shellDenyTable();

/** git global options that take the next word as their value (`git -C dir push`). */
const GIT_GLOBAL_VALUE_OPTS = new Set([
  "-C",
  "-c",
  "--git-dir",
  "--work-tree",
  "--namespace",
  "--config-env",
  "--super-prefix",
  "--attr-source",
]);

/**
 * Per subcommand, the options that take a value: `short` letters consume the rest of their
 * cluster or the next word, `long` names consume the next word when written without `=`.
 * A value is never read as a flag or a positional (`git commit -m "drop -n"`).
 */
const GIT_VALUE_OPTS = {
  push: { short: "o", long: ["--push-option", "--repo", "--receive-pack", "--exec"] },
  clean: { short: "e", long: ["--exclude"] },
  checkout: { short: "bB", long: ["--orphan"] },
  restore: { short: "s", long: ["--source"] },
  rebase: { short: "xsXC", long: ["--onto", "--exec", "--strategy", "--strategy-option"] },
  commit: {
    short: "mFCct",
    long: [
      "--message",
      "--file",
      "--author",
      "--date",
      "--reuse-message",
      "--reedit-message",
      "--fixup",
      "--squash",
      "--template",
      "--cleanup",
      "--trailer",
    ],
  },
};

/**
 * A git invocation's parsed words, or null when `words` does not run git:
 * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
 * are positionals.
 */
function parseGit(words) {
  if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
  let i = 1;
  while (i < words.length && words[i].startsWith("-")) {
    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
  }
  const sub = words[i];
  if (!sub) return null;
  const spec = GIT_VALUE_OPTS[sub] || { short: "", long: [] };
  const long = new Set();
  const short = new Set();
  const args = [];
  let positionalOnly = false;
  for (let j = i + 1; j < words.length; j++) {
    const w = words[j];
    if (positionalOnly || w === "-" || !w.startsWith("-")) {
      args.push(w);
    } else if (w === "--") {
      positionalOnly = true;
    } else if (w.startsWith("--")) {
      const name = w.split("=")[0];
      long.add(name);
      if (!w.includes("=") && spec.long.includes(name)) j++;
    } else {
      for (let k = 1; k < w.length; k++) {
        short.add(w[k]);
        if (spec.short.includes(w[k])) {
          if (k === w.length - 1) j++;
          break;
        }
      }
    }
  }
  return { sub, long, short, args };
}

/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
function gitDenyRule(words) {
  const g = parseGit(words);
  if (!g) return null;
  for (const rule of SHELL_DENY_TABLE) {
    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
    const hasLong = rule.longFlags.some((f) => g.long.has(f));
    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
    if (hasLong || hasShort || hasRefspec) {
      return { what: rule.what, fix: rule.fix };
    }
  }
  return null;
}

/**
 * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
 * or followed by such slashes and dots, with an optional trailing `*`.
 */
const ROOT_OPERAND = /^(?:\/[/.]*|(?:~|\$HOME|\$\{HOME\})(?:\/[/.]*)?)\*?$/;

/** The system root itself: `/`, `//`, `/.`, `/*`. */
const SYSTEM_ROOT = /^\/[/.]*\*?$/;

/** A chmod mode that makes a file world-writable: octal `777` / `0777` / `666`, or `a+w` / `o=rwx`. */
function worldWritable(mode) {
  if (/^[0-7]{3,4}$/.test(mode)) return /[2367]$/.test(mode);
  return mode.split(",").some((clause) => /^[ugoa]*[ao][ugoa]*[+=][rwxXst]*w/.test(clause));
}

/** The short letters and long names of the options before `--`, and the operands, of `words`. */
function optionsAndOperands(words) {
  const args = words.slice(1);
  const end = args.includes("--") ? args.indexOf("--") : args.length;
  const opts = args.slice(0, end).filter((w) => w.length > 1 && w.startsWith("-"));
  return {
    short: new Set(opts.filter((w) => w[1] !== "-").flatMap((w) => [...w.slice(1)])),
    long: new Set(opts.filter((w) => w[1] === "-").map((w) => w.split("=")[0])),
    operands: operands(args),
  };
}

/**
 * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
 * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
 * `{ what, fix }` for a blocked command, else null.
 */
function denyRule(cmds) {
  for (const c of cmds) {
    const denied = gitDenyRule(c.words);
    if (denied) return denied;
    const { short, long, operands: ops } = optionsAndOperands(c.words);
    for (const rule of SHELL_DENY_TABLE) {
      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
      // itself. A path below them (~/projects/x) is not matched.
      if (
        rule.kind === "rm-root" &&
        c.program === rule.program &&
        rule.shortAll.every(
          (group, idx) =>
            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
        ) &&
        ops.some((o) => ROOT_OPERAND.test(o))
      ) {
        return { what: rule.what, fix: rule.fix };
      }
      if (
        rule.kind === "chmod-root" &&
        c.program === rule.program &&
        (rule.shortFlags.some((ch) => short.has(ch)) ||
          rule.longFlags.some((lf) => long.has(lf))) &&
        worldWritable(ops[0] || "") &&
        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
      ) {
        return { what: rule.what, fix: rule.fix };
      }
    }
  }
  return null;
}

// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
// `guardrails-shell.js`), and `parseGit` and `denyRule` from `guardrails-deny.js`, above it.

/** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;

/**
 * Declarative ask-tier rule table shared by runtime `askRule` and install-time
 * `.bkit/core/engine/install/shell-permissions.ts`.
 */
const SHELL_ASK_TABLE = [
  {
    id: "no-verify",
    kind: "git-no-verify",
    longFlag: "--no-verify",
    commitSub: "commit",
    commitShortFlag: "n",
    what: "--no-verify (skips git hooks)",
  },
  {
    id: "git-reset",
    kind: "git-sub",
    sub: "reset",
    globalOpts: true,
    hardFlag: "--hard",
    what: "git reset",
    hardWhat: "git reset --hard",
  },
  {
    id: "git-clean",
    kind: "git-clean",
    sub: "clean",
    forceShort: "f",
    dryRunShort: "n",
    dryRunLong: "--dry-run",
    commonClusters: ["-fd", "-fdx"],
    what: "git clean",
  },
  {
    id: "git-checkout-tree",
    kind: "git-tree",
    sub: "checkout",
    canonical: "-- .",
    what: "git checkout of the whole tree",
  },
  {
    id: "git-restore-tree",
    kind: "git-tree",
    sub: "restore",
    canonical: ".",
    stagedLong: "--staged",
    stagedShort: "S",
    worktreeLong: "--worktree",
    worktreeShort: "W",
    what: "git restore of the whole tree",
  },
  {
    id: "git-stash",
    kind: "git-sub",
    sub: "stash",
    globalOpts: true,
    subcommands: ["drop", "clear"],
    what: "git stash",
  },
  {
    id: "git-push",
    kind: "git-sub",
    sub: "push",
    globalOpts: true,
    what: "git push",
  },
  {
    id: "git-rebase-interactive",
    kind: "git-rebase",
    sub: "rebase",
    shortFlag: "i",
    longFlag: "--interactive",
    what: "git rebase -i",
  },
  {
    id: "git-filter-branch",
    kind: "git-sub",
    sub: "filter-branch",
    colonOnly: true,
    what: "git filter-branch",
  },
  {
    id: "privileged",
    kind: "priv",
    programs: ["sudo", "doas"],
  },
  {
    id: "brew-install",
    kind: "program-ops",
    programs: ["brew"],
    operand: "install",
    what: "brew install",
  },
  {
    id: "package-publish",
    kind: "program-ops",
    programs: ["pnpm", "npm", "bun"],
    operand: "publish",
    what: "package publish",
  },
  {
    id: "gh-destructive",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["repo delete", "pr close", "release delete"],
  },
  {
    id: "tests-jump",
    kind: "tests-jump",
    programs: ["bkit"],
    cliScripts: ["cli.js", "cli.ts"],
    subwords: ["tests", "jump"],
    what: "bkit tests jump",
  },
];

/** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
function programName(word) {
  return String(word || "").replace(/^.*\//, "");
}

/** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
function isTestsJump(words) {
  const rule = SHELL_ASK_TABLE.find((r) => r.kind === "tests-jump");
  if (!rule) return false;
  return words.some((w, i) => {
    const base = programName(w);
    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
  });
}

/** Whether any parsed command runs `bkit tests jump`. */
function testsJump(cmds) {
  return cmds.some((c) => isTestsJump(c.words));
}

/** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
function gitAskRule(g) {
  for (const rule of SHELL_ASK_TABLE) {
    if (rule.kind === "git-no-verify") {
      if (
        g.long.has(rule.longFlag) ||
        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
      ) {
        return rule.what;
      }
      continue;
    }
    if (rule.sub !== g.sub) continue;
    if (rule.kind === "git-sub") {
      return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
    }
    if (rule.kind === "git-clean") {
      return g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong) ? null : rule.what;
    }
    if (rule.kind === "git-tree") {
      if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return null;
      if (rule.stagedLong) {
        const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
        const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
        return !staged || worktree ? rule.what : null;
      }
      return rule.what;
    }
    if (rule.kind === "git-rebase") {
      return g.short.has(rule.shortFlag) || g.long.has(rule.longFlag) ? rule.what : null;
    }
  }
  return null;
}

/** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
function shellAskRule(c) {
  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
  for (const rule of SHELL_ASK_TABLE) {
    if (rule.kind === "priv") {
      for (const priv of rule.programs) {
        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
      }
    } else if (rule.kind === "program-ops") {
      if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
    } else if (rule.kind === "gh-ops" && c.program === rule.program) {
      const sub = `${ops[0] || ""} ${ops[1] || ""}`;
      if (rule.subcommands.includes(sub)) return `${rule.program} ${sub}`;
    } else if (rule.kind === "tests-jump" && isTestsJump(c.words)) {
      return rule.what;
    }
  }
  return null;
}

/** What makes one of the parsed commands ask-tier, else null. */
function askRule(cmds) {
  for (const c of cmds) {
    const g = parseGit(c.words);
    const what = (g && gitAskRule(g)) || shellAskRule(c);
    if (what) return what;
  }
  return null;
}

/**
 * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
 * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
 */
function secretFileKind(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  if (!p) return null;
  if (mayNameKeyFile(p)) return "key";
  const base = p.split("/").pop() || p;
  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
  return null;
}

/** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
const NON_READING_HEADS = new Set([
  "ls",
  "stat",
  "test",
  "[",
  "[[",
  "touch",
  "rm",
  "mv",
  "ln",
  "chmod",
  "chown",
  "mkdir",
  "echo",
  "printf",
  "realpath",
  "basename",
  "dirname",
]);

/** Programs whose last positional is the file they write (`cp .env.example .env`). */
const COPY_HEADS = new Set(["cp", "install", "rsync", "scp"]);
/** Programs whose first positional is a search pattern unless `-e` / `-f` supplies one. */
const PATTERN_HEADS = new Set(["grep", "egrep", "fgrep", "rg", "ag"]);
/** Programs whose first positional is a filter expression, never a file (`jq .key f.json`). */
const FILTER_HEADS = new Set(["jq", "yq"]);

/** Whether a grep / sed / awk invocation takes its pattern or script from an option. */
function patternFromOption(words) {
  return words.some((w) => /^-[a-zA-Z]*[ef]/.test(w) || /^--(?:regexp|expression|file)\b/.test(w));
}

/**
 * The first secret file the parsed commands read (`cat .bkit/.env`, `grep KEY .env.local`,
 * `source .env`, `curl -d @.env ...`, `wc -l < .env`), else null. Not reads: a redirect
 * target (`> .env`), a copy destination, a grep pattern (`grep -rn ".env" docs`), a `jq` /
 * `yq` filter, and anything `NON_READING_HEADS` runs.
 */
function shellSecretRead(cmds) {
  for (const c of cmds) {
    const words = c.words;
    const head = c.program;
    if (!head || NON_READING_HEADS.has(head)) continue;
    if (c.stdinFile && secretFileKind(c.stdinFile)) return c.stdinFile;
    const positionals = words.flatMap((w, i) => (i > 0 && !w.startsWith("-") ? [i] : []));
    const skip = new Set();
    if (COPY_HEADS.has(head) && positionals.length > 1) skip.add(positionals.at(-1));
    // The pattern or filter is the first operand, past option values (`grep -A 2 PATTERN`).
    if (FILTER_HEADS.has(head) || (PATTERN_HEADS.has(head) && !patternFromOption(words))) {
      skip.add(words.indexOf(operands(words.slice(1), VALUE_OPTIONS[head])[0], 1));
    }
    for (let i = 1; i < words.length; i++) {
      if (skip.has(i)) continue;
      // Then the whole word: a `{a,b}` glob holds a comma.
      for (const part of [...words[i].split(/[=:@,]/), words[i]]) {
        if (secretFileKind(part)) return part;
      }
    }
  }
  return null;
}

/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
/** Programs that print the content of the files they are given. */
const CONTENT_READERS = new Set(
  "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
    " ",
  ),
);
/** `openssl` subcommands that print the private key they read, unless told to print none. */
const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
/** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
);
const PLAIN_NAME_SAMPLES = ["k", "k.txt"];

/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
function globClassSource(raw) {
  const negated = raw.startsWith("!") || raw.startsWith("^");
  const body = negated ? raw.slice(1) : raw;
  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
  if (!body) return "\\[" + esc(raw) + "\\]";
  let out = "";
  for (let i = 0; i < body.length; i++) {
    if (i + 2 < body.length && body[i + 1] === "-") {
      const lo = body[i];
      const hi = body[i + 2];
      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
      i += 2;
    } else {
      out += esc(body[i]);
    }
  }
  if (!out) return negated ? "." : "(?!.)";
  return `[${negated ? "^" : ""}${out}]`;
}

/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
function globSource(glob) {
  let re = "";
  for (let i = 0; i < glob.length; i++) {
    const ch = glob[i];
    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
    if (ch === "*") re += ".*";
    else if (ch === "?") re += ".";
    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
    else if (ch === "{" && close > 0) {
      re +=
        "(?:" +
        glob
          .slice(i + 1, close)
          .split(",")
          .map(globSource)
          .join("|") +
        ")";
    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
    if (close > 0 && (ch === "[" || ch === "{")) i = close;
  }
  return re;
}

/**
 * Whether a file word names a private-key file, or is a glob that can match one: a glob
 * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
 * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
 */
function mayNameKeyFile(word) {
  const p = String(word || "").replace(/\\/g, "/");
  if (PRIVATE_KEY_RE.test(p)) return true;
  if (!/[*?[{]/.test(p)) return false;
  let base = null;
  try {
    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
  } catch {
    base = null;
  }
  if (!base) return false;
  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
}

/** Options that upload the file named by their value (`curl -T`, `wget --post-file`). */
const UPLOAD_OPTIONS = new Set(["-T", "--upload-file", "--post-file", "--body-file"]);

/**
 * The key file one parsed command sends off the machine, else null: an `@file` word of any
 * program (`curl -d @key.pem`, `-F f=@key.pem`), a curl / wget upload option's value, or a
 * local source operand of `scp` / `rsync` whose destination is `host:...`.
 */
function keySentBy(c) {
  const words = c.words;
  for (let i = 1; i < words.length; i++) {
    const at = /(?:^-[A-Za-z]|^|=)@([^;]+)/.exec(words[i]);
    if (at && mayNameKeyFile(at[1])) return at[1];
    const eq = words[i].startsWith("--") ? words[i].indexOf("=") : -1;
    const [name, value] =
      eq > 0 ? [words[i].slice(0, eq), words[i].slice(eq + 1)] : [words[i], words[i + 1]];
    const uploads = (c.program === "curl" || c.program === "wget") && UPLOAD_OPTIONS.has(name);
    if (uploads && mayNameKeyFile(value)) return value;
  }
  if (c.program !== "scp" && c.program !== "rsync") return null;
  const remote = (w) => /^[^/]*:/.test(w);
  const ops = operands(words.slice(1), VALUE_OPTIONS[c.program]);
  if (ops.length < 2 || !remote(ops.at(-1))) return null;
  return ops.slice(0, -1).find((w) => !remote(w) && mayNameKeyFile(w)) || null;
}

/**
 * The key file one parsed `git` or `openssl` command prints, else null: `git show` /
 * `git cat-file` of `rev:path`, `git diff --no-index`, an `openssl` encoder's `-in` file, or
 * a key printer's input unless it prints only the public key or nothing (`-pubout`,
 * `-noout`, `pkcs12 -nokeys`, each without `-text`).
 */
function keyPrintedByTool(c) {
  const words = c.words;
  const g = parseGit(words);
  if (g && (g.sub === "show" || g.sub === "cat-file")) {
    const file = g.args.map((a) => a.slice(a.indexOf(":") + 1 || a.length)).find(mayNameKeyFile);
    return file || null;
  }
  if (g)
    return g.sub === "diff" && g.long.has("--no-index")
      ? g.args.find(mayNameKeyFile) || null
      : null;
  if (c.program !== "openssl") return null;
  const sub = words[1];
  const inAt = words.findIndex((w) => w === "-in" || w.startsWith("-in="));
  const named =
    inAt < 0 ? null : words[inAt].startsWith("-in=") ? words[inAt].slice(4) : words[inAt + 1];
  const input = sub === "storeutl" ? words.at(-1) : named;
  if (!mayNameKeyFile(input)) return null;
  if (OPENSSL_ENCODERS.has(sub)) return input;
  if (!OPENSSL_KEY_PRINTERS.has(sub)) return null;
  const has = (o) => words.includes(o);
  const quiet = has("-pubout") || has("-noout") || (sub === "pkcs12" && has("-nokeys"));
  return quiet && !has("-text") ? null : input;
}

/**
 * The key file one parsed content reader prints, else null: an operand of `cat`, `head`,
 * `grep` and the like (after a grep / sed / awk pattern unless an option supplies it, and
 * skipping option values such as `grep -A 2`), or `dd if=`. An in-place `sed -i` prints
 * nothing.
 */
function keyPrintedByReader(c) {
  const words = c.words;
  if (c.program === "dd") {
    const input = (words.find((w) => w.startsWith("if=")) || "").slice(3);
    return mayNameKeyFile(input) ? input : null;
  }
  if (!CONTENT_READERS.has(c.program)) return null;
  if (c.program === "sed" && words.some((w) => /^-[a-zA-Z]*i|^--in-place/.test(w))) return null;
  const ops = operands(words.slice(1), VALUE_OPTIONS[c.program]);
  const scripted = PATTERN_HEADS.has(c.program) || c.program === "sed" || c.program === "awk";
  const files = scripted && !patternFromOption(words) ? ops.slice(1) : ops;
  return files.find(mayNameKeyFile) || null;
}

/**
 * The private-key file whose content one of the parsed commands exposes, else null:
 * printed (a reader, a `<` input file, `git show`, `dd`, a key-printing `openssl`
 * subcommand) or sent off the machine (`curl -d @key`, `scp key host:`). A key passed to
 * a program that only uses it (`ssh -i`, `curl --cacert`, `openssl x509 -in`), a write
 * destination (`-out`, `-keyout`, `ssh-keygen -f`) and a word that only names it
 * (`git rm`, `git commit -m`, `ls`) does not expose it.
 */
function privateKeyContentRead(cmds) {
  for (const c of cmds) {
    if (mayNameKeyFile(c.stdinFile)) return c.stdinFile;
    const key = keySentBy(c) || keyPrintedByTool(c) || keyPrintedByReader(c);
    if (key) return key;
  }
  return null;
}

/**
 * The tier a trimmed command falls in, first match wins:
 *   `{ tier: "deny", what, fix }` — blocked on every host;
 *   `{ tier: "ask", what }`       — a destructive / privileged command;
 *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
 *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
 *                                   edit evidence of the same command when it has any;
 *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
 *   null                          — nothing to say.
 * An allowed fetch never hides an edit in the same command. `edits` is the evidence from
 * `shellEditTargets`. `host` is the hook's host (`codex` cannot prompt); `ctx` is the call's
 * `{ cwd, root, dirs }` (`hookContext`).
 */
function classifyShell(c, host, ctx) {
  if (!c) return null;
  const st = newEvidence(ctx);
  const cmds = shellCommands(c, st);
  const denied = denyRule(cmds);
  if (denied) return { tier: "deny", ...denied };
  if (host === "codex" && testsJump(cmds)) {
    return {
      tier: "deny",
      what: "bkit tests jump",
      fix: "Every bkit tests jump needs the human's approval and Codex cannot ask. Ask the human to run it in their own terminal.",
    };
  }
  // Codex and OpenCode cannot prompt, so a command that exposes a private key's content
  // (prints it or sends it off the machine) is denied there whatever tier would win; a
  // command that uses, writes or only names a key file keeps the advisory or hold.
  const keyRead = host === "codex" || host === "opencode" ? privateKeyContentRead(cmds) : null;
  if (keyRead) {
    return {
      tier: "deny",
      what: `a command that exposes the content of ${keyRead}, a private-key file`,
      fix: "NEVER read or send private keys through the shell. Ask the user to run the step that needs the key.",
    };
  }
  const what = askRule(cmds);
  if (what) return { tier: "ask", what };
  const secret = shellSecretRead(cmds);
  if (secret) return { tier: "secret", path: secret };
  // A limit hit means the rest of the command went unread: hold it rather than pass it.
  if (st.limit) {
    return {
      tier: "ask",
      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
    };
  }
  if (typeof usesFetch !== "function" || typeof shellEditTargets !== "function") return null;
  const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
  const edits = shellEditTargets(cmds, st);
  const found = hasEditEvidence(edits);
  if (offList) return found ? { tier: "fetch", edits } : { tier: "fetch" };
  return found ? { tier: "edit", edits } : null;
}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

const OC_RETRY_SUFFIX =
  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
const OC_HOLD_MAX = 256;
const ocPendingHolds = new Set();

function holdOnceKey(sessionID, workdir, command) {
  const sid = typeof sessionID === "string" && sessionID ? sessionID : "no-session";
  const dir = typeof workdir === "string" && workdir ? path.resolve(workdir) : process.cwd();
  return JSON.stringify([sid, dir, command]);
}

/**
 * Takes the tool name, its arguments and optional session id; returns the refusal text
 * for a command `classifyShell` blocks or holds once, or null when allowed.
 */
function bkitGuardrails(toolName, args, sessionID) {
  if (!SHELL_TOOLS.has(toolName)) return null;
  const input = args && typeof args === "object" ? args : null;
  if (!input) return null;
  const cmd = shellCommandText(input.command);
  if (typeof cmd !== "string") return null;
  const c = cmd.trim();
  if (!c) return null;
  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
  const ctx = hookContext({ cwd: workdir });
  const v = classifyShell(c, "opencode", ctx);
  if (!v) return null;
  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, { command: c, ctx });
  if (v.tier === "deny") return advice.text;
  if (v.tier !== "ask" && v.tier !== "secret") return null;
  const key = holdOnceKey(sessionID, workdir, c);
  if (ocPendingHolds.delete(key)) return null;
  if (ocPendingHolds.size >= OC_HOLD_MAX) {
    ocPendingHolds.delete(ocPendingHolds.values().next().value);
  }
  ocPendingHolds.add(key);
  return `${advice.text}${OC_RETRY_SUFFIX}`;
}

// bkit:end

// ---------------------------------------------------------------------------
// Driver — the one export shape OpenCode 1.x and 2.0 both load.
//
//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
//     `ctx.tool.hook("execute.before", …)`. The event carries the tool name and arguments
//     as `event.tool` / `event.input`.
//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
//     `"tool.execute.before"` hook, whose arguments are `(input, output)`, tool args on
//     `output.args`.
//
// The file imports NOTHING from `@opencode/plugin`: that package only exists on 2.0, and
// importing it would break the module load on 1.x.
// ---------------------------------------------------------------------------

/** Marks this plugin's own refusal, so fail-open swallows every other error. */
class BkitGuardrailsDeny extends Error {}

function isDenyThrow(err) {
  return err instanceof BkitGuardrailsDeny;
}

/** Throws the refusal for a denied or held command; returns for every other command. */
function refuseDenied(tool, args, sessionID) {
  const reason = bkitGuardrails(tool, args, sessionID);
  if (reason) throw new BkitGuardrailsDeny(reason);
}

/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
async function bkitGuardrailsBeforeV1(hookInput, output) {
  try {
    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

/** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
async function bkitGuardrailsBeforeV2(event) {
  try {
    refuseDenied(event?.tool, event?.input, event?.sessionID);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

const bkitGuardrailsPlugin = {
  id: "bkit-guardrails",
  async setup(ctx) {
    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
  },
  async server() {
    return { "tool.execute.before": bkitGuardrailsBeforeV1 };
  },
};

export default bkitGuardrailsPlugin;
