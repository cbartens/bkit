// Throwaway: why two Codex chats count differently. Record types and counts only.
import { homedir } from "node:os";
import fs from "node:fs";
import path from "node:path";
import { fp } from "./count.mjs";
const chats = await import(new URL("../../../../../../dist/shared/chats.js", import.meta.url));
const want = new Set(process.argv.slice(2));
const files = [];
const walk = (d) => fs.existsSync(d) && fs.readdirSync(d, { withFileTypes: true }).forEach((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.startsWith("rollout-") && files.push(path.join(d, e.name)));
for (const d of ["sessions", "archived_sessions"]) walk(path.join(homedir(), ".codex", d));
for (const f of files) {
  const nameId = path.basename(f).replace(/^rollout-.{19}-/, "").replace(/\.jsonl(\.zst)?$/, "");
  const lines = chats.jsonLines(f);
  const meta = lines[0]?.type === "session_meta" ? lines[0].payload : {};
  if (!want.has(fp("codex", nameId)) && !want.has(fp("codex", meta.id ?? "-"))) continue;
  const ord = meta.subagent_history_start_ordinal ?? null;
  const at = (t) => lines.flatMap((d, i) => (t(d) ? [i] : []));
  console.log(JSON.stringify({ nameId: fp("codex", nameId), metaId: fp("codex", meta.id ?? "-"), folder: f.includes("archived") ? "archived" : "sessions",
    zst: f.endsWith(".zst"), bytes: fs.statSync(f).size, rows: lines.length, metas: at((d) => d.type === "session_meta").length, ordinal: ord, hasParent: !!meta.parent_thread_id, forkedFrom: meta.forked_from_id ? fp("codex", meta.forked_from_id) : null,
    metaKeys: Object.keys(meta).filter((k) => /id|fork|parent|hist|ordinal|source/i.test(k)),
    compactedAt: at((d) => d.type === "compacted"), contextCompactedAt: at((d) => d.payload?.type === "context_compacted").length }));
}
