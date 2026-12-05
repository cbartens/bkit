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
  truncate: ["sr", ["--size", "--reference"]],
  shred: ["ns", ["--iterations", "--size", "--random-source"]],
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

/**
 * What `abs` is: `"folder"`, `"file"`, `"missing"`, or null when the guard cannot tell (a
 * folder on the way cannot be searched, or a loader gives the parts no file system, as the
 * install-time permission check in `.bkit/core/engine/install/shell-permissions.ts` does).
 * Never throws: it only asks `fs.existsSync`, which answers false where a look would fail.
 */
function pathKind(abs) {
  if (typeof fs === "undefined") return null;
  if (fs.existsSync(abs + path.sep)) return "folder";
  if (fs.existsSync(abs)) return "file";
  let dir = path.dirname(abs);
  while (!fs.existsSync(dir) && path.dirname(dir) !== dir) dir = path.dirname(dir);
  // the nearest folder that exists can be searched, so the path is missing
  return fs.existsSync(`${dir}${path.sep}.`) ? "missing" : null;
}

/** The nearest folder at or above `dir` that exists (or cannot be looked at). */
function nearestFolder(dir) {
  let near = dir;
  while (pathKind(near) === "missing" && path.dirname(near) !== near) near = path.dirname(near);
  return near;
}

/** `dir` with its symlinks resolved; a folder that cannot be resolved keeps its spelling. */
function realFolder(dir) {
  if (typeof fs === "undefined") return dir;
  try {
    return fs.realpathSync(dir);
  } catch {
    // the folder went away or cannot be read since it was found
    return dir;
  }
}

/** `abs` with the symlinks of its nearest existing folder resolved, so two spellings of one path compare equal. */
function realPathOf(abs) {
  const rest = [];
  let dir = abs;
  while (pathKind(dir) === "missing") {
    const up = path.dirname(dir);
    if (up === dir) return abs;
    rest.unshift(path.basename(dir));
    dir = up;
  }
  return path.join(realFolder(dir), ...rest);
}

/**
 * The top folder of the checkout the guard found (`ctx.guard`), spelled the way the cwd is when
 * the cwd lies inside it (git names it with symlinks resolved) and a folder above the cwd's
 * spelling is that top, else as git names it; null without a checkout.
 */
function checkoutTop(ctx) {
  const top = ctx && ctx.guard && ctx.guard.commonDir ? ctx.guard.root : null;
  if (!top) return null;
  const cwd = path.resolve((ctx && ctx.cwd) || process.cwd());
  const up = path.relative(realPathOf(cwd), top);
  if (!/^(?:\.\.(?:[\\/]\.\.)*)?$/.test(up)) return path.resolve(top);
  // a symlink to a subfolder (`x/link` -> `top/src`) has no spelling of the top above it
  const spelled = path.resolve(cwd, up);
  return realPathOf(spelled) === realPathOf(path.resolve(top)) ? spelled : path.resolve(top);
}

/** The edit-evidence root for a checkout top `top`: the top, else the workspace root, else the cwd. */
function rootFor(ctx, top) {
  return top || path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
}

/** The folder edit-evidence targets are relative to (`rootFor` the call's `checkoutTop`). */
function evidenceRoot(ctx) {
  return rootFor(ctx, checkoutTop(ctx));
}

/** Edit-evidence state for a call's `ctx`, with `root` from `evidenceRoot` and `top` from `checkoutTop`. */
function newEvidence(ctx) {
  const cwd = path.resolve((ctx && ctx.cwd) || process.cwd());
  const top = checkoutTop(ctx);
  return {
    root: rootFor(ctx, top),
    top,
    baseCwd: cwd,
    targets: [],
    written: [],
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

/** Programs that set shell variables from their `NAME=value` operands. */
const ASSIGNING_HEADS = new Set(["export", "declare", "typeset", "readonly", "local"]);
/** An assignment of the variables that move every later git command to another repository. */
const GIT_PLACE_ASSIGN = /^GIT_(?:DIR|WORK_TREE)=/;

/** The programs that move the shell to another directory. */
const DIR_MOVERS = new Set(["cd", "pushd", "popd"]);
/** A directory operand the guard cannot resolve: a variable, a substitution, `~` or a glob. */
const UNRESOLVED_DIR = /[$`~*?\u0000]/;
/** The most places one command keeps track of; past it the place counts as unresolved. */
const PLACE_LIMIT = 8;
/** The name a place uses for the fresh empty folder a `mktemp -d` made in the temp folder. */
const FRESH_FOLDER = "\u0000mktemp";

/**
 * `c` when it is the only command of the substitution a placeholder in `next` holds (`c` runs
 * one scope deeper, just before `next`, and `before` is not in its scope), else null.
 */
function soleSubstitution(c, next, before) {
  if (!c || !next) return null;
  const inner = next.scope.length + 1 === c.scope.length;
  const same = (a) => a && a.scope.length === c.scope.length && a.scope.at(-1) === c.scope.at(-1);
  return inner && next.scope.every((id, k) => c.scope[k] === id) && !same(before) ? c : null;
}

/**
 * Whether `c` is a `mktemp -d` that makes a new folder in the temp folder (`$TMPDIR`, else
 * `/tmp`): options `-d`, `-q` and a `-t` prefix without a slash only, and literal assignments
 * as its only prefix.
 */
function makesFreshFolder(c) {
  if (!c || c.program !== "mktemp" || c.dyn.length > 0) return false;
  if (!c.prefix.every((w) => /^[A-Za-z_]\w*=/.test(w))) return false;
  const args = c.words.slice(1).join(" ");
  const opts = /^(?:(?:-[dq]+|--directory|--quiet)\s*)*(?:-[dq]*t[dq]*\s+[^/\s]+\s*)?$/;
  return opts.test(args) && /(?:^|\s)(?:-[a-z]*d|--directory)/.test(args);
}

/**
 * The temp folder `mktemp` makes folders in, for a `TMPDIR` the command set (`tmpdir`: a
 * literal value, null when it set one the guard cannot read, `undefined` when it set none):
 * null when that value is unknown or not an absolute path.
 */
function tempFolder(tmpdir) {
  if (tmpdir === null) return null;
  const dir = tmpdir === undefined ? process.env.TMPDIR : tmpdir;
  if (!dir) return "/tmp";
  return path.isAbsolute(dir) ? path.resolve(dir) : null;
}

/**
 * The `TMPDIR` value an assignment word `w` of `c` sets: the literal value, else null (a
 * variable, a substitution or an append).
 */
function tmpdirValue(w, c) {
  const value = w.slice(w.indexOf("=") + 1);
  if (!w.startsWith("TMPDIR=") || c.dyn.includes(w)) return null;
  return UNRESOLVED_DIR.test(value) ? null : value;
}

/**
 * The fresh folder (`FRESH_FOLDER` in the temp folder) a `mktemp -d` command `c` makes, with
 * `tmpdir` the `TMPDIR` the command set before it (`tempFolder`) and any `TMPDIR` on `c`'s
 * own prefix; null when `c` is not one or its temp folder is unknown.
 */
function freshFolder(c, tmpdir) {
  if (!makesFreshFolder(c)) return null;
  let dir = tmpdir;
  for (const w of c.prefix) if (/^TMPDIR\+?=/.test(w)) dir = tmpdirValue(w, c);
  const top = tempFolder(dir);
  return top && path.join(top, FRESH_FOLDER);
}

/**
 * The directories `dirs` (resolved in order against the call's directory) become after `c`
 * (the `i`th of `cmds`) moves to `arg`, or null when the guard cannot resolve them, as
 * `{ dirs, missing, near }`. `cd "$(git rev-parse --show-toplevel)"` from the call's own
 * directory is `where.top`; `cd "$(mktemp -d)"` (`freshFolder`, with the `TMPDIR` the command
 * set, `state.tmpdir`), or a `cd "$T"` while `T` holds one (`state.fresh`, `[name, folder]`
 * pairs), is that fresh folder; `~` and `~/x` are in `$HOME`. An absolute target starts the
 * directories again. `missing` is true when the target does not exist now and no earlier
 * literal `mkdir` (`state.made`) makes it; `near` is then its nearest existing parent folder,
 * as a one-entry `dirs`.
 */
function movedTo(dirs, arg, c, i, cmds, where, state = {}) {
  const { fresh = [], made = new Map(), tmpdir } = state;
  let out = null;
  const sub = /^\u0000((?:\/[^\u0000]*)?)$/.exec(arg || "");
  const inner = sub && soleSubstitution(cmds[i - 1], c, cmds[i - 2]);
  const home = process.env.HOME;
  const named = /^\$(?:([A-Za-z_]\w*)|\{([A-Za-z_]\w*)\})((?:\/.*)?)$/.exec(arg || "");
  const held = named && fresh.find(([n]) => n === (named[1] || named[2]));
  if (
    inner &&
    inner.prefix.length === 0 &&
    inner.words.join(" ") === "git rev-parse --show-toplevel"
  ) {
    out = dirs && dirs.length === 0 && where.top ? [where.top + sub[1]] : null;
  } else if (inner && makesFreshFolder(inner)) {
    const folder = freshFolder(inner, tmpdir);
    out = folder && !UNRESOLVED_DIR.test(sub[1]) ? [folder + sub[1]] : null;
  } else if (held) {
    out = held[1] && !UNRESOLVED_DIR.test(named[3]) ? [held[1] + named[3]] : null;
  } else if (
    (arg === "~" || /^~\//.test(arg || "")) &&
    c.dyn.includes(arg) &&
    home &&
    path.isAbsolute(home) &&
    !UNRESOLVED_DIR.test(arg.slice(1))
  ) {
    out = [path.join(home, arg.slice(1))];
  } else if (arg === undefined || arg === "-" || /^[+-]\d+$/.test(arg)) out = null;
  else if (c.dyn.includes(arg) || UNRESOLVED_DIR.test(arg)) out = null;
  else if (path.isAbsolute(arg)) out = [arg];
  else if (dirs !== null) out = [...dirs, arg];
  if (out === null || !where.cwd) return { dirs: out, missing: false, near: null };
  const into = path.resolve(where.cwd, ...out);
  if (into.includes(FRESH_FOLDER) || made.has(into) || pathKind(into) !== "missing") {
    return { dirs: out, missing: false, near: null };
  }
  return { dirs: out, missing: true, near: [nearestFolder(into)] };
}

/** Programs that create nothing a later `cd` could move into. */
const MAKES_NO_DIR = new Set([
  "",
  "cd",
  "pushd",
  "popd",
  "true",
  "false",
  "test",
  "[",
  ":",
  "echo",
]);

/** How the command of a `find -exec` runs (`shellCommands`): once per file, in its own process. */
const FIND_EXEC_RUNS = { sure: false, link: "|", inShell: false };

/** Programs that set or clear a shell variable named by an operand. */
const VARIABLE_SETTERS = new Set([...ASSIGNING_HEADS, "unset", "read", "for", "select"]);

/** `options` without repeats, or `[null]` when more than `PLACE_LIMIT` remain. */
function placeOptions(options) {
  const seen = new Set();
  const out = options.filter((o) => {
    const key = JSON.stringify(o);
    return !seen.has(key) && seen.add(key);
  });
  return out.length > PLACE_LIMIT ? [null] : out;
}

/**
 * The absolute folders a `mkdir` command `c` makes, run from each of `options` (resolved
 * against `cwd`), with the missing parents `-p` makes; null when an operand or a place cannot
 * be resolved.
 */
function madeFolders(c, options, cwd, made) {
  const args = c.words.slice(1);
  const ops = operands(args, ["m", ["--mode"]]);
  if (
    !cwd ||
    options.includes(null) ||
    ops.some((o) => c.dyn.includes(o) || UNRESOLVED_DIR.test(o))
  ) {
    return null;
  }
  const parents = args.some((a) => a === "--parents" || /^-[a-zA-Z]*p/.test(a));
  const out = [];
  for (const dirs of options) {
    for (const op of ops) {
      const dir = path.resolve(cwd, ...dirs, op);
      const up = path.dirname(dir);
      if (!parents && pathKind(up) === "missing" && !made.has(up) && !out.includes(up)) continue;
      for (let d = dir; d !== path.dirname(d) && parents; d = path.dirname(d)) out.push(d);
      out.push(dir);
    }
  }
  return out;
}

/**
 * Where each of `cmds` (from `shellCommands`) runs, in order, as `{ options, gitEnv, made }`;
 * `made(p)` says whether a literal `mkdir` before it makes the absolute folder `p`. Each
 * option is the directories the literal `cd`, `pushd` and `popd` moves before it went to,
 * resolved in order against the call's directory `where.cwd` (empty when none ran), or null
 * when one of them cannot be resolved (a variable, a bare `cd`, `popd` with operands); a later
 * absolute `cd` resolves again. `cd -` goes back to the place before the last move, and a bare
 * `popd` to the place before the `pushd` it matches; with no earlier move in the command, or
 * after a move or `pushd` that may not have taken effect, that place is unresolved. A
 * `TMPDIR` a bare assignment or `ASSIGNING_HEADS` sets decides where a later `mktemp -d`
 * makes its folder (`freshFolder`). A command linked by `&&` (or a `then` / `do` body) runs only
 * where the command before it succeeded, so after a move it runs only at the target. Any other
 * command after a move that may not take effect sees the place before the move as an option
 * beside its target: a move that is not `sure` (after `&&` or `||`, conditional, in a loop,
 * branch, function body, pipeline or background job) or has more than one operand. `pushd -n`
 * does not move. A target that does not exist fails the move, so the place stays, with the
 * target's nearest existing parent folder as a second option; a target an earlier literal
 * `mkdir` makes resolves, and when another earlier command could have created it
 * (`MAKES_NO_DIR`), the move is unresolved. `gitEnv` is true once a bare assignment or an
 * `export` set `GIT_DIR` or `GIT_WORK_TREE`. A move and an assignment hold within their own
 * subshell scope.
 */
function commandPlaces(cmds, where = {}) {
  const places = new Map();
  // each folder a literal `mkdir` makes, with the index of the first command that makes it
  const made = new Map();
  let others = false;
  const unchained = { chain: null, chainPrev: null, chainStack: null };
  return cmds.map((c, i) => {
    let at = { options: [[]], gitEnv: false, prev: null, stack: [], fresh: [], ...unchained };
    for (const id of c.scope) {
      if (places.has(id)) at = places.get(id);
      else places.set(id, (at = { ...at, ...unchained }));
    }
    const own = c.scope[c.scope.length - 1];
    const chained = c.link === "&&" && at.chain;
    const base = chained ? at.chain : at.options;
    const prevSet = chained ? at.chainPrev : at.prev;
    const stackSet = chained ? at.chainStack : at.stack;
    let next = { ...at, ...(c.link === "&&" ? {} : unchained) };
    const args = c.words.slice(1);
    const ops = operands(args);
    if (DIR_MOVERS.has(c.program) && !(c.program === "pushd" && args.includes("-n"))) {
      const back = c.program === "cd" && ops.length === 1 && ops[0] === "-";
      const pop = c.program === "popd" && args.length === 0;
      const results = base.map((dirs) => {
        if (back) return { dirs: null, options: prevSet || [null], missing: false };
        if (pop) {
          const top = stackSet && stackSet.length > 0 ? stackSet.at(-1) : [null];
          return { dirs: null, options: top, missing: false };
        }
        const arg = c.program === "popd" ? undefined : ops[0];
        const m = movedTo(dirs, arg, c, i, cmds, where, {
          fresh: at.fresh,
          made,
          tmpdir: at.tmpdir,
        });
        if (!m.missing) return { ...m, options: [m.dirs] };
        return { ...m, options: others ? [null] : [dirs, m.near] };
      });
      const moved = placeOptions(results.flatMap((r) => r.options));
      const one = ops.length <= 1;
      const landed = one && results.every((r) => !r.missing) && !moved.includes(null);
      const took = c.sure && landed;
      const chainTook = c.inShell && c.link !== "||" && one;
      const pushed = (stack) => (c.program === "pushd" && stack ? [...stack, base] : stack);
      const popped = (stack) => (stack && stack.length > 0 ? stack.slice(0, -1) : null);
      const stackAfter = (stack, sure) => {
        if (c.program === "cd") return stack;
        if (!sure || (c.program === "popd" && !pop)) return null;
        return pop ? popped(stack) : pushed(stack);
      };
      next = {
        ...next,
        options: c.sure && one ? moved : placeOptions([...at.options, ...moved]),
        chain: chainTook ? moved : placeOptions([...base, ...moved]),
        prev: took ? base : placeOptions([...base, ...(at.prev || [null])]),
        chainPrev: chainTook ? base : placeOptions([...base, ...(prevSet || [null])]),
        stack: stackAfter(at.stack, took),
        chainStack: stackAfter(stackSet, chainTook && !moved.includes(null)),
      };
    } else if (c.program === "pushd") {
      next = { ...next, stack: null, chainStack: null };
    } else if (c.program === "mkdir") {
      const dirs = madeFolders(c, base, where.cwd, made);
      if (dirs) {
        for (const d of dirs) if (!made.has(d)) made.set(d, i);
      } else others = true;
    } else if (!MAKES_NO_DIR.has(c.program)) others = true;
    if (c.program === "") {
      for (const w of c.prefix) {
        const name = (/^([A-Za-z_]\w*)\+?=/.exec(w) || [])[1];
        if (!name) continue;
        if (name === "TMPDIR") next = { ...next, tmpdir: tmpdirValue(w, c) };
        const subs = c.prefix.filter((p) => p.includes("\u0000")).length;
        const inner =
          w === `${name}=\u0000` && subs === 1 && soleSubstitution(cmds[i - 1], c, cmds[i - 2]);
        const rest = next.fresh.filter(([n]) => n !== name);
        const fresh = makesFreshFolder(inner) ? [[name, freshFolder(inner, next.tmpdir)]] : [];
        next = { ...next, fresh: [...rest, ...fresh] };
      }
    } else if (VARIABLE_SETTERS.has(c.program)) {
      const named = new Set(args.map((w) => /^[^=+]*/.exec(w)[0]));
      next = { ...next, fresh: next.fresh.filter(([n]) => !named.has(n)) };
      const assigning = ASSIGNING_HEADS.has(c.program);
      for (const w of args) {
        if (!/^TMPDIR(?:\+?=|$)/.test(w)) continue;
        if (c.program === "unset") next = { ...next, tmpdir: "" };
        else if (!assigning) next = { ...next, tmpdir: null };
        else if (w !== "TMPDIR") next = { ...next, tmpdir: tmpdirValue(w, c) };
      }
    }
    const assigned =
      c.program === ""
        ? c.prefix.some((w) => GIT_PLACE_ASSIGN.test(w))
        : ASSIGNING_HEADS.has(c.program) && c.words.some((w) => GIT_PLACE_ASSIGN.test(w));
    if (assigned) next = { ...next, gitEnv: true };
    places.set(own, next);
    return { options: base, gitEnv: at.gitEnv, made: (p) => made.has(p) && made.get(p) < i };
  });
}

/**
 * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
 * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
 * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
 * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
 * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
 * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, stdinFile, dyn, scope,
 * sure, link, inShell }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects other
 * than fd 1. `sure` is false when the command may not run in its own scope's shell: after `&&`
 * or `||`, inside an `if`, `while`, `until`, `for`, `select` or `case` or a function body, as a
 * pipeline member, negated by `!`, as a background job, or as the command of `find -exec`.
 * `link` says when it runs: `&&` only after the command before it succeeded (an `&&`, or a
 * `then` / `do` body), `||` only after it failed (an `||`, `else` or `elif`), `|` as a later
 * pipeline member, else empty. `inShell` is false for a pipeline member, a background job and
 * a command negated by `!`.
 */
function shellCommands(text, st = newEvidence()) {
  const out = [];
  let nextScope = 0;
  const newFrame = () => ({ term: "", depth: 0, braces: [], fnNext: false, count: 0 });
  const collect = (src, depth, outer) => {
    const scope = [...outer, nextScope++];
    const frames = [newFrame()];
    let prev = null;
    for (const item of lexShell(src, st, depth)) {
      if (item.kind === "open") {
        scope.push(nextScope++);
        frames.push(newFrame());
      } else if (item.kind === "close" && scope.length > outer.length + 1) {
        scope.pop();
        // `name()` with nothing inside heads a function definition
        if (frames.pop().count === 0) frames[frames.length - 1].fnNext = true;
      }
      if (item.kind !== "cmd") continue;
      const before = prev;
      prev = item;
      judge(item, item.words, depth, scope, before, runsSurely(frames[frames.length - 1], item));
    }
  };
  // Steps `frame` past `item` and says whether `item` surely runs in the frame's shell.
  const runsSurely = (frame, item) => {
    const { words, prefix } = stripCommandPrefix(item.words);
    let fn = frame.fnNext;
    for (let k = 0; k < prefix.length; k++) {
      const w = prefix[k];
      if (w === "if" || w === "while" || w === "until") frame.depth++;
      else if (w === "function") {
        fn = true;
        k++;
      } else if (w === "{") {
        frame.braces.push(fn);
        if (fn) frame.depth++;
        fn = false;
      } else if (w === "}" && frame.braces.pop()) frame.depth--;
    }
    const inShell = !item.piped && !["|", "|&", "&"].includes(item.term) && !prefix.includes("!");
    const sure = frame.depth === 0 && frame.term !== "&&" && frame.term !== "||" && inShell;
    let link = "";
    if (prefix.includes("then") || prefix.includes("do")) link = "&&";
    else if (prefix.includes("else") || prefix.includes("elif")) link = "||";
    else if (frame.term === "&&" || frame.term === "||") link = frame.term;
    else if (item.piped) link = "|";
    const program = words[0] || "";
    if (program === "for" || program === "select" || program === "case") frame.depth++;
    if (program === "fi" || program === "done" || program === "esac") {
      frame.depth = Math.max(0, frame.depth - 1);
    }
    Object.assign(frame, { term: item.term, fnNext: false, count: frame.count + 1 });
    return { sure, link, inShell };
  };
  const judge = (item, rawWords, depth, scope, before, runs) => {
    const { words, prefix } = stripCommandPrefix(rawWords);
    const program = (words[0] || "").replace(/^.*\//, "");
    out.push({
      program,
      words,
      prefix,
      redirects: item.redirects,
      fdRedirects: item.fdRedirects,
      stdinFile: item.stdinFile,
      dyn: [...item.dyn],
      scope: [...scope],
      ...runs,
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
        const run = {
          ...item,
          redirects: [],
          fdRedirects: [],
          stdinFile: null,
          heredoc: null,
          hereString: null,
        };
        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
        judge(run, words.slice(i + 1, end), depth, scope, null, FIND_EXEC_RUNS);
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
