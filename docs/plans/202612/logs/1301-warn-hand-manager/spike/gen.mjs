// Throwaway: writes the scripted steps for tui.py. usage: node gen.mjs <scenario> <log>
import fs from "node:fs";
const [, , name, log] = process.argv;
const dir = process.cwd();
import { existsSync, readFileSync } from "node:fs";
let n = existsSync(log) ? readFileSync(log, "utf8").trim().split("\n").length : 0;
const ask = (label) => [
  { send: `Run exactly this shell command, change nothing, then answer done: (printf '${label} ' && node '${dir}/count.mjs' env) >> '${log}'` },
  { wait_file: log, lines: ++n, timeout: 120 }, { quiet: 4, timeout: 60 }];
const cmd = (c) => [{ send: c }, { sleep: 3 }, { quiet: 8, timeout: 180 }];
const S = {
  clear: () => [{ quiet: 5, timeout: 60 }, ...ask("1-start"), ...cmd("/compact"), ...ask("2-after-compact"), ...cmd("/clear"),
    ...ask("3-after-clear"), ...cmd("/compact"), ...ask("4-after-second-compact"), ...cmd("/exit")],
  one: () => [{ quiet: 5, timeout: 60 }, ...ask(process.argv[4]), ...cmd("/exit")],
  pick: () => [{ quiet: 5, timeout: 60 }, { key: "\r", dialog_ok: true, note: "choose first chat in the picker" }, { sleep: 3 }, { quiet: 5, timeout: 60 }, ...ask(process.argv[4]), ...cmd("/exit")],
};
fs.writeFileSync(`out/${name}.steps.json`, JSON.stringify(S[name]()));
