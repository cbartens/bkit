// Throwaway probe for claim 2: ids and check rows read only from the active build run.
// Run from the repo root: pnpm exec tsx docs/plans/202612/logs/883-validate-findings-make/spike/probe-2-run-scope.ts
// Writes only to a fresh scratch git repo under os.tmpdir(); runs the built CLI (dist/cli.js).
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import "../../../../../../.bkit/core/engine/commands/registry.ts";
import { activeRunStart } from "../../../../../../.bkit/core/engine/commands/workflow/counters.ts";
import { runStatusRows } from "../../../../../../.bkit/core/engine/commands/workflow/run-facts.ts";
import { readStatusEvents } from "../../../../../../.bkit/core/engine/commands/workflow/status.ts";
import { snapshotFindings } from "../../../../../../.bkit/core/engine/commands/workflow/challenge.ts";

const CLI = path.resolve("dist/cli.js");
const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-spike-883-p2-"));
const sh = (cmd: string, args: string[]) => {
  const r = spawnSync(cmd, args, { cwd: root, encoding: "utf-8" });
  return { code: r.status, out: (r.stdout ?? "").trim(), err: (r.stderr ?? "").trim() };
};
const bkit = (...args: string[]) => sh("node", [CLI, ...args, "--json"]);
const wait = (ms: number) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const log = (label: string, v: unknown) => console.log(`${label}: ${typeof v === "string" ? v : JSON.stringify(v)}`);

sh("git", ["init", "-q", "-b", "dev"]);
sh("git", ["config", "user.email", "spike@example.invalid"]);
sh("git", ["config", "user.name", "spike"]);
fs.mkdirSync(path.join(root, "src"));
fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n".repeat(20));
fs.writeFileSync(path.join(root, "src/b.ts"), "export const b = 1;\n".repeat(20));
sh("git", ["add", "-A"]);
sh("git", ["commit", "-q", "-m", "base"]);

const LOGS = "docs/plans/202612/logs/9-x";
const STATUS = path.join(root, LOGS, "status.jsonl");
const REPORT = `${LOGS}/build-challenge-2.md`;
const block = (n: number, sev: string, loc: string, title: string) => [
  `<!-- bkit:task ${n} start -->`,
  "",
  `- [ ] **TASK ${n}:** ${title}`,
  `      **Severity:** ${sev} · **Class:** mechanical · **Fixable:** true · **Location:** \`${loc}\` · **Goal:** in`,
  "  - **DONE WHEN:** fixed",
  "  - **TEST FIRST:**",
  "    - `src/a.test.ts` `it fails` fails on the bug",
  "",
  `<!-- bkit:task ${n} end -->`,
  "",
];
const report = (findings: Array<[string, string, string]>) =>
  [
    "Verdict: CONCERNS",
    "Failures: 0",
    "",
    "<!-- verdict:end -->",
    "",
    "# Build Challenge",
    "",
    "Lens: Security",
    "",
    "## Findings Log",
    "",
    ...findings.flatMap(([s, l, t], i) => block(i + 1, s, l, t)),
  ].join("\n");
const finish = () =>
  bkit(
    "steps",
    "finish",
    "--workflow=build",
    "--step=build-challenge",
    `--file=${STATUS}`,
    "--attempt=next",
    "--agent=bkit-build-challenge-2",
    `--artifact=${REPORT}`,
    "--field=round=1",
    "--commit=none",
  );
const head = () => sh("git", ["rev-parse", "HEAD"]).out;
/** What `bkit review check` would append, written through the existing status row writer. */
const check = (id: string, result: string, files: string[]) =>
  bkit(
    "status",
    "row",
    `--file=${STATUS}`,
    "--workflow=build",
    "--type=finding-check",
    `--field=id=${id}`,
    "--field=step=build-challenge",
    "--field=round=1",
    `--field=result=${result}`,
    "--field=reason=probe",
    `--field=evidence=${JSON.stringify({ run: "grep", files })}`,
    `--field=sha=${head()}`,
  );

/** Ids C1-n from the last round-1 build-challenge snapshot, and each id's check result, read in `scope`. */
function derive(scope: "active-run" | "whole-file") {
  const events = readStatusEvents(STATUS);
  let rows = events as Array<Record<string, unknown>>;
  if (scope === "active-run") {
    const start = activeRunStart(STATUS, "build");
    rows = runStatusRows(events, "build", String(start!.at));
  }
  const snap = rows.filter((r) => r.type === "step-done" && r.step === "build-challenge" && r.round === 1).at(-1);
  const findings = snapshotFindings(snap?.challengeFindings) ?? [];
  const checks = rows.filter((r) => r.type === "finding-check");
  return findings.map((f, i) => {
    const id = `C1-${i + 1}`;
    const c = checks.filter((r) => r.id === id);
    return { id, title: f.title, checks: c.length, status: c.at(-1)?.result ?? "needs-validation" };
  });
}

// ---- Run 1 ----
const s1 = bkit("workflows", "start", "--workflow=build", "--fid=9-x", "--month=202612");
const token1 = JSON.parse(s1.out).lock.token as string;
log("run1 start row", JSON.parse(s1.out).row);
fs.writeFileSync(path.join(root, REPORT), report([["HIGH", "src/a.ts:3", "Run 1 finding: token logged"]]));
const f1 = finish();
log("run1 steps finish exit", f1.code);
if (f1.code !== 0) log("run1 steps finish stderr", f1.err);
log("run1 check row", check("C1-1", "rejected", ["src/a.ts"]).code);
log("run1 derive active-run", derive("active-run"));
const failed = bkit(
  "workflows",
  "fail",
  "--workflow=build",
  "--fid=9-x",
  "--month=202612",
  `--file=${STATUS}`,
  `--token=${token1}`,
  "--error=probe ends run 1",
);
log("run1 workflows fail exit", failed.code);
log("run1 workflows fail out", failed.out.slice(0, 400));
log("run1 workflows fail err", failed.err.slice(0, 400));

// ---- Run 2, same feature, same status.jsonl ----
wait(1100);
const s2 = bkit("workflows", "start", "--workflow=build", "--fid=9-x", "--month=202612");
if (s2.code !== 0) log("run2 start err", s2.err.slice(0, 400));
log("run2 start", { resumed: JSON.parse(s2.out).resumed, run: JSON.parse(s2.out).run, at: JSON.parse(s2.out).row?.at });
fs.writeFileSync(
  path.join(root, REPORT),
  report([
    ["HIGH", "src/b.ts:7", "Run 2 finding: path not validated"],
    ["HIGH", "src/a.ts:9", "Run 2 finding: missing auth check"],
  ]),
);
log("run2 steps finish exit", finish().code);
log("run2 derive whole-file (unscoped)", derive("whole-file"));
log("run2 derive active-run", derive("active-run"));

// ---- Resume of run 2 ----
const before = JSON.stringify(derive("active-run"));
let s3 = bkit("workflows", "start", "--workflow=build", "--fid=9-x", "--month=202612");
if (s3.code !== 0) {
  log("run2 resume start refused", { code: s3.code, err: s3.err.slice(0, 300) });
  // A session that holds the lock resumes with --lock-held (the documented flag).
  s3 = bkit("workflows", "start", "--workflow=build", "--fid=9-x", "--month=202612", "--lock-held");
  log("run2 resume with --lock-held exit", s3.code);
  if (s3.code !== 0) log("run2 resume with --lock-held err", s3.err.slice(0, 300));
}
const p3 = JSON.parse(s3.out);
log("run2 resume", { resumed: p3.resumed, row: p3.row });
log("run2 ids identical after resume", JSON.stringify(derive("active-run")) === before);

// ---- Check in run 2, then round-1 reports re-written in the same run (attempt=next) ----
log("run2 check C1-1", check("C1-1", "rejected", ["src/b.ts"]).code);
log("run2 derive after check", derive("active-run"));
fs.writeFileSync(
  path.join(root, REPORT),
  report([
    ["HIGH", "src/a.ts:9", "Run 2 finding: missing auth check"],
    ["HIGH", "src/b.ts:7", "Run 2 finding: path not validated"],
  ]),
);
log("run2 re-run steps finish exit", finish().code);
log("run2 derive after report re-run (same findings, other order)", derive("active-run"));

// ---- Stale evidence through git diff --name-only {sha}..HEAD ----
const rows = readStatusEvents(STATUS) as Array<Record<string, unknown>>;
const lastCheck = rows.filter((r) => r.type === "finding-check").at(-1)!;
const ev = lastCheck.evidence as { files: string[] };
const changed = (sha: string) => sh("git", ["diff", "--name-only", `${sha}..HEAD`]).out.split("\n").filter(Boolean);
log("check sha", String(lastCheck.sha).slice(0, 12));
log("changed before any edit", changed(String(lastCheck.sha)));
fs.appendFileSync(path.join(root, "src/b.ts"), "export const c = 2;\n");
log("changed with an uncommitted edit to src/b.ts", changed(String(lastCheck.sha)));
sh("git", ["add", "src/b.ts"]);
sh("git", ["commit", "-q", "-m", "fix b"]);
const now = changed(String(lastCheck.sha));
log("changed after committing src/b.ts", now);
log("stale (evidence.files as written)", ev.files.some((f) => now.includes(f)));
log("stale (evidence.files written ./src/b.ts)", ["./src/b.ts"].some((f) => now.includes(f)));
log("stale (evidence.files written src/b.ts:7)", ["src/b.ts:7"].some((f) => now.includes(f)));

log("scratch repo", root);
fs.rmSync(root, { recursive: true, force: true });
