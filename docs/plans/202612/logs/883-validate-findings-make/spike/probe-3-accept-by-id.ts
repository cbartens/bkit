// Throwaway probe for claim 3: a Decision Pause item names a finding id, and the decision verbs still work.
// Run from the repo root: pnpm exec tsx docs/plans/202612/logs/883-validate-findings-make/spike/probe-3-accept-by-id.ts
// Writes only to a fresh scratch git repo under os.tmpdir(); runs the built CLI (dist/cli.js).
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import "../../../../../../.bkit/core/engine/commands/registry.ts";
import {
  acceptedLocations,
  findingKey,
  mergeFindings,
  type Finding,
} from "../../../../../../.bkit/core/engine/commands/workflow/challenge.ts";
import { decisionItems } from "../../../../../../.bkit/core/engine/commands/workflow/open-decision.ts";
import { challengeResolution } from "../../../../../../.bkit/core/engine/commands/workflow/summary-findings.ts";
import { parsePlanBlocks } from "../../../../../../.bkit/core/engine/commands/workflow/plan-blocks.ts";

const CLI = path.resolve("dist/cli.js");
const log = (label: string, v: unknown) =>
  console.log(`${label}: ${typeof v === "string" ? v : JSON.stringify(v)}`);

function scratch(
  titles: string[],
  recs: Array<"Accept" | "Fix now"> = titles.map((_, i) => (i === 0 ? "Accept" : "Fix now")),
  planTasks = true,
) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-spike-883-p3-"));
  const sh = (cmd: string, args: string[]) => {
    const r = spawnSync(cmd, args, { cwd: root, encoding: "utf-8" });
    return { code: r.status, out: (r.stdout ?? "").trim(), err: (r.stderr ?? "").trim() };
  };
  const bkit = (...a: string[]) => sh("node", [CLI, ...a, "--json"]);
  sh("git", ["init", "-q", "-b", "dev"]);
  sh("git", ["config", "user.email", "spike@example.invalid"]);
  sh("git", ["config", "user.name", "spike"]);
  fs.mkdirSync(path.join(root, "src"));
  fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n".repeat(20));
  sh("git", ["add", "-A"]);
  sh("git", ["commit", "-q", "-m", "base"]);
  const start = bkit("workflows", "start", "--workflow=build", "--fid=9-x", "--month=202612");
  const logs = path.join(root, "docs/plans/202612/logs/9-x");
  const task = (n: number, title: string, done: boolean) => [
    `<!-- bkit:task ${n} start -->`,
    `- [${done ? "x" : " "}] **TASK ${n}:** ${title}`,
    `  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** \`src/a.ts:10\` · **Round:** 1`,
    "  - **DONE WHEN:** fixed",
    "  - **TEST FIRST:**",
    `    - \`src/a.test.ts\` \`case ${n}\` fails on the bug`,
    `<!-- bkit:task ${n} end -->`,
    "",
  ];
  fs.writeFileSync(
    path.join(root, "docs/plans/202612/9-x-plan.md"),
    [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: Challenge findings",
      "",
      ...task(14, "Token is logged", !planTasks),
      ...task(15, "Retry has no cap", !planTasks),
      "<!-- bkit:group 1 end -->",
      "",
    ].join("\n"),
  );
  const file = path.join(logs, "build-decision-1-1.md");
  const item = (q: number, title: string, rec: "Accept" | "Fix now") => [
    `**Q${q} — ${title}:** HIGH: should this finding be left as it is? Accept it?`,
    "A) Accept — the item is recorded as accepted and the build moves on",
    "B) Fix now — one more fix round runs before the build moves on",
    `Recommended: ${rec === "Accept" ? "A) Accept" : "B) Fix now"} — step 1: probe`,
    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
    "",
  ];
  fs.writeFileSync(
    file,
    [
      "Question: CHALLENGE",
      "From: challenge",
      "Pause step: 11",
      "Plan: docs/plans/202612/9-x-plan.md",
      "",
      ...titles.flatMap((t, i) => item(i + 1, t, recs[i]!)),
    ].join("\n"),
  );
  return { root, logs, file, bkit, startCode: start.code };
}

const verbs = (s: ReturnType<typeof scratch>) => {
  const counts = s.bkit("decisions", "counts", `--decision=${s.file}`);
  const check = s.bkit("decisions", "check", `--file=${s.file}`);
  const apply = s.bkit("decisions", "apply", "--by=headless", "--point=build.challenge", `--file=${s.file}`);
  const route = s.bkit("decisions", "route", `--file=${s.file}`);
  const pending = s.bkit("decisions", "pending", "--fid=9-x", "--month=202612");
  const j = (r: { out: string }) => {
    try {
      return JSON.parse(r.out);
    } catch {
      return r.out;
    }
  };
  return {
    counts: counts.code,
    check: { code: check.code, problem: j(check).problem ?? null },
    apply: { code: apply.code, out: j(apply), err: apply.code === 0 ? "" : apply.err.slice(0, 300) },
    route: { code: route.code, route: j(route).route, ticked: j(route).ticked, problem: j(route).problem ?? null },
    pending: {
      code: pending.code,
      items: (j(pending).items ?? j(pending).pending ?? j(pending)) as unknown,
    },
    folded: decisionItems((f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null), s.file).map((i) => ({
      q: i.n,
      title: i.title,
      decision: i.decision,
      assumed: i.assumed,
    })),
  };
};

// Case A: the id after the task number, as the item title rule allows ("its task number, then ...").
const a = scratch(["Task 14 C1-1 [src/a.ts:10]", "Task 15 C1-2 [src/a.ts:10]"]);
log("A start exit", a.startCode);
const va = verbs(a);
log("A verbs", va);

// Case B: the id first, before the task number.
const b = scratch(["C1-1 Task 14 [src/a.ts:10]", "C1-2 Task 15 [src/a.ts:10]"]);
log("B verbs", verbs(b));

// Case C: an overflow item (no task number), id plus location only; the merge wrote no round-1
// task (both plan tasks ticked), as when it refused more than maxChallengeTasks.
const c = scratch(["C1-3 [src/a.ts:10]"], ["Accept"], false);
log("C verbs", verbs(c));

// Case A0: today's title shape (no id), both accepted: the baseline the id titles must match.
const a0 = scratch(["Task 14 [src/a.ts:10]", "Task 15 [src/a.ts:10]"], ["Accept", "Accept"]);
log("A0 verbs (today's titles, all Accept)", verbs(a0));
fs.rmSync(a0.root, { recursive: true, force: true });

// Cases A2 / B2: both items accepted, so the route reads only the task names.
const a2 = scratch(["Task 14 C1-1 [src/a.ts:10]", "Task 15 C1-2 [src/a.ts:10]"], ["Accept", "Accept"]);
log("A2 verbs (id after task number, all Accept)", verbs(a2));
const b2 = scratch(["C1-1 Task 14 [src/a.ts:10]", "C1-2 Task 15 [src/a.ts:10]"], ["Accept", "Accept"]);
log("B2 verbs (id before task number, all Accept)", verbs(b2));

// Case A3: ship's owner confirmation of the assumed Accept on an id-bearing title.
const a3 = scratch(["Task 14 C1-1 [src/a.ts:10]"], ["Accept"]);
verbs(a3);
fs.writeFileSync(path.join(a3.root, "reason.txt"), "fine as it is");
const confirm = a3.bkit(
  "decisions",
  "apply",
  "--by=owner",
  "--confirm",
  "--q=1",
  `--file=${a3.file}`,
  `--reason-file=${path.join(a3.root, "reason.txt")}`,
);
log("A3 owner confirm", { code: confirm.code, out: confirm.out.slice(0, 300), err: confirm.err.slice(0, 300) });
log(
  "A3 pending after confirm",
  a3.bkit("decisions", "pending", "--fid=9-x", "--month=202612").out.slice(0, 300),
);

// Readers over Case A after the headless apply (Q1 Accept (assumed), Q2 Fix now).
const read = (f: string) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null);
const findings: Finding[] = [
  { severity: "HIGH", location: "src/a.ts:10", title: "Token is logged", fixable: true, doneWhen: "x", tests: [] },
  { severity: "HIGH", location: "src/a.ts:10", title: "Retry has no cap", fixable: true, doneWhen: "x", tests: [] },
];
const ids = new Map([
  ["C1-1", findings[0]!],
  ["C1-2", findings[1]!],
]);
const locs = acceptedLocations(a.logs, a.root);
const today = mergeFindings([findings], locs);
log("today acceptedLocations", [...locs]);
log("today merge kept", { kept: today.findings.map((f) => f.title), dropped: today.dropped });
const acceptedIds = decisionItems(read, a.file)
  .filter((i) => /^Accept\b/.test(i.decision ?? ""))
  .flatMap((i) => [...i.title.matchAll(/\b([CPD]\d+-\d+)\b/g)].map((m) => m[1]!));
const acceptedKeys = new Set(
  acceptedIds.map((id) => ids.get(id)!).map((f) => findingKey(f.location, f.severity, f.title)),
);
log("id-keyed accepted ids", acceptedIds);
const keyed = [findings].flat().filter((f) => !acceptedKeys.has(findingKey(f.location, f.severity, f.title)));
log("id-keyed merge kept", keyed.map((f) => f.title));
const trendCount = (accepted: (f: Finding) => boolean) =>
  findings.filter((f) => f.severity !== "LOW" && !accepted(f)).length;
log("trend in-goal count, location-keyed (today)", trendCount((f) => locs.has(f.location)));
log("trend in-goal count, id-keyed", trendCount((f) => acceptedKeys.has(findingKey(f.location, f.severity, f.title))));
const planText = read(path.join(a.root, "docs/plans/202612/9-x-plan.md"))!;
const tasks = parsePlanBlocks(planText).tasks.map((t) => ({ ...t, path: "docs/plans/202612/9-x-plan.md" }));
const row = {
  type: "step-done",
  step: "build-challenge",
  round: 1,
  verdict: "CONCERNS",
  artifacts: ["docs/plans/202612/logs/9-x/build-challenge-2.md"],
  challengeFindings: findings.map((f) => ({ severity: f.severity, location: f.location, title: f.title, goal: "in" })),
};
const summary = challengeResolution(
  {
    rows: [row],
    read: (p: string) => read(path.resolve(a.root, p)),
    decisionFiles: [a.file],
    deferrals: [],
    fid: "9-x",
    root: a.root,
  } as never,
  row,
  0,
  tasks as never,
);
log("today summary challengeResolution", summary);

for (const s of [a, b, c, a2, b2, a3]) fs.rmSync(s.root, { recursive: true, force: true });
