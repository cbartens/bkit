// bkit-readguard.js — bkit ReadGuard plugin for opencode.
//
// When an agent re-reads a line range of a file it already read in this session, and
// the file has not changed since (same mtime and size), it appends a note to the tool
// result so the next read uses the earlier output instead. Covers the `read` tool and
// plain shell reads (`cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail` with a line
// count) through the terminal tool (`shell` in v2, `bash` before v2).
//
// CONTRACT — do not regress:
//   - ADVISORY ONLY: appends the note to the tool RESULT in the after-execute hook.
//     The before-execute hook can only allow or block, so ReadGuard does not use it;
//     the note arrives with the repeated read, not before it.
//   - FAIL OPEN: every hook swallows its own errors.
//   - PER SESSION: keyed by sessionID. A subagent runs in its own session, so it never
//     inherits its parent's reads.
//   - COMPACTION: 1.x forgets a session's reads on `session.compacted`. 2.0 exposes no
//     event subscription to this plugin, so its log is not cleared on a summary; the
//     note tells the agent to re-read when the earlier output is no longer in context.
//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.
//
// MODES (BKIT_READGUARD env var): unset → advisory [DEFAULT] | "off" → no-op.
//
// The engine inside the managed block is generated at install from bkit's
// `core/hooks/readguard-engine.js`, the same source as the Claude, Cursor, Codex and
// Antigravity hooks. See .bkit/providers.md § ReadGuard.
//
// OWNERSHIP: everything between the markers below is bkit-managed and is
// overwritten on every `bkit install` / `bkit upgrade`. It is a pure advisory
// engine only — no client calls, no stderr write, no throw — so it composes
// with your own checks in the exported plugin that follows the managed block.

// bkit:start

// bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

// opencode tool names, lowercase in opencode's plugin API.
const READ_TOOLS = new Set(["read"]);
const SHELL_TOOLS = new Set(["shell", "bash"]);

// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
// Plain quote-aware tokenization with no host imports or runtime dependencies, plus the
// secret-file classification (`secretFileKind`) that guardrails and ReadGuard share.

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

/** Matching `` ` `` of a backtick substitution starting at `from`, or -1 when unclosed. */
function findBacktickEnd(text, from) {
  for (let j = from + 1; j < text.length; j++) {
    if (text[j] === "\\" && j + 1 < text.length && /[\\$`]/.test(text[j + 1])) j++;
    else if (text[j] === "`") return j;
  }
  return -1;
}

/**
 * The names of the variables `text` expands, in order: `$NAME`, `${NAME}`, `${NAME:-…}` (the
 * names inside the default too) and `${!NAME}`. An escaped `\$` and a `${#NAME}` length
 * expand no value.
 */
function expandedNames(text) {
  const names = [];
  for (const m of String(text).matchAll(/\\[\s\S]|\$\{!?([A-Za-z_]\w*)|\$([A-Za-z_]\w*)/g)) {
    const name = m[1] || m[2];
    if (name) names.push(name);
  }
  return names;
}

/**
 * Parse `text` into command items: `{ kind: "cmd", words, dyn, vars, redirects, fdRedirects,
 * heredoc, stdinFile, hereString, piped, procSubs, redirected, unterminated, term }` plus
 * `open` / `close` scope markers around subshells and substitutions. Quotes, escapes, comments,
 * heredoc bodies and substitutions are honoured. `vars` holds the names of the variables whose
 * values the command's words, here-string and unquoted heredoc body expand; a single-quoted or
 * escaped `$NAME` and a redirect target expand none into it. `redirected` is true when the command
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
      vars: new Set(),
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
    return { t: "", started: false, dyn: false, quoted: false, digits: true, vars: [] };
  }
  function pushWord() {
    if (!cur.started) return;
    const word = cur;
    cur = newLexWord();
    if (word.dyn) cmd.dyn.add(word.t);
    if (!pending || pending.op === "<<<") for (const name of word.vars) cmd.vars.add(name);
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
  function expansion(i) {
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
      // Closes at the matching `}`; each `$(...)` and backtick body inside runs as a command.
      let end = -1;
      let braces = 1;
      for (let j = i + 2; j < text.length; j++) {
        const c = text[j];
        if (c === "\\") j++;
        else if (c === "$" && text[j + 1] === "(" && text[j + 2] !== "(") {
          const close = matchParen(text, j + 2);
          subshell(text.slice(j + 2, close));
          j = close;
        } else if (c === "`") {
          const close = findBacktickEnd(text, j);
          if (close < 0) break;
          subshell(text.slice(j + 1, close));
          j = close;
        } else if (c === "$" && text[j + 1] === "{") {
          braces++;
          j++;
        } else if (c === "}" && --braces === 0) {
          end = j;
          break;
        }
      }
      cur.dyn = true;
      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
      cur.vars.push(...expandedNames(text.slice(i, end < 0 ? text.length : end + 1)));
      cur.started = true;
      cur.digits = false;
      return end < 0 ? text.length : end;
    }
    if (next === "$") {
      // `$$` is the process id: consume both so the second `$` cannot open `$'...'`.
      cur.dyn = true;
      add("$");
      add("$");
      return i + 1;
    }
    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
    const name = /^[A-Za-z_]\w*/.exec(text.slice(i + 1, i + 257));
    if (name) cur.vars.push(name[0]);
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
      } else if (c === "$") j = expansion(j);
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
      if (!h.quoted) for (const name of expandedNames(h.cmd.heredoc.body)) h.cmd.vars.add(name);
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
        let end = i + 2;
        while (end < text.length && text[end] !== "'") end += text[end] === "\\" ? 2 : 1;
        if (end >= text.length) cmd.unterminated = true;
        cur.t += text.slice(i + 2, Math.min(end, text.length));
        cur.started = true;
        cur.quoted = true;
        cur.digits = false;
        i = Math.min(end, text.length);
      } else if (text[i + 1] === '"') {
        i = readDoubleQuote(i + 1);
      } else {
        i = expansion(i);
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

/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;

/**
 * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
 * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
 */
function secretFileKind(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  if (!p) return null;
  if (mayNameKeyFile(p)) return "key";
  const base = (p.split("/").pop() || p).toLowerCase();
  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
  return null;
}

/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
);
const PLAIN_NAME_SAMPLES = ["k", "k.txt"];

/** Precomputed lowercase-character position bitmasks for a glob sample (`sample.length <= 30`). */
function buildCharMasks(sample) {
  const masks = Object.create(null);
  for (let k = 0; k < sample.length; k++) {
    const lo = sample[k].toLowerCase();
    masks[lo] = (masks[lo] || 0) | (1 << k);
  }
  return masks;
}

const KEY_NAME_SAMPLE_DATA = KEY_NAME_SAMPLES.map((s) => [s, buildCharMasks(s)]);
const PLAIN_NAME_SAMPLE_DATA = PLAIN_NAME_SAMPLES.map((s) => [s, buildCharMasks(s)]);

/** Whether a character matches the inside of a `[...]` glob class (case-insensitive). */
function charInGlobClass(raw, ch) {
  const negated = raw.startsWith("!") || raw.startsWith("^");
  const body = negated ? raw.slice(1) : raw;
  const cLo = ch.toLowerCase().charCodeAt(0);
  const cHi = ch.toUpperCase().charCodeAt(0);
  let hasValid = false;
  let matched = false;
  for (let i = 0; i < body.length; i++) {
    if (i + 2 < body.length && body[i + 1] === "-") {
      const lo = body.charCodeAt(i);
      const hi = body.charCodeAt(i + 2);
      if (lo <= hi) {
        hasValid = true;
        if ((cLo >= lo && cLo <= hi) || (cHi >= lo && cHi <= hi)) matched = true;
      }
      i += 2;
    } else {
      hasValid = true;
      if (cLo === body[i].toLowerCase().charCodeAt(0)) matched = true;
    }
  }
  if (!hasValid) return negated;
  return negated ? !matched : matched;
}

/**
 * Advances NFA position-bitmask states across `glob[start..end)` against `sample`
 * (case-insensitive, `sample.length <= 30`) in O((end - start) * sample.length) time with
 * no backtracking, RegExp compilation, or per-step allocations.
 */
function advanceGlob(glob, start, end, sample, charMasks, states, noBrace = false) {
  const n = sample.length;
  const fullMask = (1 << (n + 1)) - 1;
  let cur = states;
  let noBracket = false;

  for (let i = start; i < end; i++) {
    if (cur === 0) return 0;

    const ch = glob[i];
    if (ch === "*") {
      while (i + 1 < end && glob[i + 1] === "*") i++;
      const lsb = cur & -cur;
      cur = fullMask & ~(lsb - 1);
      continue;
    }

    if (ch === "?") {
      cur = (cur << 1) & fullMask;
      continue;
    }

    if (ch === "[" && !noBracket) {
      let close = -1;
      const scanStart = i + 1 < end && (glob[i + 1] === "!" || glob[i + 1] === "^") ? i + 3 : i + 2;
      for (let j = scanStart; j < end; j++) {
        if (glob[j] === "]") {
          close = j;
          break;
        }
      }
      if (close === -1) {
        noBracket = true;
      } else {
        const raw = glob.slice(i + 1, close);
        if (raw !== "!" && raw !== "^") {
          let next = 0;
          for (let k = 0; k < n; k++) {
            if (cur & (1 << k) && charInGlobClass(raw, sample[k])) next |= 1 << (k + 1);
          }
          cur = next;
          i = close;
          continue;
        }
      }
    }

    if (ch === "{" && !noBrace) {
      let close = -1;
      for (let j = i + 1; j < end; j++) {
        if (glob[j] === "}") {
          close = j;
          break;
        }
      }
      if (close === -1) {
        noBrace = true;
      } else {
        let merged = 0;
        let altStart = i + 1;
        for (let j = i + 1; j <= close; j++) {
          if (j === close || glob[j] === ",") {
            merged |= advanceGlob(glob, altStart, j, sample, charMasks, cur, true);
            altStart = j + 1;
          }
        }
        cur = merged;
        i = close;
        continue;
      }
    }

    const mask = charMasks[ch.toLowerCase()];
    cur = mask ? (cur & mask) << 1 : 0;
  }

  return cur;
}

/** Whether `glob` matches the whole `sample` string (case-insensitive) in linear time. */
function globMatches(glob, sample, charMasks = buildCharMasks(sample)) {
  const final = advanceGlob(glob, 0, glob.length, sample, charMasks, 1);
  return (final & (1 << sample.length)) !== 0;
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
  const base = p.split("/").pop() || "";
  if (!KEY_NAME_SAMPLE_DATA.some(([n, masks]) => globMatches(base, n, masks))) return false;
  return (
    /(?:^|\/)\.ssh\//i.test(p) ||
    !PLAIN_NAME_SAMPLE_DATA.some(([n, masks]) => globMatches(base, n, masks))
  );
}

// --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.

// Read tools stop here when the call gives no limit (Claude Code, opencode).
const READ_TOOL_DEFAULT_LIMIT = 2000;
// Larger files are not line-counted: a whole-file read of one stays open-ended and a
// `tail` of one is not tracked.
const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
// Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
const OPEN_END = Number.MAX_SAFE_INTEGER;

/** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
function lineCountArg(args) {
  const rest = [];
  let count = { n: 10, fromStart: false };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    let v = null;
    if (a === "-n" || a === "--lines") v = args[++i];
    else if (/^-n.+/.test(a)) v = a.slice(2);
    else if (/^--lines=/.test(a)) v = a.slice("--lines=".length);
    else if (/^-\d+$/.test(a)) v = a.slice(1);
    else if (a.startsWith("-")) return null;
    else {
      rest.push(a);
      continue;
    }
    const m = /^(\+)?(\d+)$/.exec(v ?? "");
    if (!m) return null;
    count = { n: Number(m[2]), fromStart: Boolean(m[1]) };
  }
  return { count, files: rest };
}

/**
 * File reads a shell command performs, as `[{ file, start, end }]` or
 * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
 * line count. Anything else (pipes, multi-command lists, a trailing `;` / `&` / `|` /
 * `&&` / `||`, subshells, any redirect, heredocs, an unclosed quote, dynamic words, other
 * programs, other flags) → [].
 */
function shellReadTargets(cmd, cwd) {
  const items = lexShell(String(cmd));
  if (items.length !== 1 || items[0].kind !== "cmd") return [];
  const item = items[0];
  if (
    item.piped ||
    item.term !== "" ||
    item.redirected ||
    item.unterminated ||
    item.procSubs.length > 0 ||
    item.dyn.size > 0
  ) {
    return [];
  }
  const words = item.words;
  if (words.length < 2) return [];
  const prog = words[0].replace(/^.*\//, "");
  const args = words.slice(1);
  const at = (f) => path.resolve(cwd, f);

  if (prog === "cat") {
    const files = args.filter((a) => !a.startsWith("-"));
    return files.map((f) => ({ file: at(f), start: 1, end: OPEN_END }));
  }
  if (prog === "sed") {
    if (args[0] !== "-n" || args.length < 3) return [];
    const m = /^(\d+)(?:,(\d+|\$))?p$/.exec(args[1]);
    if (!m || args.slice(2).some((a) => a.startsWith("-"))) return [];
    const start = Number(m[1]);
    const end = m[2] === undefined ? start : m[2] === "$" ? OPEN_END : Number(m[2]);
    return args.slice(2).map((f) => ({ file: at(f), start, end }));
  }
  if (prog === "head" || prog === "tail") {
    const parsed = lineCountArg(args);
    if (!parsed) return [];
    const { count, files } = parsed;
    if (prog === "head") return files.map((f) => ({ file: at(f), start: 1, end: count.n }));
    if (count.fromStart) return files.map((f) => ({ file: at(f), start: count.n, end: OPEN_END }));
    return files.map((f) => ({ file: at(f), tail: count.n }));
  }
  return [];
}

/** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
function toolReadTarget(
  file,
  cwd,
  start,
  limit,
  end,
  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
  maxLimit = undefined,
) {
  if (typeof file !== "string" || !file) return [];
  const s = Number.isInteger(start) && start > 0 ? start : 1;
  const rawEnd =
    Number.isInteger(end) && end >= s
      ? end
      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
  const e =
    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
  return [{ file: path.resolve(cwd, file), start: s, end: e }];
}

function countLines(file) {
  const text = fs.readFileSync(file, "utf-8");
  if (text.length === 0) return 0;
  let n = 0;
  for (let i = text.indexOf("\n"); i >= 0; i = text.indexOf("\n", i + 1)) n++;
  return text.endsWith("\n") ? n : n + 1;
}

/** `[start, end]` clipped to the file's line count, or null when not trackable. */
function resolveRange(target, lines) {
  if (target.tail !== undefined) {
    if (lines === null) return null;
    return [Math.max(1, lines - target.tail + 1), Math.max(1, lines)];
  }
  const end = lines === null ? target.end : Math.min(target.end, Math.max(1, lines));
  return target.start > end ? null : [target.start, end];
}

function mergeRanges(ranges) {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const r of sorted) {
    const last = out[out.length - 1];
    if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
    else out.push([r[0], r[1]]);
  }
  return out;
}

function isCovered(ranges, [start, end]) {
  return mergeRanges(ranges).some(([s, e]) => s <= start && end <= e);
}

// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
function readStateDir() {
  return path.join(
    os.tmpdir(),
    typeof process.getuid === "function" ? `bkit-readguard-${process.getuid()}` : "bkit-readguard",
  );
}

// Read logs this process could not write, standing in for them for the process's life.
const readLogsInProcess = new Map();

function safeKey(value, fallback) {
  const s = typeof value === "string" ? value.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
  return s || fallback;
}

// One log per (session, agent). A subagent that shares its parent's session id still
// gets its own log when the host passes an agent id.
function readLogFile(sessionId, agentId) {
  return path.join(
    readStateDir(),
    `${safeKey(sessionId, "no-session")}.${safeKey(agentId, "main")}.json`,
  );
}

// Absent log is the normal first-read case (guarded, no throw); a corrupt one throws
// to the host's top-level fail-open boundary and that one call no-ops.
function loadReadLog(file) {
  if (readLogsInProcess.has(file)) return readLogsInProcess.get(file);
  if (!fs.existsSync(file)) return { files: {} };
  const parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
  return parsed && typeof parsed.files === "object" && parsed.files ? parsed : { files: {} };
}

// Opportunistic TTL: drops logs older than 24h.
function gcOldReadLogs() {
  const dir = readStateDir();
  if (!fs.existsSync(dir)) return;
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  for (const name of fs.readdirSync(dir)) {
    const f = path.join(dir, name);
    const stat = fs.statSync(f, { throwIfNoEntry: false });
    if (stat && stat.mtimeMs < cutoff) fs.rmSync(f, { force: true });
  }
}

/**
 * Forgets every read of a session, all its agents included. Hosts call it when the
 * conversation is summarised: earlier read output is no longer in context.
 */
function resetReadLog(sessionId) {
  const prefix = `${safeKey(sessionId, "no-session")}.`;
  for (const file of readLogsInProcess.keys()) {
    if (path.basename(file).startsWith(prefix)) readLogsInProcess.delete(file);
  }
  const dir = readStateDir();
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith(prefix)) fs.rmSync(path.join(dir, name), { force: true });
  }
}

function displayPath(file, cwd) {
  const rel = path.relative(cwd, file);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel) ? rel : file;
}

function repeatReadMessage(repeats, cwd) {
  const lines = repeats.map(
    ({ file, range }) =>
      `- \`${displayPath(file, cwd)}\` lines ${range[0]}-${range[1] === OPEN_END ? "end" : range[1]}`,
  );
  return (
    `[bkit ReadGuard] Repeat read in this conversation. These lines are unchanged since your last read:\n` +
    `${lines.join("\n")}\n` +
    `Use the earlier output instead of reading these lines again.\n` +
    `If that output is no longer in your context (summarised, or read by another agent), re-read the lines.\n` +
    `Advisory: proceed once satisfied.`
  );
}

/**
 * The advisory for reading `targets` again, or null when ReadGuard is off, nothing is
 * trackable, any target is an env or private-key file, or no target repeats an earlier
 * read of the same unchanged file by the same (session, agent). Skips the entire call
 * without recording any target when any target is an env or private-key file: guardrails
 * refuses the whole command, so a refused read must not count as read. Fail-open: a log
 * write error still returns the note and the process keeps the log, so a long-lived host
 * (opencode) still sees its repeats.
 */
function repeatReadAdvice(targets, sessionId, agentId, cwd) {
  if (process.env.BKIT_READGUARD === "off") return null;
  if (!Array.isArray(targets) || targets.length === 0) return null;

  for (const target of targets) {
    const secret = secretFileKind(target.file);
    if (secret === "env" || secret === "key") return null;
  }

  const logFile = readLogFile(sessionId, agentId);
  const log = loadReadLog(logFile);
  const repeats = [];
  let changed = false;

  for (const target of targets) {
    const stat = fs.statSync(target.file, { throwIfNoEntry: false });
    if (!stat || !stat.isFile()) continue;
    const lines = stat.size <= LINE_COUNT_MAX_BYTES ? countLines(target.file) : null;
    const range = resolveRange(target, lines);
    if (!range) continue;

    const prev = log.files[target.file];
    const fresh = Boolean(prev) && prev.mtimeMs === stat.mtimeMs && prev.size === stat.size;
    if (fresh && isCovered(prev.ranges, range)) repeats.push({ file: target.file, range });
    log.files[target.file] = {
      mtimeMs: stat.mtimeMs,
      size: stat.size,
      ranges: mergeRanges([...(fresh ? prev.ranges : []), range]),
    };
    changed = true;
  }

  try {
    if (changed) {
      fs.mkdirSync(readStateDir(), { recursive: true });
      fs.writeFileSync(logFile, JSON.stringify(log), "utf-8");
      readLogsInProcess.delete(logFile);
    }
    gcOldReadLogs();
  } catch {
    readLogsInProcess.set(logFile, log);
  }

  return repeats.length > 0 ? repeatReadMessage(repeats, cwd) : null;
}

// Pure: takes the tool name, its arguments and the session id; returns the note to
// append or null. `read` takes `path` (2.0) or `filePath` (1.x); 1-based `offset` plus
// `limit`, the whole file when neither is given. The terminal tool takes `command` and
// an optional `workdir`.
function bkitReadguard(tool, args, sessionID) {
  const input = args && typeof args === "object" ? args : {};
  const cwd = typeof input.workdir === "string" ? input.workdir : process.cwd();
  let targets = [];
  if (READ_TOOLS.has(tool)) {
    const paged = input.offset !== undefined || input.limit !== undefined;
    targets = toolReadTarget(
      input.path ?? input.filePath,
      cwd,
      input.offset,
      input.limit,
      paged ? undefined : OPEN_END,
    );
  } else if (SHELL_TOOLS.has(tool)) {
    targets = shellReadTargets(typeof input.command === "string" ? input.command : "", cwd);
  }
  return repeatReadAdvice(targets, sessionID, undefined, cwd);
}

// bkit:end

// ---------------------------------------------------------------------------
// Driver — the one export shape OpenCode 1.x and 2.0 both load (same as
// `bkit-gateguard.js`): 2.0 calls `setup(ctx)` and registers `execute.after`; 1.18.29+
// calls `server()` and uses `"tool.execute.after"` plus the `event` hook.
// ---------------------------------------------------------------------------

/** OpenCode 1.x after hook: append the note to `output.output`, the result text. */
async function bkitReadGuardAfterV1(hookInput, output) {
  try {
    const { tool, sessionID, args } = hookInput ?? {};
    if (!output || typeof output !== "object") return;
    const context = bkitReadguard(tool, args ?? output.args, sessionID);
    if (!context) return;
    const existing = typeof output.output === "string" ? output.output : "";
    output.output = existing.length > 0 ? `${existing}\n\n${context}` : context;
  } catch {
    // fail-open: never let an advisory error reach the host
  }
}

/** OpenCode 1.x event hook: forget a session's reads once it is compacted. */
async function bkitReadGuardEventV1({ event } = {}) {
  try {
    if (event?.type === "session.compacted") resetReadLog(event.properties?.sessionID);
  } catch {
    // fail-open: never let an advisory error reach the host
  }
}

/** OpenCode 2.0 after hook: append the note to `event.result.content`. */
async function bkitReadGuardAfterV2(event) {
  try {
    if (event?.status !== "completed" || !event.result) return;
    const context = bkitReadguard(event.tool, event.input, event.sessionID);
    if (!context) return;
    const content = Array.isArray(event.result.content) ? event.result.content : [];
    event.result.content = [...content, { type: "text", text: context }];
  } catch {
    // fail-open: never let an advisory error reach the host
  }
}

const bkitReadGuardPlugin = {
  id: "bkit-readguard",
  async setup(ctx) {
    await ctx.tool.hook("execute.after", bkitReadGuardAfterV2);
  },
  async server() {
    return {
      "tool.execute.after": bkitReadGuardAfterV1,
      event: bkitReadGuardEventV1,
    };
  },
};

export default bkitReadGuardPlugin;
