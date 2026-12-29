// --- Shell edit detection: spliced into the Claude, Cursor, Codex, Antigravity and OpenCode
// guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
// `guardrails-deny.js` spliced beside it.

// --- Shell edit evidence -----------------------------------------------------
//
// Lexical evidence for "this command edits files", read only from the commands that match
// `KNOWN_WRITERS` or redirect output: ordered unique exact targets, an independent
// uncertainty set and at most one analysis limit. Nothing is executed and no file is read.

/** Source-ish extensions: a write into one of these is plausibly a file edit. */
const SOURCE_EXT_RE =
  /\.(ts|tsx|js|jsx|cjs|mjs|json|jsonl|md|sh|bash|py|rb|go|rs|java|css|scss|html|ya?ml|toml|sql)$/i;

/** Agent-read locations an edit reaches even without a source extension. */
const EVIDENCE_AGENT_READ_RE =
  /(?:^|\/)(?:\.agents|\.bkit|\.codex\/rules)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;

function isQuietLiteral(literal) {
  return (
    /^\/(dev|tmp|private\/tmp|var\/folders|var\/tmp)\//.test(literal) ||
    /\.(log|bak|tmp|out|err|orig)$/i.test(literal)
  );
}

function insideRoot(st, abs) {
  const rel = path.relative(st.root, abs);
  return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
}

function underTmp(rel) {
  return rel === "tmp" || rel.startsWith("tmp" + path.sep);
}

/**
 * True when `abs` is the `tmp` folder of the checkout `top` or under it, or is a system temp
 * folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one (real paths).
 */
function scratchTarget(top, abs) {
  const real = realPathOf(abs);
  const outside = (rel) => rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel);
  const rel = path.relative(realPathOf(top), real);
  if (!outside(rel)) return underTmp(rel);
  return [os.tmpdir(), "/tmp", "/private/tmp"].some(
    (dir) => !outside(path.relative(realPathOf(dir), real)),
  );
}

/**
 * Add one literal target. `force` skips the source-extension filter (in-place editors and
 * formatters name files whatever their extension); a forced target that is a directory is
 * uncertainty. A relative target under an unresolved directory is uncertainty, never a
 * guessed path.
 */
function addEvidenceTarget(st, literal, cwd, force) {
  if (evidenceExpired(st) || !literal) return;
  if (!force && !SOURCE_EXT_RE.test(literal) && !EVIDENCE_AGENT_READ_RE.test(literal)) return;
  if (/\.(log|bak|tmp|out|err|orig)$/i.test(literal)) return;
  if (cwd === null && !path.isAbsolute(literal)) {
    st.uncertain.add("unresolved-directory");
    return;
  }
  const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
  if (st.top && scratchTarget(st.top, abs)) return;
  if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
  const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
  // A target reaches hook output: control characters, backticks, overlong names, directories
  // and paths the guard cannot look at become uncertainty instead of text.
  if (
    shown === "" ||
    shown.length > EVIDENCE_LIMITS.targetChars ||
    (force && ["folder", null].includes(pathKind(abs))) ||
    /[\u0000-\u001f\u007f-\u009f\u2028\u2029`]/.test(shown)
  ) {
    st.uncertain.add("unresolved-target");
    return;
  }
  if (st.seen.has(shown)) return;
  if (st.targets.length >= EVIDENCE_LIMITS.targets) {
    evidenceLimit(st, "target-count");
    return;
  }
  st.seen.add(shown);
  st.targets.push(shown);
}

/** A target word: dynamic ones are uncertain when they could name a source file. */
function addWordTarget(st, cmd, text, cwd, force) {
  if (cmd.dyn.includes(text)) {
    if (force || SOURCE_EXT_RE.test(text.replace(/\u0000/g, ""))) {
      if (!/^\$[A-Za-z_{][A-Za-z0-9_}]*$/.test(text) || force)
        st.uncertain.add("unresolved-target");
    }
    return;
  }
  addEvidenceTarget(st, text, cwd, force);
}

/**
 * Record a path one command writes (`removes` false) or deletes (`removes` true) for the ledger
 * and live-file checks, whatever its extension. A computed word, or a relative one under an
 * unresolved directory, names no path.
 */
function addWritten(st, c, word, cwd, removes) {
  if (c.dyn.includes(word) || (cwd === null && !path.isAbsolute(word))) return;
  st.written.push({ path: path.resolve(cwd === null ? path.sep : cwd, word), removes });
}

/** Programs that delete or empty the files they name (`rm` whole folders too). */
const REMOVERS = new Set(["rm", "unlink", "truncate"]);

/**
 * Record what one writer call writes for the ledger and live-file checks: its `targets`, and
 * for `cp` / `mv` into an existing folder the file each source becomes there. `mv` deletes its
 * sources.
 */
function addWriterWrites(st, c, program, targets, cwd) {
  const moves = program === "mv" || program === "cp";
  const dest = moves ? targets[targets.length - 1] : null;
  const sources = program === "mv" ? targets.slice(0, -1) : [];
  for (const w of sources) addWritten(st, c, w, cwd, true);
  for (const w of moves ? [dest] : targets) addWritten(st, c, w, cwd, false);
  if (!moves || c.dyn.includes(dest) || (cwd === null && !path.isAbsolute(dest))) return;
  const into = path.resolve(cwd === null ? path.sep : cwd, dest);
  if (pathKind(into) !== "folder") return;
  const named = program === "mv" ? sources : operands(c.words.slice(1)).slice(0, -1);
  for (const src of named) {
    if (c.dyn.includes(src)) continue;
    const moved = path.join(into, path.basename(src));
    addWritten(st, c, moved, cwd, false);
    addEvidenceTarget(st, moved, null, false);
  }
}

// --- Known writers -------------------------------------------------------------

/**
 * In-place operands of an editor call, or null when it does not edit in place. `flag(a)` reads
 * one option word: `"in-place"`, `"script"` (the program is an option value, so the first
 * operand is a file), `"script+1"` / `"value"` (the next word is that value) or null. Without
 * a script option the first operand is the program.
 */
function inPlaceOperands(args, flag) {
  let inPlace = false;
  let script = false;
  const pos = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--") {
      pos.push(...args.slice(i + 1));
      break;
    }
    if (!a.startsWith("-") || a === "-") {
      pos.push(a);
      continue;
    }
    const kind = flag(a, args[i + 1]);
    if (kind === "in-place") inPlace = true;
    else if (kind === "in-place+1") {
      inPlace = true;
      i++;
    } else if (kind === "script") script = true;
    else if (kind === "script+1") {
      script = true;
      i++;
    } else if (kind === "value") i++;
  }
  if (!inPlace) return null;
  if (!script) pos.shift();
  return pos;
}

/** sed / gsed: `-i[SUFFIX]` (BSD `-i ''`), `--in-place`; `-e` / `-f` supply the script. */
function sedFlag(a, next) {
  if (/^--in-place(=|$)/.test(a)) return "in-place";
  if (/^--(expression|file)=/.test(a)) return "script";
  if (a === "--expression" || a === "--file") return "script+1";
  const m = /^-[A-Za-z]*?([ief])/.exec(a);
  if (!m) return null;
  if (m[1] === "i") return a.endsWith("i") && next === "" ? "in-place+1" : "in-place";
  return a.endsWith(m[1]) ? "script+1" : "script";
}

/** perl / ruby: `-i[SUFFIX]` in a cluster (`-pi`); `-e` / `-E` supply the script. */
function perlFlag(a) {
  if (a.startsWith("--")) return null;
  for (let k = 1; k < a.length; k++) {
    const c = a[k];
    if (c === "i") return "in-place";
    if (c === "e" || c === "E") return k === a.length - 1 ? "script+1" : "script";
    // `-l` / `-0` take only octal digits; the others take the rest of the cluster.
    if (c === "l" || c === "0") k += a.slice(k + 1).match(/^[0-7]*/)[0].length;
    else if ("IMmFx".includes(c)) return null;
  }
  return null;
}

/** awk / gawk: `-i inplace`; `-f` / `-e` supply the program; `-v`, `-F` take a value. */
function awkFlag(a, next) {
  if (a === "-i") return next === "inplace" ? "in-place+1" : "value";
  if (a === "-f" || a === "-e" || a === "--file" || a === "--source") return "script+1";
  if (a === "-v" || a === "-F") return "value";
  return null;
}

/** Operands a formatter writes when one of `flags` is given; `values` take the next word. */
function fixerTargets(args, flags, values) {
  if (!args.some((a) => flags.includes(a))) return null;
  const out = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--") {
      out.push(...args.slice(i + 1));
      break;
    }
    if (!a.startsWith("-")) out.push(a);
    else if (values.has(a)) i++;
  }
  return out;
}

const PRETTIER_VALUE_OPTS = new Set([
  "--config",
  "--ignore-path",
  "--plugin",
  "--parser",
  "--log-level",
  "--cache-location",
  "--cache-strategy",
  "--stdin-filepath",
  "--print-width",
  "--tab-width",
]);
const ESLINT_VALUE_OPTS = new Set([
  "-c",
  "--config",
  "-f",
  "--format",
  "-o",
  "--output-file",
  "--ext",
  "--rule",
  "--parser",
  "--plugin",
  "--ignore-path",
  "--ignore-pattern",
  "--max-warnings",
  "--cache-location",
  "--fix-type",
]);
const YQ_VALUE_OPTS = new Set([
  "-o",
  "--output-format",
  "-p",
  "--input-format",
  "-I",
  "--indent",
  "-s",
  "--split-exp",
  "--front-matter",
]);

/** yq: `-i` / `--inplace`; files follow the expression (`yq eval -i EXPR FILE`). */
function yqTargets(args) {
  if (!args.some((a) => a === "-i" || /^--inplace(=|$)/.test(a))) return null;
  const rest = ["e", "eval", "ea", "eval-all"].includes(args[0]) ? args.slice(1) : args;
  let expression = false;
  const pos = [];
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (a === "--expression") {
      expression = true;
      i++;
    } else if (a.startsWith("--expression=")) expression = true;
    else if (!a.startsWith("-")) pos.push(a);
    else if (YQ_VALUE_OPTS.has(a)) i++;
  }
  if (!expression) pos.shift();
  return pos;
}

/** cp / mv: the target is an option value (`-t DIR`) the table does not name. */
function hasTargetDir(args) {
  return args.some((a) => a === "-t" || a.startsWith("--target-directory"));
}

/** git: `apply` (its files are in the patch body) and `checkout -- <file>`, via `parseGit`. */
function gitTargets(args, words) {
  const g = parseGit(words);
  if (!g) return null;
  if (g.sub === "apply") {
    const report = ["--check", "--stat", "--numstat", "--summary"].some((o) => g.long.has(o));
    return report && !g.long.has("--apply") ? null : "patch-body";
  }
  if (g.sub !== "checkout") return null;
  const end = words.indexOf("--");
  return end > 0 ? words.slice(end + 1) : null;
}

/**
 * The commands known to write files: the only ones the "may edit files" advice names. bkit
 * owns the list; it is not extensible. Each entry is keyed by program and gives `form`, the
 * flag or form that makes it write, and `read(args, words)`, which returns the target words,
 * null when this call writes nothing, or a reason code when the targets are not on the command
 * line. `force` names a target whatever its extension; otherwise only source and agent-read
 * files count, so `cp a.png b.png` and `tee out.txt` stay quiet. The `>` and `>>` redirects
 * of any command are writers too (`shellEditTargets`). Every other command is silent: script
 * runners (`node`, `python3`) are never read. `prettier` and `eslint` are also matched behind
 * `npx`, `pnpm exec`, `pnpm dlx`, `yarn` and `bunx` (`unwrapRunner`).
 */
const KNOWN_WRITERS = {
  sed: { form: "-i", force: true, read: (args) => inPlaceOperands(args, sedFlag) },
  gsed: { form: "-i", force: true, read: (args) => inPlaceOperands(args, sedFlag) },
  perl: { form: "-i", force: true, read: (args) => inPlaceOperands(args, perlFlag) },
  ruby: { form: "-i", force: true, read: (args) => inPlaceOperands(args, perlFlag) },
  awk: { form: "-i inplace", force: true, read: (args) => inPlaceOperands(args, awkFlag) },
  gawk: { form: "-i inplace", force: true, read: (args) => inPlaceOperands(args, awkFlag) },
  tee: { form: "its file operands", force: false, read: (args) => operands(args) },
  cp: {
    form: "its last operand",
    force: false,
    read: (args) => {
      if (hasTargetDir(args)) return "unresolved-target";
      const ops = operands(args);
      return ops.length > 1 ? ops.slice(-1) : null;
    },
  },
  mv: {
    form: "both operands",
    force: false,
    read: (args) =>
      hasTargetDir(args) ? "unresolved-target" : operands(args).length > 1 ? operands(args) : null,
  },
  patch: {
    form: "any call but a dry run",
    read: (args) => (args.some((a) => /^(--dry-run|--check|-C)$/.test(a)) ? null : "patch-body"),
  },
  git: { form: "apply, checkout -- <file>", force: true, read: gitTargets },
  prettier: {
    form: "--write or -w",
    force: true,
    read: (args) => fixerTargets(args, ["--write", "-w"], PRETTIER_VALUE_OPTS),
  },
  eslint: {
    form: "--fix",
    force: true,
    read: (args) => fixerTargets(args, ["--fix"], ESLINT_VALUE_OPTS),
  },
  yq: { form: "-i or --inplace", force: true, read: yqTargets },
  dd: {
    form: "of=FILE",
    force: false,
    read: (args) => {
      const out = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
      return out.length > 0 ? out : null;
    },
  },
};

/** The tool a package runner starts (`npx -y prettier@3 …` -> `prettier …`), else `words`. */
function unwrapRunner(words) {
  const p = (words[0] || "").replace(/^.*\//, "");
  let rest;
  if (p === "npx" || p === "bunx") rest = words.slice(1);
  else if (p === "pnpm" && (words[1] === "exec" || words[1] === "dlx")) rest = words.slice(2);
  else if (p === "yarn")
    rest = ["exec", "dlx"].includes(words[1]) ? words.slice(2) : words.slice(1);
  else return words;
  let i = 0;
  while (i < rest.length && rest[i].startsWith("-")) i += /^(-p|--package)$/.test(rest[i]) ? 2 : 1;
  rest = rest.slice(i);
  return rest.length > 0 ? [rest[0].replace(/(.)@[^/]*$/, "$1"), ...rest.slice(1)] : rest;
}

/** Record what one parsed command writes, from its redirects and `KNOWN_WRITERS`. */
function addCommandEdits(st, c, cwd) {
  for (const t of c.redirects) {
    if (t.startsWith("&")) continue;
    addWordTarget(st, c, t, cwd, false);
    addWritten(st, c, t, cwd, false);
  }
  for (const t of c.fdRedirects || []) if (!t.startsWith("&")) addWritten(st, c, t, cwd, false);
  if (REMOVERS.has(c.program) && !c.dyn.includes(c.words[0])) {
    for (const w of operands(c.words.slice(1), VALUE_OPTIONS[c.program])) {
      addWritten(st, c, w, cwd, true);
    }
  }
  const words = unwrapRunner(c.words);
  const program = (words[0] || "").replace(/^.*\//, "");
  if (!Object.hasOwn(KNOWN_WRITERS, program) || c.dyn.includes(words[0])) return;
  const writer = KNOWN_WRITERS[program];
  const hit = writer.read(words.slice(1), words);
  if (hit === null) return;
  // A reason code, or operands `xargs` extends from its input: no file can be named.
  if (typeof hit === "string") st.uncertain.add(hit);
  else if (c.prefix.some((w) => w.replace(/^.*\//, "") === "xargs"))
    st.uncertain.add("unresolved-target");
  else {
    for (const w of hit) addWordTarget(st, c, w, cwd, writer.force);
    addWriterWrites(st, c, program, hit, cwd);
  }
}

const EVIDENCE_REASONS = {
  "unresolved-directory": "the working directory is not a literal path",
  "unresolved-target": "a target path is computed, not literal, or a directory",
  "patch-body": "a patch names its files in its body, which is not read",
};
const LIMIT_REASONS = {
  "command-size": "the command is longer than 256 KiB",
  depth: "nesting is deeper than 3 levels",
  "target-count": "more than 64 targets",
  deadline: "analysis took longer than 200 ms",
};

/**
 * Edit evidence for a shell command: `{ targets, uncertain, limit }`. Each parsed command
 * in `cmds` is matched against its redirects and `KNOWN_WRITERS`; nothing else counts.
 * `targets` are ordered unique paths (workspace-relative where inside it), `uncertain` lists
 * reason codes for writes whose targets cannot be named, and `limit` is the first analysis
 * limit reached (the targets found before it are kept). A literal `cd` moves the directory
 * relative targets resolve against, within its own subshell scope (`commandPlaces`); a move
 * that may not take effect resolves them against both places. A command
 * that matches no writer returns empty `targets` and `uncertain` and a null `limit`.
 * `st.written` gets `{ path, removes }` for the ledger and live-file checks: every absolute path
 * a redirect (numbered ones too), a writer or a `REMOVERS` program writes or deletes, whatever
 * its extension; it never reaches the advisory, and it covers every command in `cmds` even when a
 * limit is reached.
 *
 * Quiet on `> /dev/null`, `>> "$GITHUB_ENV"`, `mktemp` handoff files and log capture.
 * `st` is the `newEvidence(ctx)` state `shellCommands` filled while it parsed `cmds`;
 * `places` is `commandPlaces` for `cmds` from `st.baseCwd`, when the caller has it.
 */
function shellEditTargets(
  cmds,
  st,
  places = commandPlaces(cmds, { cwd: st.baseCwd, top: st.top }),
) {
  for (let i = 0; i < cmds.length; i++) {
    for (const dirs of places[i].options) {
      addCommandEdits(st, cmds[i], dirs === null ? null : path.resolve(st.baseCwd, ...dirs));
    }
  }
  return { targets: st.targets, uncertain: [...st.uncertain], limit: st.limit };
}

/** True when the evidence has anything to report. */
function hasEditEvidence(ev) {
  return Boolean(ev) && (ev.targets.length > 0 || ev.uncertain.length > 0 || Boolean(ev.limit));
}

/** Shared advisory string, identical on every host. */
function shellEditAdvisory(ev) {
  const named = ev.targets.length > 0;
  // The introduction counts against the host's response budget, so it names only as many
  // targets as fit a fixed character cap; the per-file blocks carry the full list.
  const shown = [];
  let used = 0;
  for (const t of ev.targets) {
    if (shown.length > 0 && used + JSON.stringify(t).length > 200) break;
    shown.push(JSON.stringify(t));
    used += JSON.stringify(t).length + 2;
  }
  const more = ev.targets.length - shown.length;
  const lines = [
    named
      ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
      : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
    "Pre-edit gates see only the edit and write tools, so none of them checked this command.",
  ];
  if (ev.uncertain.length > 0) {
    lines.push(
      `Some targets cannot be determined (${ev.uncertain.map((r) => EVIDENCE_REASONS[r] || r).join("; ")}). The authoring rules in .bkit/authoring.md still apply to every file this command may write.`,
    );
  }
  if (ev.limit) {
    lines.push(
      `Analysis limit reached (${LIMIT_REASONS[ev.limit] || ev.limit}); the targets listed were found before it, and later ones were not examined.`,
    );
  }
  lines.push(
    "Use the edit or write tool instead.",
    "If this is one of the exceptions in .agents/rules.md (generating files from a script, a bulk mechanical rewrite, or appending a log line to your own step output file with `>>`), proceed.",
  );
  return lines.join("\n");
}
