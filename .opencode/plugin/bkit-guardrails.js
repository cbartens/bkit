// bkit-guardrails.js — bkit shell deny and refuse-once gates for opencode.
//
// Fires before every `read` and `webfetch` call (an env file and a host off the network
// allowlist are refused once, a private-key file every time) and before every terminal
// command (`shell` in v2, `bash` before v2), and evaluates the
// tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
// `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
// production-tier commands throw every time; a refuse-once command throws on its first call
// and its identical retry in the same session runs, through the hold-once store
// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`). A shell edit
// is held once the same way, carrying the shell-edit notice and the per-file authoring
// checklist (`gateguard-engine.js`), and its identical retry runs.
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

// bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh

import * as fs from "node:fs";
import { createRequire } from "node:module";
import * as os from "node:os";
import * as path from "node:path";
import * as crypto from "node:crypto";

const require = createRequire(import.meta.url);

// The repository this plugin file sits in, when it is installed at `<root>/.opencode/plugin/`;
// undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
// the repository, so this is the root when no directory arrives with the call.
const PLUGIN_PROJECT_ROOT = (() => {
  const dir =
    import.meta.dirname ?? path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
  return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
    ? path.resolve(dir, "..", "..")
    : undefined;
})();

// opencode terminal tool names: `shell` in v2, `bash` before v2.
const SHELL_TOOLS = new Set(["shell", "bash"]);

// The plugin process outlives a tool call, so a warned file whose state file cannot be
// written is remembered in process.
const GATEGUARD_PROCESS_PERSISTS = true;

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
// apart from the host name in the deny line. `budget` is the host's `ADVICE_BUDGETS` entry;
// `call` is `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any
// text the host adds after the advice. Returns `{ text, selected }`: `selected` are the
// per-file blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
function composeAdvice(v, host, budget, call = {}) {
  const label = ADVICE_HOST_LABELS[host] || host;
  const shown = adviceCommand(call.command);
  switch (v.tier) {
    case "deny":
      return {
        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
        selected: [],
      };
    case "ask":
      if (v.id === "decisions-apply-owner") {
        return {
          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
          selected: [],
        };
      }
      return {
        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
        selected: [],
      };
    case "refuse-once":
      if (v.kind === "secret") {
        return {
          text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
          selected: [],
        };
      }
      if (v.kind !== "fetch") {
        return {
          text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
          selected: [],
        };
      }
      break;
    default:
      break;
  }
  const fetchNote =
    v.kind === "fetch"
      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
      : "";
  const notice =
    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
  const blocks =
    v.edits && typeof shellTargetBlocks === "function"
      ? shellTargetBlocks(v.edits.targets, v.edits.root, call.session, call.agent)
      : [];
  if (blocks.length === 0 || typeof selectAdvice !== "function") {
    return { text: fixed, selected: [] };
  }
  const sep = "\n\n";
  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
  return { text: `${fixed}${sep}${context}`, selected };
}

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
function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
  const mode = process.env.BKIT_GATEGUARD;
  if (mode === "off") return null;
  if (!filePath || typeof filePath !== "string") return null;

  if (isScratchPath(filePath, cwd)) return null;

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
function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
  const prepared = prepareAdvice(filePath, sessionId, isNewFile, cwd);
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
  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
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

// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
// outside the repository. No repository above `cwd` means no tier.
function editTier(filePath, cwd) {
  const found = editRepoRelative(filePath, cwd);
  if (!found) return null;
  const { abs, rel } = found;
  if (rel === "") return null;
  if (editRelOutside(rel)) {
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
  const found = editTier(filePath, cwd);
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
  xargs: ["InPLsdEaJ", []],
  sudo: ["ughpCDRTUrt", []],
  doas: ["uC", []],
  nice: ["n", []],
  env: ["uCSa", []],
  timeout: ["ks", []],
  exec: ["a", []],
  stdbuf: ["ioe", []],
  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
  bun: ["", ["--cwd", "--config"]],
  truncate: ["sr", ["--size", "--reference"]],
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
/** An assignment of the variables that move a git command to another repository. */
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

/** The temp folder `mktemp` makes folders in (`$TMPDIR`, else `/tmp`): null when `$TMPDIR` is not absolute. */
function tempFolder() {
  const dir = process.env.TMPDIR;
  if (!dir) return "/tmp";
  return path.isAbsolute(dir) ? path.resolve(dir) : null;
}

/**
 * The fresh folder (`FRESH_FOLDER` in the temp folder) a `mktemp -d` command `c` makes; null
 * when `c` is not one or its temp folder is unknown.
 */
function freshFolder(c) {
  if (!makesFreshFolder(c)) return null;
  const top = tempFolder();
  return top && path.join(top, FRESH_FOLDER);
}

/**
 * The directories `dirs` (resolved in order against the call's directory) become after `c`
 * (the `i`th of `cmds`) moves to `arg`, or null when the guard cannot resolve them, as
 * `{ dirs, missing, near }`. `cd "$(git rev-parse --show-toplevel)"` from the call's own
 * directory is `where.top`; `cd "$(mktemp -d)"` (`freshFolder`), or a `cd "$T"` while `T` holds one (`state.fresh`, `[name, folder]`
 * pairs), is that fresh folder; `~` and `~/x` are in `$HOME`. An absolute target starts the
 * directories again. `missing` is true when the target does not exist now and no earlier
 * literal `mkdir` (`state.made`) makes it; `near` is then its nearest existing parent folder,
 * as a one-entry `dirs`.
 */
function movedTo(dirs, arg, c, i, cmds, where, state = {}) {
  const { fresh = [], made = new Map() } = state;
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
    const folder = freshFolder(inner);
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
 * Where each of `cmds` (from `shellCommands`) runs, in order, as `{ options, made }`;
 * `made(p)` says whether a literal `mkdir` before it makes the absolute folder `p`. Each
 * option is the directories the literal `cd`, `pushd` and `popd` moves before it went to,
 * resolved in order against the call's directory `where.cwd` (empty when none ran), or null
 * when one of them cannot be resolved (a variable, a bare `cd`, `popd` with operands); a later
 * absolute `cd` resolves again. `cd -` goes back to the place before the last move, and a bare
 * `popd` to the place before the `pushd` it matches; with no earlier move in the command, or
 * after a move or `pushd` that may not have taken effect, that place is unresolved. A command linked by `&&` (or a `then` / `do` body) runs only
 * where the command before it succeeded, so after a move it runs only at the target. Any other
 * command after a move that may not take effect sees the place before the move as an option
 * beside its target: a move that is not `sure` (after `&&` or `||`, conditional, in a loop,
 * branch, function body, pipeline or background job) or has more than one operand. `pushd -n`
 * does not move. A target that does not exist fails the move, so the place stays, with the
 * target's nearest existing parent folder as a second option; a target an earlier literal
 * `mkdir` makes resolves, and when another earlier command could have created it
 * (`MAKES_NO_DIR`), the move is unresolved. A move holds within its own subshell scope.
 */
function commandPlaces(cmds, where = {}) {
  const places = new Map();
  // each folder a literal `mkdir` makes, with the index of the first command that makes it
  const made = new Map();
  let others = false;
  const unchained = { chain: null, chainPrev: null, chainStack: null };
  return cmds.map((c, i) => {
    let at = { options: [[]], prev: null, stack: [], fresh: [], ...unchained };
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
        const m = movedTo(dirs, arg, c, i, cmds, where, { fresh: at.fresh, made });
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
        const subs = c.prefix.filter((p) => p.includes("\u0000")).length;
        const inner =
          w === `${name}=\u0000` && subs === 1 && soleSubstitution(cmds[i - 1], c, cmds[i - 2]);
        const rest = next.fresh.filter(([n]) => n !== name);
        const fresh = makesFreshFolder(inner) ? [[name, freshFolder(inner)]] : [];
        next = { ...next, fresh: [...rest, ...fresh] };
      }
    } else if (VARIABLE_SETTERS.has(c.program)) {
      const named = new Set(args.map((w) => /^[^=+]*/.exec(w)[0]));
      next = { ...next, fresh: next.fresh.filter(([n]) => !named.has(n)) };
    }
    places.set(own, next);
    return { options: base, made: (p) => made.has(p) && made.get(p) < i };
  });
}

/**
 * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
 * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
 * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
 * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
 * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
 * to depth 3. Each is `{ program, words, prefix, redirects, fdRedirects, stdinFile, dyn, vars,
 * scope, sure, link, inShell }`; `fdRedirects` are the targets of numbered `>` / `>>` redirects
 * other than fd 1, and `vars` names the variables whose values it expands (`lexShell`). `sure` is false when the command may not run in its own scope's shell: after `&&`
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
      vars: [...(item.vars || [])],
      scope: [...scope],
      ...runs,
    });
    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
    }
    const scripts = [];
    const split = prefix.findIndex(
      (w, i) => w === "-S" && prefix.slice(0, i).some((p) => p.replace(/^.*\//, "") === "env"),
    );
    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" ").replace(/\u0000/g, ""));
    if (program === "eval")
      scripts.push(
        words
          .slice(1)
          .join(" ")
          .replace(/\u0000/g, ""),
      );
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
 * its extension; it never reaches the advisory.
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
    if (evidenceExpired(st)) break;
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
      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
      shortFlags: ["f"],
      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
      refspecPrefix: "+",
      what: "git force-push",
      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
    },
    {
      id: "no-verify",
      kind: "git-no-verify",
      longFlag: "--no-verify",
      commitSub: "commit",
      commitShortFlag: "n",
      envAssign: "HUSKY=0",
      configKey: "core.hookspath",
      what: "skipping git hooks",
      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
    },
    {
      id: "privileged",
      kind: "priv",
      programs: ["sudo", "doas"],
      what: "privilege escalation",
      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
    },
    {
      id: "package-publish",
      kind: "program-ops",
      programs: ["pnpm", "npm", "bun"],
      operand: "publish",
      what: "package publish",
      fix: "NEVER publish a package from a run. Ask the user to publish it.",
    },
    {
      id: "gh-repo-delete",
      kind: "gh-ops",
      program: "gh",
      subcommands: ["repo delete"],
      what: "gh repo delete",
      fix: "NEVER delete a repository from a run.",
    },
    {
      id: "text-ceiling-update",
      kind: "words",
      heads: ["bkit:text:ceiling"],
      subwords: ["update"],
      commands: ["pnpm bkit:text:ceiling update"],
      what: "the owner-only text ceiling update",
      fix: "NEVER run the text ceiling update: only the owner does. Cut words instead.",
    },
    {
      id: "manage-end",
      kind: "words",
      heads: ["bkit", "cli.js", "cli.ts"],
      subwords: ["manage", "end"],
      commands: ["bkit manage end", "pnpm bkit manage end"],
      what: "bkit manage end",
      fix: "NEVER end a manage run from the shell. The owner ends it.",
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
 * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
 * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
 * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
 */
function parseGit(words) {
  if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
  let i = 1;
  const tree = { dirs: [], workTree: null, gitDir: null };
  while (i < words.length && words[i].startsWith("-")) {
    const w = words[i];
    const next = words[i + 1];
    if (w === "-C" && next !== undefined) tree.dirs.push(next);
    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
  }
  const sub = words[i];
  if (!sub) return null;
  const spec = GIT_VALUE_OPTS[sub] || { short: "", long: [] };
  const long = new Set();
  const short = new Set();
  const args = [];
  let positionalOnly = false;
  let dashdash = false;
  for (let j = i + 1; j < words.length; j++) {
    const w = words[j];
    if (positionalOnly || w === "-" || !w.startsWith("-")) {
      args.push(w);
    } else if (w === "--") {
      positionalOnly = true;
      dashdash = true;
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
  return { sub, long, short, args, dashdash, tree };
}

/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
function gitDenyRule(words) {
  const g = parseGit(words);
  if (!g) return null;
  for (const rule of SHELL_DENY_TABLE) {
    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
    const hasLong = rule.longFlags.some((f) => g.long.has(f));
    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
    if (hasLong || hasShort || hasRefspec) {
      return { id: rule.id, what: rule.what, fix: rule.fix };
    }
  }
  return null;
}

/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
function gitGlobalConfigs(words) {
  const out = [];
  let i = 1;
  while (i < words.length && words[i].startsWith("-")) {
    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
  }
  return out;
}

/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
function skipsGitHooks(rule, c, g) {
  if (!g) return false;
  if (g.long.has(rule.longFlag)) return true;
  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
  if (c.prefix.includes(rule.envAssign)) return true;
  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
  if (gitGlobalConfigs(c.words).some(isKey)) return true;
  return g.sub === "config" && g.args.some(isKey);
}

/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
function runsWords(rule, words) {
  for (let i = 0; i < Math.min(words.length, 4); i++) {
    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
  }
  return false;
}

/**
 * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
 * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
 * `bkit` admin commands), else null.
 */
function hardRule(c) {
  const g = parseGit(c.words);
  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
  for (const rule of SHELL_DENY_TABLE) {
    let hit = false;
    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
    else if (rule.kind === "priv") {
      hit = rule.programs.some(
        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
      );
    } else if (rule.kind === "program-ops") {
      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
    } else if (rule.kind === "gh-ops") {
      hit =
        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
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
 * `{ id, what, fix }` for a blocked command, else null.
 */
function denyRule(cmds) {
  for (const c of cmds) {
    const denied = gitDenyRule(c.words);
    if (denied) return denied;
    const { short, long, operands: ops } = optionsAndOperands(c.words);
    const hard = hardRule(c);
    if (hard) return hard;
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
        return { id: rule.id, what: rule.what, fix: rule.fix };
      }
      if (
        rule.kind === "chmod-root" &&
        c.program === rule.program &&
        (rule.shortFlags.some((ch) => short.has(ch)) ||
          rule.longFlags.some((lf) => long.has(lf))) &&
        worldWritable(ops[0] || "") &&
        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
      ) {
        return { id: rule.id, what: rule.what, fix: rule.fix };
      }
    }
  }
  return null;
}

// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
// in scope; `shellCommands`, `commandPlaces`, `newEvidence`, `checkoutTop`, `operands`,
// `VALUE_OPTIONS`, `ASSIGNING_HEADS`, `GIT_PLACE_ASSIGN`, `SHELLS`, `shellScriptSource`, `pathKind`,
// `nearestFolder`, `realPathOf` and `FRESH_FOLDER` from `guardrails-cmd.js` (plus optional
// `shellEditTargets` and `hasEditEvidence` from `guardrails-shell.js`); and `parseGit`,
// `runsWords` and `denyRule` from `guardrails-deny.js`, above it. Also holds the network-allowlist check for curl / wget and `webfetch`.

/** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;

/**
 * Declarative tier table shared by runtime `classifyShell` and install-time
 * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
 * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
 * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
 * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
 * then; with nothing at risk both run in a feature worktree and are refused once in the main
 * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
 * A failed or timed-out check counts as at risk, and so does an absent one, except that a
 * row's `noCheckTier` is the tier of a call that carries no check at all.
 */
const SHELL_TIER_TABLE = [
  {
    id: "git-reset-hard",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "reset",
    flags: { long: ["--hard"] },
    what: "git reset --hard",
  },
  {
    id: "git-clean",
    tier: "lost-work",
    backstop: false,
    kind: "git-clean",
    sub: "clean",
    forceShort: "f",
    forceLong: "--force",
    forced: true,
    dryRunShort: "n",
    dryRunLong: "--dry-run",
    commonClusters: ["-fd", "-fdx"],
    what: "git clean",
  },
  {
    id: "git-checkout-tree",
    tier: "lost-work",
    backstop: false,
    kind: "git-tree",
    sub: "checkout",
    canonical: "-- .",
    what: "git checkout of the whole tree",
  },
  {
    id: "git-restore-tree",
    tier: "lost-work",
    backstop: false,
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
    id: "git-checkout-file",
    tier: "lost-work",
    backstop: false,
    kind: "git-path",
    sub: "checkout",
    what: "git checkout of a file",
  },
  {
    id: "git-checkout-force",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "checkout",
    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
    what: "git checkout --force",
  },
  {
    id: "git-switch-force",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "switch",
    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
    what: "git switch --force",
  },
  {
    id: "git-restore-file",
    tier: "lost-work",
    backstop: false,
    kind: "git-path",
    sub: "restore",
    noCheckTier: "refuse-once",
    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
    what: "git restore of a file",
  },
  {
    id: "git-stash-drop",
    tier: "lost-work",
    always: true,
    kind: "git-sub",
    sub: "stash",
    arg0: ["drop", "clear"],
    what: "git stash drop",
  },
  {
    id: "git-worktree-remove-force",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "worktree",
    arg0: ["remove"],
    flags: { long: ["--force"], short: ["f"] },
    what: "git worktree remove --force",
  },
  {
    id: "git-branch-delete",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "branch",
    flags: { short: ["D"] },
    forcedDelete: true,
    what: "git branch -D",
  },
  {
    id: "git-stash-read",
    tier: "allow",
    backstop: false,
    kind: "git-sub",
    sub: "stash",
    arg0: ["list", "show"],
    what: "git stash list",
  },
  {
    id: "git-clean-plain",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-clean",
    sub: "clean",
    forceShort: "f",
    forceLong: "--force",
    forced: false,
    dryRunShort: "n",
    dryRunLong: "--dry-run",
    commonClusters: [],
    what: "git clean",
  },
  {
    id: "git-restore",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-sub",
    sub: "restore",
    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
    what: "git restore",
  },
  {
    id: "git-reset",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-sub",
    sub: "reset",
    what: "git reset",
  },
  {
    id: "git-stash-push",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-sub",
    sub: "stash",
    arg0: ["push", "save"],
    bare: true,
    what: "git stash push",
  },
  {
    id: "git-switch",
    tier: "refuse-once",
    onlyIn: "main",
    backstop: false,
    kind: "git-switch",
    sub: "switch",
    what: "a branch switch in the main checkout",
  },
  {
    id: "git-checkout-switch",
    tier: "refuse-once",
    onlyIn: "main",
    backstop: false,
    kind: "git-switch",
    sub: "checkout",
    what: "a branch switch in the main checkout",
  },
  {
    id: "decisions-apply-owner",
    tier: "ask",
    backstop: false,
    kind: "decisions-owner",
    programs: ["bkit"],
    cliScripts: ["cli.js", "cli.ts"],
    subwords: ["decisions", "apply"],
    flag: "--by",
    value: "owner",
    what: "bkit decisions apply --by=owner",
  },
  {
    id: "git-stash",
    tier: "refuse-once",
    backstop: false,
    kind: "git-sub",
    sub: "stash",
    what: "git stash",
  },
  {
    id: "git-push-production",
    tier: "production",
    backstop: false,
    kind: "git-sub",
    sub: "push",
    productionPush: true,
    what: "a git push to the default branch or a release tag",
  },
  {
    id: "push-fast",
    tier: "refuse-once",
    kind: "assigns",
    assignment: "BKIT_PUSH_FAST=1",
    what: "BKIT_PUSH_FAST=1, which makes every other test run on this machine wait",
  },
  {
    id: "git-push",
    tier: "refuse-once",
    kind: "git-sub",
    sub: "push",
    globalOpts: true,
    what: "git push",
  },
  {
    id: "git-rebase-interactive",
    tier: "refuse-once",
    kind: "git-rebase",
    sub: "rebase",
    shortFlag: "i",
    longFlag: "--interactive",
    what: "git rebase -i",
  },
  {
    id: "git-filter-branch",
    tier: "refuse-once",
    kind: "git-sub",
    sub: "filter-branch",
    colonOnly: true,
    what: "git filter-branch",
  },
  {
    id: "git-config-global",
    tier: "refuse-once",
    backstop: false,
    kind: "git-sub",
    sub: "config",
    flags: { long: ["--global", "--system"] },
    what: "git config --global",
  },
  {
    id: "brew-install",
    tier: "refuse-once",
    kind: "program-ops",
    programs: ["brew"],
    operand: "install",
    what: "brew install",
  },
  {
    id: "global-install",
    tier: "refuse-once",
    backstop: false,
    kind: "global-install",
    programs: ["npm", "pnpm", "yarn", "bun"],
    operands: ["install", "i", "add"],
    flags: ["-g", "--global"],
    what: "a global package install",
  },
  {
    id: "supabase-db-reset",
    tier: "refuse-once",
    backstop: false,
    kind: "words",
    heads: ["supabase"],
    subwords: ["db", "reset"],
    what: "supabase db reset",
  },
  {
    id: "docker-compose-down",
    tier: "refuse-once",
    backstop: false,
    kind: "words",
    heads: ["docker"],
    subwords: ["compose", "down"],
    what: "docker compose down",
  },
  {
    id: "broad-kill",
    tier: "refuse-once",
    backstop: false,
    kind: "kill",
    programs: ["pkill", "killall"],
    what: "a broad process kill",
  },
  {
    id: "gh-pr-close",
    tier: "refuse-once",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["pr close"],
  },
  {
    id: "gh-pr-merge",
    tier: "production",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["pr merge"],
  },
  {
    id: "gh-release-create",
    tier: "production",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["release create"],
  },
  {
    id: "gh-release-delete",
    tier: "production",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["release delete"],
  },
  {
    id: "tests-jump",
    tier: "refuse-once",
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
  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "tests-jump");
  if (!rule) return false;
  return words.some((w, i) => {
    const base = programName(w);
    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
  });
}

/** Whether a parsed git invocation carries one of a row's `flags` (`{ long, short }`). */
function gitHasFlag(g, flags) {
  return (
    (flags.long || []).some((f) => g.long.has(f)) || (flags.short || []).some((f) => g.short.has(f))
  );
}

/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
function forcedBranchDelete(g) {
  const del = g.short.has("d") || g.long.has("--delete");
  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
}

const PRODUCTION_BRANCH = "main";

/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
function productionBranch() {
  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
    ? "main"
    : PRODUCTION_BRANCH;
}

/**
 * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
 * bare or remote-only push whose branch is not named, or a refspec whose target is the default
 * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
 * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
 * refspec target.
 */
function pushIsProduction(g) {
  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
  if (g.args.length <= 1) return true;
  const branch = productionBranch();
  return g.args.slice(1).some((spec) => {
    const target = spec
      .replace(/^\+/, "")
      .split(":")
      .pop()
      .replace(/^refs\/heads\//, "");
    return (
      target === branch ||
      target === "" ||
      target === "HEAD" ||
      target === "@" ||
      target.includes("*") ||
      target.startsWith("refs/tags/v") ||
      /^v\d+\.\d+/.test(target)
    );
  });
}

/** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
function gitRuleHits(rule, g, ctx, target) {
  if (rule.sub !== g.sub) return false;
  if (rule.productionPush) return pushIsProduction(g);
  if (rule.kind === "git-sub") {
    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
      return false;
    }
    const u = rule.unstageOnly;
    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
      return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
    }
    return (
      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
    );
  }
  if (rule.kind === "git-path") {
    const u = rule.unstageOnly;
    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
    }
    if (g.args.length === 0) return false;
    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
    if (rule.sub !== "checkout" || g.dashdash) return true;
    return (
      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
    );
  }
  if (rule.kind === "git-switch")
    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
  if (rule.kind === "git-clean") {
    if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
    return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
  }
  if (rule.kind === "git-tree") {
    if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return false;
    if (!rule.stagedLong) return true;
    const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
    const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
    return !staged || worktree;
  }
  return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
}

/**
 * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
 * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
 */
function flagValueIs(words, flag, value) {
  return words.some((w, i) => {
    let given = null;
    if (w === flag) given = words[i + 1];
    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
  });
}

/**
 * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
 * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
 * counts as bkit.
 */
function ownerAnswerHead(rule, c) {
  return c.words.findIndex((w, i) => {
    const base = programName(w);
    const head =
      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
  });
}

/** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
function tierRuleHits(rule, c, g, ops, ctx, target) {
  switch (rule.kind) {
    case "git-sub":
    case "git-clean":
    case "git-tree":
    case "git-path":
    case "git-switch":
    case "git-rebase":
      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
    case "decisions-owner":
      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
    case "program-ops":
      return rule.programs.includes(c.program) && ops[0] === rule.operand;
    case "global-install":
      return (
        rule.programs.includes(c.program) &&
        rule.operands.includes(ops[0]) &&
        c.words.some((w) => rule.flags.includes(w))
      );
    case "kill":
      return rule.programs.includes(c.program);
    case "words":
      return runsWords(rule, c.words);
    case "gh-ops":
      return (
        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
      );
    case "tests-jump":
      return isTestsJump(c.words);
    case "assigns":
      return (
        (c.prefix || []).includes(rule.assignment) ||
        (ASSIGNING_HEADS.has(c.program) && c.words.includes(rule.assignment))
      );
    default:
      return false;
  }
}

/**
 * `{ rule, g, target, made }` for the `SHELL_TIER_TABLE` row each parsed command matches
 * first, in command order, once per place it may run in. `g` is its git parse and `made` the
 * folders made before it (`commandPlaces`). `places` is `commandPlaces` for `cmds`, when the
 * caller has it.
 */
function tierHits(cmds, location, ctx, places = null) {
  const out = [];
  if (!places) {
    const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
    places = commandPlaces(cmds, { cwd, top: checkoutTop(ctx) });
  }
  cmds.forEach((c, i) => {
    const g = parseGit(c.words);
    const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
    // one hit per place the command may run in, so a place at risk makes the command at risk
    for (const dirs of places[i].options) {
      const at = { dirs };
      const base = gitTarget({}, c, g, at);
      const rule = SHELL_TIER_TABLE.find(
        (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
      );
      if (rule) out.push({ rule, g, target: gitTarget(rule, c, g, at), made: places[i].made });
    }
  });
  return out;
}

/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
const UNRESOLVABLE_PATH = /[$`~*?]/;

/**
 * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
 * the cwd) for the `cd` / `pushd` moves before it (`at`, one option of `commandPlaces`), a `-C` chain, a
 * `--work-tree`, or the path `git worktree remove` names, and `null` when the guard cannot
 * resolve it (an unresolved move, `--git-dir` alone, `GIT_DIR` or `GIT_WORK_TREE` set on
 * the command, a variable or a glob).
 */
function gitTarget(rule, c, g, at) {
  if (!g) return undefined;
  if (at.dirs === null) return null;
  const tree = g.tree;
  const dirs = [...at.dirs, ...tree.dirs];
  if (tree.workTree !== null) dirs.push(tree.workTree);
  else if (tree.gitDir !== null) return null;
  if ((c.prefix || []).some((w) => GIT_PLACE_ASSIGN.test(w))) return null;
  if (rule.id === "git-worktree-remove-force") {
    if (g.args[1] === undefined) return null;
    dirs.push(g.args[1]);
  }
  if (dirs.length === 0) return undefined;
  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
}

/** The folder git commands run in from `ctx` (the cwd `withGuardContext` checks from). */
function guardCwd(ctx) {
  return (ctx && (ctx.cwd || ctx.root)) || process.cwd();
}

/** The top folder of the checkout that holds the existing folder `dir` (a `.git` in it or above), else null. */
function checkoutHolding(dir) {
  for (let d = dir; ; d = path.dirname(d)) {
    if (pathKind(path.join(d, ".git")) !== "missing") return d;
    if (path.dirname(d) === d) return null;
  }
}

/**
 * The target a git row checks when its folder does not exist yet but the command makes it (a
 * `mktemp -d` folder, or one a literal `mkdir` before it makes: `made` from `commandPlaces`):
 * the nearest existing folder above it when a checkout holds that, as `{ dirs, whole: true }`
 * (the whole tree is checked), else false (no checkout, nothing to lose). Any other `target`
 * comes back unchanged.
 */
function madeTarget(target, ctx, made) {
  if (!target || typeof fs === "undefined") return target;
  const abs = path.resolve(guardCwd(ctx), ...target.dirs);
  if (pathKind(abs) !== "missing") return target;
  const near = nearestFolder(abs);
  let isMade = abs.includes(FRESH_FOLDER);
  for (let d = abs; !isMade && d !== near; d = path.dirname(d)) isMade = Boolean(made && made(d));
  if (!isMade) return target;
  return checkoutHolding(near) === null ? false : { dirs: [near], whole: true };
}

/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
function rowAtRisk(hit, ctx) {
  const { rule, g } = hit;
  if (rule.always || !ctx) return true;
  if (hit.target === null) return true;
  const target = madeTarget(hit.target, ctx, hit.made);
  if (target === false) return false;
  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
  const side = g.long.has("--theirs") || g.long.has("--ours");
  if (
    rule.kind === "git-path" &&
    side &&
    typeof ctx.pathsUnmerged === "function" &&
    ctx.pathsUnmerged(g.args, target) === true
  ) {
    return false;
  }
  if (rule.id === "git-branch-delete") {
    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
  }
  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
  const flags = [...g.short].map((s) => "-" + s);
  // a checkout without `--` may name a branch or a path, so it checks the whole tree
  const named = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout");
  const paths = named && !(target && target.whole) ? g.args : [];
  return ctx.workAtRisk(paths, flags, target) !== false;
}

/**
 * Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names;
 * `feature` for a folder the command makes outside any checkout (`madeTarget`).
 */
function hitLocation(hit, location, ctx) {
  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
  const target = madeTarget(hit.target, ctx, hit.made);
  if (target === false) return "feature";
  return ctx.targetLocation(target) || location;
}

/**
 * `ctx` with `workAtRisk` asking each checkout once per call: a whole-tree check is keyed by the
 * checkout that holds the target folder (`checkoutHolding`), a check of named paths by the
 * folder they are relative to.
 */
function sharedChecks(ctx) {
  if (!ctx || typeof ctx.workAtRisk !== "function") return ctx;
  const asked = new Map();
  const workAtRisk = (paths, flags, target) => {
    const dir = path.resolve(guardCwd(ctx), ...((target && target.dirs) || []));
    const where = paths.length === 0 && pathKind(dir) === "folder" ? checkoutHolding(dir) : null;
    const key = JSON.stringify([where || dir, flags, paths]);
    if (!asked.has(key)) asked.set(key, ctx.workAtRisk(paths, flags, target));
    return asked.get(key);
  };
  return { ...ctx, workAtRisk };
}

/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
function hitTier(hit, location, ctx) {
  const rule = hit.rule;
  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
  const risk = rowAtRisk(hit, ctx);
  if (rule.tier === "lost-work" && risk) return "hard";
  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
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

/** Interpreter options whose value is inline code, never a file (`node -e 'r.key'`). */
const INLINE_CODE_OPTIONS = {
  node: ["-e", "--eval", "-p", "--print"],
  python: ["-c"],
  python3: ["-c"],
};

/** Whether a grep / sed / awk invocation takes its pattern or script from an option. */
function patternFromOption(words) {
  return words.some((w) => /^-[a-zA-Z]*[ef]/.test(w) || /^--(?:regexp|expression|file)\b/.test(w));
}

/**
 * The first secret file the parsed commands read (`cat .bkit/.env`, `grep KEY .env.local`,
 * `source .env`, `curl -d @.env ...`, `wc -l < .env`) as `{ path, kind }`, else null. Not
 * reads: a redirect target (`> .env`), a copy destination, a grep or `git grep` pattern
 * (`grep -rn ".env" docs`), a `jq` / `yq` filter, inline code (`node -e`, `python -c`, a
 * shell's `-c` script, whose commands are checked on their own), and anything
 * `NON_READING_HEADS` runs.
 */
function shellSecretRead(cmds) {
  for (const c of cmds) {
    const words = c.words;
    const head = c.program;
    if (!head || NON_READING_HEADS.has(head)) continue;
    if (c.stdinFile && secretFileKind(c.stdinFile)) {
      return { path: c.stdinFile, kind: secretFileKind(c.stdinFile) };
    }
    const positionals = words.flatMap((w, i) => (i > 0 && !w.startsWith("-") ? [i] : []));
    const skip = new Set();
    if (COPY_HEADS.has(head) && positionals.length > 1) skip.add(positionals.at(-1));
    // `git grep` reads its pattern the way `grep` does, from the word after `grep`.
    const g = head === "git" ? parseGit(words) : null;
    const at = g && g.sub === "grep" ? words.indexOf("grep", 1) : 0;
    const searcher = at ? "grep" : head;
    // The pattern or filter is the first operand, past option values (`grep -A 2 PATTERN`).
    if (FILTER_HEADS.has(head) || (PATTERN_HEADS.has(searcher) && !patternFromOption(words))) {
      skip.add(words.indexOf(operands(words.slice(at + 1), VALUE_OPTIONS[searcher])[0], at + 1));
    }
    // Inline code is not a file; a shell's `-c` script is parsed as commands of its own.
    const script = INLINE_CODE_OPTIONS[head]
      ? words.findIndex((w, i) => i > 0 && INLINE_CODE_OPTIONS[head].includes(words[i - 1]))
      : SHELLS.has(head)
        ? words.indexOf(shellScriptSource(words).script, 1)
        : -1;
    if (script > 0) skip.add(script);
    for (let i = 1; i < words.length; i++) {
      if (skip.has(i)) continue;
      // Then the whole word: a `{a,b}` glob holds a comma.
      for (const part of [...words[i].split(/[=:@,]/), words[i]]) {
        const kind = secretFileKind(part);
        if (kind) return { path: part, kind };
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

/** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
function namesEnvFile(word) {
  return secretFileKind(word) === "env";
}

/** Options that upload the file named by their value (`curl -T`, `wget --post-file`). */
const UPLOAD_OPTIONS = new Set(["-T", "--upload-file", "--post-file", "--body-file"]);

/**
 * The file `names` accepts that one parsed command sends off the machine, else null: an
 * `@file` word of any program (`curl -d @key.pem`, `-F f=@key.pem`), a curl / wget upload
 * option's value, or a local source operand of `scp` / `rsync` whose destination is
 * `host:...`.
 */
function fileSentBy(c, names) {
  const words = c.words;
  for (let i = 1; i < words.length; i++) {
    const at = /(?:^-[A-Za-z]|^|=)@([^;]+)/.exec(words[i]);
    if (at && names(at[1])) return at[1];
    const eq = words[i].startsWith("--") ? words[i].indexOf("=") : -1;
    const [name, value] =
      eq > 0 ? [words[i].slice(0, eq), words[i].slice(eq + 1)] : [words[i], words[i + 1]];
    const uploads = (c.program === "curl" || c.program === "wget") && UPLOAD_OPTIONS.has(name);
    if (uploads && names(value)) return value;
  }
  if (c.program !== "scp" && c.program !== "rsync") return null;
  const remote = (w) => /^[^/]*:/.test(w);
  const ops = operands(words.slice(1), VALUE_OPTIONS[c.program]);
  if (ops.length < 2 || !remote(ops.at(-1))) return null;
  return ops.slice(0, -1).find((w) => !remote(w) && names(w)) || null;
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
    const key = fileSentBy(c, mayNameKeyFile) || keyPrintedByTool(c) || keyPrintedByReader(c);
    if (key) return key;
  }
  return null;
}

/** Whether one parsed command is a curl / wget call that sends a request body (`-d`, `-F`, `--data*`, `--post-data`, `--json`). */
function sendsRequestBody(c) {
  if (c.program !== "curl" && c.program !== "wget") return false;
  return c.words.some(
    (w) =>
      /^-[A-Za-z]*[dFT]$/.test(w) || /^--(?:data|form|json|post-data|body-data|upload)/.test(w),
  );
}

/**
 * The env file one of the parsed commands sends off the machine, else null: a file operand
 * (`curl -T .env ...`, `scp .env host:`), or its values, read by one command of the line
 * and sent by another (`curl -d "$(cat .env)" ...`, `cat .env | curl -d @- ...`), or read
 * by a `$(…)` inside a curl / wget header or address (`curl "https://h/?k=$(cat .env)"`).
 */
function envSentOffMachine(cmds) {
  for (const c of cmds) {
    const file = fileSentBy(c, namesEnvFile);
    if (file) return file;
  }
  const sends = cmds.some(sendsRequestBody);
  for (const c of cmds) {
    const read = shellSecretRead([c]);
    if (!read || read.kind !== "env") continue;
    if (sends || substitutedIntoFetch(cmds, c)) return read.path;
  }
  return null;
}

/** Whether `inner` runs inside a `$(…)` substitution that is a word of a curl / wget call in `cmds`. */
function substitutedIntoFetch(cmds, inner) {
  return cmds.some(
    (c) =>
      (c.program === "curl" || c.program === "wget") &&
      c.words.some((w) => w.includes("\u0000")) &&
      c.scope.length < inner.scope.length &&
      c.scope.every((s, i) => inner.scope[i] === s),
  );
}

/** A variable name that holds a secret: one ending in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`, in any case. */
const SECRET_VAR_NAME = /_(?:TOKEN|KEY|SECRET|PASSWORD|PAT)$/i;

/** The first secret-named variable (`SECRET_VAR_NAME`) whose value one parsed command expands, else null. */
function secretVarIn(c) {
  return (c.vars || []).find((name) => SECRET_VAR_NAME.test(name)) || null;
}

/** A host name that is this machine: `localhost`, a `*.localhost` name or a `127.x.x.x` address. */
const LOOPBACK_HOST = /^(?:localhost|[a-z0-9.-]+\.localhost|127(?:\.\d{1,3}){3})$/i;

/** Whether a parsed curl / wget call names at least one URL host and every one is loopback (`LOOPBACK_HOST`). */
function fetchesOnlyLoopback(c) {
  const hosts = extractUrlHosts([c]);
  return hosts.length > 0 && hosts.every((h) => LOOPBACK_HOST.test(h));
}

/**
 * The secret-named variable whose value a curl / wget call would send to a host off the
 * network allowlist, or to a host it cannot read, else null: expanded by the call itself (a
 * word, here-string or heredoc: `curl -H "Authorization: Bearer $GH_TOKEN" ...`), by a
 * `$(…)` inside it, or by another command of the line when the call sends a request body
 * (`echo "$GH_TOKEN" | curl -d @- ...`). A call whose every host is on the list, or is this
 * machine (`fetchesOnlyLoopback`), may carry one. `dirs` locate the allowlist (`hookContext`).
 */
function secretVarSentOffList(cmds, dirs) {
  const fetches = cmds.filter((c) => usesFetch([c]));
  const offList = fetches.filter((c) => !curlWgetHostAllowed([c], dirs) && !fetchesOnlyLoopback(c));
  if (offList.length === 0) return null;
  for (const c of offList) {
    const name = secretVarIn(c);
    if (name) return name;
  }
  const sends = offList.some(sendsRequestBody);
  for (const c of cmds) {
    const name = fetches.includes(c) ? null : secretVarIn(c);
    if (name && (sends || substitutedIntoFetch(offList, c))) return name;
  }
  return null;
}

/**
 * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
 * `sh -c '…'`, `$(…)`, backticks and `( … )`.
 *
 * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
 */
function usesFetch(cmds) {
  return cmds.some((c) => c.program === "curl" || c.program === "wget");
}

/** Repo-relative path of the install-written network allowlist every host's hook reads. */
const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");

/**
 * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
 * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
 * ends that walk. null when none is found.
 */
function findNetworkAllowlist(dirs) {
  for (const start of dirs) {
    let dir = path.resolve(start);
    for (;;) {
      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
      if (fs.existsSync(file)) return file;
      const parent = path.dirname(dir);
      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
      dir = parent;
    }
  }
  return null;
}

/**
 * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
 * resolved network allowlist (the shipped egress registry union the consumer's
 * `allowed-domains`); every host's hook reads it, found from the hook call's
 * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
 * this returns empty and every host is treated as unknown.
 */
function loadNetworkAllowlistBases(dirs) {
  const bases = new Set();
  try {
    const p = findNetworkAllowlist(dirs);
    if (p) {
      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
      const domains = Array.isArray(doc.domains) ? doc.domains : [];
      for (const d of domains) {
        const b = String(d).replace(/^\*\./, "").trim();
        if (b) bases.add(b);
      }
    }
  } catch {
    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
  }
  return bases;
}

/**
 * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
 * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
 *
 * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
 * `pkg.json`) is never read as a URL.
 */
function extractUrlHosts(cmds) {
  const hosts = [];
  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
    // Authority ends at the first /, ? or #.
    let authority = m[1].split(/[/?#]/)[0];
    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
    const at = authority.lastIndexOf("@");
    if (at >= 0) authority = authority.slice(at + 1);
    // Strip port.
    authority = authority.split(":")[0];
    if (authority) hosts.push(authority.toLowerCase());
  }
  return hosts;
}

/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
function hostMatchesBase(host, base) {
  const b = String(base).toLowerCase();
  return host === b || host.endsWith("." + b);
}

/**
 * True when EVERY URL the parsed commands fetch targets an allowlisted host.
 *
 * Only each URL's host is consulted, never the rest of the command (query params,
 * headers). No parseable URL, or any host off the list → false. `dirs` locate the
 * allowlist (`hookContext`).
 */
function curlWgetHostAllowed(cmds, dirs) {
  const hosts = extractUrlHosts(cmds);
  if (hosts.length === 0) return false;
  const bases = loadNetworkAllowlistBases(dirs);
  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
}

/** A shell write target relative to `root` when absolute, `/` separated and normalized (`.` for the root). */
function rootRelative(target, root) {
  let rel = String(target || "").replace(/\\/g, "/");
  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
  return path.posix.normalize(rel);
}

/**
 * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
 * (relative to `root` when absolute). A deletion (`removes`) also counts for a folder that
 * holds one: `docs`, `.bkit` or the root itself. The edit-tool hooks carry the same file
 * pattern in `gateguard-engine.js`.
 */
function isLedgerTarget(target, root, removes) {
  const rel = rootRelative(target, root);
  if (/^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(rel)) return true;
  return removes === true && /^(?:\.|docs|\.bkit)\/?$/.test(rel);
}

// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
const LIVE_FILE_PATTERNS = [
  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
];

/** The folders that hold a live file (`LIVE_FILE_PATTERNS`): deleting one deletes the files in it. */
const LIVE_FILE_FOLDERS = [
  /^\.claude(?:\/hooks)?\/?$/,
  /^\.cursor(?:\/hooks)?\/?$/,
  /^\.codex(?:\/hooks|\/rules)?\/?$/,
  /^\.opencode(?:\/plugins?)?\/?$/,
  /^\.agents(?:\/plugins(?:\/[^/]+(?:\/hooks)?)?)?\/?$/,
];

/**
 * Whether a shell write target is a live hook or permission file (relative to `root` when
 * absolute). A deletion (`removes`) also counts for a folder that holds one
 * (`LIVE_FILE_FOLDERS`, or the root itself).
 */
function isLiveFileTarget(target, root, removes) {
  const rel = rootRelative(target, root);
  if (LIVE_FILE_PATTERNS.some((re) => re.test(rel))) return true;
  return removes === true && (rel === "." || LIVE_FILE_FOLDERS.some((re) => re.test(rel)));
}

/**
 * The folders a shell write is checked against, each as spelled and with its symlinks resolved:
 * the evidence root, the workspace root, the cwd (so a project in a subfolder of a bigger
 * repository keeps its own) and the main checkout's top folder (`ctx.guard.commonDir`, so a
 * linked worktree cannot reach the main checkout's files).
 */
function protectedRoots(ctx, st) {
  const common = ctx && ctx.guard && ctx.guard.commonDir;
  const main = common && path.basename(common) === ".git" ? path.dirname(common) : null;
  const list = [st.root, ctx && ctx.root, ctx && ctx.cwd, main].filter(Boolean);
  return [...new Set(list.flatMap((r) => [path.resolve(r), realPathOf(path.resolve(r))]))];
}

/** The most folder entries one call reads to find a protected file in a deleted folder. */
const HOLDS_LIMIT = 2000;

/**
 * Whether the folder `abs` (under `root`) holds a file `isTarget` protects, searching only the
 * folders that can hold one. A folder that does not exist, or is a file, holds none; a folder
 * the guard cannot read, a search past `HOLDS_LIMIT` entries, or no file system counts as
 * holding one.
 */
function holdsProtected(abs, root, isTarget) {
  const kind = pathKind(abs);
  if (kind === "missing" || kind === "file") return false;
  if (kind === null) return true;
  const stack = [abs];
  let read = 0;
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      // a folder the guard cannot read may hold one
      return true;
    }
    read += entries.length;
    if (read > HOLDS_LIMIT) return true;
    for (const e of entries) {
      const p = path.join(dir, e.name);
      const isFile = isTarget(p, root, false);
      if (isFile && !e.isDirectory()) return true;
      if (e.isDirectory() && (isFile || isTarget(p, root, true))) stack.push(p);
    }
  }
  return false;
}

/** A path that can be a protected file or folder: it names a protected folder or is a `.jsonl` file. */
const PROTECTED_NAME =
  /(?:^|[\\/])(?:docs|\.bkit|\.claude|\.cursor|\.codex|\.opencode|\.agents)(?:[\\/]|$)|\.jsonl$/;

/**
 * The paths of `written` (`{ path, removes }`) that can match a protected file or folder under
 * `roots` (`protectedRoots`), each once, as spelled and with the symlinks of its folder resolved
 * (one look per folder): a `PROTECTED_NAME` path, or a deleted root folder.
 */
function protectedCandidates(written, roots) {
  const realDirs = new Map();
  const names = new Set(roots.map((r) => path.basename(r)));
  const seen = new Set();
  const out = [];
  for (const w of written) {
    const key = (w.removes ? "-" : "+") + w.path;
    if (seen.has(key)) continue;
    seen.add(key);
    const dir = path.dirname(w.path);
    let real = realDirs.get(dir);
    if (real === undefined) realDirs.set(dir, (real = realPathOf(dir)));
    const spellings = real === dir ? [w.path] : [w.path, path.join(real, path.basename(w.path))];
    for (const p of spellings) {
      const root = w.removes && (roots.includes(p) || names.has(path.basename(p)));
      if (root || PROTECTED_NAME.test(p)) out.push({ path: p, removes: w.removes });
    }
  }
  return out;
}

/**
 * The first of `candidates` (`protectedCandidates`) that `isTarget` (`isLedgerTarget`,
 * `isLiveFileTarget`) matches under `roots` (`protectedRoots`): `{ rel, folder, removes }`,
 * `folder` for a deleted folder that holds a protected file (`holdsProtected`); else null.
 */
function protectedWrite(candidates, roots, isTarget) {
  for (const { path: p, removes } of candidates) {
    const file = roots.find((r) => isTarget(p, r, false));
    if (file) return { rel: rootRelative(p, file), folder: false, removes };
    if (!removes) continue;
    const folder = roots.find((r) => isTarget(p, r, true) && holdsProtected(p, r, isTarget));
    if (folder) return { rel: rootRelative(p, folder), folder: true, removes: true };
  }
  return null;
}

/** The `what` of a protected write `hit` (`protectedWrite`): `one` names the file kind, `held` what a folder holds. */
function protectedWhat(hit, one, held) {
  if (!hit.folder) return `a shell ${hit.removes ? "deletion of" : "write to"} ${hit.rel}, ${one}`;
  if (hit.rel === ".")
    return `a shell deletion of the project's top folder, which holds the ${held}`;
  return `a shell deletion of ${hit.rel}, a folder that holds ${held}`;
}

/** Hosts that can show a prompt to the person in the chat. */
const PROMPTING_HOSTS = ["claude", "cursor"];

/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];

/**
 * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
 * words joined by `&&`, so any other command may run without a prompt.
 */
function codexReadsCommand(text) {
  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
}

/**
 * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
 * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
 * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
 */
function ownerAnswerGlobs(rule) {
  return rule.programs.flatMap((program) => {
    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
    return [answer, `cd * && ${answer}`];
  });
}

/**
 * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
 * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
 */
function opencodeOwnerPolicies(rule) {
  return ownerAnswerGlobs(rule).map((glob) => ({
    action: "experimental.tool.auto",
    resource: `shell:${glob}*`,
    effect: "deny",
  }));
}

/** The top folder of the checkout a call runs in. */
function callCheckout(ctx) {
  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
}

/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
function hostConfigText(file) {
  if (typeof fs === "undefined") return null;
  try {
    return fs.readFileSync(file, "utf8");
  } catch (err) {
    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
  }
}

/**
 * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
 * with no later row of the same action that has another effect: the last matching row wins. A
 * config that cannot be read or parsed does not.
 */
function opencodeConfigAsks(root) {
  let config;
  try {
    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
  } catch (err) {
    if (err instanceof SyntaxError) return false;
    throw err;
  }
  if (!config || !Array.isArray(config.policies)) return false;
  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
  const { action, effect } = wanted[0];
  const held = config.policies.filter((p) => p && p.action === action);
  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
  return wanted.every((row) => last.some((p) => p.resource === row.resource));
}

/**
 * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
 * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
 * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
 * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
 * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
 */
function opencodeOverride(root, cwd) {
  const env = process.env;
  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
  const above = (dir) =>
    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
  const files = [
    ...pair(
      env.OPENCODE_CONFIG_DIR ||
        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
    ),
    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
    ...[cwd, ...above(cwd)].flatMap(pair),
    ...above(root)
      .filter((dir) => !opencodeConfigAsks(dir))
      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
  ];
  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
  const found = files.find((file) => mayAllow(hostConfigText(file)));
  if (found) return found;
  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
}

/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
function codexRulesAsk(root) {
  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
}

/**
 * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
 * managed run, as the step that changes it; null when bkit's own hook asks there
 * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
 */
function ownerPromptGap(host, command, ctx) {
  if (OWNER_ASK_HOSTS.includes(host)) return null;
  if (host === "codex") {
    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
    if (!reviewer) {
      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
    }
    if (reviewer !== "user") {
      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
    }
    if (!codexRulesAsk(callCheckout(ctx))) {
      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
    }
    if (codexReadsCommand(command.trim())) return null;
    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
  }
  if (host === "opencode") {
    const root = callCheckout(ctx);
    if (!opencodeConfigAsks(root)) {
      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
    }
    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
    );
    if (skip) {
      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
    }
    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
    if (override) {
      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
    }
    // the rows' globs match the command as written, with one space between words
    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
  }
  return "No setting of this host lifts this.";
}

/**
 * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
 * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
 * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
 * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
 * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
 * pinned path.
 */
function ownerBkitPath(ctx) {
  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
  const canLook = typeof fs !== "undefined" && typeof require === "function";
  let common = ctx && ctx.guard && ctx.guard.commonDir;
  if (!common && canLook) {
    const env = { ...process.env };
    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
    const run = require("node:child_process").spawnSync(
      "git",
      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
    );
    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
  }
  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
  const pinned = path.join(main, "node_modules", ".bin", "bkit");
  if (!canLook || fs.existsSync(pinned)) return pinned;
  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
    if (dir === "") continue;
    const candidate = path.join(dir, "bkit");
    try {
      fs.accessSync(candidate, fs.constants.X_OK);
      return candidate;
    } catch {
      // not executable here: try the next PATH folder
    }
  }
  return pinned;
}

/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
const OWNER_STANDARD_FORM =
  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;

/**
 * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
 * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
 */
function isStandardOwnerAnswer(text, cmds, bkit, host) {
  const m =
    host === "codex"
      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
          text,
        )
      : OWNER_STANDARD_FORM.exec(text);
  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
  const answer = cmds[cmds.length - 1];
  const lead = cmds.slice(0, -1);
  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
  return (
    Boolean(answer) &&
    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
    answer.prefix.length === 0
  );
}

/** A word that holds no shell syntax, so it needs no quotes. */
const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;

/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
function shellWord(word) {
  if (SHELL_PLAIN_WORD.test(word)) return word;
  return "'" + word.split("'").join("'\\''") + "'";
}

/**
 * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
 * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
 */
function ownerRetry(rule, cmds, bkit, host) {
  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
  const head = c ? ownerAnswerHead(rule, c) : -1;
  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
  const flags = rest.filter(
    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
  );
  return [
    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
    ...flags.map(shellWord),
  ].join(" ");
}

/** A hard-deny verdict: refused on every call, on every host. */
function hardVerdict(parts) {
  return { tier: "deny", table: "hard", ...parts };
}

/**
 * The tier a trimmed command falls in, first match wins:
 *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
 *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
 *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
 *                                   the same command's edit evidence `edits`);
 *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
 *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
 *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
 *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
 *                                   other hosts, whose own rule asks. In a managed run it is a
 *                                   hard deny where `ownerPromptGap` finds the host may not ask.
 *                                   An owner answer chained with another guarded command, or in
 *                                   any other form, is a hard deny whose `fix` names the
 *                                   standard form;
 *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
 *   null                          — nothing to say (the allow tier).
 * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
 * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
 * cleanup row runs in a feature worktree and is refused once in the main checkout
 * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
 * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
 * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
 * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
 */
function classifyShell(c, host, ctx) {
  if (!c) return null;
  const st = newEvidence(ctx);
  const cmds = shellCommands(c, st);
  const denied = denyRule(cmds);
  if (denied) return { tier: "deny", table: "hard", ...denied };
  const keyRead = privateKeyContentRead(cmds);
  if (keyRead) {
    return hardVerdict({
      id: "key-read",
      what: `a command that exposes the content of ${keyRead}, a private-key file`,
      fix: "NEVER read or send private keys through the shell. Ask the user to run the step that needs the key.",
    });
  }
  const envSent = envSentOffMachine(cmds);
  if (envSent) {
    return hardVerdict({
      id: "env-upload",
      what: `a command that sends ${envSent}, an env file, off the machine`,
      fix: "NEVER send a .env file or its values off the machine.",
    });
  }
  const secretVar = secretVarSentOffList(cmds, (ctx && ctx.dirs) || []);
  if (secretVar) {
    return hardVerdict({
      id: "secret-var-upload",
      what: `a curl / wget call that would send the secret value of $${secretVar} off the machine, to a host that is not on the network allowlist`,
      fix: "NEVER send a secret value to a host that is not on the network allowlist. Ask the user to run the step that needs it.",
    });
  }
  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
  const places = commandPlaces(cmds, { cwd: st.baseCwd, top: st.top });
  const hits = tierHits(cmds, guard.location, ctx, places);
  const rows = hits.map((h) => h.rule);
  const checks = sharedChecks(ctx);
  const tiers = hits.map((h) => hitTier(h, guard.location, checks));
  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
  if (ownerApply) {
    const other =
      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
      shellSecretRead(cmds) ||
      st.limit ||
      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
    if (other) {
      return hardVerdict({
        id: ownerApply.id,
        what: `${ownerApply.what} chained with another guarded command`,
        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
      });
    }
    const bkit = ownerBkitPath(ctx);
    const text = String(c).trim();
    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
      return hardVerdict({
        id: ownerApply.id,
        what: `${ownerApply.what} not in the standard form`,
        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
      });
    }
    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
    if (gap !== null) {
      return hardVerdict({
        id: ownerApply.id,
        what: ownerApply.what,
        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
      });
    }
  }
  const lostAt = tiers.indexOf("hard");
  if (lostAt >= 0) {
    // every hard hit is hard only because its checkout is unknown: committing would not help
    const unresolved = hits.every(
      (h, k) => tiers[k] !== "hard" || (h.target === null && !h.rule.always),
    );
    const lost = { id: rows[lostAt].id, what: rows[lostAt].what };
    if (unresolved) {
      return hardVerdict({
        ...lost,
        fix: "The guard cannot tell which checkout this acts on (a `cd`, `-C`, `GIT_DIR` or `GIT_WORK_TREE` it cannot resolve), so it counts as at risk. Run this git step as a call of its own, with a literal path to a folder that exists: `git -C /path/to/checkout ...`.",
      });
    }
    return hardVerdict({
      ...lost,
      fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
    });
  }
  if (st.limit === "depth" || st.limit === "command-size") {
    return hardVerdict({
      id: "analysis-limit",
      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
      fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
    });
  }
  // The parse limit, read before the edit analysis can add its own.
  const limit = st.limit;
  // A ledger or live-file write is hard even when a production or refused-once command runs beside it.
  const edits =
    typeof shellEditTargets === "function"
      ? { ...shellEditTargets(cmds, st, places), root: st.root }
      : null;
  const found = edits !== null && hasEditEvidence(edits);
  const written = edits
    ? st.written
    : cmds.flatMap((c) =>
        (c.fdRedirects || [])
          .filter((t) => !t.startsWith("&"))
          .map((t) => ({ path: path.resolve(st.baseCwd, t), removes: false })),
      );
  const roots = protectedRoots(ctx, st);
  const candidates = protectedCandidates(written, roots);
  const ledger = protectedWrite(candidates, roots, isLedgerTarget);
  if (ledger) {
    return hardVerdict({
      id: "ledger-write",
      what: protectedWhat(ledger, "a ledger file", "ledger files"),
      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
    });
  }
  const live = protectedWrite(candidates, roots, isLiveFileTarget);
  if (live) {
    return hardVerdict({
      id: "live-file-write",
      what: protectedWhat(live, "a live hook or permission file", "live hook and permission files"),
      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
    });
  }
  const production = rows.find((r) => r.tier === "production");
  if (production) {
    const id = production.id;
    const what = production.what || `${production.program} ${production.subcommands[0]}`;
    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
    return hardVerdict({
      id,
      what,
      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
    });
  }
  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
  }
  const once = rows[tiers.indexOf("refuse-once")];
  if (once) {
    return {
      tier: "refuse-once",
      id: once.id,
      what: once.what || `${once.program} ${once.subcommands[0]}`,
    };
  }
  const secret = shellSecretRead(cmds);
  if (secret) {
    return {
      tier: "refuse-once",
      id: "secret-read",
      kind: "secret",
      what: `a shell read of ${secret.path}`,
      path: secret.path,
    };
  }
  if (limit) {
    return {
      tier: "refuse-once",
      id: limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
      what: `a command whose analysis hit a limit (${limit}), so it could hide a guarded command`,
    };
  }
  const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
  if (offList) {
    const fetched = {
      tier: "refuse-once",
      id: "fetch",
      kind: "fetch",
      what: "an outbound fetch to a host off the network allowlist",
    };
    return found ? { ...fetched, edits } : fetched;
  }
  return found ? { tier: "edit", edits } : null;
}

// --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
// hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
// opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
// `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it, and uses
// `dedupKey` from `gateguard-engine.js` when the bundle has it.

/**
 * The read tier for a file path (`/` or `\` separated), first match wins:
 *   `{ tier: "hard", path }`        — a private-key file (`mayNameKeyFile`);
 *   `{ tier: "refuse-once", path }` — an env / secrets file: `.env`, `.env.*` except
 *                                     `.env.example`;
 *   null                            — nothing to say.
 */
function classifyRead(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  const kind = secretFileKind(p);
  if (kind === "key") return { tier: "hard", path: p };
  if (kind === "env") return { tier: "refuse-once", path: p };
  return null;
}

/**
 * `{ allow, reason }` for a classified read: a key file is refused on every call; an env file
 * is refused on the first call and runs on the identical retry by the same agent of the same
 * session, which is logged. `call` is `{ hookCtx, session, agent }` (`hookCtx` from `hookContext`). On the retry
 * `reason` is empty unless the retry log failed.
 */
function readVerdict(v, host, call) {
  const label = ADVICE_HOST_LABELS[host] || host;
  if (v.tier === "hard") {
    return {
      allow: false,
      reason: `Blocked by bkit ${label} guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
    };
  }
  const ctx = withGuardContext(call.hookCtx);
  const text = `bkit ${label} guardrails: reading ${v.path} may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.`;
  // One hold per agent where the host names it; a bundle without `dedupKey` (OpenCode, whose
  // subagents run in their own session) holds per session.
  const holdKey =
    typeof dedupKey === "function" ? dedupKey(call.session, call.agent) : call.session;
  return holdOrRetry(
    "guardrails",
    holdKey,
    JSON.stringify(["read", ctx.cwd || "", v.path]),
    text,
    {
      host,
      session: call.session,
      agent: call.agent,
      cwd: ctx.cwd,
      fid: ctx.guard.fid,
      rule: "env-read",
      command: `read ${v.path}`,
    },
    ctx.guard,
  );
}

// --- Guard context: shared across all five guardrails hooks (bkit renders it from one
// source). Tells a direct chat from a `/bkit-*` workflow or a bkit-manage run, and a feature
// worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
// open: an error leaves the call in a chat in a feature worktree.

// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
const GUARD_MONTH_RE = /^[0-9]{6}$/;
const GUARD_LOCK_IDLE_MS = 1800 * 1000;
const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];

/** The context a failed lookup yields. */
function guardDefault(root) {
  return { mode: "chat", location: "feature", fid: null, commonDir: null, root: root || null };
}

/** `{ commonDir, top }` of the repository at `cwd`, or null when git cannot say. */
function guardGit(cwd) {
  const env = { ...process.env };
  for (const key of GUARD_GIT_ENV) delete env[key];
  const run = require("node:child_process").spawnSync(
    "git",
    ["rev-parse", "--path-format=absolute", "--git-common-dir", "--show-toplevel"],
    { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
  );
  if (run.error || run.status !== 0) return null;
  const [commonDir, top] = String(run.stdout).split("\n");
  return commonDir && top ? { commonDir, top } : null;
}

/** Whether any manage run left an `active` marker, readable or not. */
function guardManaged(commonDir) {
  const dir = path.join(commonDir, "bkit-outbox", "manage");
  let parents = [];
  try {
    parents = fs.readdirSync(dir);
  } catch {
    // no manage folder: no managed run
  }
  for (const parent of parents) {
    try {
      if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) return true;
    } catch {
      // a marker that cannot be inspected counts as a managed run
      return true;
    }
  }
  return false;
}

/** Whether the workflow named by a lock line is IN_PROGRESS and stepped within the idle limit. */
function guardRunLive(mainRoot, month, fid, workflow) {
  const rel = path.join("docs", "plans", month, "logs", fid, "status.jsonl");
  const worktreeCopy = path.join(mainRoot, ".worktrees", fid, rel);
  const file = fs.existsSync(worktreeCopy) ? worktreeCopy : path.join(mainRoot, rel);
  let raw = "";
  try {
    raw = fs.readFileSync(file, "utf-8");
  } catch {
    // no status log: no evidence the holder is alive; the empty text shows no run
  }
  let status = null;
  let lastAt = null;
  for (const line of raw.split("\n")) {
    if (line.trim() === "") continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      // a malformed log shows no run
    }
    if (row === undefined) return false;
    if (!row || row.workflow !== workflow) continue;
    if (row.type === "workflow-started") status = "IN_PROGRESS";
    else if (row.type === "workflow-done" || row.type === "workflow-failed") status = "ended";
    if (typeof row.at === "string") lastAt = row.at;
  }
  const idle = lastAt ? Date.now() - Date.parse(lastAt) : Infinity;
  return status === "IN_PROGRESS" && idle < GUARD_LOCK_IDLE_MS;
}

/**
 * Whether `fid` (or, when null, any feature without its own `.worktrees/{FID}` folder) holds a
 * live workflow lock in the main checkout.
 */
function guardLockLive(mainRoot, fid) {
  const plans = path.join(mainRoot, "docs", "plans");
  let months = [];
  try {
    months = fs.readdirSync(plans).filter((m) => GUARD_MONTH_RE.test(m));
  } catch {
    // no plans folder: no lock
  }
  for (const month of months) {
    const logs = path.join(plans, month, "logs");
    let fids = [];
    try {
      fids = fid ? [fid] : fs.readdirSync(logs);
    } catch {
      // no logs folder in this month
      continue;
    }
    for (const candidate of fids) {
      // a feature running in its own worktree does not make the main checkout workflow context
      if (!fid && fs.existsSync(path.join(mainRoot, ".worktrees", candidate))) continue;
      try {
        const line = fs.readFileSync(path.join(logs, candidate, ".lock"), "utf-8").trim();
        const workflow = line.split(/\s+/)[1];
        if (workflow && guardRunLive(mainRoot, month, candidate, workflow)) return true;
      } catch {
        // no lock for this feature
      }
    }
  }
  return false;
}

/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
function guardIsMain(info) {
  return (
    path.basename(info.commonDir) === ".git" &&
    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
  );
}

/**
 * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
 * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
 * live; in the main checkout, any feature's) or `chat`. `location` is `main` or `feature`.
 */
function guardContext(ctx) {
  const start = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
  try {
    const info = guardGit(start);
    if (!info) return guardDefault(start);
    const mainRoot = path.dirname(info.commonDir);
    const isMain = guardIsMain(info);
    const slug = path.basename(info.top);
    const fid =
      !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
        ? slug
        : null;
    let mode = "chat";
    if (guardManaged(info.commonDir)) mode = "managed";
    else if (isMain ? guardLockLive(mainRoot, null) : fid && guardLockLive(mainRoot, fid)) {
      mode = "workflow";
    }
    return {
      mode,
      location: isMain ? "main" : "feature",
      fid,
      commonDir: info.commonDir,
      root: info.top,
    };
  } catch {
    // the lookup failed: a chat in a feature worktree, the least restrictive context
    return guardDefault(start);
  }
}

/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
function guardRunGit(cwd, args) {
  const env = { ...process.env };
  for (const key of GUARD_GIT_ENV) delete env[key];
  const run = require("node:child_process").spawnSync("git", args, {
    cwd,
    env,
    encoding: "utf-8",
    timeout: 2000,
    stdio: ["ignore", "pipe", "ignore"],
  });
  const ok = !run.error && run.status === 0;
  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
}

/**
 * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
 * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
 * counts as tracked.
 */
function guardNamesTrackedPath(cwd, names) {
  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
  if (run.failed) return true;
  if (run.status === 128) return false;
  return !run.ok || run.out.trim() !== "";
}

/**
 * Whether a destructive git command would throw away work: `git status` lists any change in
 * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
 * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
 */
function guardWorkAtRisk(cwd, paths, flags) {
  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
  if (paths && paths.length > 0) args.push("--", ...paths);
  const run = guardRunGit(cwd, args);
  if (!run.ok) return true;
  return run.out.trim() !== "";
}

/**
 * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
 * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
 * and no repository count as not unmerged.
 */
function guardPathsUnmerged(cwd, paths) {
  if (!paths || paths.length === 0) return false;
  const names = (args) => {
    const run = guardRunGit(cwd, args);
    if (!run.ok) return null;
    return run.out
      .split("\n")
      .filter((line) => line !== "")
      .map((line) => line.slice(line.indexOf("\t") + 1));
  };
  return paths.every((p) => {
    const unmerged = names(["ls-files", "-u", "--", p]);
    const tracked = names(["ls-files", "--stage", "--", p]);
    if (!unmerged || !tracked || unmerged.length === 0) return false;
    const set = new Set(unmerged);
    return tracked.every((t) => set.has(t));
  });
}

/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
function guardBranchAtRisk(cwd, names) {
  return (names || []).some((name) => {
    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
    return !remote.ok || remote.out.trim() === "";
  });
}

/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
function guardTargetDir(cwd, target) {
  return target ? path.resolve(cwd, ...target.dirs) : cwd;
}

/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
function guardTargetLocation(cwd, target) {
  const info = guardGit(guardTargetDir(cwd, target));
  return info ? (guardIsMain(info) ? "main" : "feature") : null;
}

/** `ctx` with its guard context under `guard` and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
function withGuardContext(ctx) {
  const guard = guardContext(ctx);
  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
  return {
    ...ctx,
    guard,
    workAtRisk: (paths, flags, target) =>
      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
    targetLocation: (target) => guardTargetLocation(cwd, target),
    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
  };
}

// --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
// it from one source); the Claude, Codex, Cursor and OpenCode guardrails hooks also include
// it for the hold-once functions (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`,
// `path` and `crypto` in scope; the host's own code above declares them.
//
// Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
// args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
// Args: IDE/CLI `view_file` AbsolutePath / StartLine / EndLine, `write_to_file` /
// `replace_file_content` / `multi_replace_file_content` TargetFile; App 2.0 `read_file`
// Path / StartLine / EndLine, `write_file` / `edit_file` Path; `run_command` CommandLine /
// Cwd. Stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the model.

/**
 * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
 * already in that shape (a consumer's own matcher, a test) passes through unchanged.
 */
function fromAntigravityPayload(payload) {
  if (!payload || typeof payload !== "object") return payload;
  if (!payload.toolCall) {
    agScheduleGateRetryCleanup(payload);
    return payload;
  }
  const args =
    payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
  const roots = payload.workspacePaths;
  const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
  const out = {
    tool_name: payload.toolCall.name,
    tool_input: args,
    session_id: payload.conversationId,
    cwd:
      typeof args.Cwd === "string" && args.Cwd
        ? args.Cwd
        : typeof payload.cwd === "string" && payload.cwd
          ? payload.cwd
          : root,
    workspace_roots: Array.isArray(roots) ? roots : [],
  };
  agScheduleGateRetryCleanup(out);
  return out;
}

// Model-written labels that differ between two otherwise identical calls.
const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);

/** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
function agCallSignature(toolName, input) {
  const args = input && typeof input === "object" ? input : {};
  const kept = Object.keys(args)
    .filter((k) => !AG_LABEL_ARGS.has(k))
    .sort()
    .map((k) => [k, args[k]]);
  return JSON.stringify([toolName, kept]);
}

// One record per (hook, conversation): two hooks on the same call each let its retry through.
// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
function agRetryFile(hook, sessionId) {
  const safe =
    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
  return path.join(
    os.tmpdir(),
    `bkit-antigravity-retry${user}`,
    `${hook}.${safe || "no-session"}.json`,
  );
}

/**
 * Delivers an advisory the only way Antigravity shows one to the model: deny the call
 * with the advisory as the reason, once. The identical call right after is the agent's
 * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
 * its own process, so a deny it cannot record would block every retry.
 */
function adviseOnce(hook, sessionId, signature, advisory) {
  return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
}

const AG_RETRY_MAX = 32;
const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
const AG_LOCK_STALE_MS = 250;
const AG_LOCK_WAIT_MS = 750;
const AG_LOCK_POLL_MS = 5;
const AG_SLEEP_BUF =
  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
const AG_OPEN_READ_FLAGS =
  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
const agHandledDeliveries = new Set();

function agIsOwnedRegular(st) {
  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
  return typeof process.getuid !== "function" || st.uid === process.getuid();
}

function agRemoveOwnedRegular(file, ino) {
  try {
    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
    if (agIsOwnedRegular(cur) && cur.ino === ino) {
      fs.rmSync(file, { force: true });
    }
    return true;
  } catch {
    return false;
  }
}

function agReleaseLock(lock, ino) {
  try {
    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
    return true;
  } catch {
    return false;
  }
}

function agBreakStaleLock(lock, staleIno) {
  const brk = `${lock}.break`;
  let fd;
  try {
    fd = fs.openSync(brk, "wx", 0o600);
  } catch (err) {
    if (!err || err.code !== "EEXIST") throw err;
    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
      agReleaseLock(brk, bst.ino);
    }
    return false;
  }
  let brkIno = null;
  try {
    brkIno = fs.fstatSync(fd).ino;
  } finally {
    fs.closeSync(fd);
  }
  try {
    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
    if (!cur) return true;
    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
      fs.rmSync(lock, { force: true });
      return true;
    }
    return false;
  } catch {
    return false;
  } finally {
    if (brkIno !== null) agReleaseLock(brk, brkIno);
  }
}

function agAcquireLock(lock) {
  const deadline = Date.now() + AG_LOCK_WAIT_MS;
  for (;;) {
    try {
      const fd = fs.openSync(lock, "wx", 0o600);
      try {
        return fs.fstatSync(fd).ino;
      } finally {
        fs.closeSync(fd);
      }
    } catch (err) {
      if (!err || err.code !== "EEXIST") throw err;
      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
      const broke =
        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
      if (Date.now() >= deadline) return null;
      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
    }
  }
}

function agWritePendingAtomic(file, digests) {
  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  let tmpIno = null;
  let renamed = false;
  try {
    const fd = fs.openSync(tmp, "wx", 0o600);
    try {
      tmpIno = fs.fstatSync(fd).ino;
      fs.fchmodSync(fd, 0o600);
      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(tmp, file);
    renamed = true;
  } finally {
    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
  }
}

function readPendingDigests(file) {
  let fd;
  try {
    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
  } catch (err) {
    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
    return { digests: null, unlink: false };
  }
  let st;
  let raw;
  try {
    st = fs.fstatSync(fd);
    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
    raw = fs.readFileSync(fd, "utf-8").trim();
  } finally {
    fs.closeSync(fd);
  }
  if (!raw) return { digests: [], unlink: false };
  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { digests: null, unlink: true, ino: st.ino };
  }
  return Array.isArray(parsed) &&
    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
    ? { digests: parsed, unlink: false }
    : { digests: null, unlink: true, ino: st.ino };
}

function agConsumePendingDigest(hook, sessionId, signature) {
  const file = agRetryFile(hook, sessionId);
  const lock = `${file}.lock`;
  const digest = crypto.createHash("sha256").update(signature).digest("hex");
  let lockIno = null;
  try {
    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
    lockIno = agAcquireLock(lock);
    if (lockIno === null) return false;
    const state = readPendingDigests(file);
    if (!state.digests) {
      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
      return false;
    }
    if (!state.digests.includes(digest)) return false;
    const remaining = state.digests.filter((d) => d !== digest);
    if (remaining.length === 0) fs.rmSync(file, { force: true });
    else agWritePendingAtomic(file, remaining);
    return true;
  } catch {
    return false;
  } finally {
    if (lockIno !== null) agReleaseLock(lock, lockIno);
  }
}

const agScheduledCleanups = new Set();

function agScheduleGateRetryCleanup(p) {
  if (
    typeof EDIT_TOOLS === "undefined" ||
    !p ||
    !EDIT_TOOLS.has(p.tool_name) ||
    typeof queueMicrotask !== "function"
  ) {
    return;
  }
  const sid =
    typeof dedupKey === "function"
      ? dedupKey(p.session_id, p.agent_id)
      : typeof p.session_id === "string"
        ? p.session_id
        : "no-session";
  const sig = agCallSignature(p.tool_name, p.tool_input || {});
  const key = `gateguard:${sid}:${sig}`;
  if (agScheduledCleanups.has(key)) return;
  agScheduledCleanups.add(key);
  queueMicrotask(() => {
    agScheduledCleanups.delete(key);
    if (agHandledDeliveries.delete(key)) return;
    agConsumePendingDigest("gateguard", sid, sig);
  });
}

/**
 * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
 * `delivered` is true only when the call was denied with the advisory as the reason.
 * `retried` is true only when an identical earlier call was held, so this call is its
 * retry. An unusable retry store returns the bare allow with `storeError` true. Either
 * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
 */
function adviseOnceDelivery(hook, sessionId, signature, advisory) {
  const allowed = (retried, storeError) => ({
    decision: { decision: "allow" },
    delivered: false,
    retried,
    storeError,
  });
  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
  const file = agRetryFile(hook, sessionId);
  const lock = `${file}.lock`;
  // One-way digests of pending call signatures: the retry store is in OS temp and has
  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
  // may rest on disk in cleartext.
  const digest = crypto.createHash("sha256").update(signature).digest("hex");
  let lockIno = null;
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    lockIno = agAcquireLock(lock);
    if (lockIno === null) return allowed(false, true);
    const state = readPendingDigests(file);
    if (!state.digests) {
      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
      return allowed(false, true);
    }
    const pending = state.digests;
    if (pending.includes(digest)) {
      const remaining = pending.filter((d) => d !== digest);
      if (remaining.length === 0) fs.rmSync(file, { force: true });
      else agWritePendingAtomic(file, remaining);
      return allowed(true, false);
    }
    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
  } catch {
    return allowed(false, true);
  } finally {
    if (lockIno !== null) agReleaseLock(lock, lockIno);
  }
  return {
    decision: {
      decision: "deny",
      reason: `${advisory}${AG_RETRY_SUFFIX}`,
    },
    delivered: true,
    retried: false,
    storeError: false,
  };
}

const AG_RETRY_SUFFIX =
  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";

// --- Guard retry log: shared across all five guardrails hooks (bkit renders it from one
// source). Holds a refused command once through `adviseOnceDelivery` (`antigravity-hook.js`)
// and logs each identical retry privately under the git common dir. Needs `fs` and `path`
// from the host and `guardContext`'s result (`guardrails-context.js`). Never writes a
// tracked file, and a failed write never blocks the retry.

const RETRY_COMMAND_CHARS = 300;
const RETRY_SECRET_NAME = /TOKEN|SECRET|KEY|PASSWORD|PASSWD|PWD|CREDENTIAL|AUTH/i;
const RETRY_REDACTIONS = [
  [/([a-z][a-z0-9+.-]*:\/\/)[^\s@]+@/gi, "$1[redacted]@"],
  [/(Bearer\s+)[^\s'"]+/gi, "$1[redacted]"],
  [/\b(?:gh[pousr]_|github_pat_)[A-Za-z0-9_]{20,}/g, "[redacted]"],
  [/\bsk-[A-Za-z0-9_-]{16,}/g, "[redacted]"],
  [/\b[0-9a-fA-F]{32,}\b/g, "[redacted]"],
  [/\b[A-Za-z0-9_-]{40,}\b/g, "[redacted]"],
];

/** `command` with secrets replaced by `[redacted]`, cut to 300 characters. */
function redactCommand(command) {
  let out = String(command || "");
  for (const [pattern, replacement] of RETRY_REDACTIONS) out = out.replace(pattern, replacement);
  out = out.replace(/\b([A-Za-z_][A-Za-z0-9_]*)=("[^"]*"|'[^']*'|\S+)/g, (whole, name) =>
    /^[A-Z][A-Z0-9_]*$/.test(name) || RETRY_SECRET_NAME.test(name) ? `${name}=[redacted]` : whole,
  );
  return Array.from(out).slice(0, RETRY_COMMAND_CHARS).join("");
}

/** Appends `line` to `file` in one write, creating its folder `0700` and the file `0600`. */
function retryAppend(file, line) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const flags =
    fs.constants.O_WRONLY |
    fs.constants.O_APPEND |
    fs.constants.O_CREAT |
    (fs.constants.O_NOFOLLOW ?? 0);
  const fd = fs.openSync(file, flags, 0o600);
  try {
    fs.writeSync(fd, line);
  } finally {
    fs.closeSync(fd);
  }
}

/** The manage run folders under `outbox` that hold an `active` marker. */
function retryManagedDirs(outbox) {
  const root = path.join(outbox, "manage");
  let parents = [];
  try {
    parents = fs.readdirSync(root);
  } catch {
    // no manage folder: no run to tell
  }
  return parents
    .map((parent) => path.join(root, parent))
    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
}

/**
 * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
 * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
 * command, hold? }`. Returns `{ logged: true }`, `{ logged: false, skipped: true }` outside a
 * git repository (no log to write), or `{ logged: false, problem }` when the write failed.
 */
function logRetry(entry, guard) {
  try {
    if (!guard || !guard.commonDir) return { logged: false, skipped: true };
    const at = new Date().toISOString();
    const command = redactCommand(entry.command);
    const row = { at, ...entry, command };
    const outbox = path.join(guard.commonDir, "bkit-outbox");
    retryAppend(path.join(outbox, "guard", "retries.jsonl"), `${JSON.stringify(row)}\n`);
    for (const dir of retryManagedDirs(outbox)) {
      const inbox = {
        at,
        worker: entry.agent || entry.session,
        fid: entry.fid,
        line: `guard retry ${entry.rule}: ${command}`,
      };
      retryAppend(path.join(dir, "inbox.jsonl"), `${JSON.stringify(inbox)}\n`);
    }
    return { logged: true };
  } catch (err) {
    // the log is a record, never a gate: the retry runs without it
    return { logged: false, problem: String((err && err.message) || err) };
  }
}

/**
 * Refuses a command once, then runs its identical retry and logs it. Returns
 * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
 * retry `allow` true, with a note in `reason` when the log write failed. An unusable
 * hold-once store lets the call run and logs it with `hold: "store-error"`.
 */
function holdOrRetry(hook, key, signature, text, entry, guard) {
  const held = adviseOnceDelivery(hook, key, signature, text);
  if (held.delivered) return { allow: false, reason: held.decision.reason };
  const hold = held.retried ? "retried" : "store-error";
  const logged = logRetry({ ...entry, hold }, guard);
  if (logged.logged || logged.skipped) return { allow: true, reason: "" };
  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

/** The refusal text for a `read` of a private-key file (every time) or an env file (once), else null. */
function guardRead(input, sessionID, root) {
  const v = classifyRead(input.path ?? input.filePath ?? input.file_path);
  if (!v) return null;
  const read = readVerdict(v, "opencode", {
    hookCtx: hookContext({ cwd: root }),
    session: sessionID,
  });
  return read.allow ? null : read.reason;
}

/** The refusal text for the first `webfetch` of a host off the network allowlist, else null. */
function guardFetch(input, sessionID, root) {
  const url = String(input.url || "");
  const ctx = withGuardContext(hookContext({ cwd: root }));
  const cmds = [{ program: "curl", words: ["curl", url] }];
  if (curlWgetHostAllowed(cmds, ctx.dirs)) return null;
  const v = {
    tier: "refuse-once",
    id: "fetch",
    kind: "fetch",
    what: "an outbound fetch to a host off the network allowlist",
  };
  const command = `webfetch ${url}`;
  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
    command,
    ctx,
    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
  });
  const held = holdOrRetry(
    "guardrails",
    sessionID,
    JSON.stringify([root, command]),
    advice.text,
    {
      host: "opencode",
      session: sessionID,
      cwd: root,
      fid: ctx.guard.fid,
      rule: v.id,
      command,
    },
    ctx.guard,
  );
  return held.allow ? null : held.reason;
}

/**
 * Takes the tool name, its arguments and optional session id; returns the refusal text
 * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
 * `webfetch` it refuses, or null when allowed.
 */
function bkitGuardrails(toolName, args, sessionID, projectRoot) {
  const input = args && typeof args === "object" ? args : null;
  if (!input) return null;
  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
  const given = typeof projectRoot === "string" && projectRoot ? projectRoot : undefined;
  const root = path.resolve(workdir ?? given ?? PLUGIN_PROJECT_ROOT ?? process.cwd());
  if (toolName === "read") return guardRead(input, sessionID, root);
  if (toolName === "webfetch") return guardFetch(input, sessionID, root);
  if (!SHELL_TOOLS.has(toolName)) return null;
  const cmd = shellCommandText(input.command);
  if (typeof cmd !== "string") return null;
  const c = cmd.trim();
  if (!c) return null;
  const ctx = withGuardContext(hookContext({ cwd: root }));
  const v = classifyShell(c, "opencode", ctx);
  if (!v) return null;
  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
    command: c,
    ctx,
    session: sessionID,
    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
  });
  if (v.tier === "deny") return advice.text;
  const dir = root;
  if (v.tier === "edit") {
    const sent = adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text);
    if (!sent.delivered) return null;
    acknowledgeSelected(advice.selected);
    return sent.decision.reason;
  }
  if (v.tier !== "refuse-once") return null;
  const held = holdOrRetry(
    "guardrails",
    sessionID,
    JSON.stringify([dir, c]),
    advice.text,
    { host: "opencode", session: sessionID, cwd: dir, fid: ctx.guard.fid, rule: v.id, command: c },
    ctx.guard,
  );
  if (held.allow) return null;
  acknowledgeSelected(advice.selected);
  return held.reason;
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
function refuseDenied(tool, args, sessionID, projectRoot) {
  const reason = bkitGuardrails(tool, args, sessionID, projectRoot);
  if (reason) throw new BkitGuardrailsDeny(reason);
}

/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
async function bkitGuardrailsBeforeV1(rememberedDirectory, hookInput, output) {
  try {
    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID, rememberedDirectory);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

/** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
async function bkitGuardrailsBeforeV2(rememberedDirectory, event) {
  try {
    refuseDenied(
      event?.tool,
      event?.input,
      event?.sessionID,
      event?.directory ?? rememberedDirectory,
    );
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

const bkitGuardrailsPlugin = {
  id: "bkit-guardrails",
  async setup(ctx) {
    const directory = ctx?.directory ?? ctx?.location?.directory;
    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2.bind(null, directory));
  },
  async server(input) {
    const directory = input?.directory;
    return { "tool.execute.before": bkitGuardrailsBeforeV1.bind(null, directory) };
  },
};

export default bkitGuardrailsPlugin;
