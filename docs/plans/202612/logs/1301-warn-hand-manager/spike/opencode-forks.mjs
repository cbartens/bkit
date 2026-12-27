// Throwaway: OpenCode chats with a compaction, split into forks (first message older than the chat)
// and originals; whole-chat count next to the count since the chat was created (telemetry's rule).
import { homedir } from "node:os";
import { fp } from "./count.mjs";
const chats = await import(new URL("../../../../../../dist/shared/chats.js", import.meta.url));
const t0 = performance.now();
const db = chats.openDbSync(`${homedir()}/.local/share/opencode/opencode.db`);
const opened = Math.round(performance.now() - t0);
const rows = db.prepare(`select m.session_id id, s.parent_id parent, sum(m.type='compaction') total,
  sum(m.type='compaction' and m.time_created >= s.time_created) own, min(m.time_created) < s.time_created forked
  from session_message m join session_v2 s on s.id = m.session_id group by 1 having total > 0`).all();
const t1 = performance.now();
db.prepare("select count(*) c, sum(type='compaction') n from session_message where session_id = ?").get(rows[0].id);
console.log(JSON.stringify({ openCopyMs: opened, oneChatQueryMs: +(performance.now() - t1).toFixed(2) }));
db.close();
const forks = rows.filter((r) => r.forked), orig = rows.filter((r) => !r.forked);
console.log(JSON.stringify({ chatsWithCompactions: rows.length, originals: orig.length, forks: forks.length, subagents: rows.filter((r) => r.parent).length }));
const show = (r) => ({ chat: fp("opencode", r.id), whole: r.total, sinceCreated: r.own });
console.log("originals", JSON.stringify(orig.map(show)));
console.log("forks", JSON.stringify(forks.slice(0, 6).map(show)));
const entries = chats.listChatsSync(homedir(), { platforms: ["opencode"] });
for (const r of orig.sort((a, b) => b.total - a.total).slice(0, 4)) {
  const m = entries.flatMap((e) => e.members).find((x) => x.id === r.id);
  console.log("telemetry reader", fp("opencode", r.id), m ? m.read().filter((x) => x.kind === "compaction").length : "not listed");
}
