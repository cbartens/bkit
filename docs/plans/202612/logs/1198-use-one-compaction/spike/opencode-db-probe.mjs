// Throwaway spike probe (#1198), run from inside an opencode agent shell: can a step verb read its
// own session's live context size from opencode.db (read-only)? Prints numbers and key names only.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const out = process.argv[2];
const label = process.argv[3] ?? "run";
const sid = process.env.OPENCODE_SESSION_ID;
const rec = { label, sessionIdSet: Boolean(sid) };
if (sid) {
  rec.sessionSha12 = createHash("sha256").update(sid).digest("hex").slice(0, 12);
  const db = new DatabaseSync(path.join(os.homedir(), ".local", "share", "opencode", "opencode.db"), { readOnly: true });
  const s = db.prepare("SELECT tokens_input, tokens_output, tokens_cache_read, tokens_cache_write, time_compacting FROM session WHERE id = ?").get(sid);
  rec.sessionRowFound = Boolean(s);
  if (s) rec.sessionRow = { ...s };
  const msgs = db.prepare("SELECT data FROM message WHERE session_id = ? ORDER BY time_created").all(sid);
  rec.messages = msgs.length;
  const assistant = [];
  for (const m of msgs) {
    let d;
    try { d = JSON.parse(m.data); } catch { continue; }
    if (d.role !== "assistant") continue;
    const t = d.tokens ?? {};
    assistant.push({ input: t.input, cacheRead: t.cache?.read, output: t.output, tokenKeys: Object.keys(t).sort() });
  }
  rec.assistantMessages = assistant.length;
  rec.lastAssistantTokens = assistant.at(-1) ?? null;
  rec.lastContext = assistant.length ? (assistant.at(-1).input ?? 0) + (assistant.at(-1).cacheRead ?? 0) : null;
  // opencode 2.x tables: session_v2 + session_message (type, seq, data JSON).
  const s2 = db.prepare("SELECT tokens_input, tokens_output, tokens_cache_read, tokens_cache_write, time_compacting FROM session_v2 WHERE id = ?").get(sid);
  rec.v2SessionRowFound = Boolean(s2);
  if (s2) rec.v2SessionRow = { ...s2 };
  const rows = db.prepare("SELECT type, data FROM session_message WHERE session_id = ? ORDER BY seq").all(sid);
  rec.v2Messages = rows.length;
  rec.v2Types = [...new Set(rows.map((r) => r.type))].sort();
  const withTokens = [];
  const tokenPaths = new Set();
  const find = (o, pre) => {
    if (!o || typeof o !== "object") return null;
    if (o.tokens && typeof o.tokens === "object") { tokenPaths.add(pre + "tokens"); return o.tokens; }
    for (const [k, v] of Object.entries(o)) { const t = find(v, pre + k + "."); if (t) return t; }
    return null;
  };
  for (const r of rows) {
    let d;
    try { d = JSON.parse(r.data); } catch { continue; }
    const t = find(d, "");
    if (t) withTokens.push({ type: r.type, input: t.input, cacheRead: t.cache?.read, output: t.output, tokenKeys: Object.keys(t).sort() });
  }
  rec.v2TokenPaths = [...tokenPaths];
  rec.v2RowsWithTokens = withTokens.length;
  rec.v2LastTokens = withTokens.at(-1) ?? null;
  rec.v2LastContext = withTokens.length ? (withTokens.at(-1).input ?? 0) + (withTokens.at(-1).cacheRead ?? 0) : null;
}
fs.appendFileSync(out, JSON.stringify(rec) + "\n");
console.log("db probe written");
