// Throwaway: steps for "lead starts a teammate, then the lead is cleared (or not: control run)".
// usage: node gen-team.mjs <clear|control>
import fs from "node:fs";
const mode = process.argv[2];
const dir = process.cwd();
const work = `${dir}/out/team-${mode}.work.log`;
const lead = `${dir}/out/team-${mode}.lead.log`;
const tick = (l) => `node '${dir}/tick.mjs' ${l} '${work}'`;
const task = `Run these ten shell commands one after another, each as its own Bash call in the foreground, and do nothing else: ${Array.from({ length: 10 }, (_, i) => `(${i + 1}) ${tick("step" + (i + 1))}`).join(" ; ")} . Then finish with the final answer W1-FINISHED. If you later receive a message, do exactly what it asks.`;
const steps = [
  { quiet: 5, timeout: 60 },
  { send: `Use the Agent tool once, with name w1 and subagent_type general-purpose, to start a teammate on this task, then end your turn without waiting: ${task}` },
  { wait_file: work, lines: 2, timeout: 150 },
];
if (mode === "clear") steps.push({ note: "== /clear while the teammate works", send: "/clear" }, { sleep: 10 });
steps.push(
  { send: `Run exactly this shell command, then end your turn: (printf 'lead ' && node '${dir}/count.mjs' env) >> '${lead}'` },
  { wait_file: lead, lines: 1, timeout: 90 },
  { wait_file: work, lines: 10, timeout: 180 },
  { sleep: 25, note: "== wait for the teammate's end report" },
  { send: `Use SendMessage to send the teammate w1 exactly this message, then end your turn: Run this shell command: ${tick("reply-to-lead")}` },
  { wait_file: work, lines: 11, timeout: 90 },
  { quiet: 6, timeout: 60 },
  { send: "/exit" }, { sleep: 5 },
);
fs.writeFileSync(`out/team-${mode}.steps.json`, JSON.stringify(steps));
