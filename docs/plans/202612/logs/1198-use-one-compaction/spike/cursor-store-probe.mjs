// Throwaway spike probe (#1198): does a disposable Cursor CLI chat's local store hold token counts?
// Opens the store read-only. Prints table names, column names, row counts, and every numeric value
// whose JSON key path names tokens / context / usage. No text values are printed.
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const dir = process.argv[2];
const out = { files: fs.readdirSync(dir).sort() };
const db = new DatabaseSync(path.join(dir, "store.db"), { readOnly: true });
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
out.tables = {};
const hits = {};
const visit = (o, pre) => {
  if (o && typeof o === "object")
    for (const [k, v] of Object.entries(o)) {
      const p = pre + k;
      if (typeof v === "number" && /token|context|usage/i.test(p)) (hits[p] ??= []).push(v);
      else if (v && typeof v === "object") visit(v, p + ".");
    }
};
let nonJsonCells = 0;
for (const t of tables) {
  const cols = db.prepare(`PRAGMA table_info("${t}")`).all().map((c) => c.name);
  const rows = db.prepare(`SELECT * FROM "${t}"`).all();
  out.tables[t] = { cols, rows: rows.length };
  for (const r of rows)
    for (const v of Object.values(r)) {
      let s = null;
      if (typeof v === "string") s = v;
      else if (v instanceof Uint8Array) s = Buffer.from(v).toString("utf8");
      if (s === null) continue;
      if (/^[0-9a-f]+$/i.test(s.trim()) && s.length % 2 === 0) s = Buffer.from(s.trim(), "hex").toString("utf8");
      try {
        visit(JSON.parse(s), "");
      } catch (err) {
        if (!(err instanceof SyntaxError)) throw err;
        nonJsonCells += 1;
      }
      for (const m of s.matchAll(/"([A-Za-z_]*(?:[Tt]oken|[Cc]ontext|[Uu]sage)[A-Za-z_]*)"\s*:\s*(\d+)/g)) (hits["regex:" + m[1]] ??= []).push(Number(m[2]));
    }
}
out.nonJsonCells = nonJsonCells;
out.tokenLikeNumbers = hits;
// Binary blobs (protobuf-like): search each for the varint and the decimal text of the given numbers.
const varint = (n) => { const b = []; while (n > 127) { b.push((n & 127) | 128); n >>>= 7; } b.push(n); return Buffer.from(b); };
const wanted = process.argv.slice(3).map(Number);
const blobs = db.prepare("SELECT data FROM blobs").all().map((r) => Buffer.from(r.data));
out.blobBytes = blobs.reduce((a, b) => a + b.length, 0);
out.numberSearch = Object.fromEntries(wanted.map((n) => [n, {
  varintHits: blobs.filter((b) => b.includes(varint(n))).length,
  decimalHits: blobs.filter((b) => b.includes(Buffer.from(String(n)))).length,
}]));
console.log(JSON.stringify(out, null, 1));
