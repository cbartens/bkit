// --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.

// Basename patterns for quality-gate configs (lint / format / types / test / slop).
// A matching path gets the gate-config advisory instead of the first-touch checklist.
// JS / TS first, then the other ecosystems' gate configs (Python, Go, Rust). Mixed-purpose
// manifests that also hold dependencies and metadata (package.json, pyproject.toml,
// setup.cfg, tox.ini) are not matched: routine edits to them are not gate edits.
const GATE_CONFIG_PATTERNS = [
  /^tsconfig(\..+)?\.json$/,
  /^vitest\.config\.[mc]?[jt]s$/,
  /^vite\.config\.[mc]?[jt]s$/,
  /^jest\.config\.([mc]?[jt]s|json)$/,
  /^eslint\.config\.[mc]?[jt]s$/,
  /^\.eslintrc(\.(json|js|cjs|ya?ml))?$/,
  /^\.prettierrc(\.(json|js|cjs|mjs|ya?ml|toml))?$/,
  /^prettier\.config\.[mc]?js$/,
  /^\.prettierignore$/,
  /^prettierignore\.example$/,
  /^biome\.jsonc?$/,
  /^\.vale\.ini$/,
  /^slop-scan\.config\.json$/,
  /^\.lintstagedrc(\.(json|js|cjs|mjs|ya?ml))?$/,
  /^lintstagedrc\.example\.json$/,
  /^lint-staged\.config\.[mc]?js$/,
  /^ruff\.toml$/,
  /^\.ruff\.toml$/,
  /^\.flake8$/,
  /^\.?mypy\.ini$/,
  /^\.?pylintrc$/,
  /^pytest\.ini$/,
  /^\.golangci\.(ya?ml|toml|json)$/,
  /^\.?clippy\.toml$/,
  /^\.?rustfmt\.toml$/,
];

// A path under `.bkit/templates/` (bkit's reference copies, refreshed on every upgrade)
// is not a gate config, except in bkit's own repo (package name `@cbartens/bkit`), where
// that folder is the template source and stays guarded.
const TEMPLATE_COPIES_DIR = ".bkit/templates/";

const PACKAGE_JSON_MAX_BYTES = 64 * 1024;

// Opens without blocking and reads only a regular file of at most 64 KiB, so a FIFO,
// a device or an oversized package.json never stalls the hook. Null means unreadable.
function readPackageJson(file) {
  const flags = fs.constants.O_RDONLY | (fs.constants.O_NONBLOCK || 0);
  let fd;
  try {
    fd = fs.openSync(file, flags);
  } catch (err) {
    // every filesystem error (missing, no permission, symlink loop) means unreadable
    if (err && typeof err.code === "string") return null;
    throw err;
  }
  try {
    if (!fs.fstatSync(fd).isFile()) return null;
    const cap = PACKAGE_JSON_MAX_BYTES + 1;
    const buf = Buffer.allocUnsafe(cap);
    let total = 0;
    while (total < cap) {
      const bytes = fs.readSync(fd, buf, total, cap - total, total);
      if (bytes === 0) break;
      total += bytes;
    }
    if (total > PACKAGE_JSON_MAX_BYTES) return null;
    return buf.toString("utf-8", 0, total);
  } catch {
    return null;
  } finally {
    fs.closeSync(fd);
  }
}

function isBkitRepo(root) {
  const text = readPackageJson(path.join(root, "package.json"));
  if (text === null) return false;
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
    if (err instanceof SyntaxError) return false;
    throw err;
  }
  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
}

function isTemplateCopy(filePath) {
  const p = filePath.replace(/\\/g, "/");
  const at = p.startsWith(TEMPLATE_COPIES_DIR) ? 0 : p.indexOf("/" + TEMPLATE_COPIES_DIR);
  if (at < 0) return false;
  return !isBkitRepo(path.resolve(p.slice(0, at) || "."));
}

function isGateConfig(filePath) {
  if (isTemplateCopy(filePath)) return false;
  const base = path.basename(filePath);
  return GATE_CONFIG_PATTERNS.some((re) => re.test(base));
}

function investigationChecklist(filePath) {
  const base = path.basename(filePath);
  return (
    `[bkit GateGuard] First edit to \`${base}\` this session. Before you edit, confirm each point below, and investigate any you cannot answer:\n` +
    `- Confirm you read this file and the exact symbols and lines you are about to change.\n` +
    `- Confirm the exact field names, types and signatures you are changing.\n` +
    `- Confirm the callers and importers the change affects, by searching or reading the code.\n` +
    `- Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.\n` +
    `- Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.\n` +
    `- Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.\n` +
    `- Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.\n` +
    `Advisory: proceed once satisfied.`
  );
}

function reuseChecklist(filePath) {
  const base = path.basename(filePath);
  return (
    `[bkit GateGuard] New file \`${base}\` this session. Before you add it, confirm each point below, and investigate any you cannot answer:\n` +
    `- Confirm existing code does not already provide the capability, by searching or reading the code.\n` +
    `- Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.\n` +
    `- Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.\n` +
    `- Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.\n` +
    `- Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.\n` +
    `Evolve existing code first.\n` +
    `Advisory: proceed once satisfied.`
  );
}

// docs/*.md authoring contract — appended to whichever base advisory applies
// (first-touch / new-file / gate-config). Matches a `docs/` path segment, not a
// basename. Excludes docs/plans/ and non-.md files.
function isDocsPath(filePath) {
  const p = filePath.replace(/\\/g, "/");
  if (!p.endsWith(".md")) return false;
  const inDocs = p.startsWith("docs/") || p.includes("/docs/");
  if (!inDocs) return false;
  const inPlans = p.startsWith("docs/plans/") || p.includes("/docs/plans/");
  return !inPlans;
}

function docAuthoringAdvisory() {
  return (
    `[bkit GateGuard] docs/*.md authoring:\n` +
    `- Read this file's \`> [!CAUTION]\` header and follow its \`Purpose\` and \`Rules\`.\n` +
    `- Find the topic's home in the \`.agents/docs.md\` index first, and confirm that it is this doc.\n` +
    `- Follow \`.bkit/authoring.md\` § All Agent-Read Files and § Docs.\n` +
    `Advisory: proceed once satisfied.`
  );
}

// Agent-read files: the files below `.agents/`, `.bkit/` and `docs/` plus the root agent
// files, matching the scope `.bkit/authoring.md` states. Plan artifacts under `docs/plans/`
// keep their own template contract and get no general reminder.
const AGENT_READ_ROOT_FILES = new Set(["AGENTS.md", "CLAUDE.md", "GEMINI.md"]);

function isAgentReadPath(filePath) {
  const p = filePath.replace(/\\/g, "/");
  if (AGENT_READ_ROOT_FILES.has(p.split("/").pop() || "")) return true;
  if (p.startsWith("docs/plans/") || p.includes("/docs/plans/")) return false;
  return ["docs/", ".agents/", ".bkit/"].some((d) => p.startsWith(d) || p.includes("/" + d));
}

// The one general authoring reminder, identical for every edit channel and host.
function authoringReminder() {
  return (
    `[bkit GateGuard] Agent-read file. Before you edit it:\n` +
    `- Find this file in \`.bkit/authoring.md\` § Which Sections Apply, and read the sections its row lists.\n` +
    `- Follow those rules in the edit.`
  );
}

function configAdvisory(filePath) {
  const base = path.basename(filePath);
  return (
    `[bkit GateGuard] \`${base}\` quality-gate config (lint, format, types, tests or slop):\n` +
    `- Prefer fixing the code over weakening any gate.\n` +
    `- If a change is genuinely warranted, use targeted opt-outs per file or per rule rather than a blanket disable.\n` +
    `- ALWAYS get explicit human sign-off for any quality-gate config change.\n` +
    `- If you are inside a \`/bkit-*\` workflow, where no sign-off is available:\n` +
    `  - Record the block and continue.\n` +
    `  - NEVER self-approve the opt-out.\n` +
    `With BKIT_ALLOW_CONFIG_EDIT=1 set, this file gets the normal first-edit or new-file checklist instead.\n` +
    `Advisory: proceed once satisfied.`
  );
}

// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
function stateDir() {
  return path.join(
    os.tmpdir(),
    typeof process.getuid === "function" ? `bkit-gateguard-${process.getuid()}` : "bkit-gateguard",
  );
}

// (session, file) warnings this process could not write to its state file, standing in
// for it for the process's life.
const warnedInProcess = new Set();

function inProcessKey(sessionId, filePath) {
  return JSON.stringify([sessionId, filePath]);
}

// Normalized warning identity: an absolute path resolved against the call's effective
// directory, so a relative, absolute or `..` spelling of one file shares one record.
function normalizeIdentity(filePath, cwd) {
  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
  return path.resolve(base, filePath);
}

// Dedup scope: the session, narrowed to one agent when the host names it. A Claude Code
// subagent shares its parent's session_id and carries its own agent_id.
function dedupKey(sessionId, agentId) {
  const sid = typeof sessionId === "string" ? sessionId : "no-session";
  return typeof agentId === "string" && agentId ? `${sid}.${agentId}` : sid;
}

function stateFile(sessionId) {
  const safe = sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || "no-session";
  return path.join(stateDir(), safe + ".json");
}

// Returns the per-session warned-file map. Absent state file is the NORMAL
// first-touch case (guarded, no throw); a corrupt file reads as empty.
function readState(sessionId) {
  const file = stateFile(sessionId);
  if (!fs.existsSync(file)) return { files: {} };
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    // Unparseable state is treated as empty; the in-process set still prevents a deny loop.
    return { files: {} };
  }
  if (parsed && typeof parsed === "object" && parsed.files && typeof parsed.files === "object") {
    return parsed;
  }
  return { files: {} };
}

function alreadyWarned(sessionId, filePath) {
  if (warnedInProcess.has(inProcessKey(sessionId, filePath))) return true;
  return Boolean(readState(sessionId).files[filePath]);
}

// `spelling` is the path as the host wrote it; it is recorded beside the normalized key so
// state readers that look a file up by its original spelling still find it.
function markWarned(sessionId, filePath, spelling) {
  fs.mkdirSync(stateDir(), { recursive: true });
  const state = readState(sessionId);
  state.files[filePath] = true;
  if (typeof spelling === "string" && spelling) state.files[spelling] = true;
  fs.writeFileSync(stateFile(sessionId), JSON.stringify(state), "utf-8");
}

// Opportunistic TTL: drops session state files older than 24h. Runs last, after the
// advisory is decided; a cleanup race never suppresses the advisory.
function gcOldState() {
  const dir = stateDir();
  if (!fs.existsSync(dir)) return;
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  for (const name of fs.readdirSync(dir)) {
    const f = path.join(dir, name);
    // throwIfNoEntry / force: the file can vanish between readdir and here (another
    // session GCing the same dir); both calls tolerate that without a catch.
    const stat = fs.statSync(f, { throwIfNoEntry: false });
    if (stat && stat.mtimeMs < cutoff) fs.rmSync(f, { force: true });
  }
}

// Host-declared: true when the hook process outlives one call (the opencode plugin), so a
// deny whose state file cannot be written is still remembered in process and cannot loop.
function processPersists() {
  return typeof GATEGUARD_PROCESS_PERSISTS !== "undefined" && GATEGUARD_PROCESS_PERSISTS === true;
}

// Pure preparation: the advice for the first touch of `filePath` this session, or null when
// GateGuard is off, the path is unusable, or the session was already warned about it.
// Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
// `isNewFile` picks the reuse checklist over the read-this-file checklist.
function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
  const mode = process.env.BKIT_GATEGUARD;
  if (mode === "off") return null;
  if (!filePath || typeof filePath !== "string") return null;

  if (isScratchPath(filePath, cwd)) return null;
  if (host) {
    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
    if (isHostPlanFile(editRealPath(normalizeIdentity(filePath, cwd)), host, planSession)) {
      return null;
    }
  }

  const sid = typeof sessionId === "string" ? sessionId : "no-session";
  const key = normalizeIdentity(filePath, cwd);

  // Warn once per (session, file).
  if (alreadyWarned(sid, key)) return null;

  const gated = isGateConfig(key) && process.env.BKIT_ALLOW_CONFIG_EDIT !== "1";
  const baseContext = gated
    ? configAdvisory(key)
    : isNewFile
      ? reuseChecklist(key)
      : investigationChecklist(key);
  const parts = [baseContext];
  if (isDocsPath(key)) parts.push(docAuthoringAdvisory());
  if (isAgentReadPath(key)) parts.push(authoringReminder());

  return {
    sid,
    key,
    mode: mode === "deny" ? "deny" : "advisory",
    context: parts.join("\n\n"),
    spelling: filePath,
    agentRead: isAgentReadPath(key),
  };
}

// Records a prepared touch. Fail-open: a state-file write error remembers the touch in
// this process and returns false (not durable). Only a durable record, or a process that
// outlives the call, can back a deny: a deny no later call can see was given would block
// every retry of the edit.
function acknowledgeAdvice(prepared) {
  try {
    markWarned(prepared.sid, prepared.key, prepared.spelling);
    gcOldState();
    return true;
  } catch {
    warnedInProcess.add(inProcessKey(prepared.sid, prepared.key));
    return false;
  }
}

// The advisory for the first touch of `filePath` this session, or null. Prepares and
// acknowledges in one step, for callers that deliver the advice themselves.
function firstTouchAdvice(filePath, sessionId, isNewFile, cwd, host) {
  const prepared = prepareAdvice(filePath, sessionId, isNewFile, cwd, host);
  if (!prepared) return null;
  const durable = acknowledgeAdvice(prepared);
  const mode = durable || processPersists() ? prepared.mode : "advisory";
  return { mode, context: prepared.context };
}

const ADVICE_NOTICE_RESERVE = 512;

// Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
// `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
// nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
// the blocks, so the whole composed advice fits. Returns `{ selected, context }`
// (`context` includes the omitted-target notice).
function selectAdvice(blocks, budget, fixedCost = 0) {
  const sep = "\n\n";
  const pick = (room) => {
    const selected = [];
    const omitted = [];
    let used = 0;
    for (const b of blocks) {
      const cost = adviceSize(b.context, budget.unit) + (selected.length > 0 ? sep.length : 0);
      if (used + cost <= room) {
        selected.push(b);
        used += cost;
      } else {
        omitted.push(b);
      }
    }
    return { selected, omitted };
  };
  const omittedNotice = (omitted) => {
    const reminder = omitted.some((b) => b.agentRead)
      ? " Agent-read files: see `.bkit/authoring.md` § Which Sections Apply."
      : "";
    return `[bkit GateGuard] ${omitted.length} target${omitted.length === 1 ? "" : "s"} omitted (output limit); they stay unacknowledged and are advised on a later edit.${reminder}`;
  };
  let { selected, omitted } = pick(
    budget.limit - (fixedCost > 0 ? 0 : ADVICE_NOTICE_RESERVE) - fixedCost,
  );
  if (fixedCost > 0 && omitted.length > 0) {
    // Composed advice counts its own text, so the omitted-target notice is sized exactly
    // (worst case: every block omitted) instead of by the fixed reserve.
    const noticeRoom = adviceSize(omittedNotice(blocks), budget.unit) + sep.length;
    ({ selected, omitted } = pick(budget.limit - fixedCost - noticeRoom));
  }
  const texts = selected.map((b) => b.context);
  if (omitted.length > 0) texts.push(omittedNotice(omitted));
  return { selected, context: texts.join(sep) };
}

// Records the selected blocks once their route has delivered them. Returns the mode to
// report: a deny only when every record is durable (or the process outlives the call).
function acknowledgeSelected(selected) {
  if (selected.length === 0) return "advisory";
  let durable = true;
  for (const b of selected) if (!acknowledgeAdvice(b)) durable = false;
  return durable || processPersists() ? selected[0].mode : "advisory";
}

// Delivers prepared advice blocks inside `budget` (see `selectAdvice`). Acknowledges exactly
// the selected blocks, and only when `verified` says the route reaches the model. Returns
// `{ mode, context }` or null when there is nothing to say.
function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
  if (blocks.length === 0) return null;
  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
  return { mode: verified ? acknowledgeSelected(selected) : "advisory", context };
}

// Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
// relative to `root`, the evidence root the shell analysis used; they normalize to the same
// absolute identity the edit tools record, so both channels share one warning. A shell
// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
function shellTargetBlocks(targets, root, sessionId, agentId) {
  const base = root || process.cwd();
  const sid = dedupKey(sessionId, agentId);
  const blocks = [];
  const seen = new Set();
  for (const t of targets || []) {
    let prepared;
    try {
      prepared = prepareAdvice(t, sid, false, base);
    } catch {
      // the per-file block is advisory: an unpreparable target is skipped, not fatal
      continue;
    }
    if (!prepared || seen.has(prepared.key)) continue;
    seen.add(prepared.key);
    // The record carries only the normalized path: the relative spelling is shell-local.
    prepared.spelling = prepared.key;
    blocks.push(prepared);
  }
  return blocks;
}

// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
// template copies (`.bkit/templates/**`) are never live files.
const EDIT_LIVE_PATTERNS = [
  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
  /^\.agents\/(?:hooks\.json|plugins\/[^/]+\/(?:hooks\.json|hooks\/.+))$/,
];
// Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
const EDIT_ONCE_PATTERN = /^\.github\/workflows\/.+/;

// The nearest directory at or above `dir` that holds a `.git` entry (a folder, or a file in a
// worktree), or null.
function editRepoRoot(dir) {
  let at = path.resolve(dir);
  for (;;) {
    if (fs.existsSync(path.join(at, ".git"))) return at;
    const up = path.dirname(at);
    if (up === at) return null;
    at = up;
  }
}

// `abs` with its symlinks resolved as far as it exists, so a temp dir spelled two ways compares equal.
function editRealPath(abs) {
  try {
    return fs.realpathSync(abs);
  } catch {
    // the file does not exist yet: resolve its folder instead
    const dir = path.dirname(abs);
    return dir === abs ? abs : path.join(editRealPath(dir), path.basename(abs));
  }
}

// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
function editRepoRelative(filePath, cwd) {
  if (!filePath || typeof filePath !== "string") return null;
  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
  const root = editRepoRoot(base);
  if (!root) return null;
  const abs = editRealPath(path.resolve(base, filePath));
  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
  return { abs, rel };
}

function editRelOutside(rel) {
  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
}

// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
// one, each compared as a real path. False when no repository is found.
function isScratchPath(filePath, cwd) {
  const found = editRepoRelative(filePath, cwd);
  if (!found) return false;
  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
    return !editRelOutside(inTemp);
  });
}

// Returns the user's home directory, or null if it cannot be resolved so host plan-file
// exemptions fail closed instead of breaking GateGuard.
function hostHomedir() {
  let home = null;
  try {
    home = os.homedir();
  } catch {
    // Unresolvable home directory: fail closed so no plan-file exemption applies.
    home = null;
  }
  return home;
}

// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
function isAntigravityPlanFile(abs, sessionId) {
  if (
    typeof sessionId !== "string" ||
    sessionId.length === 0 ||
    sessionId === "." ||
    sessionId === ".." ||
    /[\\/:]/.test(sessionId)
  ) {
    return false;
  }
  let dir = process.env.ANTIGRAVITY_APP_DATA_DIR;
  if (!dir) {
    const home = hostHomedir();
    if (!home) return false;
    dir = path.join(home, ".gemini", "antigravity");
  }
  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
}

// True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
// never treated as Claude.
function isHostPlanFile(abs, host, sessionId) {
  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
  if (
    host !== "claude" ||
    /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
  )
    return false;
  const home = hostHomedir();
  if (!home) return false;
  const rel = path.relative(editRealPath(path.join(home, ".claude", "plans")), abs);
  return rel !== "" && !editRelOutside(rel.replace(/\\/g, "/"));
}

// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
// outside the repository. No repository above `cwd` means no tier, and neither does the
// host's own plan file (`isHostPlanFile`).
function editTier(filePath, cwd, host, sessionId) {
  const found = editRepoRelative(filePath, cwd);
  if (!found) return null;
  const { abs, rel } = found;
  if (rel === "") return null;
  if (editRelOutside(rel)) {
    if (isHostPlanFile(abs, host, sessionId)) return null;
    return { tier: "refuse-once", rel: abs };
  }
  if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
    return { tier: "hard", rel };
  }
  return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
}

function editTierAdvice(tier, rel) {
  if (tier === "hard") {
    return (
      `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
      `- Change a hook or permission file through its source in bkit and \`bkit upgrade\`.\n` +
      `- Add ledger rows with \`bkit ledgers append\`.\n` +
      `Repeating the call does not run it.`
    );
  }
  return `[bkit GateGuard] \`${rel}\` is a CI workflow file or lies outside the repository, so this first edit call is refused.\nCheck the change is intended before you repeat it.`;
}

// The edit-tier decision for one edit: null to go on to the checklist, or `{ reason }` to refuse.
// A hard tier refuses every call. A refuse-once tier refuses the first call under its own
// `gateguard-edit` hold and logs the identical retry; the retry is spent for the session, so
// the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
// and `guardContext` from the guard parts in scope.
function editTierGate(filePath, sessionId, agentId, cwd, host) {
  const found = editTier(filePath, cwd, host, sessionId);
  if (!found) return null;
  const text = editTierAdvice(found.tier, found.rel);
  if (found.tier === "hard") return { reason: text };
  if (process.env.BKIT_GATEGUARD === "off") return null;
  const sid = dedupKey(sessionId, agentId);
  const key = normalizeIdentity(filePath, cwd);
  const spent = `edit-tier:${key}`;
  if (alreadyWarned(sid, spent)) return null;
  const guard = guardContext({ cwd: cwd || process.cwd() });
  const held = holdOrRetry(
    "gateguard-edit",
    sid,
    JSON.stringify(["edit-tier", key]),
    text,
    {
      host,
      session: sessionId,
      agent: agentId,
      cwd: cwd || process.cwd(),
      fid: guard.fid,
      rule: "edit-tier",
      command: `edit ${found.rel}`,
    },
    guard,
  );
  if (!held.allow) return { reason: held.reason };
  try {
    markWarned(sid, spent);
  } catch {
    // the state file cannot be written: remember the spent hold in this process
    warnedInProcess.add(inProcessKey(sid, spent));
  }
  return null;
}
