// Throwaway probe: does the streamed one-chat count equal the closing telemetry's count?
// usage: node compare.mjs <host> [max chats for opencode]
// Prints totals and mismatches only (fingerprints, never ids, paths or text).
import { count, fp } from "./count.mjs";

const chats = await import(new URL("../../../../../../dist/shared/chats.js", import.meta.url));
const { homedir } = await import("node:os");
const host = process.argv[2];
const entries = chats.listChatsSync(homedir(), { platforms: [host] });
const out = { host, listed: entries.length, compared: 0, same: 0, withCompactions: 0, max: 0, differ: [], unreadable: {} };
let pool = entries.map((e) => ({ e, main: e.members[0] }));
if (host === "opencode") {
  // each one-chat read copies the whole database, so only the most compacted chats are compared,
  // picked with one query over one copy
  const db = chats.openDbSync(`${homedir()}/.local/share/opencode/opencode.db`);
  const top = db
    .prepare("select session_id id, count(*) n from session_message where type = 'compaction' group by 1 order by 2 desc limit ?")
    .all(Number(process.argv[3] ?? 5));
  db.close();
  pool = top.flatMap((t) => pool.filter((p) => p.e.id === t.id));
}
for (const { e, main } of pool) {
  const theirs = main.read().filter((r) => r.kind === "compaction").length;
  const mine = await count(host, e.id);
  out.compared++;
  if (theirs > 0 || mine.count > 0) out.withCompactions++;
  out.max = Math.max(out.max, mine.count ?? 0);
  if (mine.count === null) out.unreadable[mine.reason] = (out.unreadable[mine.reason] ?? 0) + 1;
  if (mine.count === theirs) out.same++;
  else if (out.differ.length < 12) out.differ.push({ chat: fp(host, e.id), stream: mine, telemetry: theirs });
}
console.log(JSON.stringify(out, null, 1));
