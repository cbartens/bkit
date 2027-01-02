// bkit-gateguard.js — bkit GateGuard plugin for opencode.
//
// Fires on opencode's tool hooks. On the FIRST touch of a given file in a session it
// delivers an investigation checklist into the model's tool result so the next edit is
// made with the investigation done. A second class of paths — quality-gate configs —
// gets a stronger "fix the code, don't weaken the gate" advisory.
// A write to a not-yet-existing path gets the reuse-over-duplicate checklist (rules.md
// "Improve over duplicate") instead of the read-this-file checklist.
//
// CONTRACT — do not regress:
//   - ADVISORY BY DEFAULT: appends the checklist to the tool RESULT in the
//     after-execute hook — never blocks. The before-execute hook is block-or-allow
//     only (return = allow, throw = block) and has no "inject context without
//     blocking" primitive, so it is reserved for deny mode; the after hook's result
//     (`event.result.content` on 2.0, `output.output` on 1.x) is the channel the host
//     reads back into the model's tool result. stderr is NOT a model channel on 2.0's
//     detached server.
//
//   - FAIL OPEN: top-level try/catch swallows every error except the deny-mode throw.
//   - SUBAGENTS INCLUDED: a subagent edit is an edit. Dedup is per (session, file)
//     and a subagent runs in its own session, so it gets its own checklist.
//   - DEDUP: warns once per (session, file); state lives in OS temp dir keyed by
//     sessionID and is GC'd after 24h. Never writes into the consumer repo.
//
// MODES (BKIT_GATEGUARD env var):
//   - unset / anything else → advisory  (append context to the tool result, never block)  [DEFAULT]
//   - "off"                 → disabled  (no-op)
//   - "deny"                → deny the FIRST touch per file by throwing with the checklist
//                             as the reason; allow the retry (dedup). Opt-in.
//
//   BKIT_ALLOW_CONFIG_EDIT=1 → suppress the gate-config advisory (sanctioned edit).
//
// opencode tool names: the edit surface is `write`, `edit` and `patch` (`apply_patch`
// on 1.x model-specific tool sets). `patch` carries a multi-file patch in `patchText`,
// so one call can touch several files. The terminal tool (`shell` in v2, `bash` before
// v2) is NOT guarded.
//
// The engine inside the managed block is generated at install from bkit's
// `core/hooks/gateguard-engine.js`, the same source as the Claude, Cursor and Codex hooks.
//
// OWNERSHIP: everything between the markers below is bkit-managed and is
// overwritten on every `bkit install` / `bkit upgrade`. It is a pure advisory
// engine only — no client calls, no stderr write, no throw — so it composes
// with your own checks in the exported plugin that follows the managed block,
// without bkit's block needing to know about them.

// bkit:start

// bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import * as crypto from "node:crypto";
import { createRequire } from "node:module";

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

// opencode edit-like tool names, lowercase in opencode's plugin API.
// The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);

// The plugin process outlives a tool call, so a deny whose state file cannot be written is
// remembered in process and the retry passes.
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

// Pure: takes the tool name, the already-extracted file path, and the session id
// (plus an optional new-file override for patch `*** Add File:` targets);
// returns the advisory to emit or null. Never touches opencode's client, stderr,
// or the throw path — the driver below owns all three, so it can fold in its own
// checks without bkit's block needing to change.
function bkitGateguard(toolName, filePath, sessionId, isNewOverride, cwd) {
  if (!EDIT_TOOLS.has(toolName)) return null;
  // A write to a not-yet-existing path is a NEW file and gets the reuse checklist.
  const isNewFile =
    isNewOverride ??
    (toolName === "write" &&
      typeof filePath === "string" &&
      !fs.existsSync(path.resolve(cwd ?? process.cwd(), filePath)));
  return firstTouchAdvice(filePath, sessionId, isNewFile, cwd);
}

// bkit:end
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// DOGFOOD ONLY — bkit's own authoring rules for its own files.
// Present in this repo's four installed GateGuard hooks (Claude Code, Cursor,
// Codex, opencode); ships in no template and reaches no consumer install. Lives
// outside the managed block so it survives every `bkit install` / `bkit upgrade`.
// Each agent-read file gets the `.bkit/authoring.md` sections whose scope line names
// it, read from the package source (`.bkit/core/.bkit/authoring.md`) at hook time,
// never copied.
// ---------------------------------------------------------------------------

/** Forward slashes, so one set of patterns serves every OS. */
function slashed(filePath) {
  return filePath.replace(/\\/g, "/");
}

/** True when `p` starts at `prefix` from the repo root, given as a relative or absolute path. */
function under(p, prefix) {
  return p.startsWith(prefix) || p.includes(`/${prefix}`);
}

function isBkitWorkflowPath(filePath) {
  const p = slashed(filePath);
  return p.endsWith(".md") && under(p, ".bkit/core/workflows/");
}

function isBkitPromptPath(filePath) {
  const p = slashed(filePath);
  return p.endsWith(".md") && under(p, ".bkit/core/prompts/");
}

/** § Doc Templates scope: `.bkit/core/docs/templates/*.md` and the installed `docs/templates/*.md`. */
function isDocTemplatePath(filePath) {
  const p = slashed(filePath);
  return p.endsWith(".md") && under(p, "docs/templates/");
}

/**
 * § Docs scope: `.agents/**`, `.bkit/*.md` and `docs/*.md`. The patterns match at any
 * depth, so the sources (`.bkit/core/.agents/`, `.bkit/core/.bkit/`)
 * match too.
 */
const DOC_PATTERNS = [/(^|\/)\.agents\//, /(^|\/)\.bkit\/[^/]+\.md$/, /(^|\/)docs\/[^/]+\.md$/];

function isBkitDocPath(filePath) {
  const p = slashed(filePath);
  return p.endsWith(".md") && DOC_PATTERNS.some((re) => re.test(p));
}

const ENTRY_FILES = ["AGENTS.md", "CLAUDE.md", "GEMINI.md"];

/** The rest of § All Agent-Read Files scope: `.bkit/**`, `docs/**`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`. */
function isDogfoodAgentReadPath(filePath) {
  const p = slashed(filePath);
  if (!p.endsWith(".md")) return false;
  const base = p.slice(p.lastIndexOf("/") + 1);
  return under(p, ".bkit/") || under(p, "docs/") || ENTRY_FILES.includes(base);
}

const REPO_AUTHORING_RULE =
  "- `.agents/rules.md` § Repo Authoring applies: authoring rules, index update in the same change.";

const AUTHORING_SOURCE = ".bkit/core/.bkit/authoring.md";
const AUTHORING_DOC = ".bkit/authoring.md";
const TESTING_DOC = "docs/testing.md";
const COVERAGE_HEADING = "## Authoring rule test coverage";

/** Rule leads listed in `docs/testing.md` § Authoring rule test coverage; empty set if unreadable. */
function checkedAuthoringLeads() {
  const file = path.join(bkitRepoRoot(), TESTING_DOC);
  if (!fs.existsSync(file)) return new Set();
  const lines = fs.readFileSync(file, "utf-8").split("\n");
  const start = lines.findIndex((l) => l.trim() === COVERAGE_HEADING);
  if (start < 0) return new Set();
  const leads = new Set();
  let sawHeader = false;
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith("## ")) break;
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) continue;
    const cells = trimmed
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
    if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
    if (!sawHeader) {
      sawHeader = true;
      continue;
    }
    if (cells[0]) leads.add(cells[0]);
  }
  return leads;
}

/**
 * Every rule of `.bkit/core/.bkit/authoring.md` § `heading` as advisory bullets: each
 * `- **Lead:** text` first line with the bold unwrapped. A rule listed in
 * `docs/testing.md` § Authoring rule test coverage is left out, because its test
 * enforces it. Missing doc or section → one bullet naming where to read it instead.
 */
function authoringRules(heading, checkedLeads = checkedAuthoringLeads()) {
  const file = path.join(bkitRepoRoot(), AUTHORING_SOURCE);
  const src = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
  const start = src.indexOf(`\n## ${heading}\n`);
  if (start < 0) return [`- § ${heading}: unreadable here; read \`${AUTHORING_DOC}\` § ${heading}.`];
  const rest = src.slice(start + heading.length + 5);
  const end = rest.indexOf("\n## ");
  const body = end >= 0 ? rest.slice(0, end) : rest;
  const out = [];
  for (const line of body.split("\n")) {
    const lead = /^- \*\*([^*]+):\*\* (.*)$/.exec(line);
    if (lead && !checkedLeads.has(lead[1])) out.push(`- ${lead[1]}: ${lead[2]}`);
  }
  return out;
}

/** Each kind of agent-read file, most specific first, with the sections that apply to it. */
const AUTHORING_KINDS = [
  {
    test: isBkitWorkflowPath,
    label: ".bkit/core/workflows/*.md",
    sections: ["All Agent-Read Files", "Prompts and Workflows", "Output Formatting", "Workflows Only"],
  },
  {
    test: isBkitPromptPath,
    label: ".bkit/core/prompts/*.md",
    sections: ["All Agent-Read Files", "Prompts and Workflows", "Output Formatting", "Prompts Only"],
  },
  {
    test: isDocTemplatePath,
    label: "doc template",
    sections: ["All Agent-Read Files", "Output Formatting", "Doc Templates"],
  },
  { test: isBkitDocPath, label: "doc", sections: ["All Agent-Read Files", "Docs"] },
  { test: isDogfoodAgentReadPath, label: "agent-read file", sections: ["All Agent-Read Files"] },
];

function authoringAdvisory(kind) {
  const checkedLeads = checkedAuthoringLeads();
  return [
    `[bkit GateGuard] ${kind.label} authoring:`,
    ...kind.sections.flatMap((section) => authoringRules(section, checkedLeads)),
    REPO_AUTHORING_RULE,
    "Advisory: proceed once satisfied.",
  ].join("\n");
}

/** Returns the bkit-repo authoring advisory for a path, else null. First match wins. */
function dogfoodAuthoringAdvisory(filePath) {
  const kind = AUTHORING_KINDS.find((k) => k.test(filePath));
  return kind ? authoringAdvisory(kind) : null;
}

/** Repo root: this plugin lives at `<root>/.opencode/plugin/`. */
function bkitRepoRoot() {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
}


// ---------------------------------------------------------------------------
// Driver — the one export shape OpenCode 1.x and 2.0 both load.
//
//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
//     `ctx.tool.hook("execute.before", …)` (deny) and `ctx.tool.hook("execute.after", …)`
//     (advisory). The event carries the tool name / arguments / session id as
//     `event.tool` / `event.input` / `event.sessionID`; the after event also carries a
//     mutable `event.result` the host reads back into the model's tool result.
//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
//     `"tool.execute.before"` / `"tool.execute.after"` hooks, whose arguments are
//     `(input, output)` — tool args on `output.args`, result text on `output.output`.
//
// Both call the same bkitGateguard() engine above (plus this repo's dogfood advisories), so advisory / deny / off behaviour
// is identical across the two. The file deliberately imports NOTHING from
// `@opencode/plugin`: the engine needs nothing from it, and that package only exists
// on 2.0 — importing it would break the module load on 1.x.
//
// OpenCode 1.x earlier than 1.18.29 expects a FUNCTION default export; this file ships
// the object form the 2.0 loader requires. On such a release, delete and reinstall the
// plugin, or hand-port this driver to the function shape.
// ---------------------------------------------------------------------------

const PATCH_TOOLS = new Set(["patch", "apply_patch"]);

/** Edit-tool args → the target file path, across 1.x and 2.0 argument keys. */
function gateGuardFilePath(input) {
  return input && typeof input === "object"
    ? (input.path ?? input.filePath ?? input.file_path)
    : undefined;
}

// `patch` takes one `patchText` argument: a multi-file envelope of
//   *** Add File: <path> | *** Update File: <path> (optional *** Move to: <path>) | *** Delete File: <path>
// Returns [{ file, isNew }] in patch order; [] for a missing, non-string or unparseable patch.
function parsePatchTargets(patchText) {
  if (typeof patchText !== "string") return [];
  const out = [];
  for (const line of patchText.split("\n")) {
    const m = /^\*\*\* (Add File|Update File|Delete File|Move to):\s*(.+?)\s*$/.exec(line);
    if (m) out.push({ file: m[2], isNew: m[1] === "Add File" });
  }
  return out;
}

/** Every file one edit-tool call touches: all patch targets, or the single path. */
function gateGuardTargets(tool, input) {
  if (PATCH_TOOLS.has(tool)) {
    const patchText =
      input && typeof input === "object" ? (input.patchText ?? input.patch_text) : undefined;
    return parsePatchTargets(patchText);
  }
  const file = gateGuardFilePath(input);
  return typeof file === "string" ? [{ file, isNew: undefined }] : [];
}

/** True only for this plugin's deny-mode throw and its edit-tier refusals, so fail-open swallows nothing else. */
function isDenyThrow(err) {
  return (
    err instanceof Error &&
    (err.bkitEditTier === true ||
      (process.env.BKIT_GATEGUARD === "deny" && err.message.includes("[bkit GateGuard]")))
  );
}

/** The engine's advice with this repo's authoring advisory for the file appended. */
function withDogfood(context, filePath) {
  const extra = dogfoodAuthoringAdvisory(filePath || "");
  return extra ? `${context}\n\n${extra}` : context;
}

/** Throws the edit-tier refusal for the first target that has one (a live file, a ledger, a workflow file or a path outside the repository). */
function refuseEditTier(targets, sessionID, root) {
  for (const { file } of targets) {
    const gate = editTierGate(file, sessionID, undefined, root, "opencode");
    if (!gate) continue;
    const refusal = new Error(gate.reason);
    refusal.bkitEditTier = true;
    throw refusal;
  }
}

// opencode's advisory rides execute.after, by which point a `write` has already created
// the file, so `firstTouchAdvice`'s existsSync new-file test can no longer see that it
// was new. execute.before snapshots existence per call id; execute.after reads it back.
// Bounded: a call that never reaches after (a deny-mode throw) is dropped on overflow.
const NEW_FILE_BY_CALL = new Map();

function snapshotNewFile(callID, tool, filePath, root) {
  if (callID === undefined || tool !== "write" || typeof filePath !== "string") return;
  if (NEW_FILE_BY_CALL.size > 256) NEW_FILE_BY_CALL.clear();
  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(path.resolve(root ?? process.cwd(), filePath)));
}

function takeNewFile(callID) {
  const isNew = NEW_FILE_BY_CALL.get(callID);
  NEW_FILE_BY_CALL.delete(callID);
  return isNew === true;
}

/**
 * DENY MODE (execute.before — the only hook that can block). First touch of a file
 * per session throws the checklist as the reason; the dedup lets the retry through.
 * The before hook sees the file before a write creates it, so existence is accurate.
 * A multi-file patch checks every target (each is marked warned) and throws once with
 * all their checklists, so the retry is not blocked again file by file.
 */
function denyFirstTouch(tool, targets, sessionID, root) {
  if (process.env.BKIT_GATEGUARD !== "deny") return;
  const contexts = [];
  for (const { file, isNew } of targets) {
    const result = bkitGateguard(tool, file, sessionID, isNew, root);
    if (result && result.mode === "deny") contexts.push(withDogfood(result.context, file));
  }
  if (contexts.length > 0) throw new Error(contexts.join("\n\n"));
}

/**
 * ADVISORY MODE (execute.after). Returns the checklist to append to the tool result,
 * or null when off / deny / already warned / no advice for any target. `isNewFile` is
 * the pre-write snapshot (see NEW_FILE_BY_CALL), not the post-write filesystem; a patch
 * target carries its own new-file flag from its `*** Add File:` header.
 */
function advisoryFor(tool, targets, sessionID, isNewFile, root) {
  const mode = process.env.BKIT_GATEGUARD;
  if (mode === "off" || mode === "deny") return null;
  if (!EDIT_TOOLS.has(tool)) return null;
  // Every target is prepared (nothing recorded); only complete blocks inside the OpenCode
  // budget are shown and acknowledged. Alias spellings of one file share one identity.
  const blocks = [];
  const seen = new Set();
  for (const target of targets) {
    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile, root);
    if (!prepared || seen.has(prepared.key)) continue;
    prepared.context = withDogfood(prepared.context, target.file);
    seen.add(prepared.key);
    blocks.push(prepared);
  }
  const delivered = deliverAdvice(blocks, ADVICE_BUDGETS.opencode, true);
  return delivered ? delivered.context : null;
}

/** The project root for one call: the event's directory, the remembered one, else the plugin's own repository. */
function projectRoot(eventDirectory, rememberedDirectory) {
  for (const d of [eventDirectory, rememberedDirectory]) {
    if (typeof d === "string" && d) return path.resolve(d);
  }
  return PLUGIN_PROJECT_ROOT;
}

/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
async function bkitGateGuardBeforeV1(rememberedDirectory, hookInput, output) {
  try {
    const { tool, sessionID, callID } = hookInput ?? {};
    if (!EDIT_TOOLS.has(tool)) return;
    const targets = gateGuardTargets(tool, output?.args);
    const root = projectRoot(hookInput?.directory, rememberedDirectory);
    snapshotNewFile(callID, tool, targets[0]?.file, root);
    refuseEditTier(targets, sessionID, root);
    denyFirstTouch(tool, targets, sessionID, root);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

/** OpenCode 1.x after hook: append the checklist to `output.output`, the result text. */
async function bkitGateGuardAfterV1(rememberedDirectory, hookInput, output) {
  try {
    const { tool, sessionID, callID, args } = hookInput ?? {};
    const isNewFile = takeNewFile(callID);
    if (!EDIT_TOOLS.has(tool)) return;
    if (!output || typeof output !== "object") return;
    const context = advisoryFor(
      tool,
      gateGuardTargets(tool, args ?? output.args),
      sessionID,
      isNewFile,
      projectRoot(hookInput?.directory, rememberedDirectory),
    );
    if (!context) return;
    const existing = typeof output.output === "string" ? output.output : "";
    output.output = existing.length > 0 ? `${existing}\n\n${context}` : context;
  } catch {
    // fail-open: never let an advisory error reach the host
  }
}

/** OpenCode 2.0 before hook: one event, tool args on `event.input`. Snapshot + deny. */
async function bkitGateGuardBeforeV2(rememberedDirectory, event) {
  try {
    const tool = event?.tool;
    if (!EDIT_TOOLS.has(tool)) return;
    const targets = gateGuardTargets(tool, event?.input);
    const root = projectRoot(event?.directory, rememberedDirectory);
    snapshotNewFile(event?.id, tool, targets[0]?.file, root);
    refuseEditTier(targets, event?.sessionID, root);
    denyFirstTouch(tool, targets, event?.sessionID, root);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

/** OpenCode 2.0 after hook: append the checklist to `event.result.content`. */
async function bkitGateGuardAfterV2(rememberedDirectory, event) {
  try {
    const tool = event?.tool;
    const isNewFile = takeNewFile(event?.id);
    if (!EDIT_TOOLS.has(tool)) return;
    if (event?.status !== "completed" || !event.result) return;
    const context = advisoryFor(
      tool,
      gateGuardTargets(tool, event?.input),
      event?.sessionID,
      isNewFile,
      projectRoot(event?.directory, rememberedDirectory),
    );
    if (!context) return;
    const content = Array.isArray(event.result.content) ? event.result.content : [];
    event.result.content = [...content, { type: "text", text: context }];
  } catch {
    // fail-open: never let an advisory error reach the host
  }
}

const bkitGateGuardPlugin = {
  id: "bkit-gateguard",
  async setup(ctx) {
    const directory = ctx?.directory ?? ctx?.location?.directory;
    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2.bind(null, directory));
    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2.bind(null, directory));
  },
  async server(input) {
    const directory = input?.directory;
    return {
      "tool.execute.before": bkitGateGuardBeforeV1.bind(null, directory),
      "tool.execute.after": bkitGateGuardAfterV1.bind(null, directory),
    };
  },
};

export default bkitGateGuardPlugin;
