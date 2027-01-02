// Throwaway: today's Cursor reader over the Cursor CLI chats started in THIS folder only.
// usage: node cursor-count.mjs <label>     Prints counts and record kinds, never text.
import { homedir } from "node:os";
import { fp } from "./count.mjs";
const chats = await import(new URL("../../../../../../dist/shared/chats.js", import.meta.url));
const t = performance.now();
const all = chats.listChatsSync(homedir(), { platforms: ["cursor"] });
const mine = all.filter((e) => e.cwd() === process.cwd());
if (!mine.length) console.log(process.argv[2], JSON.stringify({ listed: all.length, inThisFolder: 0 }));
for (const e of mine) {
  const kinds = {};
  for (const r of e.members[0].read()) kinds[r.kind] = (kinds[r.kind] ?? 0) + 1;
  const env = process.env.CURSOR_CONVERSATION_ID;
  console.log(process.argv[2], JSON.stringify({ chat: fp("cursor", e.id), compactions: kinds.compaction ?? 0, kinds, shellIdMatches: env ? env === e.id : "not run in the chat", ms: Math.round(performance.now() - t) }));
}
