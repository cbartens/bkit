// Throwaway: count a Codex chat over every file whose session_meta carries its id, dropping the rows
// of an earlier file that a later file's history_base replaces. Only the first line is read of the rest.
import { homedir } from "node:os";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import zlib from "node:zlib";
import { fp } from "./count.mjs";
const want = process.argv[2];
const files = [];
const walk = (d) => fs.existsSync(d) && fs.readdirSync(d, { withFileTypes: true }).forEach((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.startsWith("rollout-") && files.push(path.join(d, e.name)));
for (const d of ["sessions", "archived_sessions"]) walk(path.join(homedir(), ".codex", d));
async function* rows(f) {
  const raw = fs.createReadStream(f);
  const input = f.endsWith(".zst") ? raw.pipe(zlib.createZstdDecompress()) : raw;
  try { for await (const l of readline.createInterface({ input, crlfDelay: Infinity })) if (l.trim()) yield JSON.parse(l); } finally { raw.destroy(); }
}
const t = performance.now();
const chain = [];
for (const f of files) for await (const d of rows(f)) { if (d.type === "session_meta" && fp("codex", d.payload.id) === want) chain.push({ f, start: d.payload.history_base?.end_ordinal_exclusive ?? 0 }); break; }
const found = performance.now();
chain.sort((a, b) => a.start - b.start);
let count = 0;
for (const [i, c] of chain.entries()) { const cut = chain[i + 1]?.start ?? Infinity; let n = 0; for await (const d of rows(c.f)) if (d.type === "compacted" && (d.ordinal ?? n) < cut) count++, n++; }
console.log(JSON.stringify({ chat: want, headsRead: files.length, filesOfChat: chain.length, count, findMs: Math.round(found - t), countMs: Math.round(performance.now() - found) }));
