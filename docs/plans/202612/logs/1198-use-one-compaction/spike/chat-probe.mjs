// Throwaway spike probe (#1198). Run from inside a host agent's shell.
// Prints only env var NAMES, booleans, byte counts and token counts — never values or transcript text.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const out = process.argv[2];
const label = process.argv[3] ?? "run";
const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
const TAIL = 256 * 1024;
const rec = { label, at: new Date().toISOString() };

const names = Object.keys(process.env).sort();
rec.chatLikeEnvNames = names.filter((n) =>
  /ANTIGRAVITY|AGY|CURSOR|OPENCODE|CONVERSATION|SESSION|CHAT|TRANSCRIPT|CLAUDE|CODEX/i.test(n),
);

const id = process.env.ANTIGRAVITY_CONVERSATION_ID;
rec.agyIdSet = id !== undefined && id !== "";
rec.agyIdMatchesPattern = rec.agyIdSet ? SESSION_ID.test(id) : null;
if (rec.agyIdSet) {
  const { createHash } = await import("node:crypto");
  rec.agyIdSha12 = createHash("sha256").update(id).digest("hex").slice(0, 12);
  const root = process.env.ANTIGRAVITY_ROOT_CONVERSATION_ID;
  rec.rootIdEqualsId = root === undefined ? null : root === id;
  rec.appDataDirIsDefault = process.env.ANTIGRAVITY_APP_DATA_DIR
    ? path.resolve(process.env.ANTIGRAVITY_APP_DATA_DIR) === path.join(os.homedir(), ".gemini", "antigravity")
    : null;
}
rec.agyAppDataDirSet = Boolean(process.env.ANTIGRAVITY_APP_DATA_DIR);
if (rec.agyIdSet && rec.agyIdMatchesPattern) {
  const dir = process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
  const file = path.join(dir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
  rec.transcriptExists = fs.existsSync(file);
  if (rec.transcriptExists) {
    const fd = fs.openSync(file, "r");
    const size = fs.fstatSync(fd).size;
    const len = Math.min(size, TAIL);
    const buf = Buffer.alloc(len);
    fs.readSync(fd, buf, 0, len, size - len);
    fs.closeSync(fd);
    rec.transcriptBytes = size;
    let lines = buf.toString("utf8").split("\n");
    if (size > len) lines = lines.slice(1); // first line may be cut
    let last = null;
    let count = 0;
    const types = new Set();
    for (const l of lines) {
      if (!l.trim()) continue;
      let d;
      try { d = JSON.parse(l); } catch { continue; }
      if (d && typeof d.type === "string") types.add(d.type);
      if (d?.type !== "PLANNER_RESPONSE") continue;
      count++;
      const n = (k) => (typeof d[k] === "number" ? d[k] : 0);
      last = { input_tokens: n("input_tokens"), cache_read_tokens: n("cache_read_tokens"), size: n("input_tokens") + n("cache_read_tokens") };
    }
    rec.recordTypesInTail = [...types].sort();
    rec.plannerResponsesInTail = count;
    rec.lastPlannerResponse = last;
  }
}
// Cursor / generic: hash of a chat id, and token-like numeric keys in files under AGENT_TRANSCRIPTS
// whose path names the chat. Key names and numbers only.
const { createHash: ch } = await import("node:crypto");
const sha12 = (s) => ch("sha256").update(s).digest("hex").slice(0, 12);
const cid = process.env.CURSOR_CONVERSATION_ID;
if (cid) rec.cursorIdSha12 = sha12(cid);
if (process.env.OPENCODE_SESSION_ID) rec.opencodeIdSha12 = sha12(process.env.OPENCODE_SESSION_ID);
const tdir = process.env.AGENT_TRANSCRIPTS;
rec.agentTranscriptsSet = Boolean(tdir);
if (tdir && fs.existsSync(tdir)) {
  rec.agentTranscriptsIsDir = fs.statSync(tdir).isDirectory();
  const hits = [];
  const walk = (d, depth) => {
    if (depth > 4) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p, depth + 1);
      else if (cid && p.includes(cid)) hits.push(p);
    }
  };
  if (rec.agentTranscriptsIsDir) walk(tdir, 0);
  rec.filesNamingChat = hits.map((p) => {
    const text = fs.readFileSync(p, "utf8");
    const tokenKeys = {};
    const visit = (o, pre) => {
      if (o && typeof o === "object")
        for (const [k, v] of Object.entries(o)) {
          if (typeof v === "number" && /token|context|usage/i.test(pre + k)) tokenKeys[pre + k] = v;
          else if (v && typeof v === "object") visit(v, pre + k + ".");
        }
    };
    const topKeys = new Set();
    for (const l of text.split("\n")) {
      if (!l.trim()) continue;
      try { const o = JSON.parse(l); Object.keys(o).forEach((k) => topKeys.add(k)); visit(o, ""); } catch {}
    }
    return { rel: path.relative(tdir, p).replaceAll(cid, "<chat>"), bytes: text.length, topKeys: [...topKeys].sort(), tokenKeysLastSeen: tokenKeys };
  });
}
fs.appendFileSync(out, JSON.stringify(rec) + "\n");
console.log("probe written");
