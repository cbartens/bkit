# partial diff coverage: 9f4bda0379bc97d6b4067676c06bd3a42f919d63...HEAD has 14228 diff lines across 49 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/plugins/bkit/hooks/bkit-guardrails.cjs, .bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs, .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs, .bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs, .bkit/core/.claude/hooks/bkit-gateguard.cjs, .bkit/core/.claude/hooks/bkit-guardrails.cjs, .bkit/core/.claude/hooks/bkit-readguard.cjs, .bkit/core/.codex/hooks/bkit-gateguard.cjs, .bkit/core/.codex/hooks/bkit-guardrails.cjs, .bkit/core/.codex/hooks/bkit-readguard.cjs, .bkit/core/.cursor/hooks/bkit-gateguard.cjs, .bkit/core/.cursor/hooks/bkit-guardrails.cjs, .bkit/core/.cursor/hooks/bkit-readguard.cjs, .bkit/core/.opencode/plugin/bkit-gateguard.js, .bkit/core/.opencode/plugin/bkit-guardrails.js, .bkit/core/.opencode/plugin/bkit-readguard.js, .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts, .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts, .bkit/core/engine/install/write.ts, .bkit/core/engine/render/parts.test.ts, .bkit/core/engine/tools/instructions-sources.ts, .bkit/core/hooks/gateguard-engine.js, .bkit/core/hooks/guardrails-advice.js, .bkit/core/hooks/guardrails-shell.js, .bkit/core/hooks/guardrails-tiers.js, .bkit/core/hooks/readguard-engine.js, .bkit/instructions.md, .bkit/version, .claude/hooks/bkit-guardrails.cjs, .codex/hooks/bkit-guardrails.cjs, .cursor/hooks/bkit-guardrails.cjs, .opencode/plugin/bkit-guardrails.js, dist/install/write.js, dist/tools/instructions-sources.js, docs/migrations.md

 .agents/plugins/bkit/hooks/bkit-gateguard.cjs      |  161 +-
 .agents/plugins/bkit/hooks/bkit-guardrails.cjs     | 1173 +++++------
 .agents/plugins/bkit/hooks/bkit-readguard.cjs      |  392 +++-
 .../.agents/plugins/bkit/hooks/bkit-gateguard.cjs  |    2 +
 .../.agents/plugins/bkit/hooks/bkit-guardrails.cjs |   10 +
 .../.agents/plugins/bkit/hooks/bkit-readguard.cjs  |    2 +
 .bkit/core/.claude/hooks/bkit-gateguard.cjs        |    2 +
 .bkit/core/.claude/hooks/bkit-guardrails.cjs       |   72 +-
 .bkit/core/.claude/hooks/bkit-readguard.cjs        |    2 +
 .bkit/core/.codex/hooks/bkit-gateguard.cjs         |    2 +
 .bkit/core/.codex/hooks/bkit-guardrails.cjs        |   10 +
 .bkit/core/.codex/hooks/bkit-readguard.cjs         |    2 +
 .bkit/core/.cursor/hooks/bkit-gateguard.cjs        |    2 +
 .bkit/core/.cursor/hooks/bkit-guardrails.cjs       |   10 +
 .bkit/core/.cursor/hooks/bkit-readguard.cjs        |    2 +
 .bkit/core/.opencode/plugin/bkit-gateguard.js      |    2 +
 .bkit/core/.opencode/plugin/bkit-guardrails.js     |   88 +-
 .bkit/core/.opencode/plugin/bkit-readguard.js      |    2 +
 .../hooks/guardrails-cursor.integration.test.ts    |   40 +-
 .../hooks/guardrails-parity.integration.test.ts    |  163 +-
 .../hooks/readguard-parity.integration.test.ts     |   38 +
 .bkit/core/engine/install/write.test.ts            |  121 +-
 .bkit/core/engine/install/write.ts                 |   11 +-
 .bkit/core/engine/render/parts.test.ts             |   35 +
 .bkit/core/engine/tools/instructions-sources.ts    |    1 +
 .bkit/core/hooks/gateguard-engine.js               |   77 -
 .bkit/core/hooks/guardrails-advice.js              |   83 +
 .bkit/core/hooks/guardrails-cmd.js                 |  392 ++++
 .bkit/core/hooks/guardrails-shell.js               |  738 +------
 .bkit/core/hooks/guardrails-tiers.js               |    1 +
 .bkit/core/hooks/readguard-engine.js               |   58 +-
 .bkit/core/hooks/shell-lex.js                      |  333 +++
 .bkit/instructions.md                              |    8 +-
 .bkit/version                                      |   24 +-
 .claude/hooks/bkit-gateguard.cjs                   |  161 +-
 .claude/hooks/bkit-guardrails.cjs                  | 1968 ++++++++++--------
 .claude/hooks/bkit-readguard.cjs                   |  392 +++-
 .codex/hooks/bkit-gateguard.cjs                    |  161 +-
 .codex/hooks/bkit-guardrails.cjs                   | 1173 +++++------
 .codex/hooks/bkit-readguard.cjs                    |  392 +++-
 .cursor/hooks/bkit-gateguard.cjs                   |  161 +-
 .cursor/hooks/bkit-guardrails.cjs                  | 1173 +++++------
 .cursor/hooks/bkit-readguard.cjs                   |  392 +++-
 .opencode/plugin/bkit-gateguard.js                 |  161 +-
 .opencode/plugin/bkit-guardrails.js                | 2157 ++++++++------------
 .opencode/plugin/bkit-readguard.js                 |  392 +++-
 dist/install/write.js                              |   11 +-
 dist/tools/instructions-sources.js                 |    1 +
 docs/migrations.md                                 |    2 +-
 49 files changed, 7329 insertions(+), 5427 deletions(-)

### .opencode/plugin/bkit-guardrails.js
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 686b6e68e..bb7d8df38 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -24,308 +24,13 @@
 
 // bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh
 
-import * as fs from "node:fs";
-import * as os from "node:os";
 import * as path from "node:path";
 
 // opencode terminal tool names: `shell` in v2, `bash` before v2.
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
-// --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
-// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
-
-// Basename patterns for quality-gate configs (lint / format / types / test / slop).
-// A matching path gets the gate-config advisory instead of the first-touch checklist.
-// JS / TS first, then the other ecosystems' gate configs (Python, Go, Rust). Mixed-purpose
-// manifests that also hold dependencies and metadata (package.json, pyproject.toml,
-// setup.cfg, tox.ini) are not matched: routine edits to them are not gate edits.
-const GATE_CONFIG_PATTERNS = [
-  /^tsconfig(\..+)?\.json$/,
-  /^vitest\.config\.[mc]?[jt]s$/,
-  /^vite\.config\.[mc]?[jt]s$/,
-  /^jest\.config\.([mc]?[jt]s|json)$/,
-  /^eslint\.config\.[mc]?[jt]s$/,
-  /^\.eslintrc(\.(json|js|cjs|ya?ml))?$/,
-  /^\.prettierrc(\.(json|js|cjs|mjs|ya?ml|toml))?$/,
-  /^prettier\.config\.[mc]?js$/,
-  /^\.prettierignore$/,
-  /^prettierignore\.example$/,
-  /^biome\.jsonc?$/,
-  /^\.vale\.ini$/,
-  /^slop-scan\.config\.json$/,
-  /^\.lintstagedrc(\.(json|js|cjs|mjs|ya?ml))?$/,
-  /^lintstagedrc\.example\.json$/,
-  /^lint-staged\.config\.[mc]?js$/,
-  /^ruff\.toml$/,
-  /^\.ruff\.toml$/,
-  /^\.flake8$/,
-  /^\.?mypy\.ini$/,
-  /^\.?pylintrc$/,
-  /^pytest\.ini$/,
-  /^\.golangci\.(ya?ml|toml|json)$/,
-  /^\.?clippy\.toml$/,
-  /^\.?rustfmt\.toml$/,
-];
-
-// A path under `.bkit/templates/` (bkit's reference copies, refreshed on every upgrade)
-// is not a gate config, except in bkit's own repo (package name `@cbartens/bkit`), where
-// that folder is the template source and stays guarded.
-const TEMPLATE_COPIES_DIR = ".bkit/templates/";
-
-function isBkitRepo(root) {
-  const pkg = path.join(root, "package.json");
-  if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
-}
-
-function isTemplateCopy(filePath) {
-  const p = filePath.replace(/\\/g, "/");
-  const at = p.startsWith(TEMPLATE_COPIES_DIR) ? 0 : p.indexOf("/" + TEMPLATE_COPIES_DIR);
-  if (at < 0) return false;
-  return !isBkitRepo(path.resolve(p.slice(0, at) || "."));
-}
-
-function isGateConfig(filePath) {
-  if (isTemplateCopy(filePath)) return false;
-  const base = path.basename(filePath);
-  return GATE_CONFIG_PATTERNS.some((re) => re.test(base));
-}
-
-function investigationChecklist(filePath) {
-  const base = path.basename(filePath);
-  return (
-    `[bkit GateGuard] First edit to \`${base}\` this session. Before you edit, confirm each point below, and investigate any you cannot answer:\n` +
-    `- Confirm you read this file and the exact symbols and lines you are about to change.\n` +
-    `- Confirm the exact field names, types and signatures you are changing.\n` +
-    `- Confirm the callers and importers the change affects, by searching or reading the code.\n` +
-    `- Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.\n` +
-    `- Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.\n` +
-    `- Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.\n` +
-    `- Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.\n` +
-    `Advisory: proceed once satisfied.`
-  );
-}
-
-function reuseChecklist(filePath) {
-  const base = path.basename(filePath);
-  return (
-    `[bkit GateGuard] New file \`${base}\` this session. Before you add it, confirm each point below, and investigate any you cannot answer:\n` +
-    `- Confirm existing code does not already provide the capability, by searching or reading the code.\n` +
-    `- Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.\n` +
-    `- Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.\n` +
-    `- Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.\n` +
-    `- Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.\n` +
-    `Evolve existing code first.\n` +
-    `Advisory: proceed once satisfied.`
-  );
-}
-
-// docs/*.md authoring contract — appended to whichever base advisory applies
-// (first-touch / new-file / gate-config). Matches a `docs/` path segment, not a
-// basename. Excludes docs/plans/ and non-.md files.
-function isDocsPath(filePath) {
-  const p = filePath.replace(/\\/g, "/");
-  if (!p.endsWith(".md")) return false;
-  const inDocs = p.startsWith("docs/") || p.includes("/docs/");
-  if (!inDocs) return false;
-  const inPlans = p.startsWith("docs/plans/") || p.includes("/docs/plans/");
-  return !inPlans;
-}
-
-function docAuthoringAdvisory() {
-  return (
-    `[bkit GateGuard] docs/*.md authoring:\n` +
-    `- Read this file's \`> [!CAUTION]\` header and follow its \`Purpose\` and \`Rules\`.\n` +
-    `- Find the topic's home in the \`.agents/docs.md\` index first, and confirm that it is this doc.\n` +
-    `- Follow \`.bkit/authoring.md\` § All Agent-Read Files and § Docs.\n` +
-    `Advisory: proceed once satisfied.`
-  );
-}
-
-// Agent-read files: the files below `.agents/`, `.bkit/` and `docs/` plus the root agent
-// files, matching the scope `.bkit/authoring.md` states. Plan artifacts under `docs/plans/`
-// keep their own template contract and get no general reminder.
-const AGENT_READ_ROOT_FILES = new Set(["AGENTS.md", "CLAUDE.md", "GEMINI.md"]);
-
-function isAgentReadPath(filePath) {
-  const p = filePath.replace(/\\/g, "/");
-  if (AGENT_READ_ROOT_FILES.has(p.split("/").pop() || "")) return true;
-  if (p.startsWith("docs/plans/") || p.includes("/docs/plans/")) return false;
-  return ["docs/", ".agents/", ".bkit/"].some((d) => p.startsWith(d) || p.includes("/" + d));
-}
-
-// The one general authoring reminder, identical for every edit channel and host.
-function authoringReminder() {
-  return (
-    `[bkit GateGuard] Agent-read file. Before you edit it:\n` +
-    `- Find this file in \`.bkit/authoring.md\` § Which Sections Apply, and read the sections its row lists.\n` +
-    `- Follow those rules in the edit.`
-  );
-}
-
-function configAdvisory(filePath) {
-  const base = path.basename(filePath);
-  return (
-    `[bkit GateGuard] \`${base}\` quality-gate config (lint, format, types, tests or slop):\n` +
-    `- Prefer fixing the code over weakening any gate.\n` +
-    `- If a change is genuinely warranted, use targeted opt-outs per file or per rule rather than a blanket disable.\n` +
-    `- ALWAYS get explicit human sign-off for any quality-gate config change.\n` +
-    `- If you are inside a \`/bkit-*\` workflow, where no sign-off is available:\n` +
-    `  - Record the block and continue.\n` +
-    `  - NEVER self-approve the opt-out.\n` +
-    `With BKIT_ALLOW_CONFIG_EDIT=1 set, this file gets the normal first-edit or new-file checklist instead.\n` +
-    `Advisory: proceed once satisfied.`
-  );
-}
-
-// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
-function stateDir() {
-  return path.join(
-    os.tmpdir(),
-    typeof process.getuid === "function" ? `bkit-gateguard-${process.getuid()}` : "bkit-gateguard",
-  );
-}
-
-// (session, file) warnings this process could not write to its state file, standing in
-// for it for the process's life.
-const warnedInProcess = new Set();
-
-function inProcessKey(sessionId, filePath) {
-  return JSON.stringify([sessionId, filePath]);
-}
-
-// Normalized warning identity: an absolute path resolved against the call's effective
-// directory, so a relative, absolute or `..` spelling of one file shares one record.
-function normalizeIdentity(filePath, cwd) {
-  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
-  return path.resolve(base, filePath);
-}
-
-// Dedup scope: the session, narrowed to one agent when the host names it. A Claude Code
-// subagent shares its parent's session_id and carries its own agent_id.
-function dedupKey(sessionId, agentId) {
-  const sid = typeof sessionId === "string" ? sessionId : "no-session";
-  return typeof agentId === "string" && agentId ? `${sid}.${agentId}` : sid;
-}
-
-function stateFile(sessionId) {
-  const safe = sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || "no-session";
-  return path.join(stateDir(), safe + ".json");
-}
-
-// Returns the per-session warned-file map. Absent state file is the NORMAL
-// first-touch case (guarded, no throw); a corrupt file reads as empty.
-function readState(sessionId) {
-  const file = stateFile(sessionId);
-  if (!fs.existsSync(file)) return { files: {} };
-  let parsed;
-  try {
-    parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
-  } catch {
-    // Unparseable state is treated as empty; the in-process set still prevents a deny loop.
-    return { files: {} };
-  }
-  if (parsed && typeof parsed === "object" && parsed.files && typeof parsed.files === "object") {
-    return parsed;
-  }
-  return { files: {} };
-}
-
-function alreadyWarned(sessionId, filePath) {
-  if (warnedInProcess.has(inProcessKey(sessionId, filePath))) return true;
-  return Boolean(readState(sessionId).files[filePath]);
-}
-
-// `spelling` is the path as the host wrote it; it is recorded beside the normalized key so
-// state readers that look a file up by its original spelling still find it.
-function markWarned(sessionId, filePath, spelling) {
-  fs.mkdirSync(stateDir(), { recursive: true });
-  const state = readState(sessionId);
-  state.files[filePath] = true;
-  if (typeof spelling === "string" && spelling) state.files[spelling] = true;
-  fs.writeFileSync(stateFile(sessionId), JSON.stringify(state), "utf-8");
-}
-
-// Opportunistic TTL: drops session state files older than 24h. Runs last, after the
-// advisory is decided; a cleanup race never suppresses the advisory.
-function gcOldState() {
-  const dir = stateDir();
-  if (!fs.existsSync(dir)) return;
-  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
-  for (const name of fs.readdirSync(dir)) {
-    const f = path.join(dir, name);
-    // throwIfNoEntry / force: the file can vanish between readdir and here (another
-    // session GCing the same dir); both calls tolerate that without a catch.
-    const stat = fs.statSync(f, { throwIfNoEntry: false });
-    if (stat && stat.mtimeMs < cutoff) fs.rmSync(f, { force: true });
-  }
-}
-
-// Host-declared: true when the hook process outlives one call (the opencode plugin), so a
-// deny whose state file cannot be written is still remembered in process and cannot loop.
-function processPersists() {
-  return typeof GATEGUARD_PROCESS_PERSISTS !== "undefined" && GATEGUARD_PROCESS_PERSISTS === true;
-}
-
-// Pure preparation: the advice for the first touch of `filePath` this session, or null when
-// GateGuard is off, the path is unusable, or the session was already warned about it.
-// Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
-// `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
-  const mode = process.env.BKIT_GATEGUARD;
-  if (mode === "off") return null;
-  if (!filePath || typeof filePath !== "string") return null;
-
-  const sid = typeof sessionId === "string" ? sessionId : "no-session";
-  const key = normalizeIdentity(filePath, cwd);
-
-  // Warn once per (session, file).
-  if (alreadyWarned(sid, key)) return null;
-
-  const gated = isGateConfig(key) && process.env.BKIT_ALLOW_CONFIG_EDIT !== "1";
-  const baseContext = gated
-    ? configAdvisory(key)
-    : isNewFile
-      ? reuseChecklist(key)
-      : investigationChecklist(key);
-  const parts = [baseContext];
-  if (isDocsPath(key)) parts.push(docAuthoringAdvisory());
-  if (isAgentReadPath(key)) parts.push(authoringReminder());
-
-  return {
-    sid,
-    key,
-    mode: mode === "deny" ? "deny" : "advisory",
-    context: parts.join("\n\n"),
-    spelling: filePath,
-    agentRead: isAgentReadPath(key),
-  };
-}
-
-// Records a prepared touch. Fail-open: a state-file write error remembers the touch in
-// this process and returns false (not durable). Only a durable record, or a process that
-// outlives the call, can back a deny: a deny no later call can see was given would block
-// every retry of the edit.
-function acknowledgeAdvice(prepared) {
-  try {
-    markWarned(prepared.sid, prepared.key, prepared.spelling);
-    gcOldState();
-    return true;
-  } catch {
-    warnedInProcess.add(inProcessKey(prepared.sid, prepared.key));
-    return false;
-  }
-}
-
-// The advisory for the first touch of `filePath` this session, or null. Prepares and
-// acknowledges in one step, for callers that deliver the advice themselves.
-function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
-  const prepared = prepareAdvice(filePath, sessionId, isNewFile, cwd);
-  if (!prepared) return null;
-  const durable = acknowledgeAdvice(prepared);
-  const mode = durable || processPersists() ? prepared.mode : "advisory";
-  return { mode, context: prepared.context };
-}
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
 
 // Conservative per-host output budgets for delivered advice (reviewed under decision
 // `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
@@ -336,92 +41,11 @@ const ADVICE_BUDGETS = {
   antigravity: { limit: 2000, unit: "bytes" },
   opencode: { limit: 8000, unit: "chars" },
 };
-const ADVICE_NOTICE_RESERVE = 512;
 
 function adviceSize(text, unit) {
   return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
 }
 
-// Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
-// `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
-// nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
-// the blocks, so the whole composed advice fits. Returns `{ selected, context }`
-// (`context` includes the omitted-target notice).
-function selectAdvice(blocks, budget, fixedCost = 0) {
-  const sep = "\n\n";
-  const pick = (room) => {
-    const selected = [];
-    const omitted = [];
-    let used = 0;
-    for (const b of blocks) {
-      const cost = adviceSize(b.context, budget.unit) + (selected.length > 0 ? sep.length : 0);
-      if (used + cost <= room) {
-        selected.push(b);
-        used += cost;
-      } else {
-        omitted.push(b);
-      }
-    }
-    return { selected, omitted };
-  };
-  const omittedNotice = (omitted) => {
-    const reminder = omitted.some((b) => b.agentRead)
-      ? " Agent-read files: see `.bkit/authoring.md` § Which Sections Apply."
-      : "";
-    return `[bkit GateGuard] ${omitted.length} target${omitted.length === 1 ? "" : "s"} omitted (output limit); they stay unacknowledged and are advised on a later edit.${reminder}`;
-  };
-  let { selected, omitted } = pick(
-    budget.limit - (fixedCost > 0 ? 0 : ADVICE_NOTICE_RESERVE) - fixedCost,
-  );
-  if (fixedCost > 0 && omitted.length > 0) {
-    // Composed advice counts its own text, so the omitted-target notice is sized exactly
-    // (worst case: every block omitted) instead of by the fixed reserve.
-    const noticeRoom = adviceSize(omittedNotice(blocks), budget.unit) + sep.length;
-    ({ selected, omitted } = pick(budget.limit - fixedCost - noticeRoom));
-  }
-  const texts = selected.map((b) => b.context);
-  if (omitted.length > 0) texts.push(omittedNotice(omitted));
-  return { selected, context: texts.join(sep) };
-}
-
-// Records the selected blocks once their route has delivered them. Returns the mode to
-// report: a deny only when every record is durable (or the process outlives the call).
-function acknowledgeSelected(selected) {
-  if (selected.length === 0) return "advisory";
-  let durable = true;
-  for (const b of selected) if (!acknowledgeAdvice(b)) durable = false;
-  return durable || processPersists() ? selected[0].mode : "advisory";
-}
-
-// Delivers prepared advice blocks inside `budget` (see `selectAdvice`). Acknowledges exactly
-// the selected blocks, and only when `verified` says the route reaches the model. Returns
-// `{ mode, context }` or null when there is nothing to say.
-function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
-  if (blocks.length === 0) return null;
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { mode: verified ? acknowledgeSelected(selected) : "advisory", context };
-}
-
-// Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
-// relative to the evidence root (`ctx.root`, else `ctx.cwd`); they normalize to the same
-// absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
-function shellTargetBlocks(targets, ctx, sessionId, agentId) {
-  const base = (ctx && (ctx.root || ctx.cwd)) || process.cwd();
-  const sid = dedupKey(sessionId, agentId);
-  const blocks = [];
-  const seen = new Set();
-  for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
-    if (!prepared || seen.has(prepared.key)) continue;
-    seen.add(prepared.key);
-    // The record carries only the normalized path: the relative spelling is shell-local.
-    prepared.spelling = prepared.key;
-    blocks.push(prepared);
-  }
-  return blocks;
-}
-
 // The name each host's guardrails advice carries in its deny line.
 const ADVICE_HOST_LABELS = {
   claude: "Claude Code",
@@ -441,12 +65,11 @@ function adviceCommand(command) {
 }
 
 // The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
 // `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
 // host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
 function composeAdvice(v, host, budget, call = {}) {
   const label = ADVICE_HOST_LABELS[host] || host;
   const shown = adviceCommand(call.command);
@@ -474,508 +97,85 @@ function composeAdvice(v, host, budget, call = {}) {
     v.tier === "fetch"
       ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
       : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
   const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
   const sep = "\n\n";
   const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
   const { selected, context } = selectAdvice(blocks, budget, fixedCost);
   return { text: `${fixed}${sep}${context}`, selected };
 }
 
-// --- Shell detection: identical in every host's guardrails hook (bkit renders it from
-// one source). Needs `fs` and `path` in scope; the host's own code above declares them. The
-// git entry of `KNOWN_WRITERS` calls `parseGit` from `guardrails-deny.js`, spliced beside it.
-
-/** Wrappers that precede the real command; skipped when finding a command's program. */
-const CMD_WRAPPERS = new Set([
-  "sudo",
-  "env",
-  "time",
-  "nohup",
-  "nice",
-  "command",
-  "exec",
-  "xargs",
-  "timeout",
-  "stdbuf",
-  "builtin",
-  "noglob",
-  "doas",
-  "setsid",
-  "busybox",
-]);
-
-/** Per program (wrappers too): the short letters and long options whose value is the next word. */
-const VALUE_OPTIONS = {
-  grep: [
-    "ABCDdefm",
-    [
-      "--regexp",
-      "--file",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--max-count",
-      "--include",
-      "--exclude",
-      "--exclude-dir",
-      "--label",
-    ],
-  ],
-  rg: [
-    "ABCMTefgjmrt",
-    [
-      "--regexp",
-      "--file",
-      "--glob",
-      "--iglob",
-      "--type",
-      "--type-not",
-      "--max-count",
-      "--after-context",
# 1813 more lines of .opencode/plugin/bkit-guardrails.js not shown

### .claude/hooks/bkit-guardrails.cjs
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 00c432a80..d5a3c547f 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -1,29 +1,29 @@
 #!/usr/bin/env node
-// bkit-guardrails.cjs — bkit shell deny tier and advisories (Claude Code).
+// bkit-guardrails.cjs — bkit shell deny, ask, secret and advisory gates (Claude Code).
 //
 // Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`: bkit
-// generates the same shell parser and deny tier into all of them at install (bkit's
-// `core/hooks/guardrails-shell.js` and `guardrails-deny.js`). Wired from
-// `.claude/settings.json` → PreToolUse, matcher `Bash`.
+// generates the same shell parser and `classifyShell` tiers into all of them at install.
+// Wired from `.claude/settings.json` → PreToolUse, matcher `Bash`.
 //
 // SCOPE — the shell checks a command-PREFIX permission table cannot express:
 //
-//   1. DENY TIER. A git force push, `rm -rf` of a filesystem root and `chmod -R 777 /`
-//      are refused, read through wrappers (`env -u FOO`, `timeout 30`) that a prefix
-//      pattern cannot see past, and not refused when they only appear inside quotes.
+//   1. DENY, ASK AND SECRET TIERS. Destructive commands, privileged wrappers and shell
+//      reads of `.env` or private-key files are evaluated through `classifyShell`, read
+//      through wrappers (`env -u FOO`, `timeout 30`) and subshells (`bash -c`), and
+//      ignored when they only appear inside quotes.
 //   2. URL HOSTS. `Bash(curl:*)` matches a prefix, never a URL host. This hook flags a
 //      curl / wget whose URL host is off the network allowlist.
 //   3. SHELL-AS-EDIT-CHANNEL. `sed -i` and redirection into a source file bypass every
 //      pre-edit gate (GateGuard only sees Edit/Write/MultiEdit). Detection parses the
 //      target path.
 //
-// REFUSES THE DENY TIER ONLY — it prints `permissionDecision: "deny"` and exits 0 (the
-// `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit).
-// It NEVER asks: the URL-host and edit checks are `additionalContext` advice.
+// VERDICTS — prints `permissionDecision: "deny"` for deny-tier commands,
+// `permissionDecision: "ask"` for ask-tier and secret-read commands, and
+// `additionalContext` for URL-host and shell-edit advisories, then exits 0.
 //
 // CONTRACT — do not regress:
-//   - FAIL OPEN: one top-level catch swallows every error and exits 0.
-//   - DENY IS REAL: the deny tier returns `{ verdict: "deny" }` and the driver blocks.
+//   - FAIL OPEN: one top-level catch swallows runtime payload errors and exits 0.
+//   - DENY AND ASK ARE REAL: `{ verdict: "deny" | "ask" }` emits `permissionDecision`.
 //   - PURE ENGINE: everything between the markers is a decision engine only — no stdin
 //     read, no stdout write. Add your own gates in the driver below the block.
 //
@@ -40,6 +40,90 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -336,21 +420,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -431,377 +502,519 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
 
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
+const SHELL_LEX_MAX_DEPTH = 3;
 
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
   }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
+  return text.length;
 }
 
-// --- Shell detection: identical in every host's guardrails hook (bkit renders it from
-// one source). Needs `fs` and `path` in scope; the host's own code above declares them. The
-// git entry of `KNOWN_WRITERS` calls `parseGit` from `guardrails-deny.js`, spliced beside it.
-
-/** Wrappers that precede the real command; skipped when finding a command's program. */
-const CMD_WRAPPERS = new Set([
-  "sudo",
-  "env",
-  "time",
-  "nohup",
-  "nice",
-  "command",
-  "exec",
-  "xargs",
-  "timeout",
-  "stdbuf",
-  "builtin",
-  "noglob",
-  "doas",
-  "setsid",
-  "busybox",
-]);
+/**
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped, procSubs }` plus `open` / `close` scope markers around
+ * subshells and substitutions. Quotes, escapes, comments, heredoc bodies and substitutions
+ * are honoured. `st` and `depth` default when omitted (ReadGuard plain-read checks).
+ */
+function lexShell(text, st = null, depth = 0) {
+  const maxDepth =
+    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
+      ? EVIDENCE_LIMITS.depth
+      : SHELL_LEX_MAX_DEPTH;
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
 
-/** Per program (wrappers too): the short letters and long options whose value is the next word. */
-const VALUE_OPTIONS = {
-  grep: [
-    "ABCDdefm",
-    [
-      "--regexp",
-      "--file",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--max-count",
-      "--include",
-      "--exclude",
-      "--exclude-dir",
-      "--label",
-    ],
-  ],
-  rg: [
-    "ABCMTefgjmrt",
-    [
-      "--regexp",
-      "--file",
-      "--glob",
-      "--iglob",
-      "--type",
-      "--type-not",
-      "--max-count",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--replace",
-      "--max-depth",
-      "--threads",
-    ],
-  ],
-  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
-  sed: ["efl", ["--expression", "--file", "--line-length"]],
-  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
-  sort: ["kotST", ["--key", "--output", "--field-separator"]],
-  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
-  head: ["cn", ["--bytes", "--lines"]],
-  tail: ["cn", ["--bytes", "--lines"]],
-  scp: ["cFiJloPS", []],
-  rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
-  doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
-  exec: ["a", []],
-  stdbuf: ["ioe", []],
-};
-VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
-
-/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
-function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
-  if (w.startsWith("--")) return spec[1].includes(w);
-  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
-  // word is its value only when that letter ends the cluster (`-Eu root`).
-  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
-}
-
-const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);
-
-/** A word that is safe to pass to a shell unquoted. */
-const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;
-
-/**
- * A host's command field as shell text: a string as is; an argv array with each element
- * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
- */
-function shellCommandText(command) {
-  if (typeof command === "string") return command;
-  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
-  return command
-    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
-    .join(" ");
-}
-
-/**
- * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
- * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
- * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
- * `--` or `-` ends the options.
- */
-function shellScriptSource(words) {
-  let dashC = false;
-  let dashS = false;
-  let i = 1;
-  for (; i < words.length; i++) {
-    const w = words[i];
-    if (w === "--" || w === "-") {
-      i++;
-      break;
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
     }
-    if (!/^[-+]/.test(w)) break;
-    if (w.startsWith("--")) {
-      if (w === "--rcfile" || w === "--init-file") i++;
-      continue;
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
     }
-    if (w[0] === "-" && w.includes("c")) dashC = true;
-    if (w[0] === "-" && w.includes("s")) dashS = true;
-    if (/[oO]/.test(w)) i++;
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
   }
-  if (dashC) return { script: words[i] };
-  if (dashS || i >= words.length) return { stdin: true };
-  return { operand: words[i] };
-}
-
-/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
-function literalOutput(item, words) {
-  const program = (words[0] || "").replace(/^.*\//, "");
-  if (program === "cat" && words.length === 1) {
-    if (item.heredoc) return item.heredoc.body;
-    if (item.hereString !== null) return item.hereString;
-    return null;
+  function subshell(body) {
+    if (depth + 1 > maxDepth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
   }
-  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
-  if (program === "echo") {
-    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
-    return args.join(" ");
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
   }
-  if (program === "printf" && args.length > 0) {
-    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
# 1611 more lines of .claude/hooks/bkit-guardrails.cjs not shown

### .agents/plugins/bkit/hooks/bkit-guardrails.cjs
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index ef66557ea..cc5e92064 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -42,6 +42,90 @@ const os = require("node:os");
 const path = require("node:path");
 const crypto = require("node:crypto");
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -338,21 +422,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -433,566 +504,75 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
 
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
+const SHELL_LEX_MAX_DEPTH = 3;
 
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
   }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
+  return text.length;
 }
 
-// --- Shell detection: identical in every host's guardrails hook (bkit renders it from
-// one source). Needs `fs` and `path` in scope; the host's own code above declares them. The
-// git entry of `KNOWN_WRITERS` calls `parseGit` from `guardrails-deny.js`, spliced beside it.
-
-/** Wrappers that precede the real command; skipped when finding a command's program. */
-const CMD_WRAPPERS = new Set([
-  "sudo",
-  "env",
-  "time",
-  "nohup",
-  "nice",
-  "command",
-  "exec",
-  "xargs",
-  "timeout",
-  "stdbuf",
-  "builtin",
-  "noglob",
-  "doas",
-  "setsid",
-  "busybox",
-]);
-
-/** Per program (wrappers too): the short letters and long options whose value is the next word. */
-const VALUE_OPTIONS = {
-  grep: [
-    "ABCDdefm",
-    [
-      "--regexp",
-      "--file",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--max-count",
-      "--include",
-      "--exclude",
-      "--exclude-dir",
-      "--label",
-    ],
-  ],
-  rg: [
-    "ABCMTefgjmrt",
-    [
-      "--regexp",
-      "--file",
-      "--glob",
-      "--iglob",
-      "--type",
-      "--type-not",
-      "--max-count",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--replace",
-      "--max-depth",
-      "--threads",
-    ],
-  ],
-  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
-  sed: ["efl", ["--expression", "--file", "--line-length"]],
-  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
-  sort: ["kotST", ["--key", "--output", "--field-separator"]],
-  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
-  head: ["cn", ["--bytes", "--lines"]],
-  tail: ["cn", ["--bytes", "--lines"]],
-  scp: ["cFiJloPS", []],
-  rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
-  doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
-  exec: ["a", []],
-  stdbuf: ["ioe", []],
-};
-VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
-
-/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
-function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
-  if (w.startsWith("--")) return spec[1].includes(w);
-  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
-  // word is its value only when that letter ends the cluster (`-Eu root`).
-  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
-}
-
-const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);
-
-/** A word that is safe to pass to a shell unquoted. */
-const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;
-
-/**
- * A host's command field as shell text: a string as is; an argv array with each element
- * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
- */
-function shellCommandText(command) {
-  if (typeof command === "string") return command;
-  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
-  return command
-    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
-    .join(" ");
-}
-
-/**
- * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
- * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
- * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
- * `--` or `-` ends the options.
- */
-function shellScriptSource(words) {
-  let dashC = false;
-  let dashS = false;
-  let i = 1;
-  for (; i < words.length; i++) {
-    const w = words[i];
-    if (w === "--" || w === "-") {
-      i++;
-      break;
-    }
-    if (!/^[-+]/.test(w)) break;
-    if (w.startsWith("--")) {
-      if (w === "--rcfile" || w === "--init-file") i++;
-      continue;
-    }
-    if (w[0] === "-" && w.includes("c")) dashC = true;
-    if (w[0] === "-" && w.includes("s")) dashS = true;
-    if (/[oO]/.test(w)) i++;
-  }
-  if (dashC) return { script: words[i] };
-  if (dashS || i >= words.length) return { stdin: true };
-  return { operand: words[i] };
-}
-
-/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
-function literalOutput(item, words) {
-  const program = (words[0] || "").replace(/^.*\//, "");
-  if (program === "cat" && words.length === 1) {
-    if (item.heredoc) return item.heredoc.body;
-    if (item.hereString !== null) return item.hereString;
-    return null;
-  }
-  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
-  if (program === "echo") {
-    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
-    return args.join(" ");
-  }
-  if (program === "printf" && args.length > 0) {
-    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
-  }
-  return null;
-}
-
-/** `text` cut to at most `limit` bytes of UTF-8, at the last whole character. */
-function cutUtf8(text, limit) {
-  const buf = Buffer.from(text, "utf8");
-  if (buf.length <= limit) return text;
-  let end = limit;
-  // A continuation byte (10xxxxxx) at the cut belongs to a character that does not fit.
-  while (end > 0 && (buf[end] & 0xc0) === 0x80) end--;
-  return buf.subarray(0, end).toString("utf8");
-}
-
-/** Each `$(…)` and backtick body in an unquoted heredoc body, which the shell expands. */
-function heredocSubstitutions(body) {
-  const out = [];
-  for (let i = 0; i < body.length; i++) {
-    if (body[i] === "\\") i++;
-    else if (body[i] === "$" && body[i + 1] === "(" && body[i + 2] !== "(") {
-      const end = matchParen(body, i + 2);
-      out.push(body.slice(i + 2, end));
-      i = end;
-    } else if (body[i] === "`") {
-      const end = body.indexOf("`", i + 1);
-      out.push(body.slice(i + 1, end < 0 ? body.length : end));
-      i = end < 0 ? body.length : end;
-    }
-  }
-  return out;
-}
-
-/**
- * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
- * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
- * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
- * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
- * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`: `words` is
- * the program and its arguments, `prefix` the assignments, wrappers and reserved words
- * stripped ahead of it (so `sudo` stays visible), `program` the first word with its path
- * stripped, `redirects` the output targets, `stdinFile` the `<` input file, `dyn` the
- * words whose value is computed (`$VAR`, `$(…)`, a glob) and `scope` the ids of the
- * subshell scopes it runs in, outermost first (a `cd` moves only its own scope). Text over
- * 256 KiB of UTF-8 is cut at the last whole character first. Quoted text and data heredoc
- * bodies are never commands. A text the parser cannot finish is judged on what was read.
- * `st` (`newEvidence`) collects the analysis limits reached, the cut included.
- */
-function shellCommands(text, st = newEvidence()) {
-  const out = [];
-  let nextScope = 0;
-  const collect = (src, depth, outer) => {
-    const scope = [...outer, nextScope++];
-    let prev = null;
-    for (const item of lexShell(src, st, depth)) {
-      if (item.kind === "open") scope.push(nextScope++);
-      else if (item.kind === "close" && scope.length > outer.length + 1) scope.pop();
-      if (item.kind !== "cmd") continue;
-      const before = prev;
-      prev = item;
-      judge(item, item.words, depth, scope, before);
-    }
-  };
-  // One simple command, then the scripts it runs: a shell's script, `eval`'s words, `env -S`'s
-  // string, a `find -exec` command, and text piped or process-substituted into a shell.
-  const judge = (item, rawWords, depth, scope, before) => {
-    const { words, prefix } = stripCommandPrefix(rawWords);
-    const program = (words[0] || "").replace(/^.*\//, "");
-    out.push({
-      program,
-      words,
-      prefix,
-      redirects: item.redirects,
-      stdinFile: item.stdinFile,
-      dyn: [...item.dyn],
-      scope: [...scope],
-    });
-    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
-      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
-    }
-    const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    // `eval` joins its words with spaces and runs the result as a script.
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
-    if (program === "find") {
-      for (let i = 1; i < words.length; i++) {
-        if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
-        let end = i + 1;
-        while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        // `{}` stands for each found path: a target the hook cannot name.
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
-        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
-        judge(run, words.slice(i + 1, end), depth, scope, null);
-        i = end;
-      }
-    }
-    if (SHELLS.has(program) || program === "source" || program === ".") {
-      const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
-      else if (src.operand === "\u0000" && item.procSubs.length > 0) {
-        for (const body of item.procSubs) {
-          const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
-          const last = inner[inner.length - 1];
-          const text = last && literalOutput(last, stripCommandPrefix(last.words).words);
-          if (text) scripts.push(text);
-        }
-      } else if (src.stdin) {
-        if (item.heredoc) scripts.push(item.heredoc.body);
-        else if (item.hereString !== null) scripts.push(item.hereString);
-        else if (item.piped && before) {
-          const text = literalOutput(before, stripCommandPrefix(before.words).words);
-          if (text) scripts.push(text);
# 764 more lines of .agents/plugins/bkit/hooks/bkit-guardrails.cjs not shown

### .codex/hooks/bkit-guardrails.cjs
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index c19a64d8e..991efdc07 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -41,6 +41,90 @@ const os = require("node:os");
 const path = require("node:path");
 const crypto = require("node:crypto");
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -337,21 +421,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -432,566 +503,75 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
 
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
+const SHELL_LEX_MAX_DEPTH = 3;
 
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
   }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
+  return text.length;
 }
 
-// --- Shell detection: identical in every host's guardrails hook (bkit renders it from
-// one source). Needs `fs` and `path` in scope; the host's own code above declares them. The
-// git entry of `KNOWN_WRITERS` calls `parseGit` from `guardrails-deny.js`, spliced beside it.
-
-/** Wrappers that precede the real command; skipped when finding a command's program. */
-const CMD_WRAPPERS = new Set([
-  "sudo",
-  "env",
-  "time",
-  "nohup",
-  "nice",
-  "command",
-  "exec",
-  "xargs",
-  "timeout",
-  "stdbuf",
-  "builtin",
-  "noglob",
-  "doas",
-  "setsid",
-  "busybox",
-]);
-
-/** Per program (wrappers too): the short letters and long options whose value is the next word. */
-const VALUE_OPTIONS = {
-  grep: [
-    "ABCDdefm",
-    [
-      "--regexp",
-      "--file",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--max-count",
-      "--include",
-      "--exclude",
-      "--exclude-dir",
-      "--label",
-    ],
-  ],
-  rg: [
-    "ABCMTefgjmrt",
-    [
-      "--regexp",
-      "--file",
-      "--glob",
-      "--iglob",
-      "--type",
-      "--type-not",
-      "--max-count",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--replace",
-      "--max-depth",
-      "--threads",
-    ],
-  ],
-  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
-  sed: ["efl", ["--expression", "--file", "--line-length"]],
-  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
-  sort: ["kotST", ["--key", "--output", "--field-separator"]],
-  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
-  head: ["cn", ["--bytes", "--lines"]],
-  tail: ["cn", ["--bytes", "--lines"]],
-  scp: ["cFiJloPS", []],
-  rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
-  doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
-  exec: ["a", []],
-  stdbuf: ["ioe", []],
-};
-VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
-
-/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
-function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
-  if (w.startsWith("--")) return spec[1].includes(w);
-  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
-  // word is its value only when that letter ends the cluster (`-Eu root`).
-  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
-}
-
-const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);
-
-/** A word that is safe to pass to a shell unquoted. */
-const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;
-
-/**
- * A host's command field as shell text: a string as is; an argv array with each element
- * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
- */
-function shellCommandText(command) {
-  if (typeof command === "string") return command;
-  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
-  return command
-    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
-    .join(" ");
-}
-
-/**
- * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
- * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
- * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
- * `--` or `-` ends the options.
- */
-function shellScriptSource(words) {
-  let dashC = false;
-  let dashS = false;
-  let i = 1;
-  for (; i < words.length; i++) {
-    const w = words[i];
-    if (w === "--" || w === "-") {
-      i++;
-      break;
-    }
-    if (!/^[-+]/.test(w)) break;
-    if (w.startsWith("--")) {
-      if (w === "--rcfile" || w === "--init-file") i++;
-      continue;
-    }
-    if (w[0] === "-" && w.includes("c")) dashC = true;
-    if (w[0] === "-" && w.includes("s")) dashS = true;
-    if (/[oO]/.test(w)) i++;
-  }
-  if (dashC) return { script: words[i] };
-  if (dashS || i >= words.length) return { stdin: true };
-  return { operand: words[i] };
-}
-
-/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
-function literalOutput(item, words) {
-  const program = (words[0] || "").replace(/^.*\//, "");
-  if (program === "cat" && words.length === 1) {
-    if (item.heredoc) return item.heredoc.body;
-    if (item.hereString !== null) return item.hereString;
-    return null;
-  }
-  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
-  if (program === "echo") {
-    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
-    return args.join(" ");
-  }
-  if (program === "printf" && args.length > 0) {
-    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
-  }
-  return null;
-}
-
-/** `text` cut to at most `limit` bytes of UTF-8, at the last whole character. */
-function cutUtf8(text, limit) {
-  const buf = Buffer.from(text, "utf8");
-  if (buf.length <= limit) return text;
-  let end = limit;
-  // A continuation byte (10xxxxxx) at the cut belongs to a character that does not fit.
-  while (end > 0 && (buf[end] & 0xc0) === 0x80) end--;
-  return buf.subarray(0, end).toString("utf8");
-}
-
-/** Each `$(…)` and backtick body in an unquoted heredoc body, which the shell expands. */
-function heredocSubstitutions(body) {
-  const out = [];
-  for (let i = 0; i < body.length; i++) {
-    if (body[i] === "\\") i++;
-    else if (body[i] === "$" && body[i + 1] === "(" && body[i + 2] !== "(") {
-      const end = matchParen(body, i + 2);
-      out.push(body.slice(i + 2, end));
-      i = end;
-    } else if (body[i] === "`") {
-      const end = body.indexOf("`", i + 1);
-      out.push(body.slice(i + 1, end < 0 ? body.length : end));
-      i = end < 0 ? body.length : end;
-    }
-  }
-  return out;
-}
-
-/**
- * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
- * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
- * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
- * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
- * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`: `words` is
- * the program and its arguments, `prefix` the assignments, wrappers and reserved words
- * stripped ahead of it (so `sudo` stays visible), `program` the first word with its path
- * stripped, `redirects` the output targets, `stdinFile` the `<` input file, `dyn` the
- * words whose value is computed (`$VAR`, `$(…)`, a glob) and `scope` the ids of the
- * subshell scopes it runs in, outermost first (a `cd` moves only its own scope). Text over
- * 256 KiB of UTF-8 is cut at the last whole character first. Quoted text and data heredoc
- * bodies are never commands. A text the parser cannot finish is judged on what was read.
- * `st` (`newEvidence`) collects the analysis limits reached, the cut included.
- */
-function shellCommands(text, st = newEvidence()) {
-  const out = [];
-  let nextScope = 0;
-  const collect = (src, depth, outer) => {
-    const scope = [...outer, nextScope++];
-    let prev = null;
-    for (const item of lexShell(src, st, depth)) {
-      if (item.kind === "open") scope.push(nextScope++);
-      else if (item.kind === "close" && scope.length > outer.length + 1) scope.pop();
-      if (item.kind !== "cmd") continue;
-      const before = prev;
-      prev = item;
-      judge(item, item.words, depth, scope, before);
-    }
-  };
-  // One simple command, then the scripts it runs: a shell's script, `eval`'s words, `env -S`'s
-  // string, a `find -exec` command, and text piped or process-substituted into a shell.
-  const judge = (item, rawWords, depth, scope, before) => {
-    const { words, prefix } = stripCommandPrefix(rawWords);
-    const program = (words[0] || "").replace(/^.*\//, "");
-    out.push({
-      program,
-      words,
-      prefix,
-      redirects: item.redirects,
-      stdinFile: item.stdinFile,
-      dyn: [...item.dyn],
-      scope: [...scope],
-    });
-    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
-      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
-    }
-    const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    // `eval` joins its words with spaces and runs the result as a script.
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
-    if (program === "find") {
-      for (let i = 1; i < words.length; i++) {
-        if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
-        let end = i + 1;
-        while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        // `{}` stands for each found path: a target the hook cannot name.
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
-        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
-        judge(run, words.slice(i + 1, end), depth, scope, null);
-        i = end;
-      }
-    }
-    if (SHELLS.has(program) || program === "source" || program === ".") {
-      const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
-      else if (src.operand === "\u0000" && item.procSubs.length > 0) {
-        for (const body of item.procSubs) {
-          const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
-          const last = inner[inner.length - 1];
-          const text = last && literalOutput(last, stripCommandPrefix(last.words).words);
-          if (text) scripts.push(text);
-        }
-      } else if (src.stdin) {
-        if (item.heredoc) scripts.push(item.heredoc.body);
-        else if (item.hereString !== null) scripts.push(item.hereString);
-        else if (item.piped && before) {
-          const text = literalOutput(before, stripCommandPrefix(before.words).words);
-          if (text) scripts.push(text);
# 764 more lines of .codex/hooks/bkit-guardrails.cjs not shown

### .cursor/hooks/bkit-guardrails.cjs
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index ae059be01..794309fe1 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -31,6 +31,90 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -327,21 +411,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -422,566 +493,75 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
 
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
+const SHELL_LEX_MAX_DEPTH = 3;
 
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
   }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
+  return text.length;
 }
 
-// --- Shell detection: identical in every host's guardrails hook (bkit renders it from
-// one source). Needs `fs` and `path` in scope; the host's own code above declares them. The
-// git entry of `KNOWN_WRITERS` calls `parseGit` from `guardrails-deny.js`, spliced beside it.
-
-/** Wrappers that precede the real command; skipped when finding a command's program. */
-const CMD_WRAPPERS = new Set([
-  "sudo",
-  "env",
-  "time",
-  "nohup",
-  "nice",
-  "command",
-  "exec",
-  "xargs",
-  "timeout",
-  "stdbuf",
-  "builtin",
-  "noglob",
-  "doas",
-  "setsid",
-  "busybox",
-]);
-
-/** Per program (wrappers too): the short letters and long options whose value is the next word. */
-const VALUE_OPTIONS = {
-  grep: [
-    "ABCDdefm",
-    [
-      "--regexp",
-      "--file",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--max-count",
-      "--include",
-      "--exclude",
-      "--exclude-dir",
-      "--label",
-    ],
-  ],
-  rg: [
-    "ABCMTefgjmrt",
-    [
-      "--regexp",
-      "--file",
-      "--glob",
-      "--iglob",
-      "--type",
-      "--type-not",
-      "--max-count",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--replace",
-      "--max-depth",
-      "--threads",
-    ],
-  ],
-  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
-  sed: ["efl", ["--expression", "--file", "--line-length"]],
-  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
-  sort: ["kotST", ["--key", "--output", "--field-separator"]],
-  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
-  head: ["cn", ["--bytes", "--lines"]],
-  tail: ["cn", ["--bytes", "--lines"]],
-  scp: ["cFiJloPS", []],
-  rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
-  doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
-  exec: ["a", []],
-  stdbuf: ["ioe", []],
-};
-VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
-
-/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
-function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
-  if (w.startsWith("--")) return spec[1].includes(w);
-  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
-  // word is its value only when that letter ends the cluster (`-Eu root`).
-  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
-}
-
-const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);
-
-/** A word that is safe to pass to a shell unquoted. */
-const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;
-
-/**
- * A host's command field as shell text: a string as is; an argv array with each element
- * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
- */
-function shellCommandText(command) {
-  if (typeof command === "string") return command;
-  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
-  return command
-    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
-    .join(" ");
-}
-
-/**
- * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
- * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
- * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
- * `--` or `-` ends the options.
- */
-function shellScriptSource(words) {
-  let dashC = false;
-  let dashS = false;
-  let i = 1;
-  for (; i < words.length; i++) {
-    const w = words[i];
-    if (w === "--" || w === "-") {
-      i++;
-      break;
-    }
-    if (!/^[-+]/.test(w)) break;
-    if (w.startsWith("--")) {
-      if (w === "--rcfile" || w === "--init-file") i++;
-      continue;
-    }
-    if (w[0] === "-" && w.includes("c")) dashC = true;
-    if (w[0] === "-" && w.includes("s")) dashS = true;
-    if (/[oO]/.test(w)) i++;
-  }
-  if (dashC) return { script: words[i] };
-  if (dashS || i >= words.length) return { stdin: true };
-  return { operand: words[i] };
-}
-
-/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
-function literalOutput(item, words) {
-  const program = (words[0] || "").replace(/^.*\//, "");
-  if (program === "cat" && words.length === 1) {
-    if (item.heredoc) return item.heredoc.body;
-    if (item.hereString !== null) return item.hereString;
-    return null;
-  }
-  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
-  if (program === "echo") {
-    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
-    return args.join(" ");
-  }
-  if (program === "printf" && args.length > 0) {
-    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
-  }
-  return null;
-}
-
-/** `text` cut to at most `limit` bytes of UTF-8, at the last whole character. */
-function cutUtf8(text, limit) {
-  const buf = Buffer.from(text, "utf8");
-  if (buf.length <= limit) return text;
-  let end = limit;
-  // A continuation byte (10xxxxxx) at the cut belongs to a character that does not fit.
-  while (end > 0 && (buf[end] & 0xc0) === 0x80) end--;
-  return buf.subarray(0, end).toString("utf8");
-}
-
-/** Each `$(…)` and backtick body in an unquoted heredoc body, which the shell expands. */
-function heredocSubstitutions(body) {
-  const out = [];
-  for (let i = 0; i < body.length; i++) {
-    if (body[i] === "\\") i++;
-    else if (body[i] === "$" && body[i + 1] === "(" && body[i + 2] !== "(") {
-      const end = matchParen(body, i + 2);
-      out.push(body.slice(i + 2, end));
-      i = end;
-    } else if (body[i] === "`") {
-      const end = body.indexOf("`", i + 1);
-      out.push(body.slice(i + 1, end < 0 ? body.length : end));
-      i = end < 0 ? body.length : end;
-    }
-  }
-  return out;
-}
-
-/**
- * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
- * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
- * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
- * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
- * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`: `words` is
- * the program and its arguments, `prefix` the assignments, wrappers and reserved words
- * stripped ahead of it (so `sudo` stays visible), `program` the first word with its path
- * stripped, `redirects` the output targets, `stdinFile` the `<` input file, `dyn` the
- * words whose value is computed (`$VAR`, `$(…)`, a glob) and `scope` the ids of the
- * subshell scopes it runs in, outermost first (a `cd` moves only its own scope). Text over
- * 256 KiB of UTF-8 is cut at the last whole character first. Quoted text and data heredoc
- * bodies are never commands. A text the parser cannot finish is judged on what was read.
- * `st` (`newEvidence`) collects the analysis limits reached, the cut included.
- */
-function shellCommands(text, st = newEvidence()) {
-  const out = [];
-  let nextScope = 0;
-  const collect = (src, depth, outer) => {
-    const scope = [...outer, nextScope++];
-    let prev = null;
-    for (const item of lexShell(src, st, depth)) {
-      if (item.kind === "open") scope.push(nextScope++);
-      else if (item.kind === "close" && scope.length > outer.length + 1) scope.pop();
-      if (item.kind !== "cmd") continue;
-      const before = prev;
-      prev = item;
-      judge(item, item.words, depth, scope, before);
-    }
-  };
-  // One simple command, then the scripts it runs: a shell's script, `eval`'s words, `env -S`'s
-  // string, a `find -exec` command, and text piped or process-substituted into a shell.
-  const judge = (item, rawWords, depth, scope, before) => {
-    const { words, prefix } = stripCommandPrefix(rawWords);
-    const program = (words[0] || "").replace(/^.*\//, "");
-    out.push({
-      program,
-      words,
-      prefix,
-      redirects: item.redirects,
-      stdinFile: item.stdinFile,
-      dyn: [...item.dyn],
-      scope: [...scope],
-    });
-    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
-      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
-    }
-    const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    // `eval` joins its words with spaces and runs the result as a script.
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
-    if (program === "find") {
-      for (let i = 1; i < words.length; i++) {
-        if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
-        let end = i + 1;
-        while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        // `{}` stands for each found path: a target the hook cannot name.
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
-        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
-        judge(run, words.slice(i + 1, end), depth, scope, null);
-        i = end;
-      }
-    }
-    if (SHELLS.has(program) || program === "source" || program === ".") {
-      const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
-      else if (src.operand === "\u0000" && item.procSubs.length > 0) {
-        for (const body of item.procSubs) {
-          const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
-          const last = inner[inner.length - 1];
-          const text = last && literalOutput(last, stripCommandPrefix(last.words).words);
-          if (text) scripts.push(text);
-        }
-      } else if (src.stdin) {
-        if (item.heredoc) scripts.push(item.heredoc.body);
-        else if (item.hereString !== null) scripts.push(item.hereString);
-        else if (item.piped && before) {
-          const text = literalOutput(before, stripCommandPrefix(before.words).words);
-          if (text) scripts.push(text);
# 764 more lines of .cursor/hooks/bkit-guardrails.cjs not shown

### .bkit/core/hooks/guardrails-shell.js
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index e654167c3..4268e29dd 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -1,286 +1,6 @@
-// --- Shell detection: identical in every host's guardrails hook (bkit renders it from
-// one source). Needs `fs` and `path` in scope; the host's own code above declares them. The
-// git entry of `KNOWN_WRITERS` calls `parseGit` from `guardrails-deny.js`, spliced beside it.
-
-/** Wrappers that precede the real command; skipped when finding a command's program. */
-const CMD_WRAPPERS = new Set([
-  "sudo",
-  "env",
-  "time",
-  "nohup",
-  "nice",
-  "command",
-  "exec",
-  "xargs",
-  "timeout",
-  "stdbuf",
-  "builtin",
-  "noglob",
-  "doas",
-  "setsid",
-  "busybox",
-]);
-
-/** Per program (wrappers too): the short letters and long options whose value is the next word. */
-const VALUE_OPTIONS = {
-  grep: [
-    "ABCDdefm",
-    [
-      "--regexp",
-      "--file",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--max-count",
-      "--include",
-      "--exclude",
-      "--exclude-dir",
-      "--label",
-    ],
-  ],
-  rg: [
-    "ABCMTefgjmrt",
-    [
-      "--regexp",
-      "--file",
-      "--glob",
-      "--iglob",
-      "--type",
-      "--type-not",
-      "--max-count",
-      "--after-context",
-      "--before-context",
-      "--context",
-      "--replace",
-      "--max-depth",
-      "--threads",
-    ],
-  ],
-  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
-  sed: ["efl", ["--expression", "--file", "--line-length"]],
-  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
-  sort: ["kotST", ["--key", "--output", "--field-separator"]],
-  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
-  head: ["cn", ["--bytes", "--lines"]],
-  tail: ["cn", ["--bytes", "--lines"]],
-  scp: ["cFiJloPS", []],
-  rsync: ["e", ["--rsh"]],
-  xargs: ["InPLsdEaJ", []],
-  sudo: ["ughpCDRTUrt", []],
-  doas: ["uC", []],
-  nice: ["n", []],
-  env: ["uCS", []],
-  timeout: ["ks", []],
-  exec: ["a", []],
-  stdbuf: ["ioe", []],
-};
-VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
-
-/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
-function takesValue(spec, w) {
-  if (!spec || w.includes("=")) return false;
-  if (w.startsWith("--")) return spec[1].includes(w);
-  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
-  // word is its value only when that letter ends the cluster (`-Eu root`).
-  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
-}
-
-const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);
-
-/** A word that is safe to pass to a shell unquoted. */
-const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;
-
-/**
- * A host's command field as shell text: a string as is; an argv array with each element
- * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
- */
-function shellCommandText(command) {
-  if (typeof command === "string") return command;
-  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
-  return command
-    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
-    .join(" ");
-}
-
-/**
- * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
- * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
- * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
- * `--` or `-` ends the options.
- */
-function shellScriptSource(words) {
-  let dashC = false;
-  let dashS = false;
-  let i = 1;
-  for (; i < words.length; i++) {
-    const w = words[i];
-    if (w === "--" || w === "-") {
-      i++;
-      break;
-    }
-    if (!/^[-+]/.test(w)) break;
-    if (w.startsWith("--")) {
-      if (w === "--rcfile" || w === "--init-file") i++;
-      continue;
-    }
-    if (w[0] === "-" && w.includes("c")) dashC = true;
-    if (w[0] === "-" && w.includes("s")) dashS = true;
-    if (/[oO]/.test(w)) i++;
-  }
-  if (dashC) return { script: words[i] };
-  if (dashS || i >= words.length) return { stdin: true };
-  return { operand: words[i] };
-}
-
-/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
-function literalOutput(item, words) {
-  const program = (words[0] || "").replace(/^.*\//, "");
-  if (program === "cat" && words.length === 1) {
-    if (item.heredoc) return item.heredoc.body;
-    if (item.hereString !== null) return item.hereString;
-    return null;
-  }
-  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
-  if (program === "echo") {
-    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
-    return args.join(" ");
-  }
-  if (program === "printf" && args.length > 0) {
-    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
-  }
-  return null;
-}
-
-/** `text` cut to at most `limit` bytes of UTF-8, at the last whole character. */
-function cutUtf8(text, limit) {
-  const buf = Buffer.from(text, "utf8");
-  if (buf.length <= limit) return text;
-  let end = limit;
-  // A continuation byte (10xxxxxx) at the cut belongs to a character that does not fit.
-  while (end > 0 && (buf[end] & 0xc0) === 0x80) end--;
-  return buf.subarray(0, end).toString("utf8");
-}
-
-/** Each `$(…)` and backtick body in an unquoted heredoc body, which the shell expands. */
-function heredocSubstitutions(body) {
-  const out = [];
-  for (let i = 0; i < body.length; i++) {
-    if (body[i] === "\\") i++;
-    else if (body[i] === "$" && body[i + 1] === "(" && body[i + 2] !== "(") {
-      const end = matchParen(body, i + 2);
-      out.push(body.slice(i + 2, end));
-      i = end;
-    } else if (body[i] === "`") {
-      const end = body.indexOf("`", i + 1);
-      out.push(body.slice(i + 1, end < 0 ? body.length : end));
-      i = end < 0 ? body.length : end;
-    }
-  }
-  return out;
-}
-
-/**
- * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
- * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
- * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
- * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
- * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
- * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`: `words` is
- * the program and its arguments, `prefix` the assignments, wrappers and reserved words
- * stripped ahead of it (so `sudo` stays visible), `program` the first word with its path
- * stripped, `redirects` the output targets, `stdinFile` the `<` input file, `dyn` the
- * words whose value is computed (`$VAR`, `$(…)`, a glob) and `scope` the ids of the
- * subshell scopes it runs in, outermost first (a `cd` moves only its own scope). Text over
- * 256 KiB of UTF-8 is cut at the last whole character first. Quoted text and data heredoc
- * bodies are never commands. A text the parser cannot finish is judged on what was read.
- * `st` (`newEvidence`) collects the analysis limits reached, the cut included.
- */
-function shellCommands(text, st = newEvidence()) {
-  const out = [];
-  let nextScope = 0;
-  const collect = (src, depth, outer) => {
-    const scope = [...outer, nextScope++];
-    let prev = null;
-    for (const item of lexShell(src, st, depth)) {
-      if (item.kind === "open") scope.push(nextScope++);
-      else if (item.kind === "close" && scope.length > outer.length + 1) scope.pop();
-      if (item.kind !== "cmd") continue;
-      const before = prev;
-      prev = item;
-      judge(item, item.words, depth, scope, before);
-    }
-  };
-  // One simple command, then the scripts it runs: a shell's script, `eval`'s words, `env -S`'s
-  // string, a `find -exec` command, and text piped or process-substituted into a shell.
-  const judge = (item, rawWords, depth, scope, before) => {
-    const { words, prefix } = stripCommandPrefix(rawWords);
-    const program = (words[0] || "").replace(/^.*\//, "");
-    out.push({
-      program,
-      words,
-      prefix,
-      redirects: item.redirects,
-      stdinFile: item.stdinFile,
-      dyn: [...item.dyn],
-      scope: [...scope],
-    });
-    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
-      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
-    }
-    const scripts = [];
-    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
-    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
-    // `eval` joins its words with spaces and runs the result as a script.
-    if (program === "eval")
-      scripts.push(
-        words
-          .slice(1)
-          .join(" ")
-          .replace(/\u0000/g, ""),
-      );
-    if (program === "find") {
-      for (let i = 1; i < words.length; i++) {
-        if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
-        let end = i + 1;
-        while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
-        // `{}` stands for each found path: a target the hook cannot name.
-        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
-        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
-        judge(run, words.slice(i + 1, end), depth, scope, null);
-        i = end;
-      }
-    }
-    if (SHELLS.has(program) || program === "source" || program === ".") {
-      const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
-      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
-      else if (src.operand === "\u0000" && item.procSubs.length > 0) {
-        for (const body of item.procSubs) {
-          const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
-          const last = inner[inner.length - 1];
-          const text = last && literalOutput(last, stripCommandPrefix(last.words).words);
-          if (text) scripts.push(text);
-        }
-      } else if (src.stdin) {
-        if (item.heredoc) scripts.push(item.heredoc.body);
-        else if (item.hereString !== null) scripts.push(item.hereString);
-        else if (item.piped && before) {
-          const text = literalOutput(before, stripCommandPrefix(before.words).words);
-          if (text) scripts.push(text);
-        }
-      }
-    }
-    if (!scripts.some(Boolean)) return;
-    if (depth >= EVIDENCE_LIMITS.depth) {
-      evidenceLimit(st, "depth", false);
-      return;
-    }
-    for (const script of scripts.filter(Boolean)) collect(script, depth + 1, scope);
-  };
-  const cut = cutUtf8(String(text), EVIDENCE_LIMITS.commandBytes);
-  if (cut.length < String(text).length) evidenceLimit(st, "command-size", false);
-  collect(cut, 0, []);
-  return out;
-}
+// --- Shell edit and network-allowlist detection: spliced into the Claude, Cursor, Codex and
+// Antigravity guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it,
+// and `parseGit` from `guardrails-deny.js` spliced beside it.
 
 /**
  * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
@@ -306,75 +26,9 @@ const SOURCE_EXT_RE =
 const EVIDENCE_AGENT_READ_RE =
   /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
 
-const EVIDENCE_LIMITS = {
-  commandBytes: 256 * 1024,
-  depth: 3,
-  targets: 64,
-  targetChars: 160,
-  deadlineMs: 200,
-};
-
-/**
- * The call context a hook passes: the effective directory, the workspace root, and `dirs`,
- * the directories that locate the network allowlist, most authoritative first: the workspace
- * roots (Cursor `workspace_roots`; Antigravity `workspacePaths`, carried over by its payload
- * adapter), the payload `cwd` (Claude, Codex, Cursor), then the hook process's own cwd —
- * which on Antigravity is the plugin dir, not the repo.
- */
-function hookContext(payload) {
-  const p = payload && typeof payload === "object" ? payload : {};
-  const roots = Array.isArray(p.workspace_roots) ? p.workspace_roots : [];
-  const root = roots.find((r) => typeof r === "string" && r) || undefined;
-  const cwd = typeof p.cwd === "string" && p.cwd ? p.cwd : undefined;
-  const dirs = [...roots, cwd, process.cwd()].filter((d) => typeof d === "string" && d !== "");
-  return { cwd, root, dirs };
-}
-
-/** This process's own CPU time in ms; scheduler contention does not inflate it. */
-function cpuMs() {
-  const u = process.cpuUsage();
-  return (u.user + u.system) / 1000;
-}
-
-function newEvidence(ctx) {
-  const cwd = path.resolve((ctx && ctx.cwd) || process.cwd());
-  const root = path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
-  return {
-    root,
-    baseCwd: cwd,
-    targets: [],
-    seen: new Set(),
-    uncertain: new Set(),
-    limit: null,
-    halted: false,
-    startWall: Date.now(),
-    startCpu: cpuMs(),
-  };
-}
-
-/** Record the first limit; `halt` stops all further analysis (a prefix is kept). */
-function evidenceLimit(st, reason, halt = true) {
-  if (!st.limit) st.limit = reason;
-  if (halt) st.halted = true;
-}
-
-function evidenceExpired(st) {
-  if (st.halted) return true;
-  // The deadline counts the process's own CPU time, so machine load cannot trip it;
-  // a wall-clock backstop (4x) still bounds a stalled process.
-  if (
-    cpuMs() - st.startCpu > EVIDENCE_LIMITS.deadlineMs ||
-    Date.now() - st.startWall > EVIDENCE_LIMITS.deadlineMs * 4
-  ) {
-    evidenceLimit(st, "deadline");
-    return true;
-  }
-  return false;
-}
-
 function isQuietLiteral(literal) {
   return (
-    /^\/(dev|tmp|var\/folders|var\/tmp)\//.test(literal) ||
+    /^\/(dev|tmp|private\/tmp|var\/folders|var\/tmp)\//.test(literal) ||
     /\.(log|bak|tmp|out|err|orig)$/i.test(literal)
   );
 }
@@ -433,395 +87,11 @@ function addWordTarget(st, cmd, text, cwd, force) {
   addEvidenceTarget(st, text, cwd, force);
 }
 
-// --- Lexer -------------------------------------------------------------------
-
-/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
-function matchParen(text, from) {
-  let depth = 1;
-  let quote = "";
-  const heredocs = [];
-  for (let i = from; i < text.length; i++) {
-    const ch = text[i];
-    if (quote) {
-      if (ch === "\\" && quote === '"') i++;
-      else if (ch === quote) quote = "";
-      continue;
-    }
-    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
-      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
-        text.slice(i, i + 200),
-      );
-      if (m) {
-        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
-        i += m[0].length - 1;
-        continue;
-      }
-    }
-    if (ch === "\n" && heredocs.length > 0) {
-      // Heredoc bodies are data: skip to the line holding each delimiter.
-      let pos = i + 1;
-      for (const h of heredocs) {
-        while (pos < text.length) {
-          let eol = text.indexOf("\n", pos);
-          if (eol < 0) eol = text.length;
-          let line = text.slice(pos, eol);
-          if (h.strip) line = line.replace(/^\t+/, "");
-          pos = eol + 1;
-          if (line === h.delim) break;
-        }
-      }
-      heredocs.length = 0;
-      i = pos - 2;
-      continue;
-    }
-    if (ch === "\\") i++;
-    else if (ch === "'" || ch === '"') quote = ch;
-    else if (ch === "(") depth++;
-    else if (ch === ")" && --depth === 0) return i;
-  }
-  return text.length;
-}
-
-/**
- * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
- * stdinFile, hereString, piped }` plus `open` / `close` scope markers around subshells and
- * substitutions. Quotes, escapes, comments, heredoc bodies and substitutions are honoured.
- */
-function lexShell(text, st, depth) {
-  const items = [];
-  let cmd = newLexCommand();
-  let cur = newLexWord();
-  let pending = null;
-  let pipedFromPrev = false;
-  const heredocs = [];
-
-  function newLexCommand() {
-    return {
-      kind: "cmd",
-      words: [],
-      dyn: new Set(),
-      redirects: [],
-      heredoc: null,
-      stdinFile: null,
-      hereString: null,
-      piped: false,
-      procSubs: [],
-    };
-  }
-  function newLexWord() {
-    return { t: "", started: false, dyn: false, quoted: false, digits: true };
-  }
-  function pushWord() {
-    if (!cur.started) return;
-    const word = cur;
-    cur = newLexWord();
-    if (word.dyn) cmd.dyn.add(word.t);
-    if (pending) {
-      const r = pending;
-      pending = null;
-      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
-      else if (r.op === "<") cmd.stdinFile = word.t;
-      else if (r.op === "<<<") cmd.hereString = word.t;
-      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
-      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
-      return;
-    }
-    cmd.words.push(word.t);
-  }
-  function endCommand(pipe) {
-    pushWord();
-    pending = null;
-    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
-      cmd.piped = pipedFromPrev;
-      items.push(cmd);
-    }
-    pipedFromPrev = pipe;
-    cmd = newLexCommand();
-  }
-  function subshell(body) {
-    if (depth + 1 > EVIDENCE_LIMITS.depth) {
-      // Too deep a nesting skips that body only: the commands after it are still judged.
-      evidenceLimit(st, "depth", false);
-      return;
-    }
-    items.push({ kind: "open" });
-    items.push(...lexShell(body, st, depth + 1));
-    items.push({ kind: "close" });
-  }
-  function add(ch) {
-    cur.t += ch;
-    cur.started = true;
-    if (!/\d/.test(ch)) cur.digits = false;
-  }
-  function expansion(i) {
-    // text[i] === "$"; returns the index of the last consumed char.
-    const next = text[i + 1];
-    if (next === "(") {
-      const end = matchParen(text, i + 2);
# 267 more lines of .bkit/core/hooks/guardrails-shell.js not shown

### .agents/plugins/bkit/hooks/bkit-readguard.cjs
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index 0fe6d13a6..d670eb7b1 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -42,54 +42,351 @@ const os = require("node:os");
 const path = require("node:path");
 const crypto = require("node:crypto");
 
-// --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
-// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
 
-// Read tools stop here when the call gives no limit (Claude Code, opencode).
-const READ_TOOL_DEFAULT_LIMIT = 2000;
-// Larger files are not line-counted: a whole-file read of one stays open-ended and a
-// `tail` of one is not tracked.
-const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
-// Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
-const OPEN_END = Number.MAX_SAFE_INTEGER;
+const SHELL_LEX_MAX_DEPTH = 3;
 
-// Outside quotes, any of these makes a command more than one plain read (pipe, list,
-// redirect, substitution, glob, escape); such a command is not tracked.
-const SHELL_COMPLEX_CHARS = new Set([..."|;&<>`$(){}*?[]\\\n"]);
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
+  }
+  return text.length;
+}
 
 /**
- * Words of a single plain shell command, quotes removed; null when the command
- * carries anything ReadGuard does not model (see SHELL_COMPLEX_CHARS, `$` or a
- * backtick inside double quotes, unbalanced quotes).
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped, procSubs }` plus `open` / `close` scope markers around
+ * subshells and substitutions. Quotes, escapes, comments, heredoc bodies and substitutions
+ * are honoured. `st` and `depth` default when omitted (ReadGuard plain-read checks).
  */
-function shellWords(cmd) {
-  const words = [];
-  let word = null;
-  let quote = null;
-  for (const ch of String(cmd).trim()) {
-    if (quote) {
-      if (ch === quote) quote = null;
-      else if (quote === '"' && (ch === "$" || ch === "`" || ch === "\\")) return null;
-      else word += ch;
+function lexShell(text, st = null, depth = 0) {
+  const maxDepth =
+    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
+      ? EVIDENCE_LIMITS.depth
+      : SHELL_LEX_MAX_DEPTH;
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
+
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
+    }
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
+    }
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
+  }
+  function subshell(body) {
+    if (depth + 1 > maxDepth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
+  }
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
+  }
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      return end;
+    }
+    if (next === "{") {
+      const end = text.indexOf("}", i + 2);
+      cur.dyn = true;
+      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.started = true;
+      cur.digits = false;
+      return end < 0 ? text.length : end;
+    }
+    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
+    add("$");
+    return i;
+  }
+  function backtick(i) {
+    const end = text.indexOf("`", i + 1);
+    subshell(text.slice(i + 1, end < 0 ? text.length : end));
+    cur.dyn = true;
+    cur.t += "\u0000";
+    cur.started = true;
+    cur.digits = false;
+    return end < 0 ? text.length : end;
+  }
+  function readHeredocBodies(from) {
+    let i = from;
+    for (const h of heredocs.splice(0)) {
+      const lines = [];
+      while (i < text.length) {
+        let eol = text.indexOf("\n", i);
+        if (eol < 0) eol = text.length;
+        const line = text.slice(i, eol);
+        i = Math.min(eol + 1, text.length);
+        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
+        lines.push(line);
+      }
+      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
+    }
+    return i;
+  }
+
+  for (let i = 0; i < text.length; i++) {
+    if (st && i % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) break;
+    const ch = text[i];
+    if (ch === "\\") {
+      if (text[i + 1] === "\n") {
+        i++;
+        continue;
+      }
+      if (i + 1 < text.length) add(text[++i]);
+      cur.quoted = true;
+      continue;
+    }
+    if (ch === "'") {
+      const end = text.indexOf("'", i + 1);
+      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      i = end < 0 ? text.length : end;
+      continue;
+    }
+    if (ch === '"') {
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      let j = i + 1;
+      for (; j < text.length && text[j] !== '"'; j++) {
+        const c = text[j];
+        if (c === "\\" && j + 1 < text.length) {
+          const n = text[j + 1];
+          if (n === "\n") j++;
+          else if (/["\\$`]/.test(n)) cur.t += text[++j];
+          else cur.t += c;
+        } else if (c === "$") j = expansion(j);
+        else if (c === "`") j = backtick(j);
+        else cur.t += c;
+      }
+      i = j;
+      continue;
+    }
+    if (ch === "`") {
+      i = backtick(i);
       continue;
     }
-    if (ch === "'" || ch === '"') {
-      quote = ch;
-      word = word ?? "";
-    } else if (ch === " " || ch === "\t") {
-      if (word !== null) words.push(word);
-      word = null;
-    } else if (SHELL_COMPLEX_CHARS.has(ch)) {
-      return null;
-    } else {
-      word = (word ?? "") + ch;
+    if (ch === "$") {
+      i = expansion(i);
+      continue;
+    }
+    if (ch === "#" && !cur.started) {
+      const eol = text.indexOf("\n", i);
+      i = eol < 0 ? text.length : eol - 1;
+      continue;
+    }
+    if (ch === "\n") {
+      endCommand(false);
+      i = readHeredocBodies(i + 1) - 1;
+      continue;
     }
+    if (/\s/.test(ch)) {
+      pushWord();
+      continue;
+    }
+    if (ch === ";") {
+      endCommand(false);
+      continue;
+    }
+    if (ch === "&") {
+      if (text[i + 1] === "&") {
+        endCommand(false);
+        i++;
+      } else if (text[i + 1] === ">") {
+        pushWord();
+        pending = { op: ">", ignore: false };
+        i += text[i + 2] === ">" ? 2 : 1;
+      } else {
+        endCommand(false);
+      }
+      continue;
+    }
+    if (ch === "|") {
+      endCommand(true);
+      if (text[i + 1] === "|") {
+        pipedFromPrev = false;
+        i++;
+      } else if (text[i + 1] === "&") i++;
+      continue;
+    }
+    if (ch === "(" || ch === ")") {
+      endCommand(false);
+      items.push({ kind: ch === "(" ? "open" : "close" });
+      continue;
+    }
+    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
+      // Process substitution: its body runs, and the word is a path to its output.
+      const end = matchParen(text, i + 2);
+      subshell(text.slice(i + 2, end));
+      cmd.procSubs.push(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      i = end;
+      continue;
+    }
+    if (ch === ">" || ch === "<") {
+      let fd = false;
+      let stdoutFd = false;
+      if (cur.started && cur.digits && !cur.quoted) {
+        fd = true;
+        stdoutFd = ch === ">" && cur.t === "1";
+        cur = newLexWord();
+      } else pushWord();
+      let op = ch;
+      let strip = false;
+      let ignore = fd && !stdoutFd;
+      let dup = false;
+      let j = i + 1;
+      if (ch === ">") {
+        if (text[j] === ">" || text[j] === "|") j++;
+        else if (text[j] === "&") {
+          ignore = true;
+          dup = !fd || stdoutFd;
+          j++;
+        }
+      } else if (text[j] === "<") {
+        j++;
+        if (text[j] === "<") {
+          op = "<<<";
+          j++;
+        } else {
+          op = "<<";
+          if (text[j] === "-") {
+            strip = true;
+            j++;
+          }
+        }
+      } else if (text[j] === "&") {
+        op = ">";
+        ignore = true;
+        j++;
+      } else if (text[j] === ">") {
+        j++;
+      }
+      i = j - 1;
+      pending = { op, strip, ignore, dup };
+      continue;
+    }
+    if (!cur.started && ch === "~") cur.dyn = true;
+    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
+    add(ch);
   }
-  if (quote) return null;
-  if (word !== null) words.push(word);
-  return words;
+  endCommand(false);
+  readHeredocBodies(text.length);
+  return items;
 }
 
+// --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
+// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
+
+// Read tools stop here when the call gives no limit (Claude Code, opencode).
+const READ_TOOL_DEFAULT_LIMIT = 2000;
+// Larger files are not line-counted: a whole-file read of one stays open-ended and a
+// `tail` of one is not tracked.
+const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
+// Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
+const OPEN_END = Number.MAX_SAFE_INTEGER;
+
 /** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
 function lineCountArg(args) {
   const rest = [];
@@ -116,11 +413,26 @@ function lineCountArg(args) {
 /**
  * File reads a shell command performs, as `[{ file, start, end }]` or
  * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
- * line count. Anything else (pipes, globs, other programs, other flags) → [].
+ * line count. Anything else (pipes, multi-command lists, subshells, redirects,
+ * heredocs, dynamic words, other programs, other flags) → [].
  */
 function shellReadTargets(cmd, cwd) {
-  const words = shellWords(cmd);
-  if (!words || words.length < 2) return [];
+  const items = lexShell(String(cmd));
+  if (items.length !== 1 || items[0].kind !== "cmd") return [];
+  const item = items[0];
+  if (
+    item.piped ||
+    item.redirects.length > 0 ||
+    item.heredoc !== null ||
+    item.stdinFile !== null ||
+    item.hereString !== null ||
+    item.procSubs.length > 0 ||
+    item.dyn.size > 0
+  ) {
+    return [];
+  }
+  const words = item.words;
+  if (words.length < 2) return [];
   const prog = words[0].replace(/^.*\//, "");
   const args = words.slice(1);
   const at = (f) => path.resolve(cwd, f);

### .bkit/core/hooks/guardrails-cmd.js
diff --git a/.bkit/core/hooks/guardrails-cmd.js b/.bkit/core/hooks/guardrails-cmd.js
new file mode 100644
index 000000000..a372aa3be
--- /dev/null
+++ b/.bkit/core/hooks/guardrails-cmd.js
@@ -0,0 +1,392 @@
+// --- Shell command unwrapping: shared across all five guardrails hooks.
+// Needs `path` in scope and `matchParen` / `lexShell` from `shell-lex.js`.
+
+/** Wrappers that precede the real command; skipped when finding a command's program. */
+const CMD_WRAPPERS = new Set([
+  "sudo",
+  "env",
+  "time",
+  "nohup",
+  "nice",
+  "command",
+  "exec",
+  "xargs",
+  "timeout",
+  "stdbuf",
+  "builtin",
+  "noglob",
+  "doas",
+  "setsid",
+  "busybox",
+]);
+
+/** Per program (wrappers too): the short letters and long options whose value is the next word. */
+const VALUE_OPTIONS = {
+  grep: [
+    "ABCDdefm",
+    [
+      "--regexp",
+      "--file",
+      "--after-context",
+      "--before-context",
+      "--context",
+      "--max-count",
+      "--include",
+      "--exclude",
+      "--exclude-dir",
+      "--label",
+    ],
+  ],
+  rg: [
+    "ABCMTefgjmrt",
+    [
+      "--regexp",
+      "--file",
+      "--glob",
+      "--iglob",
+      "--type",
+      "--type-not",
+      "--max-count",
+      "--after-context",
+      "--before-context",
+      "--context",
+      "--replace",
+      "--max-depth",
+      "--threads",
+    ],
+  ],
+  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
+  sed: ["efl", ["--expression", "--file", "--line-length"]],
+  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
+  sort: ["kotST", ["--key", "--output", "--field-separator"]],
+  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
+  head: ["cn", ["--bytes", "--lines"]],
+  tail: ["cn", ["--bytes", "--lines"]],
+  scp: ["cFiJloPS", []],
+  rsync: ["e", ["--rsh"]],
+  xargs: ["InPLsdEaJ", []],
+  sudo: ["ughpCDRTUrt", []],
+  doas: ["uC", []],
+  nice: ["n", []],
+  env: ["uCS", []],
+  timeout: ["ks", []],
+  exec: ["a", []],
+  stdbuf: ["ioe", []],
+};
+VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
+
+/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
+function takesValue(spec, w) {
+  if (!spec || w.includes("=")) return false;
+  if (w.startsWith("--")) return spec[1].includes(w);
+  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
+  // word is its value only when that letter ends the cluster (`-Eu root`).
+  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
+}
+
+const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);
+
+/** A word that is safe to pass to a shell unquoted. */
+const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;
+
+/**
+ * A host's command field as shell text: a string as is; an argv array with each element
+ * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
+ */
+function shellCommandText(command) {
+  if (typeof command === "string") return command;
+  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
+  return command
+    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
+    .join(" ");
+}
+
+/**
+ * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
+ * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
+ * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
+ * `--` or `-` ends the options.
+ */
+function shellScriptSource(words) {
+  let dashC = false;
+  let dashS = false;
+  let i = 1;
+  for (; i < words.length; i++) {
+    const w = words[i];
+    if (w === "--" || w === "-") {
+      i++;
+      break;
+    }
+    if (!/^[-+]/.test(w)) break;
+    if (w.startsWith("--")) {
+      if (w === "--rcfile" || w === "--init-file") i++;
+      continue;
+    }
+    if (w[0] === "-" && w.includes("c")) dashC = true;
+    if (w[0] === "-" && w.includes("s")) dashS = true;
+    if (/[oO]/.test(w)) i++;
+  }
+  if (dashC) return { script: words[i] };
+  if (dashS || i >= words.length) return { stdin: true };
+  return { operand: words[i] };
+}
+
+/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
+function literalOutput(item, words) {
+  const program = (words[0] || "").replace(/^.*\//, "");
+  if (program === "cat" && words.length === 1) {
+    if (item.heredoc) return item.heredoc.body;
+    if (item.hereString !== null) return item.hereString;
+    return null;
+  }
+  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
+  if (program === "echo") {
+    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
+    return args.join(" ");
+  }
+  if (program === "printf" && args.length > 0) {
+    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
+  }
+  return null;
+}
+
+/** `text` cut to at most `limit` bytes of UTF-8, at the last whole character. */
+function cutUtf8(text, limit) {
+  const buf = Buffer.from(text, "utf8");
+  if (buf.length <= limit) return text;
+  let end = limit;
+  // A continuation byte (10xxxxxx) at the cut belongs to a character that does not fit.
+  while (end > 0 && (buf[end] & 0xc0) === 0x80) end--;
+  return buf.subarray(0, end).toString("utf8");
+}
+
+/** Each `$(…)` and backtick body in an unquoted heredoc body, which the shell expands. */
+function heredocSubstitutions(body) {
+  const out = [];
+  for (let i = 0; i < body.length; i++) {
+    if (body[i] === "\\") i++;
+    else if (body[i] === "$" && body[i + 1] === "(" && body[i + 2] !== "(") {
+      const end = matchParen(body, i + 2);
+      out.push(body.slice(i + 2, end));
+      i = end;
+    } else if (body[i] === "`") {
+      const end = body.indexOf("`", i + 1);
+      out.push(body.slice(i + 1, end < 0 ? body.length : end));
+      i = end < 0 ? body.length : end;
+    }
+  }
+  return out;
+}
+
+const EVIDENCE_LIMITS = {
+  commandBytes: 256 * 1024,
+  depth: 3,
+  targets: 64,
+  targetChars: 160,
+  deadlineMs: 200,
+};
+
+/**
+ * The call context a hook passes: the effective directory, the workspace root, and `dirs`,
+ * the directories that locate the network allowlist, most authoritative first: the workspace
+ * roots (Cursor `workspace_roots`; Antigravity `workspacePaths`, carried over by its payload
+ * adapter), the payload `cwd` (Claude, Codex, Cursor), then the hook process's own cwd —
+ * which on Antigravity is the plugin dir, not the repo.
+ */
+function hookContext(payload) {
+  const p = payload && typeof payload === "object" ? payload : {};
+  const roots = Array.isArray(p.workspace_roots) ? p.workspace_roots : [];
+  const root = roots.find((r) => typeof r === "string" && r) || undefined;
+  const cwd = typeof p.cwd === "string" && p.cwd ? p.cwd : undefined;
+  const dirs = [...roots, cwd, process.cwd()].filter((d) => typeof d === "string" && d !== "");
+  return { cwd, root, dirs };
+}
+
+/** This process's own CPU time in ms; scheduler contention does not inflate it. */
+function cpuMs() {
+  const u = process.cpuUsage();
+  return (u.user + u.system) / 1000;
+}
+
+function newEvidence(ctx) {
+  const cwd = path.resolve((ctx && ctx.cwd) || process.cwd());
+  const root = path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
+  return {
+    root,
+    baseCwd: cwd,
+    targets: [],
+    seen: new Set(),
+    uncertain: new Set(),
+    limit: null,
+    halted: false,
+    startWall: Date.now(),
+    startCpu: cpuMs(),
+  };
+}
+
+/** Record the first limit; `halt` stops all further analysis (a prefix is kept). */
+function evidenceLimit(st, reason, halt = true) {
+  if (!st.limit) st.limit = reason;
+  if (halt) st.halted = true;
+}
+
+function evidenceExpired(st) {
+  if (st.halted) return true;
+  // The deadline counts the process's own CPU time, so machine load cannot trip it;
+  // a wall-clock backstop (4x) still bounds a stalled process.
+  if (
+    cpuMs() - st.startCpu > EVIDENCE_LIMITS.deadlineMs ||
+    Date.now() - st.startWall > EVIDENCE_LIMITS.deadlineMs * 4
+  ) {
+    evidenceLimit(st, "deadline");
+    return true;
+  }
+  return false;
+}
+
+const KEYWORD_PREFIX = new Set([
+  "then",
+  "do",
+  "else",
+  "elif",
+  "if",
+  "while",
+  "until",
+  "!",
+  "{",
+  "}",
+  "time",
+]);
+
+/**
+ * Strip assignments, wrappers (with their options, the arguments those options take and
+ * the `timeout` duration), reserved words and a `function NAME` head ahead of the real program.
+ * `prefix` is the stripped words.
+ */
+function stripCommandPrefix(words) {
+  let i = 0;
+  while (
+    i < words.length &&
+    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
+      CMD_WRAPPERS.has(words[i]) ||
+      KEYWORD_PREFIX.has(words[i]) ||
+      words[i] === "function")
+  ) {
+    const wrapper = words[i];
+    // `function NAME` heads a definition; its body is the command.
+    i += wrapper === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+      const opt = words[i++];
+      if (opt === "--") break;
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < words.length) i++;
+  }
+  return { words: words.slice(i), prefix: words.slice(0, i) };
+}
+
+/**
+ * Positional operands of `args` (a command's words after its program): non-option words and
+ * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
+ */
+function operands(args, spec) {
+  const out = [];
+  for (let i = 0; i < args.length; i++) {
+    if (args[i] === "--") return out.concat(args.slice(i + 1));
+    if (args[i] === "-" || !args[i].startsWith("-")) out.push(args[i]);
+    else if (takesValue(spec, args[i])) i++;
+  }
+  return out;
+}
+
+/**
+ * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
+ * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
+ * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
+ * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
+ * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
+ * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`.
+ */
+function shellCommands(text, st = newEvidence()) {
+  const out = [];
+  let nextScope = 0;
+  const collect = (src, depth, outer) => {
+    const scope = [...outer, nextScope++];
+    let prev = null;
+    for (const item of lexShell(src, st, depth)) {
+      if (item.kind === "open") scope.push(nextScope++);
+      else if (item.kind === "close" && scope.length > outer.length + 1) scope.pop();
+      if (item.kind !== "cmd") continue;
+      const before = prev;
+      prev = item;
+      judge(item, item.words, depth, scope, before);
+    }
+  };
+  const judge = (item, rawWords, depth, scope, before) => {
+    const { words, prefix } = stripCommandPrefix(rawWords);
+    const program = (words[0] || "").replace(/^.*\//, "");
+    out.push({
+      program,
+      words,
+      prefix,
+      redirects: item.redirects,
+      stdinFile: item.stdinFile,
+      dyn: [...item.dyn],
+      scope: [...scope],
+    });
+    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
+      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
+    }
+    const scripts = [];
+    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
+    if (program === "eval")
+      scripts.push(
+        words
+          .slice(1)
+          .join(" ")
+          .replace(/\u0000/g, ""),
+      );
+    if (program === "find") {
+      for (let i = 1; i < words.length; i++) {
+        if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
+        let end = i + 1;
+        while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
+        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
+        judge(run, words.slice(i + 1, end), depth, scope, null);
+        i = end;
+      }
+    }
+    if (SHELLS.has(program) || program === "source" || program === ".") {
+      const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
+      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      else if (src.operand === "\u0000" && item.procSubs.length > 0) {
+        for (const body of item.procSubs) {
+          const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
+          const last = inner[inner.length - 1];
+          const text = last && literalOutput(last, stripCommandPrefix(last.words).words);
+          if (text) scripts.push(text);
+        }
+      } else if (src.stdin) {
+        if (item.heredoc) scripts.push(item.heredoc.body);
+        else if (item.hereString !== null) scripts.push(item.hereString);
+        else if (item.piped && before) {
+          const text = literalOutput(before, stripCommandPrefix(before.words).words);
+          if (text) scripts.push(text);
+        }
+      }
+    }
+    if (!scripts.some(Boolean)) return;
+    if (depth >= EVIDENCE_LIMITS.depth) {
+      evidenceLimit(st, "depth", false);
+      return;
+    }
+    for (const script of scripts.filter(Boolean)) collect(script, depth + 1, scope);
+  };
+  const cut = cutUtf8(String(text), EVIDENCE_LIMITS.commandBytes);
+  if (cut.length < String(text).length) evidenceLimit(st, "command-size", false);
+  collect(cut, 0, []);
+  return out;
+}

### .claude/hooks/bkit-readguard.cjs
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index c77294307..28e3b4d83 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -39,6 +39,340 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
+
+const SHELL_LEX_MAX_DEPTH = 3;
+
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
+  }
+  return text.length;
+}
+
+/**
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped, procSubs }` plus `open` / `close` scope markers around
+ * subshells and substitutions. Quotes, escapes, comments, heredoc bodies and substitutions
+ * are honoured. `st` and `depth` default when omitted (ReadGuard plain-read checks).
+ */
+function lexShell(text, st = null, depth = 0) {
+  const maxDepth =
+    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
+      ? EVIDENCE_LIMITS.depth
+      : SHELL_LEX_MAX_DEPTH;
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
+
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
+    }
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
+    }
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
+  }
+  function subshell(body) {
+    if (depth + 1 > maxDepth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
+  }
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
+  }
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      return end;
+    }
+    if (next === "{") {
+      const end = text.indexOf("}", i + 2);
+      cur.dyn = true;
+      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.started = true;
+      cur.digits = false;
+      return end < 0 ? text.length : end;
+    }
+    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
+    add("$");
+    return i;
+  }
+  function backtick(i) {
+    const end = text.indexOf("`", i + 1);
+    subshell(text.slice(i + 1, end < 0 ? text.length : end));
+    cur.dyn = true;
+    cur.t += "\u0000";
+    cur.started = true;
+    cur.digits = false;
+    return end < 0 ? text.length : end;
+  }
+  function readHeredocBodies(from) {
+    let i = from;
+    for (const h of heredocs.splice(0)) {
+      const lines = [];
+      while (i < text.length) {
+        let eol = text.indexOf("\n", i);
+        if (eol < 0) eol = text.length;
+        const line = text.slice(i, eol);
+        i = Math.min(eol + 1, text.length);
+        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
+        lines.push(line);
+      }
+      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
+    }
+    return i;
+  }
+
+  for (let i = 0; i < text.length; i++) {
+    if (st && i % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) break;
+    const ch = text[i];
+    if (ch === "\\") {
+      if (text[i + 1] === "\n") {
+        i++;
+        continue;
+      }
+      if (i + 1 < text.length) add(text[++i]);
+      cur.quoted = true;
+      continue;
+    }
+    if (ch === "'") {
+      const end = text.indexOf("'", i + 1);
+      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      i = end < 0 ? text.length : end;
+      continue;
+    }
+    if (ch === '"') {
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      let j = i + 1;
+      for (; j < text.length && text[j] !== '"'; j++) {
+        const c = text[j];
+        if (c === "\\" && j + 1 < text.length) {
+          const n = text[j + 1];
+          if (n === "\n") j++;
+          else if (/["\\$`]/.test(n)) cur.t += text[++j];
+          else cur.t += c;
+        } else if (c === "$") j = expansion(j);
+        else if (c === "`") j = backtick(j);
+        else cur.t += c;
+      }
+      i = j;
+      continue;
+    }
+    if (ch === "`") {
+      i = backtick(i);
+      continue;
+    }
+    if (ch === "$") {
+      i = expansion(i);
+      continue;
+    }
+    if (ch === "#" && !cur.started) {
+      const eol = text.indexOf("\n", i);
+      i = eol < 0 ? text.length : eol - 1;
+      continue;
+    }
+    if (ch === "\n") {
+      endCommand(false);
+      i = readHeredocBodies(i + 1) - 1;
+      continue;
+    }
+    if (/\s/.test(ch)) {
+      pushWord();
+      continue;
+    }
+    if (ch === ";") {
+      endCommand(false);
+      continue;
+    }
+    if (ch === "&") {
+      if (text[i + 1] === "&") {
+        endCommand(false);
+        i++;
+      } else if (text[i + 1] === ">") {
+        pushWord();
+        pending = { op: ">", ignore: false };
+        i += text[i + 2] === ">" ? 2 : 1;
+      } else {
+        endCommand(false);
+      }
+      continue;
+    }
+    if (ch === "|") {
+      endCommand(true);
+      if (text[i + 1] === "|") {
+        pipedFromPrev = false;
+        i++;
+      } else if (text[i + 1] === "&") i++;
+      continue;
+    }
+    if (ch === "(" || ch === ")") {
+      endCommand(false);
+      items.push({ kind: ch === "(" ? "open" : "close" });
+      continue;
+    }
+    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
+      // Process substitution: its body runs, and the word is a path to its output.
+      const end = matchParen(text, i + 2);
+      subshell(text.slice(i + 2, end));
+      cmd.procSubs.push(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      i = end;
+      continue;
+    }
+    if (ch === ">" || ch === "<") {
+      let fd = false;
+      let stdoutFd = false;
+      if (cur.started && cur.digits && !cur.quoted) {
+        fd = true;
+        stdoutFd = ch === ">" && cur.t === "1";
+        cur = newLexWord();
+      } else pushWord();
+      let op = ch;
+      let strip = false;
+      let ignore = fd && !stdoutFd;
+      let dup = false;
+      let j = i + 1;
+      if (ch === ">") {
+        if (text[j] === ">" || text[j] === "|") j++;
+        else if (text[j] === "&") {
+          ignore = true;
+          dup = !fd || stdoutFd;
+          j++;
+        }
+      } else if (text[j] === "<") {
+        j++;
+        if (text[j] === "<") {
+          op = "<<<";
+          j++;
+        } else {
+          op = "<<";
+          if (text[j] === "-") {
+            strip = true;
+            j++;
+          }
+        }
+      } else if (text[j] === "&") {
+        op = ">";
+        ignore = true;
+        j++;
+      } else if (text[j] === ">") {
+        j++;
+      }
+      i = j - 1;
+      pending = { op, strip, ignore, dup };
+      continue;
+    }
+    if (!cur.started && ch === "~") cur.dyn = true;
+    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
+    add(ch);
+  }
+  endCommand(false);
+  readHeredocBodies(text.length);
+  return items;
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -50,43 +384,6 @@ const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
 // Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
 const OPEN_END = Number.MAX_SAFE_INTEGER;
 
-// Outside quotes, any of these makes a command more than one plain read (pipe, list,
-// redirect, substitution, glob, escape); such a command is not tracked.
-const SHELL_COMPLEX_CHARS = new Set([..."|;&<>`$(){}*?[]\\\n"]);
-
-/**
- * Words of a single plain shell command, quotes removed; null when the command
- * carries anything ReadGuard does not model (see SHELL_COMPLEX_CHARS, `$` or a
- * backtick inside double quotes, unbalanced quotes).
- */
-function shellWords(cmd) {
-  const words = [];
-  let word = null;
-  let quote = null;
-  for (const ch of String(cmd).trim()) {
-    if (quote) {
-      if (ch === quote) quote = null;
-      else if (quote === '"' && (ch === "$" || ch === "`" || ch === "\\")) return null;
-      else word += ch;
-      continue;
-    }
-    if (ch === "'" || ch === '"') {
-      quote = ch;
-      word = word ?? "";
-    } else if (ch === " " || ch === "\t") {
-      if (word !== null) words.push(word);
-      word = null;
-    } else if (SHELL_COMPLEX_CHARS.has(ch)) {
-      return null;
-    } else {
-      word = (word ?? "") + ch;
-    }
-  }
-  if (quote) return null;
-  if (word !== null) words.push(word);
-  return words;
-}
-
 /** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
 function lineCountArg(args) {
   const rest = [];
@@ -113,11 +410,26 @@ function lineCountArg(args) {
 /**
  * File reads a shell command performs, as `[{ file, start, end }]` or
  * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
- * line count. Anything else (pipes, globs, other programs, other flags) → [].
+ * line count. Anything else (pipes, multi-command lists, subshells, redirects,
+ * heredocs, dynamic words, other programs, other flags) → [].
  */
 function shellReadTargets(cmd, cwd) {
-  const words = shellWords(cmd);
-  if (!words || words.length < 2) return [];
+  const items = lexShell(String(cmd));
+  if (items.length !== 1 || items[0].kind !== "cmd") return [];
+  const item = items[0];
+  if (
+    item.piped ||
+    item.redirects.length > 0 ||
+    item.heredoc !== null ||
+    item.stdinFile !== null ||
+    item.hereString !== null ||
+    item.procSubs.length > 0 ||
+    item.dyn.size > 0
+  ) {
+    return [];
+  }
+  const words = item.words;
+  if (words.length < 2) return [];
   const prog = words[0].replace(/^.*\//, "");
   const args = words.slice(1);
   const at = (f) => path.resolve(cwd, f);

### .codex/hooks/bkit-readguard.cjs
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index d331a46d4..8274a7cea 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -37,6 +37,340 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
+
+const SHELL_LEX_MAX_DEPTH = 3;
+
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
+  }
+  return text.length;
+}
+
+/**
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped, procSubs }` plus `open` / `close` scope markers around
+ * subshells and substitutions. Quotes, escapes, comments, heredoc bodies and substitutions
+ * are honoured. `st` and `depth` default when omitted (ReadGuard plain-read checks).
+ */
+function lexShell(text, st = null, depth = 0) {
+  const maxDepth =
+    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
+      ? EVIDENCE_LIMITS.depth
+      : SHELL_LEX_MAX_DEPTH;
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
+
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
+    }
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
+    }
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
+  }
+  function subshell(body) {
+    if (depth + 1 > maxDepth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
+  }
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
+  }
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      return end;
+    }
+    if (next === "{") {
+      const end = text.indexOf("}", i + 2);
+      cur.dyn = true;
+      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.started = true;
+      cur.digits = false;
+      return end < 0 ? text.length : end;
+    }
+    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
+    add("$");
+    return i;
+  }
+  function backtick(i) {
+    const end = text.indexOf("`", i + 1);
+    subshell(text.slice(i + 1, end < 0 ? text.length : end));
+    cur.dyn = true;
+    cur.t += "\u0000";
+    cur.started = true;
+    cur.digits = false;
+    return end < 0 ? text.length : end;
+  }
+  function readHeredocBodies(from) {
+    let i = from;
+    for (const h of heredocs.splice(0)) {
+      const lines = [];
+      while (i < text.length) {
+        let eol = text.indexOf("\n", i);
+        if (eol < 0) eol = text.length;
+        const line = text.slice(i, eol);
+        i = Math.min(eol + 1, text.length);
+        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
+        lines.push(line);
+      }
+      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
+    }
+    return i;
+  }
+
+  for (let i = 0; i < text.length; i++) {
+    if (st && i % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) break;
+    const ch = text[i];
+    if (ch === "\\") {
+      if (text[i + 1] === "\n") {
+        i++;
+        continue;
+      }
+      if (i + 1 < text.length) add(text[++i]);
+      cur.quoted = true;
+      continue;
+    }
+    if (ch === "'") {
+      const end = text.indexOf("'", i + 1);
+      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      i = end < 0 ? text.length : end;
+      continue;
+    }
+    if (ch === '"') {
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      let j = i + 1;
+      for (; j < text.length && text[j] !== '"'; j++) {
+        const c = text[j];
+        if (c === "\\" && j + 1 < text.length) {
+          const n = text[j + 1];
+          if (n === "\n") j++;
+          else if (/["\\$`]/.test(n)) cur.t += text[++j];
+          else cur.t += c;
+        } else if (c === "$") j = expansion(j);
+        else if (c === "`") j = backtick(j);
+        else cur.t += c;
+      }
+      i = j;
+      continue;
+    }
+    if (ch === "`") {
+      i = backtick(i);
+      continue;
+    }
+    if (ch === "$") {
+      i = expansion(i);
+      continue;
+    }
+    if (ch === "#" && !cur.started) {
+      const eol = text.indexOf("\n", i);
+      i = eol < 0 ? text.length : eol - 1;
+      continue;
+    }
+    if (ch === "\n") {
+      endCommand(false);
+      i = readHeredocBodies(i + 1) - 1;
+      continue;
+    }
+    if (/\s/.test(ch)) {
+      pushWord();
+      continue;
+    }
+    if (ch === ";") {
+      endCommand(false);
+      continue;
+    }
+    if (ch === "&") {
+      if (text[i + 1] === "&") {
+        endCommand(false);
+        i++;
+      } else if (text[i + 1] === ">") {
+        pushWord();
+        pending = { op: ">", ignore: false };
+        i += text[i + 2] === ">" ? 2 : 1;
+      } else {
+        endCommand(false);
+      }
+      continue;
+    }
+    if (ch === "|") {
+      endCommand(true);
+      if (text[i + 1] === "|") {
+        pipedFromPrev = false;
+        i++;
+      } else if (text[i + 1] === "&") i++;
+      continue;
+    }
+    if (ch === "(" || ch === ")") {
+      endCommand(false);
+      items.push({ kind: ch === "(" ? "open" : "close" });
+      continue;
+    }
+    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
+      // Process substitution: its body runs, and the word is a path to its output.
+      const end = matchParen(text, i + 2);
+      subshell(text.slice(i + 2, end));
+      cmd.procSubs.push(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      i = end;
+      continue;
+    }
+    if (ch === ">" || ch === "<") {
+      let fd = false;
+      let stdoutFd = false;
+      if (cur.started && cur.digits && !cur.quoted) {
+        fd = true;
+        stdoutFd = ch === ">" && cur.t === "1";
+        cur = newLexWord();
+      } else pushWord();
+      let op = ch;
+      let strip = false;
+      let ignore = fd && !stdoutFd;
+      let dup = false;
+      let j = i + 1;
+      if (ch === ">") {
+        if (text[j] === ">" || text[j] === "|") j++;
+        else if (text[j] === "&") {
+          ignore = true;
+          dup = !fd || stdoutFd;
+          j++;
+        }
+      } else if (text[j] === "<") {
+        j++;
+        if (text[j] === "<") {
+          op = "<<<";
+          j++;
+        } else {
+          op = "<<";
+          if (text[j] === "-") {
+            strip = true;
+            j++;
+          }
+        }
+      } else if (text[j] === "&") {
+        op = ">";
+        ignore = true;
+        j++;
+      } else if (text[j] === ">") {
+        j++;
+      }
+      i = j - 1;
+      pending = { op, strip, ignore, dup };
+      continue;
+    }
+    if (!cur.started && ch === "~") cur.dyn = true;
+    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
+    add(ch);
+  }
+  endCommand(false);
+  readHeredocBodies(text.length);
+  return items;
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -48,43 +382,6 @@ const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
 // Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
 const OPEN_END = Number.MAX_SAFE_INTEGER;
 
-// Outside quotes, any of these makes a command more than one plain read (pipe, list,
-// redirect, substitution, glob, escape); such a command is not tracked.
-const SHELL_COMPLEX_CHARS = new Set([..."|;&<>`$(){}*?[]\\\n"]);
-
-/**
- * Words of a single plain shell command, quotes removed; null when the command
- * carries anything ReadGuard does not model (see SHELL_COMPLEX_CHARS, `$` or a
- * backtick inside double quotes, unbalanced quotes).
- */
-function shellWords(cmd) {
-  const words = [];
-  let word = null;
-  let quote = null;
-  for (const ch of String(cmd).trim()) {
-    if (quote) {
-      if (ch === quote) quote = null;
-      else if (quote === '"' && (ch === "$" || ch === "`" || ch === "\\")) return null;
-      else word += ch;
-      continue;
-    }
-    if (ch === "'" || ch === '"') {
-      quote = ch;
-      word = word ?? "";
-    } else if (ch === " " || ch === "\t") {
-      if (word !== null) words.push(word);
-      word = null;
-    } else if (SHELL_COMPLEX_CHARS.has(ch)) {
-      return null;
-    } else {
-      word = (word ?? "") + ch;
-    }
-  }
-  if (quote) return null;
-  if (word !== null) words.push(word);
-  return words;
-}
-
 /** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
 function lineCountArg(args) {
   const rest = [];
@@ -111,11 +408,26 @@ function lineCountArg(args) {
 /**
  * File reads a shell command performs, as `[{ file, start, end }]` or
  * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
- * line count. Anything else (pipes, globs, other programs, other flags) → [].
+ * line count. Anything else (pipes, multi-command lists, subshells, redirects,
+ * heredocs, dynamic words, other programs, other flags) → [].
  */
 function shellReadTargets(cmd, cwd) {
-  const words = shellWords(cmd);
-  if (!words || words.length < 2) return [];
+  const items = lexShell(String(cmd));
+  if (items.length !== 1 || items[0].kind !== "cmd") return [];
+  const item = items[0];
+  if (
+    item.piped ||
+    item.redirects.length > 0 ||
+    item.heredoc !== null ||
+    item.stdinFile !== null ||
+    item.hereString !== null ||
+    item.procSubs.length > 0 ||
+    item.dyn.size > 0
+  ) {
+    return [];
+  }
+  const words = item.words;
+  if (words.length < 2) return [];
   const prog = words[0].replace(/^.*\//, "");
   const args = words.slice(1);
   const at = (f) => path.resolve(cwd, f);

### .cursor/hooks/bkit-readguard.cjs
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index d88881516..c815d6532 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -37,6 +37,340 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
+
+const SHELL_LEX_MAX_DEPTH = 3;
+
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
+  }
+  return text.length;
+}
+
+/**
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped, procSubs }` plus `open` / `close` scope markers around
+ * subshells and substitutions. Quotes, escapes, comments, heredoc bodies and substitutions
+ * are honoured. `st` and `depth` default when omitted (ReadGuard plain-read checks).
+ */
+function lexShell(text, st = null, depth = 0) {
+  const maxDepth =
+    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
+      ? EVIDENCE_LIMITS.depth
+      : SHELL_LEX_MAX_DEPTH;
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
+
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
+    }
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
+    }
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
+  }
+  function subshell(body) {
+    if (depth + 1 > maxDepth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
+  }
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
+  }
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      return end;
+    }
+    if (next === "{") {
+      const end = text.indexOf("}", i + 2);
+      cur.dyn = true;
+      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.started = true;
+      cur.digits = false;
+      return end < 0 ? text.length : end;
+    }
+    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
+    add("$");
+    return i;
+  }
+  function backtick(i) {
+    const end = text.indexOf("`", i + 1);
+    subshell(text.slice(i + 1, end < 0 ? text.length : end));
+    cur.dyn = true;
+    cur.t += "\u0000";
+    cur.started = true;
+    cur.digits = false;
+    return end < 0 ? text.length : end;
+  }
+  function readHeredocBodies(from) {
+    let i = from;
+    for (const h of heredocs.splice(0)) {
+      const lines = [];
+      while (i < text.length) {
+        let eol = text.indexOf("\n", i);
+        if (eol < 0) eol = text.length;
+        const line = text.slice(i, eol);
+        i = Math.min(eol + 1, text.length);
+        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
+        lines.push(line);
+      }
+      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
+    }
+    return i;
+  }
+
+  for (let i = 0; i < text.length; i++) {
+    if (st && i % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) break;
+    const ch = text[i];
+    if (ch === "\\") {
+      if (text[i + 1] === "\n") {
+        i++;
+        continue;
+      }
+      if (i + 1 < text.length) add(text[++i]);
+      cur.quoted = true;
+      continue;
+    }
+    if (ch === "'") {
+      const end = text.indexOf("'", i + 1);
+      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      i = end < 0 ? text.length : end;
+      continue;
+    }
+    if (ch === '"') {
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      let j = i + 1;
+      for (; j < text.length && text[j] !== '"'; j++) {
+        const c = text[j];
+        if (c === "\\" && j + 1 < text.length) {
+          const n = text[j + 1];
+          if (n === "\n") j++;
+          else if (/["\\$`]/.test(n)) cur.t += text[++j];
+          else cur.t += c;
+        } else if (c === "$") j = expansion(j);
+        else if (c === "`") j = backtick(j);
+        else cur.t += c;
+      }
+      i = j;
+      continue;
+    }
+    if (ch === "`") {
+      i = backtick(i);
+      continue;
+    }
+    if (ch === "$") {
+      i = expansion(i);
+      continue;
+    }
+    if (ch === "#" && !cur.started) {
+      const eol = text.indexOf("\n", i);
+      i = eol < 0 ? text.length : eol - 1;
+      continue;
+    }
+    if (ch === "\n") {
+      endCommand(false);
+      i = readHeredocBodies(i + 1) - 1;
+      continue;
+    }
+    if (/\s/.test(ch)) {
+      pushWord();
+      continue;
+    }
+    if (ch === ";") {
+      endCommand(false);
+      continue;
+    }
+    if (ch === "&") {
+      if (text[i + 1] === "&") {
+        endCommand(false);
+        i++;
+      } else if (text[i + 1] === ">") {
+        pushWord();
+        pending = { op: ">", ignore: false };
+        i += text[i + 2] === ">" ? 2 : 1;
+      } else {
+        endCommand(false);
+      }
+      continue;
+    }
+    if (ch === "|") {
+      endCommand(true);
+      if (text[i + 1] === "|") {
+        pipedFromPrev = false;
+        i++;
+      } else if (text[i + 1] === "&") i++;
+      continue;
+    }
+    if (ch === "(" || ch === ")") {
+      endCommand(false);
+      items.push({ kind: ch === "(" ? "open" : "close" });
+      continue;
+    }
+    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
+      // Process substitution: its body runs, and the word is a path to its output.
+      const end = matchParen(text, i + 2);
+      subshell(text.slice(i + 2, end));
+      cmd.procSubs.push(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      i = end;
+      continue;
+    }
+    if (ch === ">" || ch === "<") {
+      let fd = false;
+      let stdoutFd = false;
+      if (cur.started && cur.digits && !cur.quoted) {
+        fd = true;
+        stdoutFd = ch === ">" && cur.t === "1";
+        cur = newLexWord();
+      } else pushWord();
+      let op = ch;
+      let strip = false;
+      let ignore = fd && !stdoutFd;
+      let dup = false;
+      let j = i + 1;
+      if (ch === ">") {
+        if (text[j] === ">" || text[j] === "|") j++;
+        else if (text[j] === "&") {
+          ignore = true;
+          dup = !fd || stdoutFd;
+          j++;
+        }
+      } else if (text[j] === "<") {
+        j++;
+        if (text[j] === "<") {
+          op = "<<<";
+          j++;
+        } else {
+          op = "<<";
+          if (text[j] === "-") {
+            strip = true;
+            j++;
+          }
+        }
+      } else if (text[j] === "&") {
+        op = ">";
+        ignore = true;
+        j++;
+      } else if (text[j] === ">") {
+        j++;
+      }
+      i = j - 1;
+      pending = { op, strip, ignore, dup };
+      continue;
+    }
+    if (!cur.started && ch === "~") cur.dyn = true;
+    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
+    add(ch);
+  }
+  endCommand(false);
+  readHeredocBodies(text.length);
+  return items;
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -48,43 +382,6 @@ const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
 // Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
 const OPEN_END = Number.MAX_SAFE_INTEGER;
 
-// Outside quotes, any of these makes a command more than one plain read (pipe, list,
-// redirect, substitution, glob, escape); such a command is not tracked.
-const SHELL_COMPLEX_CHARS = new Set([..."|;&<>`$(){}*?[]\\\n"]);
-
-/**
- * Words of a single plain shell command, quotes removed; null when the command
- * carries anything ReadGuard does not model (see SHELL_COMPLEX_CHARS, `$` or a
- * backtick inside double quotes, unbalanced quotes).
- */
-function shellWords(cmd) {
-  const words = [];
-  let word = null;
-  let quote = null;
-  for (const ch of String(cmd).trim()) {
-    if (quote) {
-      if (ch === quote) quote = null;
-      else if (quote === '"' && (ch === "$" || ch === "`" || ch === "\\")) return null;
-      else word += ch;
-      continue;
-    }
-    if (ch === "'" || ch === '"') {
-      quote = ch;
-      word = word ?? "";
-    } else if (ch === " " || ch === "\t") {
-      if (word !== null) words.push(word);
-      word = null;
-    } else if (SHELL_COMPLEX_CHARS.has(ch)) {
-      return null;
-    } else {
-      word = (word ?? "") + ch;
-    }
-  }
-  if (quote) return null;
-  if (word !== null) words.push(word);
-  return words;
-}
-
 /** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
 function lineCountArg(args) {
   const rest = [];
@@ -111,11 +408,26 @@ function lineCountArg(args) {
 /**
  * File reads a shell command performs, as `[{ file, start, end }]` or
  * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
- * line count. Anything else (pipes, globs, other programs, other flags) → [].
+ * line count. Anything else (pipes, multi-command lists, subshells, redirects,
+ * heredocs, dynamic words, other programs, other flags) → [].
  */
 function shellReadTargets(cmd, cwd) {
-  const words = shellWords(cmd);
-  if (!words || words.length < 2) return [];
+  const items = lexShell(String(cmd));
+  if (items.length !== 1 || items[0].kind !== "cmd") return [];
+  const item = items[0];
+  if (
+    item.piped ||
+    item.redirects.length > 0 ||
+    item.heredoc !== null ||
+    item.stdinFile !== null ||
+    item.hereString !== null ||
+    item.procSubs.length > 0 ||
+    item.dyn.size > 0
+  ) {
+    return [];
+  }
+  const words = item.words;
+  if (words.length < 2) return [];
   const prog = words[0].replace(/^.*\//, "");
   const args = words.slice(1);
   const at = (f) => path.resolve(cwd, f);

### .opencode/plugin/bkit-readguard.js
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index e2fe365cb..dc67f3862 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -41,6 +41,340 @@ import * as path from "node:path";
 const READ_TOOLS = new Set(["read"]);
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
+
+const SHELL_LEX_MAX_DEPTH = 3;
+
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
+  }
+  return text.length;
+}
+
+/**
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped, procSubs }` plus `open` / `close` scope markers around
+ * subshells and substitutions. Quotes, escapes, comments, heredoc bodies and substitutions
+ * are honoured. `st` and `depth` default when omitted (ReadGuard plain-read checks).
+ */
+function lexShell(text, st = null, depth = 0) {
+  const maxDepth =
+    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
+      ? EVIDENCE_LIMITS.depth
+      : SHELL_LEX_MAX_DEPTH;
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
+
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
+    }
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
+    }
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
+  }
+  function subshell(body) {
+    if (depth + 1 > maxDepth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
+  }
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
+  }
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      return end;
+    }
+    if (next === "{") {
+      const end = text.indexOf("}", i + 2);
+      cur.dyn = true;
+      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.started = true;
+      cur.digits = false;
+      return end < 0 ? text.length : end;
+    }
+    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
+    add("$");
+    return i;
+  }
+  function backtick(i) {
+    const end = text.indexOf("`", i + 1);
+    subshell(text.slice(i + 1, end < 0 ? text.length : end));
+    cur.dyn = true;
+    cur.t += "\u0000";
+    cur.started = true;
+    cur.digits = false;
+    return end < 0 ? text.length : end;
+  }
+  function readHeredocBodies(from) {
+    let i = from;
+    for (const h of heredocs.splice(0)) {
+      const lines = [];
+      while (i < text.length) {
+        let eol = text.indexOf("\n", i);
+        if (eol < 0) eol = text.length;
+        const line = text.slice(i, eol);
+        i = Math.min(eol + 1, text.length);
+        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
+        lines.push(line);
+      }
+      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
+    }
+    return i;
+  }
+
+  for (let i = 0; i < text.length; i++) {
+    if (st && i % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) break;
+    const ch = text[i];
+    if (ch === "\\") {
+      if (text[i + 1] === "\n") {
+        i++;
+        continue;
+      }
+      if (i + 1 < text.length) add(text[++i]);
+      cur.quoted = true;
+      continue;
+    }
+    if (ch === "'") {
+      const end = text.indexOf("'", i + 1);
+      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      i = end < 0 ? text.length : end;
+      continue;
+    }
+    if (ch === '"') {
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      let j = i + 1;
+      for (; j < text.length && text[j] !== '"'; j++) {
+        const c = text[j];
+        if (c === "\\" && j + 1 < text.length) {
+          const n = text[j + 1];
+          if (n === "\n") j++;
+          else if (/["\\$`]/.test(n)) cur.t += text[++j];
+          else cur.t += c;
+        } else if (c === "$") j = expansion(j);
+        else if (c === "`") j = backtick(j);
+        else cur.t += c;
+      }
+      i = j;
+      continue;
+    }
+    if (ch === "`") {
+      i = backtick(i);
+      continue;
+    }
+    if (ch === "$") {
+      i = expansion(i);
+      continue;
+    }
+    if (ch === "#" && !cur.started) {
+      const eol = text.indexOf("\n", i);
+      i = eol < 0 ? text.length : eol - 1;
+      continue;
+    }
+    if (ch === "\n") {
+      endCommand(false);
+      i = readHeredocBodies(i + 1) - 1;
+      continue;
+    }
+    if (/\s/.test(ch)) {
+      pushWord();
+      continue;
+    }
+    if (ch === ";") {
+      endCommand(false);
+      continue;
+    }
+    if (ch === "&") {
+      if (text[i + 1] === "&") {
+        endCommand(false);
+        i++;
+      } else if (text[i + 1] === ">") {
+        pushWord();
+        pending = { op: ">", ignore: false };
+        i += text[i + 2] === ">" ? 2 : 1;
+      } else {
+        endCommand(false);
+      }
+      continue;
+    }
+    if (ch === "|") {
+      endCommand(true);
+      if (text[i + 1] === "|") {
+        pipedFromPrev = false;
+        i++;
+      } else if (text[i + 1] === "&") i++;
+      continue;
+    }
+    if (ch === "(" || ch === ")") {
+      endCommand(false);
+      items.push({ kind: ch === "(" ? "open" : "close" });
+      continue;
+    }
+    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
+      // Process substitution: its body runs, and the word is a path to its output.
+      const end = matchParen(text, i + 2);
+      subshell(text.slice(i + 2, end));
+      cmd.procSubs.push(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      i = end;
+      continue;
+    }
+    if (ch === ">" || ch === "<") {
+      let fd = false;
+      let stdoutFd = false;
+      if (cur.started && cur.digits && !cur.quoted) {
+        fd = true;
+        stdoutFd = ch === ">" && cur.t === "1";
+        cur = newLexWord();
+      } else pushWord();
+      let op = ch;
+      let strip = false;
+      let ignore = fd && !stdoutFd;
+      let dup = false;
+      let j = i + 1;
+      if (ch === ">") {
+        if (text[j] === ">" || text[j] === "|") j++;
+        else if (text[j] === "&") {
+          ignore = true;
+          dup = !fd || stdoutFd;
+          j++;
+        }
+      } else if (text[j] === "<") {
+        j++;
+        if (text[j] === "<") {
+          op = "<<<";
+          j++;
+        } else {
+          op = "<<";
+          if (text[j] === "-") {
+            strip = true;
+            j++;
+          }
+        }
+      } else if (text[j] === "&") {
+        op = ">";
+        ignore = true;
+        j++;
+      } else if (text[j] === ">") {
+        j++;
+      }
+      i = j - 1;
+      pending = { op, strip, ignore, dup };
+      continue;
+    }
+    if (!cur.started && ch === "~") cur.dyn = true;
+    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
+    add(ch);
+  }
+  endCommand(false);
+  readHeredocBodies(text.length);
+  return items;
+}
+
 // --- ReadGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -52,43 +386,6 @@ const LINE_COUNT_MAX_BYTES = 4 * 1024 * 1024;
 // Stored end of an open-ended range (`cat`, `sed -n 'A,$p'`) on an uncounted file.
 const OPEN_END = Number.MAX_SAFE_INTEGER;
 
-// Outside quotes, any of these makes a command more than one plain read (pipe, list,
-// redirect, substitution, glob, escape); such a command is not tracked.
-const SHELL_COMPLEX_CHARS = new Set([..."|;&<>`$(){}*?[]\\\n"]);
-
-/**
- * Words of a single plain shell command, quotes removed; null when the command
- * carries anything ReadGuard does not model (see SHELL_COMPLEX_CHARS, `$` or a
- * backtick inside double quotes, unbalanced quotes).
- */
-function shellWords(cmd) {
-  const words = [];
-  let word = null;
-  let quote = null;
-  for (const ch of String(cmd).trim()) {
-    if (quote) {
-      if (ch === quote) quote = null;
-      else if (quote === '"' && (ch === "$" || ch === "`" || ch === "\\")) return null;
-      else word += ch;
-      continue;
-    }
-    if (ch === "'" || ch === '"') {
-      quote = ch;
-      word = word ?? "";
-    } else if (ch === " " || ch === "\t") {
-      if (word !== null) words.push(word);
-      word = null;
-    } else if (SHELL_COMPLEX_CHARS.has(ch)) {
-      return null;
-    } else {
-      word = (word ?? "") + ch;
-    }
-  }
-  if (quote) return null;
-  if (word !== null) words.push(word);
-  return words;
-}
-
 /** `head` / `tail` line count: `-n N`, `-nN`, `-N`, `--lines=N`; tail also `+N`. */
 function lineCountArg(args) {
   const rest = [];
@@ -115,11 +412,26 @@ function lineCountArg(args) {
 /**
  * File reads a shell command performs, as `[{ file, start, end }]` or
  * `[{ file, tail }]`: `cat FILE…`, `sed -n 'A,Bp' FILE…`, `head` / `tail` with a
- * line count. Anything else (pipes, globs, other programs, other flags) → [].
+ * line count. Anything else (pipes, multi-command lists, subshells, redirects,
+ * heredocs, dynamic words, other programs, other flags) → [].
  */
 function shellReadTargets(cmd, cwd) {
-  const words = shellWords(cmd);
-  if (!words || words.length < 2) return [];
+  const items = lexShell(String(cmd));
+  if (items.length !== 1 || items[0].kind !== "cmd") return [];
+  const item = items[0];
+  if (
+    item.piped ||
+    item.redirects.length > 0 ||
+    item.heredoc !== null ||
+    item.stdinFile !== null ||
+    item.hereString !== null ||
+    item.procSubs.length > 0 ||
+    item.dyn.size > 0
+  ) {
+    return [];
+  }
+  const words = item.words;
+  if (words.length < 2) return [];
   const prog = words[0].replace(/^.*\//, "");
   const args = words.slice(1);
   const at = (f) => path.resolve(cwd, f);

### .bkit/core/hooks/shell-lex.js
diff --git a/.bkit/core/hooks/shell-lex.js b/.bkit/core/hooks/shell-lex.js
new file mode 100644
index 000000000..e78e466f7
--- /dev/null
+++ b/.bkit/core/hooks/shell-lex.js
@@ -0,0 +1,333 @@
+// --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
+// Plain quote-aware tokenization with no host imports or runtime dependencies.
+
+const SHELL_LEX_MAX_DEPTH = 3;
+
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
+  }
+  return text.length;
+}
+
+/**
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped, procSubs }` plus `open` / `close` scope markers around
+ * subshells and substitutions. Quotes, escapes, comments, heredoc bodies and substitutions
+ * are honoured. `st` and `depth` default when omitted (ReadGuard plain-read checks).
+ */
+function lexShell(text, st = null, depth = 0) {
+  const maxDepth =
+    typeof EVIDENCE_LIMITS === "object" && EVIDENCE_LIMITS
+      ? EVIDENCE_LIMITS.depth
+      : SHELL_LEX_MAX_DEPTH;
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
+
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
+    }
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
+    }
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
+  }
+  function subshell(body) {
+    if (depth + 1 > maxDepth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      if (st && typeof evidenceLimit === "function") evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
+  }
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
+  }
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      return end;
+    }
+    if (next === "{") {
+      const end = text.indexOf("}", i + 2);
+      cur.dyn = true;
+      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.started = true;
+      cur.digits = false;
+      return end < 0 ? text.length : end;
+    }
+    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
+    add("$");
+    return i;
+  }
+  function backtick(i) {
+    const end = text.indexOf("`", i + 1);
+    subshell(text.slice(i + 1, end < 0 ? text.length : end));
+    cur.dyn = true;
+    cur.t += "\u0000";
+    cur.started = true;
+    cur.digits = false;
+    return end < 0 ? text.length : end;
+  }
+  function readHeredocBodies(from) {
+    let i = from;
+    for (const h of heredocs.splice(0)) {
+      const lines = [];
+      while (i < text.length) {
+        let eol = text.indexOf("\n", i);
+        if (eol < 0) eol = text.length;
+        const line = text.slice(i, eol);
+        i = Math.min(eol + 1, text.length);
+        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
+        lines.push(line);
+      }
+      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
+    }
+    return i;
+  }
+
+  for (let i = 0; i < text.length; i++) {
+    if (st && i % 512 === 0 && typeof evidenceExpired === "function" && evidenceExpired(st)) break;
+    const ch = text[i];
+    if (ch === "\\") {
+      if (text[i + 1] === "\n") {
+        i++;
+        continue;
+      }
+      if (i + 1 < text.length) add(text[++i]);
+      cur.quoted = true;
+      continue;
+    }
+    if (ch === "'") {
+      const end = text.indexOf("'", i + 1);
+      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      i = end < 0 ? text.length : end;
+      continue;
+    }
+    if (ch === '"') {
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      let j = i + 1;
+      for (; j < text.length && text[j] !== '"'; j++) {
+        const c = text[j];
+        if (c === "\\" && j + 1 < text.length) {
+          const n = text[j + 1];
+          if (n === "\n") j++;
+          else if (/["\\$`]/.test(n)) cur.t += text[++j];
+          else cur.t += c;
+        } else if (c === "$") j = expansion(j);
+        else if (c === "`") j = backtick(j);
+        else cur.t += c;
+      }
+      i = j;
+      continue;
+    }
+    if (ch === "`") {
+      i = backtick(i);
+      continue;
+    }
+    if (ch === "$") {
+      i = expansion(i);
+      continue;
+    }
+    if (ch === "#" && !cur.started) {
+      const eol = text.indexOf("\n", i);
+      i = eol < 0 ? text.length : eol - 1;
+      continue;
+    }
+    if (ch === "\n") {
+      endCommand(false);
+      i = readHeredocBodies(i + 1) - 1;
+      continue;
+    }
+    if (/\s/.test(ch)) {
+      pushWord();
+      continue;
+    }
+    if (ch === ";") {
+      endCommand(false);
+      continue;
+    }
+    if (ch === "&") {
+      if (text[i + 1] === "&") {
+        endCommand(false);
+        i++;
+      } else if (text[i + 1] === ">") {
+        pushWord();
+        pending = { op: ">", ignore: false };
+        i += text[i + 2] === ">" ? 2 : 1;
+      } else {
+        endCommand(false);
+      }
+      continue;
+    }
+    if (ch === "|") {
+      endCommand(true);
+      if (text[i + 1] === "|") {
+        pipedFromPrev = false;
+        i++;
+      } else if (text[i + 1] === "&") i++;
+      continue;
+    }
+    if (ch === "(" || ch === ")") {
+      endCommand(false);
+      items.push({ kind: ch === "(" ? "open" : "close" });
+      continue;
+    }
+    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
+      // Process substitution: its body runs, and the word is a path to its output.
+      const end = matchParen(text, i + 2);
+      subshell(text.slice(i + 2, end));
+      cmd.procSubs.push(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      i = end;
+      continue;
+    }
+    if (ch === ">" || ch === "<") {
+      let fd = false;
+      let stdoutFd = false;
+      if (cur.started && cur.digits && !cur.quoted) {
+        fd = true;
+        stdoutFd = ch === ">" && cur.t === "1";
+        cur = newLexWord();
+      } else pushWord();
+      let op = ch;
+      let strip = false;
+      let ignore = fd && !stdoutFd;
+      let dup = false;
+      let j = i + 1;
+      if (ch === ">") {
+        if (text[j] === ">" || text[j] === "|") j++;
+        else if (text[j] === "&") {
+          ignore = true;
+          dup = !fd || stdoutFd;
+          j++;
+        }
+      } else if (text[j] === "<") {
+        j++;
+        if (text[j] === "<") {
+          op = "<<<";
+          j++;
+        } else {
+          op = "<<";
+          if (text[j] === "-") {
+            strip = true;
+            j++;
+          }
+        }
+      } else if (text[j] === "&") {
+        op = ">";
+        ignore = true;
+        j++;
+      } else if (text[j] === ">") {
+        j++;
+      }
+      i = j - 1;
+      pending = { op, strip, ignore, dup };
+      continue;
+    }
+    if (!cur.started && ch === "~") cur.dyn = true;
+    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
+    add(ch);
+  }
+  endCommand(false);
+  readHeredocBodies(text.length);
+  return items;
+}

### .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 10f0df6d2..616e7190e 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -224,14 +224,28 @@ async function settle(run: () => Promise<void>): Promise<{ verdict: string; reas
 
 /** The OpenCode verdict for one shell command on the 2.0 and the 1.x hook. */
 async function opencodeVerdicts(command: unknown): Promise<{ v1: string; v2: string }> {
+  runs += 1;
+  const session = `gr-parity-oc-${process.pid}-${runs}-${Math.random().toString(36).slice(2)}`;
   const { v1, v2 } = await opencodeHooks();
   const a = await settle(() =>
-    v2({ tool: "shell", sessionID: "gr-parity-oc", id: "call-1", input: { command } }),
+    v2({
+      tool: "shell",
+      sessionID: `${session}-v2`,
+      id: "call-1",
+      input: { command, workdir: GENERATED },
+    }),
   );
   const b = await settle(() =>
-    v1({ tool: "bash", sessionID: "gr-parity-oc", callID: "call-1" }, { args: { command } }),
+    v1(
+      { tool: "bash", sessionID: `${session}-v1`, callID: "call-1" },
+      { args: { command, workdir: GENERATED } },
+    ),
   );
-  return { v2: a.verdict, v1: b.verdict };
+  const toVerdict = (r: { verdict: string; reason?: string }) =>
+    r.verdict === "deny" && /Repeat the same call to proceed/.test(r.reason ?? "")
+      ? "ask"
+      : r.verdict;
+  return { v2: toVerdict(a), v1: toVerdict(b) };
 }
 
 describe("guardrails deny tier — Claude Code and OpenCode", () => {
@@ -288,6 +302,121 @@ describe("guardrails deny tier — Claude Code and OpenCode", () => {
     expect(await settle(() => v2(null))).toEqual({ verdict: "allow" });
     expect(await settle(() => v1(undefined, undefined))).toEqual({ verdict: "allow" });
   });
+
+  it("the installed Claude hook returns ask permissionDecision for env-wrapped git reset --hard and cat .env", () => {
+    const askRes = runClaude("env -u FOO git reset --hard");
+    expect(askRes.status).toBe(0);
+    expect(askRes.out.hookSpecificOutput).toMatchObject({
+      hookEventName: "PreToolUse",
+      permissionDecision: "ask",
+    });
+    expect(String(askRes.out.hookSpecificOutput?.permissionDecisionReason)).toContain(
+      "(git reset --hard)",
+    );
+    expect(String(askRes.out.hookSpecificOutput?.permissionDecisionReason)).toContain(
+      ".agents/rules.md",
+    );
+
+    for (const secretCmd of ["cat .env", "env -u FOO cat .env"]) {
+      const secretRes = runClaude(secretCmd);
+      expect(secretRes.status, secretCmd).toBe(0);
+      expect(secretRes.out.hookSpecificOutput, secretCmd).toMatchObject({
+        hookEventName: "PreToolUse",
+        permissionDecision: "ask",
+      });
+      expect(
+        String(secretRes.out.hookSpecificOutput?.permissionDecisionReason),
+        secretCmd,
+      ).toContain(".env");
+      expect(
+        String(secretRes.out.hookSpecificOutput?.permissionDecisionReason),
+        secretCmd,
+      ).toContain("may expose secrets");
+    }
+  });
+
+  it("the installed OpenCode plugin holds env-wrapped git reset --hard and cat .env once and allows the identical retry", async () => {
+    const { v1, v2 } = await opencodeHooks();
+    runs += 1;
+    const base = `gr-parity-oc-hold-${process.pid}-${runs}-${Math.random().toString(36).slice(2)}`;
+    const dirA = path.join(GENERATED, "oc-dir-a");
+    const dirB = path.join(GENERATED, "oc-dir-b");
+
+    for (const [label, call] of [
+      [
+        "v2",
+        (sessionID: string, workdir: string, command: string) =>
+          settle(() => v2({ tool: "shell", sessionID, id: "c", input: { command, workdir } })),
+      ],
+      [
+        "v1",
+        (sessionID: string, workdir: string, command: string) =>
+          settle(() =>
+            v1({ tool: "bash", sessionID, callID: "c" }, { args: { command, workdir } }),
+          ),
+      ],
+    ] as const) {
+      const sid = `${base}-${label}`;
+
+      const firstAsk = await call(sid, dirA, "env -u FOO git reset --hard");
+      expect(firstAsk.verdict, label).toBe("deny");
+      expect(firstAsk.reason, label).toContain("(git reset --hard)");
+      expect(firstAsk.reason, label).toContain("Repeat the same call to proceed.");
+      expect(await call(sid, dirA, "env -u FOO git reset --hard"), label).toEqual({
+        verdict: "allow",
+      });
+      const thirdAsk = await call(sid, dirA, "env -u FOO git reset --hard");
+      expect(thirdAsk.verdict, label).toBe("deny");
+      expect(thirdAsk.reason, label).toContain("Repeat the same call to proceed.");
+
+      const otherDir = await call(sid, dirB, "env -u FOO git reset --hard");
+      expect(otherDir.verdict, label).toBe("deny");
+      expect(otherDir.reason, label).toContain("Repeat the same call to proceed.");
+
+      for (const secretCmd of ["cat .env", "env -u FOO cat .env"]) {
+        const firstSecret = await call(sid, dirA, secretCmd);
+        expect(firstSecret.verdict, `${label}: ${secretCmd}`).toBe("deny");
+        expect(firstSecret.reason, `${label}: ${secretCmd}`).toContain(".env");
+        expect(firstSecret.reason, `${label}: ${secretCmd}`).toContain(
+          "Repeat the same call to proceed.",
+        );
+        expect(await call(sid, dirA, secretCmd), `${label}: ${secretCmd}`).toEqual({
+          verdict: "allow",
+        });
+      }
+
+      for (let i = 0; i < 3; i += 1) {
+        const denied = await call(sid, dirA, ENV_FORCE_PUSH);
+        expect(denied.verdict, `${label} deny #${i}`).toBe("deny");
+        expect(denied.reason, `${label} deny #${i}`).toContain(
+          "Blocked by bkit OpenCode guardrails: git force-push.",
+        );
+        expect(denied.reason, `${label} deny #${i}`).not.toContain(
+          "Repeat the same call to proceed.",
+        );
+      }
+    }
+  });
+
+  it("the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS", () => {
+    const rendered = fs.readFileSync(OPENCODE, "utf-8");
+    const template = fs.readFileSync(
+      path.resolve(".bkit/core/.opencode/plugin/bkit-guardrails.js"),
+      "utf-8",
+    );
+    expect(template).not.toContain("gateguard-engine.js");
+    expect(template).not.toContain("guardrails-shell.js");
+    expect(rendered).toContain("function classifyShell(");
+    expect(rendered).toContain("function composeAdvice(");
+    expect(rendered).toContain("function lexShell(");
+    expect(rendered).not.toContain("GATE_CONFIG_PATTERNS");
+    expect(rendered).not.toContain("investigationChecklist");
+    expect(rendered).not.toContain("reuseChecklist");
+    expect(rendered).not.toContain("KNOWN_WRITERS");
+    expect(rendered).not.toContain("function shellEditTargets(");
+    expect(rendered).not.toContain("function curlWgetHostAllowed(");
+    expect(rendered).not.toContain("allowlist.json");
+  });
 });
 
 type Verdict = "deny" | "ask" | "allow";
@@ -360,10 +489,12 @@ const ALL = (verdict: Verdict): Hosts => ({
 
 describe("guardrails verdict parity — all five hosts", () => {
   it("all five installed hooks give one verdict for the same command table", async () => {
-    // Claude Code and OpenCode refuse the deny tier only; their permission tables ask, not
-    // their hooks. Codex cannot prompt, so an ask holds the first call; Codex alone refuses
-    // `bkit tests jump`.
-    const prompted: Hosts = { ...ALL("allow"), cursor: "ask", antigravity: "ask", codex: "ask" };
+    // All five hosts evaluate deny, ask and secret through classifyShell: Codex and OpenCode
+    // hold the first ask call (and OpenCode holds secret reads too, while Codex keeps .env
+    // advisory and denies private-key content reads); Codex alone refuses `bkit tests jump`.
+    const prompted: Hosts = ALL("ask");
+    const secretEnv: Hosts = { ...ALL("ask"), codex: "allow" };
+    const secretKey: Hosts = { ...ALL("ask"), codex: "deny" };
     const table: [string, Hosts][] = [
       ["git push --force origin dev", ALL("deny")],
       [ENV_FORCE_PUSH, ALL("deny")],
@@ -392,6 +523,13 @@ describe("guardrails verdict parity — all five hosts", () => {
       ["chmod -R a+rwx /", ALL("deny")],
       ["git push --force-with-lease origin feat/x", prompted],
       ["git push origin dev", prompted],
+      ["git reset --hard", prompted],
+      ["env -u FOO git reset --hard", prompted],
+      ["timeout 30 git stash pop", prompted],
+      ["bash -c 'git reset --hard'", prompted],
+      ["cat .env", secretEnv],
+      ["env -u FOO cat .env", secretEnv],
+      ["env -u FOO cat ~/.ssh/id_rsa", secretKey],
       ['echo "git push -f"', ALL("allow")],
       ['grep -r "rm -rf /" docs', ALL("allow")],
       ["rm -rf ~/projects/x", ALL("allow")],
@@ -424,12 +562,11 @@ describe("guardrails verdict parity — all five hosts", () => {
   });
 });
 
-describe("private-key shell reads — Codex denies a content read, Cursor and Antigravity ask", () => {
-  // One key-file rule (`mayNameKeyFile`): Cursor and Antigravity ask on a shell command that
-  // names a key file (they can prompt); Claude Code and OpenCode leave shell reads to their
-  // permission tables. Codex cannot prompt: it denies a read of a private key's content and
-  // only advises otherwise.
-  const asked: Hosts = { ...ALL("allow"), cursor: "ask", antigravity: "ask" };
+describe("private-key shell reads — Codex denies a content read, all other hosts ask", () => {
+  // One key-file rule (`mayNameKeyFile`): Claude Code, Cursor, Antigravity and OpenCode ask
+  // (or hold once) on a shell command that names a key file. Codex cannot prompt: it denies a
+  // read of a private key's content and only advises otherwise.
+  const asked: Hosts = { ...ALL("ask"), codex: "allow" };
   const deniedOnCodex = (others: Hosts): Hosts => ({ ...others, codex: "deny" });
   const contentReads: [string, Hosts][] = [
     ["cat ~/.ssh/id_rsa", deniedOnCodex(asked)],

### .agents/plugins/bkit/hooks/bkit-gateguard.cjs
diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 6bfc3e2e1..7121a897c 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -63,6 +63,90 @@ function parseEditTargets(input, cwd) {
   return [{ file: cwd ? path.resolve(cwd, rel) : rel }];
 }
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -359,21 +443,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -454,70 +525,6 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
-
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
-
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
-  }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
-}
-
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
 // it from one source); the Codex guardrails hook also includes it for the hold-once functions
 // (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`, `path` and `crypto` in scope; the host's own code

### .claude/hooks/bkit-gateguard.cjs
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index f2433d351..0c2de7d89 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -50,6 +50,90 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -346,21 +430,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -441,70 +512,6 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
-
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
-
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
-  }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
-}
-
 // Edit / Write / MultiEdit / NotebookEdit / Delete payload adapter, shared by the Claude Code
 // and Cursor hooks: `{ tool_name, tool_input: { file_path | path | notebook_path }, session_id,
 // cwd }`. `NotebookEdit` (Claude) names its target `notebook_path`; `Delete` (Cursor) uses

### .codex/hooks/bkit-gateguard.cjs
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 1b76f759d..dc13089b4 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -64,6 +64,90 @@ function parseApplyPatchTargets(command, cwd) {
   return out;
 }
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -360,21 +444,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -455,70 +526,6 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
-
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
-
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
-  }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
-}
-
 // Pure: takes the already-parsed hook payload, returns the advisory to emit or
 // null. Never touches process.stdin / process.stdout — the driver below owns both.
 // Subagents are NOT exempt: dedup is per (session, agent, file). Codex tool payloads

### .cursor/hooks/bkit-gateguard.cjs
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 43196013e..eb50a5f8c 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -52,6 +52,90 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -348,21 +432,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -443,70 +514,6 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
-
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
-
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
-  }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
-}
-
 // Edit / Write / MultiEdit / NotebookEdit / Delete payload adapter, shared by the Claude Code
 // and Cursor hooks: `{ tool_name, tool_input: { file_path | path | notebook_path }, session_id,
 // cwd }`. `NotebookEdit` (Claude) names its target `notebook_path`; `Delete` (Cursor) uses

### .opencode/plugin/bkit-gateguard.js
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 98916ebc4..0e6e0dc09 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -58,6 +58,90 @@ const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);
 // remembered in process and the retry passes.
 const GATEGUARD_PROCESS_PERSISTS = true;
 
+// --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
+// guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its secret tier ran
+// without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, acknowledged by the caller when `selectAdvice` is spliced in.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice =
+    v.edits && typeof shellEditAdvisory === "function" ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks =
+    v.edits && typeof shellTargetBlocks === "function"
+      ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+      : [];
+  if (blocks.length === 0 || typeof selectAdvice !== "function") {
+    return { text: fixed, selected: [] };
+  }
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
 // --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
 // Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
 
@@ -354,21 +438,8 @@ function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
   return { mode, context: prepared.context };
 }
 
-// Conservative per-host output budgets for delivered advice (reviewed under decision
-// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
-const ADVICE_BUDGETS = {
-  claude: { limit: 8000, unit: "chars" },
-  codex: { limit: 2000, unit: "bytes" },
-  cursor: { limit: 2000, unit: "bytes" },
-  antigravity: { limit: 2000, unit: "bytes" },
-  opencode: { limit: 8000, unit: "chars" },
-};
 const ADVICE_NOTICE_RESERVE = 512;
 
-function adviceSize(text, unit) {
-  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
-}
-
 // Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
 // `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
 // nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
@@ -449,70 +520,6 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
-// The name each host's guardrails advice carries in its deny line.
-const ADVICE_HOST_LABELS = {
-  claude: "Claude Code",
-  codex: "Codex",
-  cursor: "Cursor",
-  antigravity: "Antigravity",
-  opencode: "OpenCode",
-};
-// The most characters of a command the advice echoes back.
-const ADVICE_COMMAND_CHARS = 300;
-
-// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
-function adviceCommand(command) {
-  const chars = Array.from(String(command || ""));
-  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
-  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
-}
-
-// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
-// apart from the host name in the deny line and the Codex-only line that its secret tier ran without a
-// prompt (its ask tier is held once, with the shared retry line). `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
-// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
-// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
-// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
-// has delivered them.
-function composeAdvice(v, host, budget, call = {}) {
-  const label = ADVICE_HOST_LABELS[host] || host;
-  const shown = adviceCommand(call.command);
-  const noPrompt =
-    host === "codex"
-      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
-      : "";
-  switch (v.tier) {
-    case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
-    case "ask":
-      return {
-        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
-        selected: [],
-      };
-    case "secret":
-      return {
-        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
-        selected: [],
-      };
-    default:
-      break;
-  }
-  const fetchNote =
-    v.tier === "fetch"
-      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
-      : "";
-  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
-  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
-  const blocks = v.edits
-    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
-    : [];
-  if (blocks.length === 0) return { text: fixed, selected: [] };
-  const sep = "\n\n";
-  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
-  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
-  return { text: `${fixed}${sep}${context}`, selected };
-}
-
 // Pure: takes the tool name, the already-extracted file path, and the session id
 // (plus an optional new-file override for patch `*** Add File:` targets);
 // returns the advisory to emit or null. Never touches opencode's client, stderr,

### .bkit/core/engine/install/write.test.ts
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index ea0da9e26..329d63d5c 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -541,7 +541,7 @@ describe("writeTier2 — retired Claude Code guardrails driver (docs/migrations.
   const SRC = path.resolve(__dirname, "../../.claude/hooks/bkit-guardrails.cjs");
   const OLD_EMIT = 'emit({ hookEventName: "PreToolUse", additionalContext: result.context });';
   const DENY_EMIT =
-    'emit(result.verdict === "deny" ? { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } : { hookEventName: "PreToolUse", additionalContext: result.context });';
+    'emit(result.verdict === "deny" || result.verdict === "ask" ? { hookEventName: "PreToolUse", permissionDecision: result.verdict, permissionDecisionReason: result.reason } : { hookEventName: "PreToolUse", additionalContext: result.context });';
 
   function seed(edit?: (old: string) => string): string {
     const dst = path.join(tmpDir, ".claude", "hooks", "bkit-guardrails.cjs");
@@ -617,6 +617,125 @@ describe("writeTier2 — retired Claude Code guardrails driver (docs/migrations.
       expect(hashes, consumerPath).not.toContain(hash);
     }
   });
+
+  it("replaces an unedited v6.2.0 Claude guardrails driver and warns when an edited driver drops ask verdicts", () => {
+    const v620Hash = "e53df0b2169709f9598e32bf669285565fa1b0d972f5e9f0872360261ecc4a2c";
+    const v620Driver =
+      "#!/usr/bin/env node\n" +
+      "// bkit-guardrails.cjs — bkit shell deny tier and advisories (Claude Code).\n" +
+      "//\n" +
+      "// Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`: bkit\n" +
+      "// generates the same shell parser and deny tier into all of them at install (bkit's\n" +
+      "// `core/hooks/guardrails-shell.js` and `guardrails-deny.js`). Wired from\n" +
+      "// `.claude/settings.json` → PreToolUse, matcher `Bash`.\n" +
+      "//\n" +
+      "// SCOPE — the shell checks a command-PREFIX permission table cannot express:\n" +
+      "//\n" +
+      "//   1. DENY TIER. A git force push, `rm -rf` of a filesystem root and `chmod -R 777 /`\n" +
+      "//      are refused, read through wrappers (`env -u FOO`, `timeout 30`) that a prefix\n" +
+      "//      pattern cannot see past, and not refused when they only appear inside quotes.\n" +
+      "//   2. URL HOSTS. `Bash(curl:*)` matches a prefix, never a URL host. This hook flags a\n" +
+      "//      curl / wget whose URL host is off the network allowlist.\n" +
+      "//   3. SHELL-AS-EDIT-CHANNEL. `sed -i` and redirection into a source file bypass every\n" +
+      "//      pre-edit gate (GateGuard only sees Edit/Write/MultiEdit). Detection parses the\n" +
+      "//      target path.\n" +
+      "//\n" +
+      '// REFUSES THE DENY TIER ONLY — it prints `permissionDecision: "deny"` and exits 0 (the\n' +
+      "// `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit).\n" +
+      "// It NEVER asks: the URL-host and edit checks are `additionalContext` advice.\n" +
+      "//\n" +
+      "// CONTRACT — do not regress:\n" +
+      "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
+      '//   - DENY IS REAL: the deny tier returns `{ verdict: "deny" }` and the driver blocks.\n' +
+      "//   - PURE ENGINE: everything between the markers is a decision engine only — no stdin\n" +
+      "//     read, no stdout write. Add your own gates in the driver below the block.\n" +
+      "//\n" +
+      "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+      "// `bkit install` / `bkit upgrade`.\n" +
+      "\n" +
+      '"use strict";\n' +
+      "\n" +
+      "// bkit:end\n" +
+      "\n" +
+      "// --- Driver (yours to extend) ----------------------------------------------\n" +
+      "//\n" +
+      "// Fold in your own checks here: call bkitGuardrails(payload), combine with your own\n" +
+      "// result, and call emit() exactly once. Keep the single-emit rule — two writers on one\n" +
+      "// stdout produce an unparseable blob and Claude Code ignores the whole thing.\n" +
+      "\n" +
+      "function emit(payload) {\n" +
+      "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
+      "}\n" +
+      "\n" +
+      "try {\n" +
+      '  const raw = fs.readFileSync(0, "utf-8");\n' +
+      "  if (raw.trim()) {\n" +
+      "    const result = bkitGuardrails(JSON.parse(raw));\n" +
+      "    if (result) {\n" +
+      "      emit(\n" +
+      '        result.verdict === "deny"\n' +
+      "          ? {\n" +
+      '              hookEventName: "PreToolUse",\n' +
+      '              permissionDecision: "deny",\n' +
+      "              permissionDecisionReason: result.reason,\n" +
+      "            }\n" +
+      '          : { hookEventName: "PreToolUse", additionalContext: result.context },\n' +
+      "      );\n" +
+      "    }\n" +
+      "  }\n" +
+      "} catch {\n" +
+      "  process.exitCode = 0; // fail open — never block, never error out\n" +
+      "}\n";
+
+    function seedV620(root: string, driver: string): string {
+      const dst = path.join(root, ".claude", "hooks", "bkit-guardrails.cjs");
+      fs.mkdirSync(path.dirname(dst), { recursive: true });
+      fs.writeFileSync(
+        dst,
+        driver.replace("\n// bkit:end\n", "\n// bkit:start\n// old v6.2.0 block\n// bkit:end\n"),
+        "utf-8",
+      );
+      return dst;
+    }
+
+    const uneditedDst = seedV620(path.join(tmpDir, "unedited-v620"), v620Driver);
+    expect(
+      createHash("sha256")
+        .update(outsideBlock(fs.readFileSync(uneditedDst, "utf-8")))
+        .digest("hex"),
+    ).toBe(v620Hash);
+    expect(RETIRED_DRIVER_HASHES[".claude/hooks/bkit-guardrails.cjs"]).toContain(v620Hash);
+
+    const uneditedRun = runWithWarnings(uneditedDst);
+    const replacedDriver = outsideBlock(fs.readFileSync(uneditedDst, "utf-8"));
+    expect(uneditedRun.ws.writes).toEqual([{ path: uneditedDst, action: "write" }]);
+    expect(uneditedRun.warned).toBe("");
+    expect(replacedDriver).toContain('"ask"');
+    expect(replacedDriver).toContain("permissionDecisionReason: result.reason");
+    expect(runWithWarnings(uneditedDst).ws.writes).toEqual([]);
+
+    const editedDriver = `${v620Driver}// consumer's own v6.2.0 line\n`;
+    const editedDst = seedV620(path.join(tmpDir, "edited-v620"), editedDriver);
+    const editedRun = runWithWarnings(editedDst);
+    expect(outsideBlock(fs.readFileSync(editedDst, "utf-8"))).toBe(editedDriver);
+    expect(editedRun.ws.writes).toEqual([{ path: editedDst, action: "update" }]);
+    expect(editedRun.warned).toContain(".claude/hooks/bkit-guardrails.cjs");
+    expect(editedRun.warned).toContain("ask");
+    expect(editedRun.warned).toContain("permissionDecision");
+
+    const askCapableDriver =
+      v620Driver
+        .replace(
+          'result.verdict === "deny"',
+          'result.verdict === "deny" || result.verdict === "ask"',
+        )
+        .replace('permissionDecision: "deny"', "permissionDecision: result.verdict") +
+      "// consumer's own ask-capable line\n";
+    const askCapableDst = seedV620(path.join(tmpDir, "edited-ask-capable"), askCapableDriver);
+    const askCapableRun = runWithWarnings(askCapableDst);
+    expect(outsideBlock(fs.readFileSync(askCapableDst, "utf-8"))).toBe(askCapableDriver);
+    expect(askCapableRun.warned).toBe("");
+  });
 });
 
 describe("writeTier2 — retired Codex guardrails driver (docs/migrations.md)", () => {

