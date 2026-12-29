// Throwaway: how many local Codex chats span several files, and the count along their chain.
// Record types, counts, times and fingerprints only.
import { homedir } from "node:os";
import fs from "node:fs";
import path from "node:path";
import { fp } from "./count.mjs";
const chats = await import(new URL("../../../../../../dist/shared/chats.js", import.meta.url));
const files = [];
const walk = (d) => fs.existsSync(d) && fs.readdirSync(d, { withFileTypes: true }).forEach((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.startsWith("rollout-") && files.push(path.join(d, e.name)));
for (const d of ["sessions", "archived_sessions"]) walk(path.join(homedir(), ".codex", d));
const safe = (v) => typeof v === "string" ? (/^[0-9a-f-]{36}$/.test(v) ? fp("codex", v) : `string(${v.length})`) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, safe(x)])) : v;
const byId = new Map(); let withBase = 0;
for (const f of files) {
  const lines = chats.jsonLines(f);
  const m = lines[0]?.type === "session_meta" ? lines[0].payload : null;
  if (!m?.id) continue;
  if (m.history_base) withBase++;
  const t = lines.map((d) => d.timestamp).filter(Boolean);
  const e = { file: fp("codex", path.basename(f).replace(/^rollout-.{19}-/, "").replace(/\.jsonl(\.zst)?$/, "")), folder: f.includes("archived") ? "archived" : "sessions", rows: lines.length, bytes: fs.statSync(f).size, sub: !!m.parent_thread_id, version: m.cli_version, base: m.history_base ? safe(m.history_base) : null, from: t[0], to: t.at(-1), compacted: lines.filter((d) => d.type === "compacted").length, ordinals: lines.some((d) => "ordinal" in d) ? [lines.find((d) => "ordinal" in d).ordinal, lines.findLast((d) => "ordinal" in d).ordinal] : null, compactedOrd: lines.filter((d) => d.type === "compacted").map((d) => d.ordinal ?? null) };
  byId.set(m.id, [...(byId.get(m.id) ?? []), e]);
}
const multi = [...byId].filter(([, v]) => v.length > 1);
console.log(JSON.stringify({ files: files.length, chats: byId.size, filesWithHistoryBase: withBase, chatsInSeveralFiles: multi.length }));
for (const [id, v] of multi) {
  console.log(`chat ${fp("codex", id)}: files ${v.length}, compacted per file ${v.map((x) => x.compacted).join("+")}, sum ${v.reduce((a, x) => a + x.compacted, 0)}`);
  for (const x of v.sort((a, b) => a.from < b.from ? -1 : 1)) console.log("   ", JSON.stringify(x));
}
