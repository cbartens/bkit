// Throwaway probe: count the compactions of ONE chat, opened by id, streamed line by line.
// usage: node count.mjs <host> <chat id>   (host "env" = the id this shell names for Claude Code)
// Prints counts and record types only, never chat text.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import zlib from "node:zlib";
import { createHash } from "node:crypto";

const ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
const HOME = os.homedir();
export const fp = (host, id) =>
  "fp:" + createHash("sha256").update(`${host}:${id}`).digest("hex").slice(0, 12);

async function scan(file, onRow) {
  let raw = fs.createReadStream(file);
  let failed = null;
  raw.on("error", (e) => (failed = e));
  let input = raw;
  if (file.endsWith(".zst")) {
    input = raw.pipe(zlib.createZstdDecompress());
    input.on("error", (e) => (failed = e));
  }
  let rows = 0, bad = 0;
  try {
    for await (const line of readline.createInterface({ input, crlfDelay: Infinity })) {
      if (!line.trim()) continue;
      try { onRow(JSON.parse(line), rows); rows++; } catch { bad++; }
    }
  } catch (e) { failed = e; }
  return { rows, bad, failed };
}

const walk = (dir, test, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) walk(p, test, out);
    else if (test(d.name)) out.push(p);
  }
  return out;
};

export async function count(host, id, home = HOME) {
  if (!ID.test(id ?? "")) return { count: null, reason: "bad-id" };
  let file, n = 0, m = 0, ordinal = 0, onRow;
  if (host === "claude-code") {
    const root = path.join(home, ".claude/projects");
    file = fs.readdirSync(root).map((p) => path.join(root, p, `${id}.jsonl`)).filter((f) => fs.existsSync(f))[0];
    onRow = (d) => { if (d.type === "system" && d.subtype === "compact_boundary") n++; };
  } else if (host === "codex") {
    const hit = (x) => x === `${x.slice(0, -(id.length + 6))}${id}.jsonl` || x.endsWith(`-${id}.jsonl`) || x.endsWith(`-${id}.jsonl.zst`);
    const files = ["sessions", "archived_sessions"].flatMap((d) => walk(path.join(home, ".codex", d), hit));
    file = files.sort((a, b) => fs.statSync(b).size - fs.statSync(a).size)[0];
    onRow = (d, i) => {
      if (i === 0 && d.type === "session_meta") ordinal = d.payload?.subagent_history_start_ordinal ?? 0;
      if (i > 0 && i < ordinal) return;
      if (d.type === "compacted") n++;
      else if (d.type === "event_msg" && d.payload?.type === "context_compacted") m++;
    };
  } else if (host === "antigravity") {
    file = ["antigravity", "antigravity-cli", "antigravity-ide"]
      .map((r) => path.join(home, ".gemini", r, "brain", id, ".system_generated/logs/transcript.jsonl"))
      .filter((f) => fs.existsSync(f))[0];
    onRow = (d) => { if (d.type === "CHECKPOINT") n++; };
  } else if (host === "opencode") {
    const { openDbSync } = await import(new URL("../../../../../../dist/shared/chats.js", import.meta.url));
    const db = openDbSync(path.join(home, ".local/share/opencode/opencode.db"));
    if (!db) return { count: null, reason: "unreadable" };
    try {
      const r = db.prepare("select count(*) total, sum(type = 'compaction') c from session_message where session_id = ?").get(id);
      return r.total ? { count: Number(r.c), rows: Number(r.total) } : { count: null, reason: "missing" };
    } finally { db.close(); }
  } else return { count: null, reason: "unsupported-host" };
  if (!file) return { count: null, reason: "missing" };
  const s = await scan(file, onRow);
  if (s.failed) return { count: null, reason: `unreadable: ${s.failed.code ?? s.failed.name}`, rows: s.rows };
  if (!s.rows) return { count: null, reason: "no-records", bad: s.bad };
  return { count: Math.max(n, m), rows: s.rows, bad: s.bad, bytes: fs.statSync(file).size };
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const host = process.argv[2] === "env" ? "claude-code" : process.argv[2];
  const id = process.argv[2] === "env" ? process.env.CLAUDE_CODE_SESSION_ID : process.argv[3];
  const t = performance.now();
  const r = await count(host, id);
  console.log(JSON.stringify({ host, chat: id ? fp(host, id) : null, ...r, ms: Math.round(performance.now() - t) }));
}
