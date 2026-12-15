diff --git a/.bkit/cli.md b/.bkit/cli.md
index f89a834fe..7a208f8a3 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -292,6 +292,16 @@ Repo facts for Step 1: owner/repo, current branch, and how far it trails dev.
 | `info` | by hand | `--fetch` `--allow-detached` | owner/repo (gh, else the origin remote), the current branch, and commits behind origin/dev. |
 | `preflight` | by hand | `--owner-repo` | Advisory: whether gh can read the repo's Actions permissions (dispatch may 403 without them). |
 
+### `review`
+
+Inspect open review findings, build round-2 scope, and record engine-validated finding-check rows.
+
+<!-- prettier-ignore -->
+| Verb | Use | Flags | What it does |
+| --- | --- | --- | --- |
+| `open` | workflow | **`--step`** **`--file`** `--plan` `--artifact` `--round` `--workflow` `--log` `--fid` `--attempt` `--reset-log` | Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact. |
+| `check` | workflow | **`--file`** **`--step`** **`--round`** **`--attempt`** **`--id`** **`--key`** **`--result`** **`--basis`** **`--why`** `--run` `--evidence-file` `--workflow` | Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement. |
+
 ### `roadmap`
 
 Re-render docs/roadmap.md's generated region from .bkit/issues.jsonl (fail-open).
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index f5ddd104b..bd28198fd 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -292,6 +292,16 @@ Repo facts for Step 1: owner/repo, current branch, and how far it trails dev.
 | `info` | by hand | `--fetch` `--allow-detached` | owner/repo (gh, else the origin remote), the current branch, and commits behind origin/dev. |
 | `preflight` | by hand | `--owner-repo` | Advisory: whether gh can read the repo's Actions permissions (dispatch may 403 without them). |
 
+### `review`
+
+Inspect open review findings, build round-2 scope, and record engine-validated finding-check rows.
+
+<!-- prettier-ignore -->
+| Verb | Use | Flags | What it does |
+| --- | --- | --- | --- |
+| `open` | workflow | **`--step`** **`--file`** `--plan` `--artifact` `--round` `--workflow` `--log` `--fid` `--attempt` `--reset-log` | Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact. |
+| `check` | workflow | **`--file`** **`--step`** **`--round`** **`--attempt`** **`--id`** **`--key`** **`--result`** **`--basis`** **`--why`** `--run` `--evidence-file` `--workflow` | Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement. |
+
 ### `roadmap`
 
 Re-render docs/roadmap.md's generated region from .bkit/issues.jsonl (fail-open).
diff --git a/.bkit/core/engine/commands/conventions.test.ts b/.bkit/core/engine/commands/conventions.test.ts
index ad48167ef..3a4f5fec5 100644
--- a/.bkit/core/engine/commands/conventions.test.ts
+++ b/.bkit/core/engine/commands/conventions.test.ts
@@ -154,6 +154,8 @@ function commandSources(): string[] {
  * commands next to them. Each still needs its test file.
  */
 const HELPER_SOURCES = new Set([
+  // The shared findings record, parser, status derivation, matching, stale check, budget, and verdict floor.
+  path.join("commands", "workflow", "review-findings.ts"),
   // The measured blocks of a run's outcome row, shared by `workflows close` and `runs dispatch`.
   path.join("commands", "workflow", "run-facts.ts"),
   // The engine's tracker client, shared by every verb that reads or writes the issue.
diff --git a/.bkit/core/engine/commands/registry.ts b/.bkit/core/engine/commands/registry.ts
index b75b3fa16..5688ef61e 100644
--- a/.bkit/core/engine/commands/registry.ts
+++ b/.bkit/core/engine/commands/registry.ts
@@ -23,6 +23,7 @@ import { locksCommand } from "./workflow/locks.js";
 import { plansCommand } from "./workflow/plans.js";
 import { prsCommand } from "./workflow/prs.js";
 import { repoCommand } from "./workflow/repo.js";
+import { reviewCommand } from "./workflow/review.js";
 import { roadmapCommand } from "./workflow/roadmap.js";
 import { runsCommand } from "./workflow/runs.js";
 import { runtimeCommand } from "./workflow/runtime.js";
@@ -44,6 +45,7 @@ export const COMMANDS: CommandSpec[] = [
   fidsCommand,
   testsCommand,
   challengeCommand,
+  reviewCommand,
   decisionsCommand,
   locksCommand,
   workflowsCommand,
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 3b523ed0c..3497c0d70 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -1347,6 +1347,8 @@ describe("challenge finding goal mark", () => {
     title: "Null deref",
     doneWhen: "guarded",
     tests: [],
+    confidence: "likely",
+    confidenceMarked: false,
     ...over,
   });
 
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 85e6bba8c..8a43c7069 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -34,11 +34,8 @@ import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
 import {
   challengeGroupTitle,
   derivedTestMatrix,
-  nextFence,
   parsePlanBlocks,
-  type PlanTaskBlock,
   spansOf,
-  TASK_HEAD,
   testTier,
 } from "./plan-blocks.js";
 import { readBkitConfig, type TaskCaps } from "../../shared/settings.js";
@@ -48,6 +45,40 @@ import { readStatusEvents } from "./status.js";
 import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
 import { ledgerRows } from "./workflows.js";
 
+import {
+  EXIT_OLD_FORMAT,
+  SEVERITY_ORDER,
+  fencedLines,
+  findingGoal,
+  findingKey,
+  mergeFindings,
+  metaFields,
+  normalizeLocation,
+  normalizedTitle,
+  parseFindings,
+  reportSection,
+  snapshotFindings,
+  type Finding,
+  type GoalMark,
+  type Severity,
+  type SnapshotFinding,
+} from "./review-findings.js";
+export {
+  EXIT_OLD_FORMAT,
+  fencedLines,
+  findingGoal,
+  findingKey,
+  mergeFindings,
+  normalizeLocation,
+  parseFindings,
+  reportSection,
+  snapshotFindings,
+  type Finding,
+  type GoalMark,
+  type Severity,
+  type SnapshotFinding,
+};
+
 /**
  * The most tasks one merge writes: four full groups. More fresh findings than this write
  * nothing and route to the Decision Pause, where the owner picks what to fix.
@@ -56,8 +87,6 @@ export const maxChallengeTasks = (caps: TaskCaps) => 4 * caps.maxPerGroup;
 
 /** Exit code: a `--report` file does not exist. */
 export const EXIT_NO_REPORT = 21;
-/** Exit code: a report is not in task-block form. */
-export const EXIT_OLD_FORMAT = 22;
 /** Exit code: the merged plan fails the plan check; nothing was written. */
 export const EXIT_PLAN_CHECK = 23;
 
@@ -87,199 +116,8 @@ export function challengeGate(
       };
 }
 
-export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
-const SEVERITY_ORDER: readonly Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
 const rank = (s: Severity) => SEVERITY_ORDER.indexOf(s);
 
-/** A finding's `**Goal:**` mark: inside the plan's goal, outside it, or a security finding whose attacker the plan does not name. */
-export type GoalMark = "in" | "out" | "unnamed-attacker";
-const GOAL_MARKS: readonly string[] = ["in", "out", "unnamed-attacker"];
-
-export interface Finding {
-  severity: Severity;
-  /** The reviewer's goal mark; absent when not given. */
-  goal?: GoalMark;
-  /** `mechanical` | `architectural`, as the reviewer wrote it; absent when not given. */
-  cls?: string;
-  fixable: boolean;
-  /** Repo-relative path and first line number: `src/a.ts:10`. */
-  location: string;
-  title: string;
-  doneWhen: string;
-  /** The TEST FIRST entries as written, one per planned test. */
-  tests: string[];
-}
-
-/** A finding block's line `**Severity:** … · **Class:** … · **Fixable:** … · **Location:** …`. */
-const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal):\*\*/g;
-
-/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line: the first line after the TASK title line that carries a field. */
-function metaFields(text: string): Map<string, string> {
-  const values = new Map<string, string>();
-  const lines = text.split("\n");
-  const title = lines.findIndex((line) => TASK_HEAD.test(line));
-  for (const line of lines.slice(title + 1)) {
-    const hits = [...line.matchAll(META)];
-    if (hits.length === 0) continue;
-    hits.forEach((h, i) => {
-      const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
-      values.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
-    });
-    break;
-  }
-  return values;
-}
-
-/** A task block's TEST FIRST entries, each the sub-bullet's text as written. */
-function testEntries(block: PlanTaskBlock): string[] {
-  const lines = block.text.split("\n");
-  const at = (line: number) =>
-    lines[line - block.line]!.trim()
-      .replace(/^- /, "")
-      .replace(/^\*\*TEST FIRST:\*\*\s*/, "");
-  const tf = block.testFirst;
-  if (tf === undefined) return [];
-  return [...tf.tests.map((t) => t.line), ...tf.malformed].sort((a, b) => a - b).map(at);
-}
-
-/** `path:line` from a location value, the path repo-relative and normalised; null when none. */
-export function normalizeLocation(raw: string, cwd: string): string | null {
-  const m = /`?([^`\s]+?):(\d+)/.exec(raw);
-  if (!m) return null;
-  let p = m[1]!.replace(/\\/g, "/");
-  if (path.isAbsolute(p)) p = path.relative(cwd, p).split(path.sep).join("/");
-  p = path.posix.normalize(p).replace(/^\.\//, "");
-  return `${p}:${Number(m[2])}`;
-}
-
-/** The header line `{name}: value` above `<!-- verdict:end -->`, or undefined. */
-const headerValue = (text: string, name: string) =>
-  new RegExp(`^${name}:\\s*(\\S+)`, "m").exec(text.split("<!-- verdict:end -->")[0]!)?.[1];
-
-/** For each line, whether it sits inside a code fence (the fence lines themselves count as inside). */
-export function fencedLines(lines: string[]): boolean[] {
-  let open: string | null = null;
-  return lines.map((line) => {
-    const next = nextFence(line, open);
-    const fenced = open !== null || next !== null;
-    open = next;
-    return fenced;
-  });
-}
-
-/** The section of a report under `heading` (`## Name`) and its first line's number (1-based); "" when none. A fenced `## ` line neither starts nor ends a section. */
-export function reportSection(text: string, heading: string): { body: string; line: number } {
-  const lines = text.split("\n");
-  const fenced = fencedLines(lines);
-  const start = lines.findIndex(
-    (l, i) => !fenced[i] && (l === heading || l.startsWith(`${heading} `)),
-  );
-  if (start < 0) return { body: "", line: 0 };
-  const end = lines.findIndex((l, i) => i > start && !fenced[i] && /^## /.test(l));
-  return { body: lines.slice(start + 1, end < 0 ? undefined : end).join("\n"), line: start + 2 };
-}
-
-/** The group wrapper a Findings Log gets when the reviewer wrote task blocks only. */
-const WRAP = ["<!-- bkit:group 1 start -->", "### TASK GROUP 1: Findings"];
-
-/**
- * One report's findings: each task block under `## Findings Log` (read through
- * `parsePlanBlocks`; a log with no group marker is read as one group) with its
- * `Severity`, `Fixable` and `Location` line and its DONE WHEN field. Refused (exit 22):
- * a header naming findings with no task block, a block format error (old `**Task N:**`
- * task lines included), or a block missing one of those fields.
- */
-export function parseFindings(text: string, source: string, cwd: string): Finding[] {
-  const log = reportSection(text, "## Findings Log");
-  const wrapped = !/<!--\s*bkit:group\s/.test(log.body);
-  const body = wrapped ? [...WRAP, log.body, "<!-- bkit:group 1 end -->"].join("\n") : log.body;
-  const blocks = parsePlanBlocks(body);
-  const fileLine = (line: number) => log.line + line - 1 - (wrapped ? WRAP.length : 0);
-  const notBlocks = (why: string) =>
-    new CommandError(
-      EXIT_OLD_FORMAT,
-      `${source}: ${why} — the report is not in task-block form; re-run the challenge`,
-    );
-  const error = blocks.errors[0];
-  if (error !== undefined) throw notBlocks(`line ${fileLine(error.line)}: ${error.message}`);
-  const verdict = headerValue(text, "Verdict");
-  const failures = Number(headerValue(text, "Failures") ?? 0);
-  if (blocks.tasks.length === 0 && (verdict !== "PASS" || failures > 0))
-    throw notBlocks(`verdict ${verdict ?? "missing"} but no task block under ## Findings Log`);
-  return blocks.tasks.map((block) => {
-    const values = metaFields(block.text);
-    const refuse = (why: string) =>
-      new CommandError(EXIT_OLD_FORMAT, `${source}: finding TASK ${block.task} ${why}`);
-    const severity = values.get("Severity")?.split(/\s/)[0];
-    if (!SEVERITY_ORDER.includes(severity as Severity))
-      throw refuse("has no **Severity:** CRITICAL|HIGH|MEDIUM|LOW");
-    const fixable = values.get("Fixable")?.split(/\s/)[0];
-    if (fixable !== "true" && fixable !== "false") throw refuse("has no **Fixable:** true|false");
-    const location = normalizeLocation(values.get("Location") ?? "", cwd);
-    if (location === null) throw refuse("has no **Location:** path:line");
-    const doneWhen = block.doneWhen ?? "";
-    if (doneWhen === "") throw refuse("has no **DONE WHEN:**");
-    const cls = values.get("Class")?.split(/\s/)[0];
-    const goal = values.get("Goal")?.split(/\s/)[0];
-    if (goal !== undefined && !GOAL_MARKS.includes(goal))
-      throw refuse("has a **Goal:** other than in|out|unnamed-attacker");
-    return {
-      severity: severity as Severity,
-      ...(goal ? { goal: goal as GoalMark } : {}),
-      ...(cls ? { cls } : {}),
-      fixable: fixable === "true",
-      location,
-      title: block.title || `Challenge finding at ${location}`,
-      doneWhen,
-      tests: testEntries(block),
-    };
-  });
-}
-
-/**
- * Whether a finding is built (`in`) or deferred (`out`). `CRITICAL` and `HIGH` always
- * count as in goal; an unnamed-attacker finding below `HIGH` and an `out` finding are out;
- * an unmarked finding is in.
- */
-export function findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out" {
-  if (f.severity === "CRITICAL" || f.severity === "HIGH") return "in";
-  return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
-}
-
-/** How strongly a mark keeps a repeated finding in goal. */
-const goalStrength = (goal: GoalMark | undefined): number =>
-  goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
-
-/**
- * The reports' findings as one list, deduped by location, severity and normalized title.
- * A repeat keeps the first payload and is not fixable when either says so. Findings at an accepted
- * location are dropped and counted.
- */
-export function mergeFindings(
-  reports: Finding[][],
-  accepted: ReadonlySet<string>,
-): { findings: Finding[]; dropped: number } {
-  const byFinding = new Map<string, Finding>();
-  for (const f of reports.flat()) {
-    const key = findingKey(f.location, f.severity, f.title);
-    const prior = byFinding.get(key);
-    if (prior === undefined) {
-      byFinding.set(key, f);
-      continue;
-    }
-    const kept = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
-    const { goal: _drop, ...rest } = prior;
-    byFinding.set(key, {
-      ...rest,
-      ...(kept.goal ? { goal: kept.goal } : {}),
-      fixable: prior.fixable && f.fixable,
-    });
-  }
-  const all = [...byFinding.values()];
-  const findings = all.filter((f) => !accepted.has(f.location));
-  return { findings, dropped: all.length - findings.length };
-}
-
 /**
  * Locations named in a `Decision: Accept` item of any `build-decision-*.md` in `logDir`, the
  * decision read by `parseDecisionItems` (so `Decision: A) Accept …` counts). An
@@ -469,43 +307,6 @@ function planProblems(text: string, written: Written, added: number[], caps: Tas
   return problems;
 }
 
-/** One `challengeFindings` entry of a `build-challenge` `step-done` row. */
-export interface SnapshotFinding {
-  severity: Severity;
-  location: string;
-  title: string;
-  goal: "in" | "out";
-}
-
-/**
- * The entries of a `challengeFindings` snapshot, or `undefined` when it is not an array of
- * `{severity, location, title}` entries. An entry with no `goal` resolves as `findingGoal`
- * does for its severity.
- */
-export function snapshotFindings(value: unknown): SnapshotFinding[] | undefined {
-  if (!Array.isArray(value)) return undefined;
-  const out: SnapshotFinding[] = [];
-  for (const f of value as unknown[]) {
-    if (f === null || typeof f !== "object") return undefined;
-    const e = f as Record<string, unknown>;
-    if (
-      !SEVERITY_ORDER.includes(e.severity as Severity) ||
-      typeof e.location !== "string" ||
-      typeof e.title !== "string" ||
-      (e.goal !== undefined && e.goal !== "in" && e.goal !== "out")
-    )
-      return undefined;
-    const severity = e.severity as Severity;
-    out.push({
-      severity,
-      location: e.location,
-      title: e.title,
-      goal: e.goal ?? findingGoal({ severity }),
-    });
-  }
-  return out;
-}
-
 /** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
 const inGoalCount = (
   findings: Array<{ severity: Severity; location: string; goal: "in" | "out" }>,
@@ -564,8 +365,6 @@ function roundTrend(
   };
 }
 
-const normalizedTitle = (title: string): string => title.trim().replace(/\s+/g, " ");
-
 const deferralLocationKey = (
   fid: string,
   location: string,
@@ -635,10 +434,6 @@ interface MergedTask {
   end: number;
 }
 
-/** The key a finding and an earlier merged task share: location, severity and normalized title. */
-export const findingKey = (location: string, severity: string, title: string) =>
-  `${location}|${severity}|${normalizedTitle(title)}`;
-
 /** Tasks the merge appended earlier, by `findingKey`, in plan order. */
 function mergedTasks(plan: string, cwd: string): Map<string, MergedTask[]> {
   const out = new Map<string, MergedTask[]>();
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index c64d1893a..f00e5fa40 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -927,7 +927,7 @@ const joinLines = (lines: Buffer[]): Buffer =>
   lines.length === 0 ? Buffer.alloc(0) : Buffer.concat([...lines.flatMap((l) => [l, lineOf("")])]);
 
 /** {@link writeDiffArtifact}; the artifact, or the error text when the write fails. */
-function tryWriteDiffArtifact(
+export function tryWriteDiffArtifact(
   ...args: Parameters<typeof writeDiffArtifact>
 ): { ok: true; result: DiffArtifact } | { ok: false; error: string } {
   try {
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
new file mode 100644
index 000000000..4e8718998
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -0,0 +1,1023 @@
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it } from "vitest";
+
+import type { StatusRow } from "../../ledgers/status";
+import { CommandError } from "../lib";
+import { parsePlanBlocks } from "./plan-blocks";
+import {
+  assignFindingIds,
+  checkStaleEvidence,
+  deriveFindingStatuses,
+  EXIT_OLD_FORMAT,
+  findingKey,
+  matchRoundFindings,
+  mergeFindings,
+  orderReportPaths,
+  parseFindings,
+  reviewVerdict,
+  snapshotFindings,
+  type FindingCheckRow,
+  type SnapshotFinding,
+} from "./review-findings";
+
+const dirs: string[] = [];
+afterEach(() => {
+  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+});
+
+function makeTempDir(prefix: string): string {
+  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+  dirs.push(dir);
+  return dir;
+}
+
+function initGitRepo(): { dir: string; env: NodeJS.ProcessEnv; initialSha: string } {
+  const dir = makeTempDir("bkit-review-findings-git-");
+  const env: NodeJS.ProcessEnv = {
+    ...process.env,
+    GIT_AUTHOR_NAME: "test",
+    GIT_AUTHOR_EMAIL: "test@example.com",
+    GIT_COMMITTER_NAME: "test",
+    GIT_COMMITTER_EMAIL: "test@example.com",
+  };
+  const runGit = (...args: string[]) => {
+    const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
+    if (res.status !== 0) {
+      throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
+    }
+    return res.stdout.trim();
+  };
+  runGit("init", "-q", "-b", "main");
+  runGit("config", "commit.gpgsign", "false");
+  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
+  fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 1;\n");
+  fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 2;\n");
+  runGit("add", "src/a.ts", "src/b.ts");
+  runGit("commit", "-q", "-m", "init");
+  const initialSha = runGit("rev-parse", "HEAD");
+  return { dir, env, initialSha };
+}
+
+function challengeReport(blocks: string[], verdict = "CONCERNS", failures = blocks.length): string {
+  return [
+    `Verdict: ${verdict}`,
+    `Failures: ${failures}`,
+    "",
+    "<!-- verdict:end -->",
+    "",
+    "# Build Challenge",
+    "",
+    "## Findings Log",
+    "",
+    ...blocks,
+    "",
+  ].join("\n");
+}
+
+function findingBlock(opts: {
+  task: number;
+  title: string;
+  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
+  location: string;
+  fixable?: boolean;
+  goal?: "in" | "out" | "unnamed-attacker";
+  confidence?: string;
+  evidence?: string;
+  prior?: string;
+  firstLineSuffix?: string;
+}): string {
+  const metaParts = [
+    `**Severity:** ${opts.severity}`,
+    `**Fixable:** ${opts.fixable ?? true}`,
+    `**Location:** \`${opts.location}\``,
+  ];
+  if (opts.goal !== undefined) metaParts.push(`**Goal:** ${opts.goal}`);
+  if (opts.confidence !== undefined) metaParts.push(`**Confidence:** ${opts.confidence}`);
+  const lines = [
+    `<!-- bkit:task ${opts.task} start -->`,
+    `- [ ] **TASK ${opts.task}:** ${opts.title}${opts.firstLineSuffix ? ` ${opts.firstLineSuffix}` : ""}`,
+    `  ${metaParts.join(" · ")}`,
+  ];
+  if (opts.evidence !== undefined) lines.push(`  - **Evidence:** ${opts.evidence}`);
+  if (opts.prior !== undefined) lines.push(`  - **Prior:** ${opts.prior}`);
+  lines.push(
+    "  - **DONE WHEN:** behaviour is fixed and verified",
+    "  - **TEST FIRST:**",
+    `    - \`src/a.test.ts\` \`checks task ${opts.task}\` fails before fix`,
+    `<!-- bkit:task ${opts.task} end -->`,
+  );
+  return lines.join("\n");
+}
+
+function captureCommandError(fn: () => unknown): CommandError | null {
+  try {
+    fn();
+    return null;
+  } catch (err) {
+    return err instanceof CommandError ? err : null;
+  }
+}
+
+function makeSnapshot(opts: {
+  id: string;
+  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
+  location: string;
+  title: string;
+  confidence: "proven" | "likely" | "possible";
+  goal?: "in" | "out";
+  confidenceMarked?: boolean;
+  prior?: string;
+}): SnapshotFinding {
+  return {
+    id: opts.id,
+    key: findingKey(opts.location, opts.severity, opts.title),
+    severity: opts.severity,
+    location: opts.location,
+    title: opts.title,
+    goal: opts.goal ?? (opts.severity === "CRITICAL" || opts.severity === "HIGH" ? "in" : "in"),
+    confidence: opts.confidence,
+    confidenceMarked: opts.confidenceMarked ?? true,
+    ...(opts.prior !== undefined ? { prior: opts.prior } : {}),
+  };
+}
+
+function makeCheckRow(
+  overrides: Partial<FindingCheckRow> & Pick<FindingCheckRow, "id" | "key" | "result">,
+): FindingCheckRow {
+  return {
+    type: "finding-check",
+    workflow: "build",
+    at: "2026-12-14T10:00:00Z",
+    step: "build-challenge",
+    round: 1,
+    attempt: 1,
+    basis: "ran",
+    why: "reproduced locally",
+    evidence: { run: "pnpm bkit:test:file src/a.test.ts", files: ["src/a.ts"] },
+    sha: "a".repeat(40),
+    ...overrides,
+  };
+}
+
+describe("review-findings Task 1: parsing, merging, ids, and legacy snapshots", () => {
+  it("parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22", () => {
+    const cwd = makeTempDir("bkit-rf-parse-");
+    const valid = challengeReport([
+      findingBlock({
+        task: 1,
+        title: "SQL injection in query builder",
+        severity: "CRITICAL",
+        location: "src/db.ts:42",
+        confidence: "  PROVEN  ",
+        evidence: "`src/db.test.ts` fails on unescaped input",
+        prior: "C1-1",
+      }),
+      findingBlock({
+        task: 2,
+        title: "Missing null guard on token",
+        severity: "HIGH",
+        location: "src/auth.ts:18",
+        confidence: "Proven",
+      }),
+      findingBlock({
+        task: 3,
+        title: "Possible race on cache eviction",
+        severity: "HIGH",
+        location: "src/cache.ts:90",
+        confidence: " PoSsIbLe ",
+      }),
+    ]);
+
+    const parsed = parseFindings(valid, "build-challenge-1.md", cwd);
+    expect(parsed).toHaveLength(3);
+    expect(parsed[0]).toMatchObject({
+      confidence: "proven",
+      confidenceMarked: true,
+      evidence: "`src/db.test.ts` fails on unescaped input",
+      prior: "C1-1",
+    });
+    // `proven` without `**Evidence:**` degrades to `likely`.
+    expect(parsed[1]).toMatchObject({
+      confidence: "likely",
+      confidenceMarked: true,
+    });
+    expect(parsed[2]).toMatchObject({
+      confidence: "possible",
+      confidenceMarked: true,
+    });
+
+    const invalid = challengeReport([
+      findingBlock({
+        task: 1,
+        title: "Bogus confidence word",
+        severity: "HIGH",
+        location: "src/a.ts:10",
+        confidence: "certain",
+      }),
+    ]);
+    const err = captureCommandError(() => parseFindings(invalid, "build-challenge-1.md", cwd));
+    expect(err).not.toBeNull();
+    expect(err?.code).toBe(EXIT_OLD_FORMAT);
+    expect(err?.code).toBe(22);
+  });
+
+  it("reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged", () => {
+    const cwd = makeTempDir("bkit-rf-firstline-");
+    const firstLineOnly = challengeReport([
+      findingBlock({
+        task: 1,
+        title: "Race in session store",
+        severity: "HIGH",
+        location: "src/session.ts:24",
+        firstLineSuffix:
+          "**Confidence:** possible · **Evidence:** `src/session.ts:24` · **Prior:** C1-2",
+      }),
+    ]);
+    const bothLines = challengeReport([
+      findingBlock({
+        task: 1,
+        title: "Race in session store",
+        severity: "HIGH",
+        location: "src/session.ts:24",
+        confidence: "proven",
+        evidence: "`src/session.test.ts` reproduces lock contention",
+        prior: "C1-7",
+        firstLineSuffix:
+          "**Confidence:** possible · **Evidence:** `src/session.ts:24` · **Prior:** C1-2",
+      }),
+    ]);
+
+    const [fromFirst] = parseFindings(firstLineOnly, "build-challenge-1.md", cwd);
+    const [fromBoth] = parseFindings(bothLines, "build-challenge-1.md", cwd);
+
+    expect(fromFirst.title).toBe("Race in session store");
+    expect(fromFirst.confidence).toBe("possible");
+    expect(fromFirst.evidence).toBe("`src/session.ts:24`");
+    expect(fromFirst.prior).toBe("C1-2");
+
+    // Own-line fields win over first-line fields, and title/key match identically.
+    expect(fromBoth.title).toBe("Race in session store");
+    expect(fromBoth.confidence).toBe("proven");
+    expect(fromBoth.evidence).toBe("`src/session.test.ts` reproduces lock contention");
+    expect(fromBoth.prior).toBe("C1-7");
+    expect(findingKey(fromFirst.location, fromFirst.severity, fromFirst.title)).toBe(
+      findingKey(fromBoth.location, fromBoth.severity, fromBoth.title),
+    );
+    expect(findingKey(fromFirst.location, fromFirst.severity, fromFirst.title)).toBe(
+      findingKey("src/session.ts:24", "HIGH", "Race in session store"),
+    );
+  });
+
+  it("counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence", () => {
+    const cwd = makeTempDir("bkit-rf-unmarked-");
+    const allUnmarked = challengeReport([
+      findingBlock({
+        task: 1,
+        title: "Missing input validation",
+        severity: "HIGH",
+        location: "src/api.ts:12",
+      }),
+      findingBlock({
+        task: 2,
+        title: "Unused error branch",
+        severity: "MEDIUM",
+        location: "src/api.ts:30",
+      }),
+    ]);
+    const warnings: string[] = [];
+    const parsedAll = parseFindings(allUnmarked, "build-challenge-1.md", cwd, (msg) =>
+      warnings.push(msg),
+    );
+
+    expect(parsedAll.map((f) => f.confidence)).toEqual(["likely", "likely"]);
+    expect(parsedAll.map((f) => f.confidenceMarked)).toEqual([false, false]);
+    expect(warnings.length).toBeGreaterThan(0);
+
+    const mergedAll = mergeFindings([parsedAll], new Set());
+    expect(mergedAll.unmarkedConfidence).toBe(2);
+
+    const mixed = challengeReport([
+      findingBlock({
+        task: 1,
+        title: "Marked finding",
+        severity: "HIGH",
+        location: "src/api.ts:12",
+        confidence: "likely",
+      }),
+      findingBlock({
+        task: 2,
+        title: "Unmarked finding",
+        severity: "MEDIUM",
+        location: "src/api.ts:30",
+      }),
+    ]);
+    const mixedWarnings: string[] = [];
+    const parsedMixed = parseFindings(mixed, "build-challenge-2.md", cwd, (msg) =>
+      mixedWarnings.push(msg),
+    );
+    expect(mixedWarnings).toHaveLength(0);
+    expect(mergeFindings([parsedMixed], new Set()).unmarkedConfidence).toBe(1);
+  });
+
+  it("keeps stronger confidence on same-key merge and reports matchedBySeverity pairs", () => {
+    const cwd = makeTempDir("bkit-rf-merge-");
+    const r1 = parseFindings(
+      challengeReport([
+        findingBlock({
+          task: 1,
+          title: "Unescaped shell argument",
+          severity: "HIGH",
+          location: "src/exec.ts:15",
+          confidence: "possible",
+        }),
+        findingBlock({
+          task: 2,
+          title: "Token leak in error message",
+          severity: "CRITICAL",
+          location: "src/log.ts:40",
+          confidence: "likely",
+        }),
+      ]),
+      "build-challenge-1.md",
+      cwd,
+    );
+    const r2 = parseFindings(
+      challengeReport([
+        findingBlock({
+          task: 1,
+          title: "Unescaped shell argument",
+          severity: "HIGH",
+          location: "src/exec.ts:15",
+          confidence: "proven",
+          evidence: "`src/exec.test.ts` fails on semicolon",
+        }),
+        findingBlock({
+          task: 2,
+          title: "Token leak in error message",
+          severity: "HIGH",
+          location: "src/log.ts:40",
+          confidence: "possible",
+        }),
+      ]),
+      "build-challenge-2.md",
+      cwd,
+    );
+
+    const merged = mergeFindings([r1, r2], new Set());
+    expect(merged.findings).toHaveLength(3);
+    const sameKey = merged.findings.find((f) => f.location === "src/exec.ts:15");
+    expect(sameKey?.confidence).toBe("proven");
+    expect(sameKey?.evidence).toBe("`src/exec.test.ts` fails on semicolon");
+
+    // Two findings differing only in severity stay two findings and are reported in matchedBySeverity.
+    const sevPair = merged.findings.filter((f) => f.location === "src/log.ts:40");
+    expect(sevPair.map((f) => f.severity)).toEqual(["CRITICAL", "HIGH"]);
+    expect(merged.matchedBySeverity).toHaveLength(1);
+  });
+
+  it("assigns S-round-n ids in deterministic merge order and preserves cited Prior id", () => {
+    const cwd = makeTempDir("bkit-rf-ids-");
+    expect(orderReportPaths(["logs/build-challenge-2.md", "logs/build-challenge-1.md"])).toEqual([
+      "logs/build-challenge-1.md",
+      "logs/build-challenge-2.md",
+    ]);
+
+    const r1 = parseFindings(
+      challengeReport([
+        findingBlock({
+          task: 1,
+          title: "First finding",
+          severity: "HIGH",
+          location: "src/a.ts:10",
+          confidence: "likely",
+        }),
+      ]),
+      "build-challenge-1.md",
+      cwd,
+    );
+    const r2 = parseFindings(
+      challengeReport([
+        findingBlock({
+          task: 1,
+          title: "Second finding",
+          severity: "MEDIUM",
+          location: "src/b.ts:20",
+          confidence: "likely",
+          prior: "C1-4",
+        }),
+        findingBlock({
+          task: 2,
+          title: "Unknown prior finding",
+          severity: "MEDIUM",
+          location: "src/c.ts:30",
+          confidence: "likely",
+          prior: "C1-99",
+        }),
+      ]),
+      "build-challenge-2.md",
+      cwd,
+    );
+
+    const merged = mergeFindings([r1, r2], new Set());
+    const assigned = assignFindingIds(merged.findings, {
+      prefix: "C",
+      round: 2,
+      priorIds: new Set(["C1-4"]),
+    });
+
+    expect(assigned.findings.map((f) => f.id)).toEqual(["C2-1", "C1-4", "C2-3"]);
+    expect(assigned.unknownPrior).toBe(1);
+  });
+
+  it("reads legacy snapshot entries without id or confidence as likely with position id", () => {
+    const legacy = [
+      {
+        severity: "HIGH",
+        location: "src/legacy.ts:12",
+        title: "Legacy finding",
+        extraUnknownField: "ignored",
+      },
+      {
+        severity: "MEDIUM",
+        location: "src/legacy.ts:34",
+        title: "Second legacy finding",
+        goal: "out",
+      },
+    ];
+
+    const parsed = snapshotFindings(legacy, { prefix: "C", round: 1 });
+    expect(parsed).toHaveLength(2);
+    expect(parsed?.[0]).toMatchObject({
+      id: "C1-1",
+      key: findingKey("src/legacy.ts:12", "HIGH", "Legacy finding"),
+      severity: "HIGH",
+      location: "src/legacy.ts:12",
+      title: "Legacy finding",
+      goal: "in",
+      confidence: "likely",
+      confidenceMarked: false,
+    });
+    expect(parsed?.[1]).toMatchObject({
+      id: "C1-2",
+      key: findingKey("src/legacy.ts:34", "MEDIUM", "Second legacy finding"),
+      goal: "out",
+      confidence: "likely",
+      confidenceMarked: false,
+    });
+    expect(Object.keys(parsed![0])).not.toContain("extraUnknownField");
+  });
+});
+
+describe("review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor", () => {
+  it("derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open", () => {
+    const findings: SnapshotFinding[] = [
+      makeSnapshot({
+        id: "C1-1",
+        severity: "CRITICAL",
+        location: "src/a.ts:10",
+        title: "Critical suspicion",
+        confidence: "possible",
+        goal: "out",
+      }),
+      makeSnapshot({
+        id: "C1-2",
+        severity: "HIGH",
+        location: "src/a.ts:20",
+        title: "High suspicion",
+        confidence: "possible",
+        goal: "in",
+      }),
+      makeSnapshot({
+        id: "C1-3",
+        severity: "HIGH",
+        location: "src/a.ts:30",
+        title: "High likely",
+        confidence: "likely",
+      }),
+      makeSnapshot({
+        id: "C1-4",
+        severity: "MEDIUM",
+        location: "src/a.ts:40",
+        title: "Medium suspicion",
+        confidence: "possible",
+      }),
+      makeSnapshot({
+        id: "C1-5",
+        severity: "LOW",
+        location: "src/a.ts:50",
+        title: "Low suspicion",
+        confidence: "possible",
+      }),
+    ];
+
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+    ];
+    const derived = deriveFindingStatuses({
+      findings,
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+    });
+
+    expect(derived.findings.map((f) => [f.id, f.status])).toEqual([
+      ["C1-1", "needs-validation"],
+      ["C1-2", "needs-validation"],
+      ["C1-3", "open"],
+      ["C1-4", "open"],
+      ["C1-5", "open"],
+    ]);
+  });
+
+  it("binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering", () => {
+    const f1 = makeSnapshot({
+      id: "C1-1",
+      severity: "CRITICAL",
+      location: "src/a.ts:10",
+      title: "Shared flaw",
+      confidence: "possible",
+    });
+    const f2 = makeSnapshot({
+      id: "C1-2",
+      severity: "HIGH",
+      location: "src/a.ts:10",
+      title: "Shared flaw",
+      confidence: "possible",
+    });
+    const f3 = makeSnapshot({
+      id: "C1-3",
+      severity: "HIGH",
+      location: "src/b.ts:20",
+      title: "Renumbered finding",
+      confidence: "possible",
+    });
+    const f4 = makeSnapshot({
+      id: "C1-4",
+      severity: "HIGH",
+      location: "src/c.ts:30",
+      title: "Key changed finding",
+      confidence: "possible",
+    });
+
+    const dupCheck = makeCheckRow({
+      id: "C1-1",
+      key: f1.key,
+      result: "rejected",
+      basis: "read",
+      why: "guard already handles null",
+    });
+    const rows: StatusRow[] = [
+      // Prior run: must not bleed into active run.
+      { type: "workflow-started", workflow: "build", at: "2026-12-13T09:00:00Z" },
+      makeCheckRow({ id: "C1-4", key: f4.key, result: "confirmed", at: "2026-12-13T09:05:00Z" }),
+      // Active run:
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      // Duplicate union-merged check rows for C1-1: should deduplicate and count once against budget.
+      dupCheck,
+      { ...dupCheck },
+      // Renumbered finding: old id C1-9, same key as f3 -> keeps check by key.
+      makeCheckRow({ id: "C1-9", key: f3.key, result: "confirmed", at: "2026-12-14T10:02:00Z" }),
+      // Mismatched key for C1-4 -> ignored and logged.
+      makeCheckRow({
+        id: "C1-4",
+        key: findingKey("src/c.ts:30", "HIGH", "Different title"),
+        result: "rejected",
+        at: "2026-12-14T10:03:00Z",
+      }),
+    ];
+
+    const warnings: string[] = [];
+    const derived = deriveFindingStatuses({
+      findings: [f1, f2, f3, f4],
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+      warn: (m) => warnings.push(m),
+    });
+
+    expect(derived.findings.map((f) => [f.id, f.status])).toEqual([
+      ["C1-1", "rejected"],
+      // Severity pair C1-2 settled by C1-1's check.
+      ["C1-2", "rejected"],
+      // Renumbered finding kept its check via key.
+      ["C1-3", "confirmed"],
+      // Prior-run check ignored and mismatched-key check ignored -> still needs-validation.
+      ["C1-4", "needs-validation"],
+    ]);
+    expect(derived.checksUsed).toBe(2);
+    const warningText = warnings.join("\n");
+    expect(warningText).toContain("[bkit-review]");
+    expect(warningText).toContain("C1-4");
+  });
+
+  it("confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red", () => {
+    const fRed = makeSnapshot({
+      id: "C1-1",
+      severity: "HIGH",
+      location: "src/a.ts:10",
+      title: "Null dereference on empty payload",
+      confidence: "possible",
+    });
+    const fNotLoaded = makeSnapshot({
+      id: "C1-2",
+      severity: "HIGH",
+      location: "src/b.ts:20",
+      title: "Missing module export",
+      confidence: "possible",
+    });
+    const fPassedAccepted = makeSnapshot({
+      id: "C1-3",
+      severity: "HIGH",
+      location: "src/c.ts:30",
+      title: "Still unsettled after passed-accepted",
+      confidence: "possible",
+    });
+
+    const planText = [
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Challenge Fixes (Round 1)",
+      findingBlock({
+        task: 10,
+        title: fRed.title,
+        severity: "HIGH",
+        location: fRed.location,
+      }),
+      findingBlock({
+        task: 11,
+        title: fNotLoaded.title,
+        severity: "HIGH",
+        location: fNotLoaded.location,
+      }),
+      findingBlock({
+        task: 12,
+        title: fPassedAccepted.title,
+        severity: "HIGH",
+        location: fPassedAccepted.location,
+      }),
+      "<!-- bkit:group 2 end -->",
+    ].join("\n");
+    const planTasks = parsePlanBlocks(planText).tasks;
+
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      makeCheckRow({ id: "C1-1", key: fRed.key, result: "unsettled" }),
+      makeCheckRow({ id: "C1-2", key: fNotLoaded.key, result: "unsettled" }),
+      makeCheckRow({ id: "C1-3", key: fPassedAccepted.key, result: "unsettled" }),
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 2,
+        at: "2026-12-14T10:10:00Z",
+        tests: [
+          {
+            task: 10,
+            test: "src/a.test.ts",
+            testName: "checks task 10",
+            state: "red",
+            blob: "abc",
+          },
+          {
+            task: 11,
+            test: "src/b.test.ts",
+            testName: "checks task 11",
+            state: "red-not-loaded",
+            blob: "def",
+          },
+          {
+            task: 12,
+            test: "src/c.test.ts",
+            testName: "checks task 12",
+            state: "passed-accepted",
+            blob: "ghi",
+          },
+        ],
+      },
+    ];
+
+    const derived = deriveFindingStatuses({
+      findings: [fRed, fNotLoaded, fPassedAccepted],
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+      planTasks,
+    });
+
+    expect(derived.findings[0]).toMatchObject({
+      id: "C1-1",
+      status: "confirmed",
+      statusBasis: "red-test",
+    });
+    expect(derived.findings[1]).toMatchObject({
+      id: "C1-2",
+      status: "confirmed",
+      statusBasis: "red-test",
+    });
+    // passed-accepted or updated never confirms an unsettled finding.
+    expect(derived.findings[2]?.status).not.toBe("confirmed");
+    expect(derived.findings[2]?.unsettled).toBe(true);
+  });
+
+  it("derives round-2 match with cited and key as cameBack and text-only matches as matchedByText", () => {
+    const prior: SnapshotFinding[] = [
+      makeSnapshot({
+        id: "C1-1",
+        severity: "HIGH",
+        location: "src/a.ts:10",
+        title: "Missing timeout guard",
+        confidence: "likely",
+      }),
+      makeSnapshot({
+        id: "C1-2",
+        severity: "MEDIUM",
+        location: "src/b.ts:20",
+        title: "Unbounded retry loop",
+        confidence: "likely",
+      }),
+      makeSnapshot({
+        id: "C1-3",
+        severity: "HIGH",
+        location: "src/c.ts:30",
+        title: "Stale cache entry",
+        confidence: "likely",
+      }),
+    ];
+
+    const current: SnapshotFinding[] = [
+      // Cited via Prior id (even though line shifted).
+      makeSnapshot({
+        id: "C1-1",
+        severity: "HIGH",
+        location: "src/a.ts:15",
+        title: "Missing timeout guard",
+        confidence: "likely",
+        prior: "C1-1",
+      }),
+      // Exact key match (no Prior).
+      makeSnapshot({
+        id: "C2-2",
+        severity: "MEDIUM",
+        location: "src/b.ts:20",
+        title: "Unbounded retry loop",
+        confidence: "likely",
+      }),
+      // Text-only match: same file and normalised title, shifted line and changed severity.
+      makeSnapshot({
+        id: "C2-3",
+        severity: "MEDIUM",
+        location: "src/c.ts:44",
+        title: "Stale   cache entry",
+        confidence: "likely",
+      }),
+      // Brand new finding.
+      makeSnapshot({
+        id: "C2-4",
+        severity: "HIGH",
+        location: "src/d.ts:5",
+        title: "Unhandled rejection",
+        confidence: "likely",
+      }),
+    ];
+
+    const result = matchRoundFindings(current, prior);
+    expect(result.findings.map((f) => [f.id, f.match])).toEqual([
+      ["C1-1", "cited"],
+      ["C2-2", "key"],
+      ["C2-3", "text"],
+      ["C2-4", "new"],
+    ]);
+    expect(result.cameBack).toBe(2);
+    expect(result.matchedByText).toBe(1);
+    expect(result.newCount).toBe(1);
+  });
+
+  it("resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error", () => {
+    const { dir, initialSha } = initGitRepo();
+    // Uncommitted working-tree edit to src/a.ts (not committed).
+    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 999;\n");
+
+    const checkA = makeCheckRow({
+      id: "C1-1",
+      key: findingKey("src/a.ts:1", "HIGH", "A"),
+      result: "rejected",
+      sha: initialSha,
+      // Non-normalised path with ./ and :line suffix must still match src/a.ts.
+      evidence: { run: "read", files: ["./src/a.ts:1"] },
+    });
+    const checkB = makeCheckRow({
+      id: "C1-2",
+      key: findingKey("src/b.ts:1", "HIGH", "B"),
+      result: "rejected",
+      sha: initialSha,
+      evidence: { run: "read", files: ["src/b.ts"] },
+    });
+
+    const stale = checkStaleEvidence([checkA, checkB], dir);
+    expect(stale.diffFailed).toBe(false);
+    expect(stale.staleIds.has("C1-1")).toBe(true);
+    expect(stale.staleIds.has("C1-2")).toBe(false);
+    expect(stale.staleFiles).toEqual(["src/a.ts"]);
+
+    // Invalid sha -> git diff fails -> fail safe: all checked findings treated as stale + warning.
+    const warnings: string[] = [];
+    const failed = checkStaleEvidence(
+      [
+        { ...checkA, sha: "0".repeat(40) },
+        { ...checkB, sha: "0".repeat(40) },
+      ],
+      dir,
+      (m) => warnings.push(m),
+    );
+    expect(failed.diffFailed).toBe(true);
+    expect(failed.staleIds.has("C1-1")).toBe(true);
+    expect(failed.staleIds.has("C1-2")).toBe(true);
+    expect(warnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
+  });
+
+  it("enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled", () => {
+    const findings: SnapshotFinding[] = [
+      makeSnapshot({
+        id: "C1-1",
+        severity: "HIGH",
+        location: "src/a.ts:1",
+        title: "High 1",
+        confidence: "possible",
+      }),
+      makeSnapshot({
+        id: "C1-2",
+        severity: "CRITICAL",
+        location: "src/a.ts:2",
+        title: "Critical 1",
+        confidence: "possible",
+      }),
+      makeSnapshot({
+        id: "C1-3",
+        severity: "HIGH",
+        location: "src/a.ts:3",
+        title: "High 2",
+        confidence: "possible",
+      }),
+    ];
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      makeCheckRow({ id: "C1-2", key: findings[1].key, result: "confirmed" }),
+      makeCheckRow({ id: "C1-1", key: findings[0].key, result: "confirmed" }),
+    ];
+
+    const derived = deriveFindingStatuses({
+      findings,
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+      maxChecksPerRound: 2,
+    });
+
+    expect(derived.checksUsed).toBe(2);
+    expect(derived.overBudget).toBe(1);
+    const excess = derived.findings.find((f) => f.id === "C1-3");
+    expect(excess?.overBudget).toBe(true);
+    expect(excess?.unsettled).toBe(true);
+  });
+
+  it("derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget", () => {
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+    ];
+    const needsVal = deriveFindingStatuses({
+      findings: [
+        makeSnapshot({
+          id: "C1-1",
+          severity: "HIGH",
+          location: "src/a.ts:1",
+          title: "Unchecked high",
+          confidence: "possible",
+        }),
+      ],
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+    });
+    expect(reviewVerdict({ headerVerdict: "PASS", derived: needsVal.findings })).toBe("CONCERNS");
+
+    const criticalNeedsVal = deriveFindingStatuses({
+      findings: [
+        makeSnapshot({
+          id: "C1-1",
+          severity: "CRITICAL",
+          location: "src/a.ts:1",
+          title: "Unchecked critical",
+          confidence: "possible",
+        }),
+      ],
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+    });
+    expect(reviewVerdict({ headerVerdict: "PASS", derived: criticalNeedsVal.findings })).toBe(
+      "FAIL",
+    );
+
+    const fUnsettled = makeSnapshot({
+      id: "C1-2",
+      severity: "HIGH",
+      location: "src/b.ts:2",
+      title: "Unsettled high",
+      confidence: "possible",
+    });
+    const unsettled = deriveFindingStatuses({
+      findings: [fUnsettled],
+      rows: [...rows, makeCheckRow({ id: "C1-2", key: fUnsettled.key, result: "unsettled" })],
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+    });
+    expect(reviewVerdict({ headerVerdict: "PASS", derived: unsettled.findings })).toBe("CONCERNS");
+
+    // All rejected -> clean PASS.
+    const rejected = deriveFindingStatuses({
+      findings: [fUnsettled],
+      rows: [
+        ...rows,
+        makeCheckRow({ id: "C1-2", key: fUnsettled.key, result: "rejected", basis: "read" }),
+      ],
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+    });
+    expect(reviewVerdict({ headerVerdict: "PASS", derived: rejected.findings })).toBe("PASS");
+
+    // Spent budget with open finding -> never PASS.
+    const openLow = deriveFindingStatuses({
+      findings: [
+        makeSnapshot({
+          id: "C1-3",
+          severity: "MEDIUM",
+          location: "src/c.ts:3",
+          title: "Open medium",
+          confidence: "likely",
+        }),
+      ],
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+    });
+    expect(
+      reviewVerdict({ headerVerdict: "PASS", derived: openLow.findings, budgetSpent: true }),
+    ).toBe("CONCERNS");
+  });
+
+  it("keeps check by key when renumbering places a new finding at the check row's old id", () => {
+    const newAtOldId = makeSnapshot({
+      id: "C1-1",
+      severity: "HIGH",
+      location: "src/new.ts:5",
+      title: "Newly inserted finding",
+      confidence: "possible",
+    });
+    const movedFinding = makeSnapshot({
+      id: "C1-2",
+      severity: "HIGH",
+      location: "src/old.ts:10",
+      title: "Previously C1-1 finding",
+      confidence: "possible",
+    });
+
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      makeCheckRow({
+        id: "C1-1",
+        key: movedFinding.key,
+        result: "confirmed",
+        at: "2026-12-14T10:02:00Z",
+      }),
+    ];
+
+    const warnings: string[] = [];
+    const derived = deriveFindingStatuses({
+      findings: [newAtOldId, movedFinding],
+      rows,
+      workflow: "build",
+      step: "build-challenge",
+      round: 1,
+      warn: (m) => warnings.push(m),
+    });
+
+    expect(derived.findings.map((f) => [f.id, f.status])).toEqual([
+      ["C1-1", "needs-validation"],
+      ["C1-2", "confirmed"],
+    ]);
+    expect(derived.checksUsed).toBe(1);
+    expect(warnings).toHaveLength(0);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
new file mode 100644
index 000000000..abb729cc6
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -0,0 +1,984 @@
+import { spawnSync } from "node:child_process";
+import * as path from "node:path";
+
+import type { StatusRow } from "../../ledgers/status.js";
+import { CommandError } from "../lib.js";
+import {
+  ANY_SPAN,
+  nextFence,
+  parsePlanBlocks,
+  TASK_HEAD,
+  type PlanTaskBlock,
+} from "./plan-blocks.js";
+
+/** Exit code: a report is not in task-block form or carries an invalid field value. */
+export const EXIT_OLD_FORMAT = 22;
+
+export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
+export const SEVERITY_ORDER: readonly Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
+
+/** A finding's `**Goal:**` mark: inside the plan's goal, outside it, or a security finding whose attacker the plan does not name. */
+export type GoalMark = "in" | "out" | "unnamed-attacker";
+const GOAL_MARKS: readonly string[] = ["in", "out", "unnamed-attacker"];
+
+export type Confidence = "proven" | "likely" | "possible";
+export const CONFIDENCE_ORDER: readonly Confidence[] = ["proven", "likely", "possible"];
+
+export type FindingStatus = "open" | "needs-validation" | "confirmed" | "rejected" | "accepted";
+export type CheckResult = "confirmed" | "rejected" | "unsettled";
+export type CheckBasis = "ran" | "read";
+export type StatusBasis = "check" | "red-test" | "owner";
+export type FindingMatch = "cited" | "key" | "text" | "new";
+export type ReviewVerdict = "PASS" | "CONCERNS" | "FAIL";
+
+export interface Finding {
+  id?: string;
+  key?: string;
+  severity: Severity;
+  /** The reviewer's goal mark; absent when not given. */
+  goal?: GoalMark;
+  /** `mechanical` | `architectural`, as the reviewer wrote it; absent when not given. */
+  cls?: string;
+  fixable: boolean;
+  /** Repo-relative path and first line number: `src/a.ts:10`. */
+  location: string;
+  title: string;
+  doneWhen: string;
+  /** The TEST FIRST entries as written, one per planned test. */
+  tests: string[];
+  confidence: Confidence;
+  confidenceMarked: boolean;
+  evidence?: string;
+  prior?: string;
+}
+
+/** One `challengeFindings` entry of a `build-challenge` `step-done` row. */
+export interface SnapshotFinding {
+  id: string;
+  key: string;
+  severity: Severity;
+  location: string;
+  title: string;
+  goal: "in" | "out";
+  confidence: Confidence;
+  confidenceMarked: boolean;
+  prior?: string;
+  match?: FindingMatch;
+}
+
+export interface FindingCheckRow extends StatusRow {
+  type: "finding-check";
+  workflow: string;
+  at: string;
+  id: string;
+  key: string;
+  step: string;
+  round: number;
+  attempt: number;
+  result: CheckResult;
+  basis: CheckBasis;
+  why: string;
+  evidence: { run: string; files: string[] };
+  sha: string;
+}
+
+export interface DerivedFinding extends SnapshotFinding {
+  status: FindingStatus;
+  statusBasis?: StatusBasis;
+  unsettled: boolean;
+  overBudget: boolean;
+  checks: FindingCheckRow[];
+}
+
+/** One line of a report, numbered from 1 in the file. */
+export interface ReportLine {
+  line: number;
+  text: string;
+}
+
+/** A finding block's meta fields on a meta line or heading line. */
+const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal|Confidence|Evidence|Prior):\*\*/g;
+const INLINE_FIELD = /\*\*(Confidence|Evidence|Prior):\*\*/g;
+const OWN_LINE_FIELD = /^\s*(?:[-*+]\s+)?\*\*(Confidence|Evidence|Prior):\*\*\s*(.*)$/;
+
+/** Collapse whitespace in a finding title so minor spacing differences still share a key. */
+export const normalizedTitle = (title: string): string => title.trim().replace(/\s+/g, " ");
+
+/** The key a finding and an earlier merged task share: location, severity and normalized title. */
+export const findingKey = (location: string, severity: string, title: string): string =>
+  `${location}|${severity}|${normalizedTitle(title)}`;
+
+/** The location+title key shared by two findings that differ only in severity. */
+export const severityPairKey = (location: string, title: string): string =>
+  `${location}|${normalizedTitle(title)}`;
+
+/** File path portion of a `path:line` location. */
+export const fileOfLocation = (location: string): string => location.replace(/:\d+$/, "");
+
+/** Normalise a repo-relative file path (stripping `:line`, `./`, and backslashes). */
+export function normalizeEvidenceFile(raw: string, cwd?: string): string {
+  let p = raw
+    .trim()
+    .replace(/^`|`$/g, "")
+    .replace(/:\d+(?::\d+)?$/, "")
+    .replace(/\\/g, "/");
+  if (cwd && path.isAbsolute(p)) p = path.relative(cwd, p).split(path.sep).join("/");
+  return path.posix.normalize(p).replace(/^\.\//, "");
+}
+
+/** Extract `**Field:** value` pairs from a single line using the given field regex. */
+function extractInlineFields(line: string, pattern: RegExp): Map<string, string> {
+  const out = new Map<string, string>();
+  const hits = [...line.matchAll(pattern)];
+  hits.forEach((h, i) => {
+    const value = line.slice(h.index! + h[0].length, hits[i + 1]?.index);
+    out.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
+  });
+  return out;
+}
+
+/** Strip inline `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
+export function stripTitleFields(rawTitle: string): { title: string; fields: Map<string, string> } {
+  const hits = [...rawTitle.matchAll(INLINE_FIELD)];
+  if (hits.length === 0) return { title: rawTitle.trim(), fields: new Map() };
+  const firstIdx = hits[0]!.index!;
+  const title = rawTitle
+    .slice(0, firstIdx)
+    .trim()
+    .replace(/[\s·]+$/, "");
+  const fields = extractInlineFields(rawTitle.slice(firstIdx), INLINE_FIELD);
+  return { title, fields };
+}
+
+/** The Severity / Class / Fixable / Location / Round / Goal / Confidence / Evidence / Prior values of a task block. */
+export function metaFields(text: string): Map<string, string> {
+  const values = new Map<string, string>();
+  const lines = text.split("\n");
+  const titleIdx = lines.findIndex((line) => TASK_HEAD.test(line));
+  let sawMeta = false;
+  for (const line of lines.slice(titleIdx + 1)) {
+    const own = OWN_LINE_FIELD.exec(line);
+    if (own) {
+      const rest = own[2]!.trim();
+      const extra = extractInlineFields(line, INLINE_FIELD);
+      if (extra.size > 1) {
+        for (const [k, v] of extra) values.set(k, v);
+      } else {
+        values.set(own[1]!, rest.replace(/[\s·]+$/, ""));
+      }
+      continue;
+    }
+    if (sawMeta) continue;
+    const hits = [...line.matchAll(META)];
+    if (hits.length === 0) continue;
+    sawMeta = true;
+    hits.forEach((h, i) => {
+      const value = line.slice(h.index! + h[0].length, hits[i + 1]?.index);
+      values.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
+    });
+  }
+  return values;
+}
+
+/** A task block's TEST FIRST entries, each the sub-bullet's text as written. */
+function testEntries(block: PlanTaskBlock): string[] {
+  const lines = block.text.split("\n");
+  const at = (line: number) =>
+    lines[line - block.line]!.trim()
+      .replace(/^- /, "")
+      .replace(/^\*\*TEST FIRST:\*\*\s*/, "");
+  const tf = block.testFirst;
+  if (tf === undefined) return [];
+  return [...tf.tests.map((t) => t.line), ...tf.malformed].sort((a, b) => a - b).map(at);
+}
+
+/** `path:line` from a location value, the path repo-relative and normalised; null when none. */
+export function normalizeLocation(raw: string, cwd: string): string | null {
+  const m = /`?([^`\s]+?):(\d+)/.exec(raw);
+  if (!m) return null;
+  let p = m[1]!.replace(/\\/g, "/");
+  if (path.isAbsolute(p)) p = path.relative(cwd, p).split(path.sep).join("/");
+  p = path.posix.normalize(p).replace(/^\.\//, "");
+  return `${p}:${Number(m[2])}`;
+}
+
+/** The header line `{name}: value` above `<!-- verdict:end -->`, or undefined. */
+const headerValue = (text: string, name: string) =>
+  new RegExp(`^${name}:\\s*(\\S+)`, "m").exec(text.split("<!-- verdict:end -->")[0]!)?.[1];
+
+/** For each line, whether it sits inside a code fence (the fence lines themselves count as inside). */
+export function fencedLines(lines: string[]): boolean[] {
+  let open: string | null = null;
+  return lines.map((line) => {
+    const next = nextFence(line, open);
+    const fenced = open !== null || next !== null;
+    open = next;
+    return fenced;
+  });
+}
+
+/** The section of a report under `heading` (`## Name`) and its first line's number (1-based); "" when none. A fenced `## ` line neither starts nor ends a section. */
+export function reportSection(text: string, heading: string): { body: string; line: number } {
+  const lines = text.split("\n");
+  const fenced = fencedLines(lines);
+  const start = lines.findIndex(
+    (l, i) => !fenced[i] && (l === heading || l.startsWith(`${heading} `)),
+  );
+  if (start < 0) return { body: "", line: 0 };
+  const end = lines.findIndex((l, i) => i > start && !fenced[i] && /^## /.test(l));
+  return { body: lines.slice(start + 1, end < 0 ? undefined : end).join("\n"), line: start + 2 };
+}
+
+const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");
+
+/**
+ * Read section evidence outside comments, leaving quoted inline examples intact. Fenced
+ * lines read as blank, or as written when `keepFenced`; the line count never changes.
+ */
+export function reviewSectionText(
+  report: string,
+  keepFenced = false,
+): { text: string; openComment: boolean } {
+  let fence: string | null = null;
+  let openComment = false;
+  const lines = report.split(/\r?\n/).map((line) => {
+    if (openComment) {
+      const end = line.indexOf("-->");
+      if (end < 0) return "";
+      openComment = false;
+      line = line.slice(end + 3);
+    } else {
+      const previous = fence;
+      fence = nextFence(line, fence);
+      if (previous !== null || fence !== null) return keepFenced ? line : "";
+    }
+    return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
+      if (!token.startsWith("<!--")) return token;
+      openComment = token.indexOf("-->", 4) < 0;
+      return "";
+    });
+  });
+  return { text: lines.join("\n"), openComment };
+}
+
+/** The non-blank lines of a report section, read outside comments and code fences. */
+export function sectionLines(report: string, heading: string): ReportLine[] {
+  const section = reportSection(reviewSectionText(report).text, heading);
+  return section.body
+    .split("\n")
+    .map((text, i) => ({ line: section.line + i, text }))
+    .filter((l) => l.text.trim() !== "");
+}
+
+/** A list item: a `-`, `*` or `+` marker, or a number with `.` or `)`. */
+export const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s/;
+/** `None` alone, or as the only text of a list item. */
+export const NONE_LINE = /^(?:(?:[-*+]|\d+[.)])\s+)?None\.?\s*$/;
+
+/** The top-level items under `heading`, or the first top-level line that is neither an item nor `None`. */
+export function countedItems(report: string, heading: string): { items: number; odd?: ReportLine } {
+  const lines = sectionLines(report, heading).filter(
+    (l) => !/^\s/.test(l.text) && !NONE_LINE.test(l.text),
+  );
+  return { items: lines.length, odd: lines.find((l) => !LIST_ITEM.test(l.text)) };
+}
+
+/** Deterministic report ordering (e.g. `build-challenge-1.md` before `build-challenge-2.md`). */
+export function orderReportPaths(paths: readonly string[]): string[] {
+  return [...paths].sort(
+    (a, b) =>
+      path.basename(a).localeCompare(path.basename(b), "en", { numeric: true }) ||
+      a.localeCompare(b, "en", { numeric: true }),
+  );
+}
+
+const isConfidence = (v: string): v is Confidence =>
+  (CONFIDENCE_ORDER as readonly string[]).includes(v);
+
+const confidenceStrength = (c: Confidence): number => (c === "proven" ? 3 : c === "likely" ? 2 : 1);
+
+/** The group wrapper a Findings Log gets when the reviewer wrote task blocks only. */
+const WRAP = ["<!-- bkit:group 1 start -->", "### TASK GROUP 1: Findings"];
+
+/**
+ * One report's findings: each task block under `## Findings Log` (read through
+ * `parsePlanBlocks`; a log with no group marker is read as one group) with its
+ * `Severity`, `Fixable`, `Location`, optional `Goal`, `Confidence`, `Evidence`,
+ * `Prior` fields, and `DONE WHEN`.
+ */
+export function parseFindings(
+  text: string,
+  source: string,
+  cwd: string,
+  warn?: (msg: string) => void,
+): Finding[] {
+  const log = reportSection(text, "## Findings Log");
+  const wrapped = !/<!--\s*bkit:group\s/.test(log.body);
+  const body = wrapped ? [...WRAP, log.body, "<!-- bkit:group 1 end -->"].join("\n") : log.body;
+  const blocks = parsePlanBlocks(body);
+  const fileLine = (line: number) => log.line + line - 1 - (wrapped ? WRAP.length : 0);
+  const notBlocks = (why: string) =>
+    new CommandError(
+      EXIT_OLD_FORMAT,
+      `${source}: ${why} — the report is not in task-block form; re-run the challenge`,
+    );
+  const error = blocks.errors[0];
+  if (error !== undefined) throw notBlocks(`line ${fileLine(error.line)}: ${error.message}`);
+  const verdict = headerValue(text, "Verdict");
+  const failures = Number(headerValue(text, "Failures") ?? 0);
+  if (blocks.tasks.length === 0 && (verdict !== "PASS" || failures > 0))
+    throw notBlocks(`verdict ${verdict ?? "missing"} but no task block under ## Findings Log`);
+
+  const parsed = blocks.tasks.map((block) => {
+    const values = metaFields(block.text);
+    const { title: strippedTitle, fields: firstLineFields } = stripTitleFields(block.title);
+    const refuse = (why: string) =>
+      new CommandError(EXIT_OLD_FORMAT, `${source}: finding TASK ${block.task} ${why}`);
+    const severity = values.get("Severity")?.split(/\s/)[0];
+    if (!SEVERITY_ORDER.includes(severity as Severity))
+      throw refuse("has no **Severity:** CRITICAL|HIGH|MEDIUM|LOW");
+    const fixable = values.get("Fixable")?.split(/\s/)[0];
+    if (fixable !== "true" && fixable !== "false") throw refuse("has no **Fixable:** true|false");
+    const location = normalizeLocation(values.get("Location") ?? "", cwd);
+    if (location === null) throw refuse("has no **Location:** path:line");
+    const doneWhen = block.doneWhen ?? "";
+    if (doneWhen === "") throw refuse("has no **DONE WHEN:**");
+    const cls = values.get("Class")?.split(/\s/)[0];
+    const goal = values.get("Goal")?.split(/\s/)[0];
+    if (goal !== undefined && !GOAL_MARKS.includes(goal))
+      throw refuse("has a **Goal:** other than in|out|unnamed-attacker");
+
+    // Own-line / meta-line field wins over first-line field.
+    const rawConfidence = values.get("Confidence") ?? firstLineFields.get("Confidence");
+    const rawEvidence = values.get("Evidence") ?? firstLineFields.get("Evidence");
+    const rawPrior = values.get("Prior") ?? firstLineFields.get("Prior");
+
+    const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
+    const prior = rawPrior?.trim() ? rawPrior.trim().split(/\s/)[0] : undefined;
+
+    let confidence: Confidence = "likely";
+    let confidenceMarked = false;
+    if (rawConfidence !== undefined && rawConfidence.trim() !== "") {
+      const norm = rawConfidence.trim().toLowerCase();
+      if (!isConfidence(norm))
+        throw refuse(
+          `has **Confidence:** "${rawConfidence.trim()}" outside proven|likely|possible`,
+        );
+      confidenceMarked = true;
+      confidence = norm === "proven" && evidence === undefined ? "likely" : norm;
+    }
+
+    return {
+      severity: severity as Severity,
+      ...(goal ? { goal: goal as GoalMark } : {}),
+      ...(cls ? { cls } : {}),
+      fixable: fixable === "true",
+      location,
+      title: strippedTitle || `Challenge finding at ${location}`,
+      doneWhen,
+      tests: testEntries(block),
+      confidence,
+      confidenceMarked,
+      ...(evidence !== undefined ? { evidence } : {}),
+      ...(prior !== undefined ? { prior } : {}),
+    };
+  });
+
+  if (parsed.length > 0 && parsed.every((f) => !f.confidenceMarked)) {
+    warn?.(
+      `[bkit-review] warning: ${source}: all ${parsed.length} finding(s) omit **Confidence:**; treating as likely`,
+    );
+  }
+  return parsed;
+}
+
+/**
+ * Whether a finding is built (`in`) or deferred (`out`). `CRITICAL` and `HIGH` always
+ * count as in goal; an unnamed-attacker finding below `HIGH` and an `out` finding are out;
+ * an unmarked finding is in.
+ */
+export function findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out" {
+  if (f.severity === "CRITICAL" || f.severity === "HIGH") return "in";
+  return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
+}
+
+/** How strongly a mark keeps a repeated finding in goal. */
+const goalStrength = (goal: GoalMark | undefined): number =>
+  goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
+
+export interface MergeFindingsResult {
+  findings: Finding[];
+  dropped: number;
+  unmarkedConfidence: number;
+  matchedBySeverity: Array<[Finding, Finding]>;
+}
+
+/**
+ * The reports' findings as one list, deduped by location, severity and normalized title.
+ * A repeat keeps the stronger confidence and goal mark, and is not fixable when either says so.
+ * Findings at an accepted location (or key) are dropped and counted.
+ */
+export function mergeFindings(
+  reports: Finding[][],
+  accepted: ReadonlySet<string>,
+): MergeFindingsResult {
+  const byFinding = new Map<string, Finding>();
+  for (const f of reports.flat()) {
+    const key = findingKey(f.location, f.severity, f.title);
+    const prior = byFinding.get(key);
+    if (prior === undefined) {
+      byFinding.set(key, f);
+      continue;
+    }
+    const keptGoal = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
+    const fStronger = confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
+    const confidence = fStronger ? f.confidence : prior.confidence;
+    const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
+    const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
+    const priorId = prior.prior ?? f.prior;
+    const { goal: _drop, evidence: _e, prior: _p, ...rest } = prior;
+    byFinding.set(key, {
+      ...rest,
+      ...(keptGoal.goal ? { goal: keptGoal.goal } : {}),
+      fixable: prior.fixable && f.fixable,
+      confidence,
+      confidenceMarked,
+      ...(evidence !== undefined ? { evidence } : {}),
+      ...(priorId !== undefined ? { prior: priorId } : {}),
+    });
+  }
+  const all = [...byFinding.values()];
+  const findings = all.filter(
+    (f) => !accepted.has(f.location) && !accepted.has(findingKey(f.location, f.severity, f.title)),
+  );
+  const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+
+  const byLocTitle = new Map<string, Finding[]>();
+  for (const f of findings) {
+    const k = severityPairKey(f.location, f.title);
+    byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
+  }
+  const matchedBySeverity: Array<[Finding, Finding]> = [];
+  for (const group of byLocTitle.values()) {
+    if (group.length < 2) continue;
+    for (let i = 0; i < group.length; i++) {
+      for (let j = i + 1; j < group.length; j++) {
+        if (group[i]!.severity !== group[j]!.severity) {
+          matchedBySeverity.push([group[i]!, group[j]!]);
+        }
+      }
+    }
+  }
+  return { findings, dropped: all.length - findings.length, unmarkedConfidence, matchedBySeverity };
+}
+
+/** Assign stable `{prefix}{round}-{n}` ids in deterministic merge order, preserving cited `Prior` ids. */
+export function assignFindingIds<
+  T extends Pick<Finding, "location" | "severity" | "title" | "prior">,
+>(
+  findings: readonly T[],
+  opts: { prefix: string; round: number; priorIds?: ReadonlySet<string> },
+): { findings: Array<T & { id: string; key: string }>; unknownPrior: number } {
+  let unknownPrior = 0;
+  const used = new Set<string>();
+  const out = findings.map((f, i) => {
+    const key = findingKey(f.location, f.severity, f.title);
+    let id = `${opts.prefix}${opts.round}-${i + 1}`;
+    if (f.prior !== undefined) {
+      if (opts.priorIds?.has(f.prior) && !used.has(f.prior)) {
+        id = f.prior;
+      } else {
+        unknownPrior++;
+      }
+    }
+    used.add(id);
+    return { ...f, id, key };
+  });
+  return { findings: out, unknownPrior };
+}
+
+/**
+ * The entries of a `challengeFindings` snapshot, or `undefined` when it is not an array of
+ * `{severity, location, title}` entries. Legacy entries without `id` or `confidence` default
+ * to `confidence: "likely"`, `confidenceMarked: false`, and position-derived ids.
+ */
+export function snapshotFindings(
+  value: unknown,
+  opts?: { prefix?: string; round?: number },
+): SnapshotFinding[] | undefined {
+  if (!Array.isArray(value)) return undefined;
+  const prefix = opts?.prefix ?? "C";
+  const round = opts?.round ?? 1;
+  const out: SnapshotFinding[] = [];
+  for (let i = 0; i < value.length; i++) {
+    const f = value[i];
+    if (f === null || typeof f !== "object") return undefined;
+    const e = f as Record<string, unknown>;
+    if (
+      !SEVERITY_ORDER.includes(e.severity as Severity) ||
+      typeof e.location !== "string" ||
+      typeof e.title !== "string" ||
+      (e.goal !== undefined && e.goal !== "in" && e.goal !== "out")
+    )
+      return undefined;
+    const severity = e.severity as Severity;
+    const id = typeof e.id === "string" && e.id.trim() !== "" ? e.id : `${prefix}${round}-${i + 1}`;
+    const key =
+      typeof e.key === "string" && e.key.trim() !== ""
+        ? e.key
+        : findingKey(e.location, severity, e.title);
+    const hasConfidence = typeof e.confidence === "string" && isConfidence(e.confidence);
+    const confidence: Confidence = hasConfidence ? (e.confidence as Confidence) : "likely";
+    const confidenceMarked =
+      typeof e.confidenceMarked === "boolean" ? e.confidenceMarked : hasConfidence;
+    const prior = typeof e.prior === "string" && e.prior.trim() !== "" ? e.prior : undefined;
+    const match =
+      e.match === "cited" || e.match === "key" || e.match === "text" || e.match === "new"
+        ? e.match
+        : undefined;
+    out.push({
+      id,
+      key,
+      severity,
+      location: e.location,
+      title: e.title,
+      goal: e.goal ?? findingGoal({ severity }),
+      confidence,
+      confidenceMarked,
+      ...(prior !== undefined ? { prior } : {}),
+      ...(match !== undefined ? { match } : {}),
+    });
+  }
+  return out;
+}
+
+/** Slice active-run status rows locally from the workflow's last `workflow-started` row. */
+export function activeRunRows(rows: readonly StatusRow[], workflow: string): StatusRow[] {
+  let start = -1;
+  for (let i = rows.length - 1; i >= 0; i--) {
+    if (rows[i]?.type === "workflow-started" && rows[i]?.workflow === workflow) {
+      start = i;
+      break;
+    }
+  }
+  return start >= 0 ? rows.slice(start) : [...rows];
+}
+
+/** Deduplication key for union-merged identical `finding-check` rows. */
+export function findingCheckDedupKey(c: FindingCheckRow): string {
+  const files = Array.isArray(c.evidence?.files)
+    ? c.evidence.files.map((f) => normalizeEvidenceFile(f)).sort()
+    : [];
+  return JSON.stringify([
+    c.id,
+    c.key,
+    c.step,
+    c.round,
+    c.attempt,
+    c.result,
+    c.basis,
+    c.why,
+    c.evidence?.run ?? "",
+    files,
+    c.sha,
+  ]);
+}
+
+/** Extract and deduplicate `finding-check` rows from active-run status rows. */
+export function activeCheckRows(
+  rows: readonly StatusRow[],
+  workflow: string,
+  step: string,
+): FindingCheckRow[] {
+  const active = activeRunRows(rows, workflow);
+  const seen = new Set<string>();
+  const out: FindingCheckRow[] = [];
+  for (const r of active) {
+    if (r.type !== "finding-check" || r.step !== step) continue;
+    const c = r as FindingCheckRow;
+    const dk = findingCheckDedupKey(c);
+    if (seen.has(dk)) continue;
+    seen.add(dk);
+    out.push(c);
+  }
+  return out;
+}
+
+export interface StaleEvidenceResult {
+  staleIds: Set<string>;
+  staleFiles: string[];
+  diffFailed: boolean;
+}
+
+/**
+ * Check whether any `finding-check` row's normalised `evidence.files` were touched in the
+ * working tree since its recorded `sha`. Fails safe by marking every checked finding stale
+ * if `git diff --name-only {sha}` errors.
+ */
+export function checkStaleEvidence(
+  checks: readonly FindingCheckRow[],
+  cwd: string,
+  warn?: (msg: string) => void,
+): StaleEvidenceResult {
+  const staleIds = new Set<string>();
+  const staleFilesSet = new Set<string>();
+  let diffFailed = false;
+  if (checks.length === 0) return { staleIds, staleFiles: [], diffFailed };
+
+  const shas = [
+    ...new Set(checks.map((c) => c.sha).filter((s) => typeof s === "string" && s !== "")),
+  ];
+  const changedBySha = new Map<string, Set<string>>();
+
+  for (const sha of shas) {
+    const res = spawnSync("git", ["diff", "--name-only", sha], {
+      cwd,
+      encoding: "utf-8",
+    });
+    if (res.status !== 0 || res.error) {
+      diffFailed = true;
+      warn?.(
+        `[bkit-review] stale-evidence git diff failed for ${sha}: treating all checked findings as stale`,
+      );
+      for (const c of checks) staleIds.add(c.id);
+      return { staleIds, staleFiles: [], diffFailed };
+    }
+    const files = new Set(
+      (res.stdout ?? "")
+        .split(/\r?\n/)
+        .map((l) => l.trim())
+        .filter(Boolean)
+        .map((f) => normalizeEvidenceFile(f, cwd)),
+    );
+    changedBySha.set(sha, files);
+  }
+
+  for (const c of checks) {
+    const changed = changedBySha.get(c.sha);
+    if (!changed) continue;
+    const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
+    for (const raw of evFiles) {
+      const norm = normalizeEvidenceFile(raw, cwd);
+      if (changed.has(norm)) {
+        staleIds.add(c.id);
+        staleFilesSet.add(norm);
+      }
+    }
+  }
+  return { staleIds, staleFiles: [...staleFilesSet].sort(), diffFailed };
+}
+
+/** Build a map of `findingKey -> PlanTaskBlock` for challenge tasks in the plan. */
+export function mapPlanTasksByFindingKey(
+  planTasks: readonly PlanTaskBlock[],
+  cwd = process.cwd(),
+): Map<string, PlanTaskBlock> {
+  const out = new Map<string, PlanTaskBlock>();
+  for (const t of planTasks) {
+    const values = metaFields(t.text);
+    const loc = normalizeLocation(values.get("Location") ?? "", cwd);
+    const sev = values.get("Severity")?.split(/\s/)[0];
+    if (loc === null || sev === undefined) continue;
+    const { title } = stripTitleFields(t.title);
+    out.set(findingKey(loc, sev, title), t);
+  }
+  return out;
+}
+
+export interface DeriveStatusesOptions {
+  findings: readonly SnapshotFinding[];
+  rows: readonly StatusRow[];
+  workflow: string;
+  step: string;
+  round: number;
+  planTasks?: readonly PlanTaskBlock[];
+  maxChecksPerRound?: number;
+  acceptedKeys?: ReadonlySet<string>;
+  acceptedLocations?: ReadonlySet<string>;
+  staleIds?: ReadonlySet<string>;
+  cwd?: string;
+  warn?: (msg: string) => void;
+}
+
+export interface DeriveStatusesResult {
+  findings: DerivedFinding[];
+  checksUsed: number;
+  overBudget: number;
+}
+
+/**
+ * Derive each finding's live status (`open | needs-validation | confirmed | rejected | accepted`),
+ * check binding (with active-run slicing, union-merge deduplication, severity-pair settlement,
+ * and renumbering support), red-test confirmation via `PlanTaskBlock`, and per-round check budget.
+ */
+export function deriveFindingStatuses(opts: DeriveStatusesOptions): DeriveStatusesResult {
+  const active = activeRunRows(opts.rows, opts.workflow);
+  const checks = activeCheckRows(opts.rows, opts.workflow, opts.step).filter(
+    (c) => c.round <= opts.round,
+  );
+
+  const byId = new Map<string, SnapshotFinding>();
+  const byKey = new Map<string, SnapshotFinding>();
+  for (const f of opts.findings) {
+    byId.set(f.id, f);
+    byKey.set(f.key, f);
+  }
+
+  // Bind check rows to findings.
+  const boundChecks = new Map<string, FindingCheckRow[]>();
+  const validRoundCheckKeys = new Set<string>();
+
+  for (const c of checks) {
+    if (opts.staleIds?.has(c.id)) continue;
+    const byIdMatch = byId.get(c.id);
+    let target: SnapshotFinding | undefined;
+    if (byIdMatch !== undefined && byIdMatch.key === c.key) {
+      target = byIdMatch;
+    } else {
+      const byKeyMatch = byKey.get(c.key);
+      if (byKeyMatch !== undefined) {
+        target = byKeyMatch;
+      } else if (byIdMatch !== undefined) {
+        opts.warn?.(
+          `[bkit-review] ignored finding-check for ${c.id}: key mismatch (row=${c.key}, finding=${byIdMatch.key})`,
+        );
+        continue;
+      } else {
+        opts.warn?.(`[bkit-review] ignored finding-check for ${c.id}: unknown id and key`);
+        continue;
+      }
+    }
+    boundChecks.set(target.id, [...(boundChecks.get(target.id) ?? []), c]);
+    if (c.round === opts.round) {
+      validRoundCheckKeys.add(findingCheckDedupKey(c));
+    }
+  }
+
+  // Propagate bound checks across severity pairs (same location + title, different severity).
+  const pairChecks = new Map<string, FindingCheckRow[]>();
+  for (const f of opts.findings) {
+    const list = boundChecks.get(f.id);
+    if (list && list.length > 0) {
+      const pk = severityPairKey(f.location, f.title);
+      pairChecks.set(pk, [...(pairChecks.get(pk) ?? []), ...list]);
+    }
+  }
+
+  // Collect red-test confirmed finding keys via PlanTaskBlock join.
+  const redConfirmedKeys = new Set<string>();
+  if (opts.planTasks && opts.planTasks.length > 0) {
+    const redTaskNumbers = new Set<number>();
+    for (const r of active) {
+      if (r.type !== "step-done" || r.step !== "build-tests-red") continue;
+      const tests = Array.isArray(r.tests) ? (r.tests as Array<Record<string, unknown>>) : [];
+      for (const t of tests) {
+        if (typeof t.task === "number" && (t.state === "red" || t.state === "red-not-loaded")) {
+          redTaskNumbers.add(t.task);
+        }
+      }
+    }
+    const byPlanKey = mapPlanTasksByFindingKey(opts.planTasks, opts.cwd);
+    for (const [k, block] of byPlanKey) {
+      if (redTaskNumbers.has(block.task)) redConfirmedKeys.add(k);
+    }
+  }
+
+  const derived: DerivedFinding[] = opts.findings.map((f) => {
+    const accepted =
+      opts.acceptedKeys?.has(f.key) === true || opts.acceptedLocations?.has(f.location) === true;
+    const direct = boundChecks.get(f.id);
+    const effectiveChecks =
+      direct && direct.length > 0
+        ? direct
+        : (pairChecks.get(severityPairKey(f.location, f.title)) ?? []);
+    const latestCheck = effectiveChecks.at(-1);
+
+    if (accepted) {
+      return {
+        ...f,
+        status: "accepted",
+        statusBasis: "owner",
+        unsettled: false,
+        overBudget: false,
+        checks: effectiveChecks,
+      };
+    }
+
+    if (latestCheck !== undefined) {
+      if (latestCheck.result === "confirmed") {
+        return {
+          ...f,
+          status: "confirmed",
+          statusBasis: "check",
+          unsettled: false,
+          overBudget: false,
+          checks: effectiveChecks,
+        };
+      }
+      if (latestCheck.result === "rejected") {
+        return {
+          ...f,
+          status: "rejected",
+          statusBasis: "check",
+          unsettled: false,
+          overBudget: false,
+          checks: effectiveChecks,
+        };
+      }
+      // latestCheck.result === "unsettled"
+      if (redConfirmedKeys.has(f.key)) {
+        return {
+          ...f,
+          status: "confirmed",
+          statusBasis: "red-test",
+          unsettled: false,
+          overBudget: false,
+          checks: effectiveChecks,
+        };
+      }
+      return {
+        ...f,
+        status: "open",
+        statusBasis: "check",
+        unsettled: true,
+        overBudget: false,
+        checks: effectiveChecks,
+      };
+    }
+
+    const needsVal =
+      f.confidence === "possible" && (f.severity === "CRITICAL" || f.severity === "HIGH");
+    if (needsVal) {
+      if (redConfirmedKeys.has(f.key)) {
+        return {
+          ...f,
+          status: "confirmed",
+          statusBasis: "red-test",
+          unsettled: false,
+          overBudget: false,
+          checks: [],
+        };
+      }
+      return {
+        ...f,
+        status: "needs-validation",
+        unsettled: true,
+        overBudget: false,
+        checks: [],
+      };
+    }
+
+    return {
+      ...f,
+      status: "open",
+      unsettled: false,
+      overBudget: false,
+      checks: [],
+    };
+  });
+
+  const checksUsed = validRoundCheckKeys.size;
+  let overBudget = 0;
+  if (opts.maxChecksPerRound !== undefined) {
+    const remaining = Math.max(0, opts.maxChecksPerRound - checksUsed);
+    const pendingIndices = derived
+      .map((f, idx) => ({ f, idx }))
+      .filter(({ f }) => f.status === "needs-validation")
+      .sort(
+        (a, b) =>
+          SEVERITY_ORDER.indexOf(a.f.severity) - SEVERITY_ORDER.indexOf(b.f.severity) ||
+          a.idx - b.idx,
+      );
+    for (const { idx } of pendingIndices.slice(remaining)) {
+      derived[idx]!.overBudget = true;
+      derived[idx]!.unsettled = true;
+      overBudget++;
+    }
+  }
+
+  return { findings: derived, checksUsed, overBudget };
+}
+
+export interface MatchRoundResult {
+  findings: Array<SnapshotFinding & { match: FindingMatch }>;
+  cameBack: number;
+  matchedByText: number;
+  newCount: number;
+}
+
+/** Derive round-2+ match kind (`cited | key | text | new`) against prior-round findings. */
+export function matchRoundFindings(
+  current: readonly SnapshotFinding[],
+  prior: readonly SnapshotFinding[],
+): MatchRoundResult {
+  const priorIds = new Set(prior.map((p) => p.id));
+  const priorKeys = new Set(prior.map((p) => p.key));
+  const priorTextKeys = new Set(
+    prior.map((p) => `${fileOfLocation(p.location)}|${normalizedTitle(p.title)}`),
+  );
+
+  let cameBack = 0;
+  let matchedByText = 0;
+  let newCount = 0;
+  const findings = current.map((f) => {
+    let match: FindingMatch;
+    if (f.prior !== undefined && priorIds.has(f.prior)) {
+      match = "cited";
+      cameBack++;
+    } else if (priorKeys.has(f.key)) {
+      match = "key";
+      cameBack++;
+    } else if (priorTextKeys.has(`${fileOfLocation(f.location)}|${normalizedTitle(f.title)}`)) {
+      match = "text";
+      matchedByText++;
+    } else {
+      match = "new";
+      newCount++;
+    }
+    return { ...f, match };
+  });
+
+  return { findings, cameBack, matchedByText, newCount };
+}
+
+const VERDICT_RANK: Record<ReviewVerdict, number> = { PASS: 0, CONCERNS: 1, FAIL: 2 };
+
+function floorVerdict(current: ReviewVerdict, min: ReviewVerdict): ReviewVerdict {
+  return VERDICT_RANK[min] > VERDICT_RANK[current] ? min : current;
+}
+
+export interface ReviewVerdictOptions {
+  headerVerdict: string;
+  derived: readonly DerivedFinding[];
+  missingReport?: boolean;
+  budgetSpent?: boolean;
+}
+
+/**
+ * Derive the floored review verdict: a missing report, an unchecked `needs-validation`
+ * finding, an unsettled `HIGH`/`CRITICAL` finding, or a spent budget with open findings
+ * never yields `PASS` (`CRITICAL` floors to `FAIL`).
+ */
+export function reviewVerdict(opts: ReviewVerdictOptions): ReviewVerdict {
+  let verdict: ReviewVerdict =
+    opts.headerVerdict === "FAIL"
+      ? "FAIL"
+      : opts.headerVerdict === "CONCERNS"
+        ? "CONCERNS"
+        : "PASS";
+
+  if (opts.missingReport) verdict = floorVerdict(verdict, "CONCERNS");
+
+  for (const f of opts.derived) {
+    if (f.status === "rejected" || f.status === "accepted") continue;
+    if (f.status === "needs-validation") {
+      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+    } else if (f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH")) {
+      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+    } else if (opts.budgetSpent) {
+      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+    }
+  }
+
+  return verdict;
+}
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
new file mode 100644
index 000000000..0ec80cc65
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -0,0 +1,573 @@
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, beforeEach, describe, expect, it } from "vitest";
+
+import { tierTimeouts } from "../../../../../vitest.timeout-budget";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
+import { findingKey } from "./review-findings";
+
+const BUDGET = tierTimeouts(true);
+const CLI = path.resolve(".bkit/core/engine/cli.ts");
+const LOG_DIR = "docs/plans/202612/logs/1237-review-int";
+const STATUS = `${LOG_DIR}/status.jsonl`;
+
+let cwd: string;
+let env: NodeJS.ProcessEnv;
+
+function git(...args: string[]): string {
+  const res = spawnSync("git", args, { cwd, env, encoding: "utf-8" });
+  if (res.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
+  return res.stdout.trim();
+}
+
+function write(rel: string, body: string): void {
+  const abs = path.join(cwd, rel);
+  fs.mkdirSync(path.dirname(abs), { recursive: true });
+  fs.writeFileSync(abs, body);
+}
+
+function writeStatusRows(rows: object[]): void {
+  write(STATUS, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+}
+
+function readStatusRows(): Array<Record<string, unknown>> {
+  return fs
+    .readFileSync(path.join(cwd, STATUS), "utf-8")
+    .trim()
+    .split("\n")
+    .filter(Boolean)
+    .map((l) => JSON.parse(l) as Record<string, unknown>);
+}
+
+function bkit(...args: string[]) {
+  const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
+    cwd,
+    env,
+    encoding: "utf-8",
+    timeout: BUDGET.testTimeout,
+  });
+  const text = res.stdout.trim();
+  const json = text ? (JSON.parse(text) as Record<string, unknown>) : undefined;
+  return { status: res.status, stdout: res.stdout, stderr: res.stderr, json };
+}
+
+beforeEach(() => {
+  cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
+  env = {
+    ...process.env,
+    BKIT_ENGINE_JOURNAL: "off",
+    GIT_AUTHOR_NAME: "test",
+    GIT_AUTHOR_EMAIL: "test@example.com",
+    GIT_COMMITTER_NAME: "test",
+    GIT_COMMITTER_EMAIL: "test@example.com",
+  };
+  git("init", "-q", "-b", "dev");
+  git("config", "commit.gpgsign", "false");
+  write("package.json", JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 2 } } } }));
+  write("src/a.ts", "export const a = 1;\n");
+  write("src/b.ts", "export const b = 2;\n");
+  git("add", ".");
+  git("commit", "-q", "-m", "base on dev");
+  git("checkout", "-q", "-b", "feat/1237-review-int");
+});
+
+afterEach(() => {
+  fs.rmSync(cwd, { recursive: true, force: true });
+});
+
+describe("bkit review CLI integration", () => {
+  it("review open prints open findings with status basis and writes artifact", () => {
+    const sha = git("rev-parse", "HEAD");
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Null dereference");
+    const key2 = findingKey("src/b.ts:1", "MEDIUM", "Missing log line");
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Null dereference",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "MEDIUM",
+            location: "src/b.ts:1",
+            title: "Missing log line",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "confirmed",
+        basis: "ran",
+        why: "reproduced with unit test",
+        evidence: { run: "pnpm bkit:test:file src/a.test.ts", files: ["src/a.ts"] },
+        sha,
+      },
+    ]);
+
+    const artifactRel = `${LOG_DIR}/build-review-open.md`;
+    const res = bkit(
+      "review",
+      "open",
+      "--step=build-challenge",
+      `--file=${STATUS}`,
+      `--artifact=${artifactRel}`,
+    );
+    expect(res.status, res.stderr).toBe(0);
+    const findings = res.json?.findings as Array<Record<string, unknown>>;
+    expect(findings).toHaveLength(2);
+    expect(findings[0]).toMatchObject({ id: "C1-1", status: "confirmed", statusBasis: "check" });
+
+    const artifact = fs.readFileSync(path.join(cwd, artifactRel), "utf-8");
+    expect(artifact).toContain("C1-1");
+    expect(artifact).toContain("confirmed");
+    expect(artifact).toContain("C1-2");
+  });
+
+  it("review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base", () => {
+    write("src/a.ts", "export const a = 2;\n");
+    git("add", "src/a.ts");
+    git("commit", "-q", "-m", "round 1 change");
+    const r1Sha = git("rev-parse", "HEAD");
+
+    // Touch src/b.ts after round 1 (in working tree/commit) -> makes check referencing src/b.ts stale.
+    write("src/b.ts", "export const b = 99;\n");
+    git("add", "src/b.ts");
+    git("commit", "-q", "-m", "round 1 fix");
+
+    const key1 = findingKey("src/b.ts:1", "HIGH", "Stale rejected finding");
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: r1Sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/b.ts:1",
+            title: "Stale rejected finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "read",
+        why: "was safe at round 1",
+        evidence: { run: "read src/b.ts", files: ["src/b.ts"] },
+        sha: r1Sha,
+      },
+    ]);
+
+    const artifactRel = `${LOG_DIR}/build-review-open-r2.md`;
+    const res = bkit(
+      "review",
+      "open",
+      "--step=build-challenge",
+      `--file=${STATUS}`,
+      "--round=2",
+      `--artifact=${artifactRel}`,
+    );
+    expect(res.status, res.stderr).toBe(0);
+    expect(res.json?.widened).toEqual(["src/b.ts"]);
+    const artifact = fs.readFileSync(path.join(cwd, artifactRel), "utf-8");
+    expect(artifact).toContain("src/b.ts");
+
+    // Unresolved base sha -> falls back to whole-run diff with [bkit-review] warning and exits 0.
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: "f".repeat(40),
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/b.ts:1",
+            title: "Stale rejected finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+    const fallback = bkit(
+      "review",
+      "open",
+      "--step=build-challenge",
+      `--file=${STATUS}`,
+      "--round=2",
+      `--artifact=${LOG_DIR}/build-review-open-fallback.md`,
+    );
+    expect(fallback.status, fallback.stderr).toBe(0);
+    expect(fallback.stderr).toContain("[bkit-review]");
+  });
+
+  it("review check records finding-check row with scrubbed capped why and normalised evidence files", () => {
+    const sha = git("rev-parse", "HEAD");
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Leak check");
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Leak check",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const res = bkit(
+      "review",
+      "check",
+      `--file=${STATUS}`,
+      "--step=build-challenge",
+      "--round=1",
+      "--attempt=1",
+      "--id=C1-1",
+      `--key=${key1}`,
+      "--result=rejected",
+      "--basis=read",
+      `--why=key AKIAIOSFODNN7EXAMPLE ${"z".repeat(600)}`,
+      `--run=https://user:secretpass@example.com/api ${"r".repeat(600)}`,
+      "--evidence-file=./src/a.ts:1",
+    );
+    expect(res.status, res.stderr).toBe(0);
+
+    const rows = readStatusRows();
+    const row = rows.at(-1) as Record<string, unknown>;
+    expect(row.type).toBe("finding-check");
+    expect(row.id).toBe("C1-1");
+    expect(row.key).toBe(key1);
+    expect(String(row.why)).not.toContain("AKIAIOSFODNN7EXAMPLE");
+    expect(String(row.why).length).toBeLessThanOrEqual(500);
+    const evidence = row.evidence as { run: string; files: string[] };
+    expect(evidence.run).not.toContain("secretpass");
+    expect(evidence.run.length).toBeLessThanOrEqual(500);
+    expect(evidence.files).toEqual(["src/a.ts"]);
+  });
+
+  it("review check replays identical retry with replayed true and refuses different result for checked finding", () => {
+    const sha = git("rev-parse", "HEAD");
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Retry test");
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Retry test",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const args = [
+      "review",
+      "check",
+      `--file=${STATUS}`,
+      "--step=build-challenge",
+      "--round=1",
+      "--attempt=1",
+      "--id=C1-1",
+      `--key=${key1}`,
+      "--result=confirmed",
+      "--basis=ran",
+      "--why=reproduced",
+      "--run=pnpm bkit:test:file src/a.test.ts",
+      "--evidence-file=src/a.ts",
+    ];
+    const first = bkit(...args);
+    expect(first.status, first.stderr).toBe(0);
+    expect(first.json?.replayed).toBe(false);
+    const countAfterFirst = readStatusRows().length;
+
+    const second = bkit(...args);
+    expect(second.status, second.stderr).toBe(0);
+    expect(second.json?.replayed).toBe(true);
+    expect(readStatusRows()).toHaveLength(countAfterFirst);
+
+    const conflict = bkit(
+      "review",
+      "check",
+      `--file=${STATUS}`,
+      "--step=build-challenge",
+      "--round=1",
+      "--attempt=1",
+      "--id=C1-1",
+      `--key=${key1}`,
+      "--result=rejected",
+      "--basis=read",
+      "--why=actually fine",
+      "--evidence-file=src/a.ts",
+    );
+    expect(conflict.status).not.toBe(0);
+    expect(conflict.stderr).toContain("[bkit-review]");
+    expect(readStatusRows()).toHaveLength(countAfterFirst);
+  });
+
+  it("review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget", () => {
+    const sha = git("rev-parse", "HEAD");
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Finding 1");
+    const key2 = findingKey("src/a.ts:2", "HIGH", "Finding 2");
+    const key3 = findingKey("src/a.ts:3", "HIGH", "Finding 3");
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Finding 1",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/a.ts:2",
+            title: "Finding 2",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-3",
+            key: key3,
+            severity: "HIGH",
+            location: "src/a.ts:3",
+            title: "Finding 3",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    // Unknown id
+    expect(
+      bkit(
+        "review",
+        "check",
+        `--file=${STATUS}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-99",
+        `--key=${key1}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=x",
+        "--evidence-file=src/a.ts",
+      ).status,
+    ).not.toBe(0);
+
+    // Key mismatch
+    expect(
+      bkit(
+        "review",
+        "check",
+        `--file=${STATUS}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key2}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=x",
+        "--evidence-file=src/a.ts",
+      ).status,
+    ).not.toBe(0);
+
+    // Out-of-set result
+    expect(
+      bkit(
+        "review",
+        "check",
+        `--file=${STATUS}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=dismissed",
+        "--basis=read",
+        "--why=x",
+        "--evidence-file=src/a.ts",
+      ).status,
+    ).not.toBe(0);
+
+    // Rejection without evidence
+    expect(
+      bkit(
+        "review",
+        "check",
+        `--file=${STATUS}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=rejected",
+        "--basis=read",
+        "--why=not a bug",
+      ).status,
+    ).not.toBe(0);
+
+    // Fill budget (maxPerGroup = 2)
+    expect(
+      bkit(
+        "review",
+        "check",
+        `--file=${STATUS}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=first",
+        "--evidence-file=src/a.ts",
+      ).status,
+    ).toBe(0);
+    expect(
+      bkit(
+        "review",
+        "check",
+        `--file=${STATUS}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-2",
+        `--key=${key2}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=second",
+        "--evidence-file=src/a.ts",
+      ).status,
+    ).toBe(0);
+
+    // Third check exceeds budget -> refused
+    const third = bkit(
+      "review",
+      "check",
+      `--file=${STATUS}`,
+      "--step=build-challenge",
+      "--round=1",
+      "--attempt=1",
+      "--id=C1-3",
+      `--key=${key3}`,
+      "--result=confirmed",
+      "--basis=ran",
+      "--why=third",
+      "--evidence-file=src/a.ts",
+    );
+    expect(third.status).not.toBe(0);
+    expect(third.stderr).toContain("[bkit-review]");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
new file mode 100644
index 000000000..b6022a6e3
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -0,0 +1,484 @@
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it } from "vitest";
+
+import { runCommand } from "../lib";
+import { reviewCommand } from "./review";
+import { findingKey } from "./review-findings";
+
+const dirs: string[] = [];
+afterEach(() => {
+  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+});
+
+function initTempRepo(maxPerGroup = 2): { dir: string; sha: string; statusFile: string } {
+  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-unit-")));
+  dirs.push(dir);
+  const env: NodeJS.ProcessEnv = {
+    ...process.env,
+    GIT_AUTHOR_NAME: "test",
+    GIT_AUTHOR_EMAIL: "test@example.com",
+    GIT_COMMITTER_NAME: "test",
+    GIT_COMMITTER_EMAIL: "test@example.com",
+  };
+  const git = (...args: string[]) => {
+    const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
+    if (res.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
+    return res.stdout.trim();
+  };
+  git("init", "-q", "-b", "feat/1237-test");
+  git("config", "commit.gpgsign", "false");
+  fs.writeFileSync(
+    path.join(dir, "package.json"),
+    JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup } } } }),
+  );
+  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
+  fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 1;\n");
+  git("add", "package.json", "src/a.ts");
+  git("commit", "-q", "-m", "init");
+  const sha = git("rev-parse", "HEAD");
+  const statusFile = path.join(dir, "docs/plans/202612/logs/1237-test/status.jsonl");
+  fs.mkdirSync(path.dirname(statusFile), { recursive: true });
+  return { dir, sha, statusFile };
+}
+
+function writeStatus(file: string, rows: object[]): void {
+  fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+}
+
+function readStatus(file: string): Array<Record<string, unknown>> {
+  return fs
+    .readFileSync(file, "utf-8")
+    .trim()
+    .split("\n")
+    .filter(Boolean)
+    .map((line) => JSON.parse(line) as Record<string, unknown>);
+}
+
+async function runReview(argv: string[], cwd: string) {
+  const out: string[] = [];
+  const err: string[] = [];
+  const code = await runCommand(["review", ...argv, "--json"], [reviewCommand], {
+    classicVerbs: new Set(),
+    cwd,
+    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+  });
+  const text = out.join("").trim();
+  const json = text ? (JSON.parse(text) as Record<string, unknown>) : undefined;
+  return { code, json, err: err.join("") };
+}
+
+describe("bkit review unit", () => {
+  it("review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks", async () => {
+    const { dir, sha, statusFile } = initTempRepo(1);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Possible null dereference");
+    const key2 = findingKey("src/a.ts:2", "HIGH", "Second possible bug");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Possible null dereference",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/a.ts:2",
+            title: "Second possible bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    // Refuses rejection without evidence.
+    const noEvidence = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=rejected",
+        "--basis=read",
+        "--why=cannot happen",
+      ],
+      dir,
+    );
+    expect(noEvidence.code).not.toBe(0);
+    expect(noEvidence.err).toContain("[bkit-review]");
+
+    // Refuses unknown id.
+    const unknownId = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-99",
+        `--key=${key1}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=reproduced",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(unknownId.code).not.toBe(0);
+
+    // Valid check: scrubs secrets, caps at 500 chars, normalises evidence.files.
+    const longWhy = `secret AKIAIOSFODNN7EXAMPLE ${"x".repeat(600)}`;
+    const longRun = `TOKEN=ghp_${"a".repeat(36)} ${"y".repeat(600)}`;
+    const checkArgs = [
+      "check",
+      `--file=${statusFile}`,
+      "--step=build-challenge",
+      "--round=1",
+      "--attempt=1",
+      "--id=C1-1",
+      `--key=${key1}`,
+      "--result=confirmed",
+      "--basis=ran",
+      `--why=${longWhy}`,
+      `--run=${longRun}`,
+      "--evidence-file=./src/a.ts:1",
+    ];
+    const first = await runReview(checkArgs, dir);
+    expect(first.code).toBe(0);
+    expect(first.json?.replayed).toBe(false);
+
+    const rowsAfterFirst = readStatus(statusFile);
+    const written = rowsAfterFirst.at(-1) as Record<string, unknown>;
+    expect(written.type).toBe("finding-check");
+    expect(String(written.why)).not.toContain("AKIAIOSFODNN7EXAMPLE");
+    expect(String(written.why).length).toBeLessThanOrEqual(500);
+    const evidence = written.evidence as { run: string; files: string[] };
+    expect(evidence.run).not.toContain(`ghp_${"a".repeat(36)}`);
+    expect(evidence.run.length).toBeLessThanOrEqual(500);
+    expect(evidence.files).toEqual(["src/a.ts"]);
+
+    // Identical retry replays without appending a duplicate row.
+    const replay = await runReview(checkArgs, dir);
+    expect(replay.code).toBe(0);
+    expect(replay.json?.replayed).toBe(true);
+    expect(readStatus(statusFile)).toHaveLength(rowsAfterFirst.length);
+
+    // Conflicting result for already-checked finding is refused.
+    const conflict = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=rejected",
+        "--basis=read",
+        "--why=changed mind",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(conflict.code).not.toBe(0);
+
+    // Budget is 1 (maxPerGroup=1): checking C1-2 is refused as over-budget.
+    const overBudget = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-2",
+        `--key=${key2}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=second check",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(overBudget.code).not.toBe(0);
+    expect(overBudget.err).toContain("[bkit-review]");
+  });
+
+  it("review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Unsettled high bug");
+    const key2 = findingKey("src/a.ts:5", "MEDIUM", "Open medium bug");
+    const planFile = path.join(dir, "docs/plans/202612/1237-test-plan.md");
+    fs.mkdirSync(path.dirname(planFile), { recursive: true });
+    fs.writeFileSync(
+      planFile,
+      [
+        "# Test Plan",
+        "",
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: Challenge Fixes (Round 1)",
+        "<!-- bkit:task 14 start -->",
+        "- [ ] **TASK 14:** Unsettled high bug",
+        "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:1` · **Round:** 1",
+        "  - **DONE WHEN:** fixed",
+        "  - **TEST FIRST:**",
+        "    - `src/a.test.ts` `handles bug` fails before fix",
+        "<!-- bkit:task 14 end -->",
+        "<!-- bkit:group 2 end -->",
+        "",
+      ].join("\n"),
+    );
+
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Unsettled high bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "MEDIUM",
+            location: "src/a.ts:5",
+            title: "Open medium bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "unsettled",
+        basis: "ran",
+        why: "could not reproduce in isolation",
+        evidence: { run: "pnpm bkit:test:file src/a.test.ts", files: ["src/a.ts"] },
+        sha,
+      },
+    ]);
+
+    const res = await runReview(
+      ["open", "--step=build-challenge", `--file=${statusFile}`, `--plan=${planFile}`],
+      dir,
+    );
+    expect(res.code).toBe(0);
+
+    const openFindings = res.json?.findings as Array<Record<string, unknown>>;
+    expect(openFindings).toHaveLength(2);
+    expect(openFindings[0]).toMatchObject({
+      id: "C1-1",
+      statusBasis: "check",
+    });
+
+    const unsettledHigh = res.json?.unsettledHigh as Array<Record<string, unknown>>;
+    expect(unsettledHigh).toHaveLength(1);
+    expect(unsettledHigh[0]).toMatchObject({
+      id: "C1-1",
+      task: 14,
+      location: "src/a.ts:1",
+      title: "Unsettled high bug",
+    });
+    const checks = unsettledHigh[0].checks as Array<Record<string, unknown>>;
+    expect(checks).toHaveLength(1);
+    expect(checks[0]).toMatchObject({
+      result: "unsettled",
+      basis: "ran",
+      why: "could not reproduce in isolation",
+    });
+  });
+
+  it("review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix", async () => {
+    const { dir, sha, statusFile } = initTempRepo(1);
+    const env: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
+    spawnSync("git", ["add", "src/a.ts"], { cwd: dir, env, encoding: "utf-8" });
+    spawnSync("git", ["commit", "-q", "-m", "round 2 change"], {
+      cwd: dir,
+      env,
+      encoding: "utf-8",
+    });
+
+    const key1 = findingKey("src/a.ts:1", "HIGH", "First possible bug");
+    const key2 = findingKey("src/a.ts:2", "HIGH", "Second possible bug");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "First possible bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/a.ts:2",
+            title: "Second possible bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: findingKey("src/a.ts:1", "HIGH", "Mismatched title"),
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "confirmed",
+        basis: "ran",
+        why: "mismatch",
+        evidence: { run: "test", files: [] },
+        sha,
+      },
+    ]);
+
+    const clampLog = path.join(dir, "tmp/bkit-clamp-1237-test-build-challenge-2.jsonl");
+    fs.mkdirSync(path.dirname(clampLog), { recursive: true });
+    fs.writeFileSync(clampLog, '{"stale":true}\n');
+
+    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2.md";
+    const openRes = await runReview(
+      [
+        "open",
+        "--step=build-challenge",
+        `--file=${statusFile}`,
+        "--round=2",
+        "--attempt=2",
+        "--reset-log",
+        `--artifact=${artifactRel}`,
+      ],
+      dir,
+    );
+    expect(openRes.code).toBe(0);
+    // Warn callback must not double-prefix [bkit-review].
+    expect(openRes.err).toContain("[bkit-review]");
+    expect(openRes.err).not.toContain("[bkit-review] [bkit-review]");
+
+    // maxChecksPerRound=1 -> second needs-validation finding is marked overBudget.
+    const findings = openRes.json?.findings as Array<Record<string, unknown>>;
+    expect(findings[0]?.overBudget).toBe(false);
+    expect(findings[1]?.overBudget).toBe(true);
+
+    // Derived clamp log was reset and holds the record with the artifact path (not "review-scope").
+    const clampLines = fs
+      .readFileSync(clampLog, "utf-8")
+      .trim()
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+    expect(clampLines).toHaveLength(1);
+    expect(clampLines[0]?.artifact).toBe(artifactRel);
+
+    // review check refuses non-positive-integer --round and --attempt with exit 2 and single prefix.
+    const badRound = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=0",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=ok",
+      ],
+      dir,
+    );
+    expect(badRound.code).toBe(2);
+    expect(badRound.err).toContain("[bkit-review]");
+    expect(badRound.err).not.toContain("[bkit-review] [bkit-review]");
+
+    const badAttempt = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=abc",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=ok",
+      ],
+      dir,
+    );
+    expect(badAttempt.code).toBe(2);
+    expect(badAttempt.err).not.toContain("[bkit-review] [bkit-review]");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
new file mode 100644
index 000000000..b2f200b22
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -0,0 +1,603 @@
+// bkit review — inspect open review findings, build round-2 scope, and record finding-check rows.
+
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as path from "node:path";
+
+import { clampLogPath } from "../../ledgers/clamp-log.js";
+import { appendLine, statusTimestamp, type StatusRow } from "../../ledgers/status.js";
+import { CommandError, EXIT, type CommandSpec } from "../lib.js";
+import { appendRecord, rawDirFor, tryWriteDiffArtifact } from "./context.js";
+import { defaultRange } from "./feature-base.js";
+import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
+import {
+  activeCheckRows,
+  activeRunRows,
+  checkStaleEvidence,
+  deriveFindingStatuses,
+  mapPlanTasksByFindingKey,
+  normalizeEvidenceFile,
+  snapshotFindings,
+  type CheckBasis,
+  type CheckResult,
+  type FindingCheckRow,
+  type SnapshotFinding,
+} from "./review-findings.js";
+import { positiveInt, str } from "./status.js";
+import { planCaps } from "./tests.js";
+import { scrubSecrets } from "./workflows.js";
+
+/** Exit code: status.jsonl does not exist. */
+export const EXIT_NO_STATUS = 21;
+/** Exit code: finding id is not in the active-run snapshot. */
+export const EXIT_NO_FINDING = 22;
+/** Exit code: finding key does not match the snapshot entry for that id. */
+export const EXIT_KEY_MISMATCH = 23;
+/** Exit code: a conflicting check result was already recorded for this finding. */
+export const EXIT_CONFLICT = 24;
+/** Exit code: per-round finding-check budget is spent. */
+export const EXIT_BUDGET_SPENT = 25;
+/** Exit code: invalid check flag value or missing evidence for rejection. */
+export const EXIT_INVALID_CHECK = 26;
+
+const CHECK_RESULTS: readonly CheckResult[] = ["confirmed", "rejected", "unsettled"];
+const CHECK_BASES: readonly CheckBasis[] = ["ran", "read"];
+const MAX_CHECK_TEXT = 500;
+
+function readStatusRows(filePath: string): StatusRow[] {
+  return fs
+    .readFileSync(filePath, "utf-8")
+    .split(/\r?\n/)
+    .map((l) => l.trim())
+    .filter(Boolean)
+    .map((l) => JSON.parse(l) as StatusRow);
+}
+
+function inferWorkflow(step: string, rows: readonly StatusRow[], explicit?: string): string {
+  if (explicit) return explicit;
+  if (step.startsWith("build-")) return "build";
+  if (step.startsWith("plan-")) return "plan";
+  if (step.startsWith("design-")) return "design";
+  for (let i = rows.length - 1; i >= 0; i--) {
+    const wf = rows[i]?.workflow;
+    if (rows[i]?.type === "workflow-started" && typeof wf === "string" && wf !== "") return wf;
+  }
+  return "build";
+}
+
+function stepPrefix(step: string): string {
+  if (step.startsWith("plan-")) return "P";
+  if (step.startsWith("design-")) return "D";
+  return "C";
+}
+
+function latestStepSnapshot(
+  active: readonly StatusRow[],
+  step: string,
+  round?: number,
+): { row?: StatusRow; findings: SnapshotFinding[]; round: number } {
+  const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
+  const matching =
+    round !== undefined
+      ? (stepRows.filter((r) => r.round === round).at(-1) ?? stepRows.at(-1))
+      : stepRows.at(-1);
+  if (!matching) return { findings: [], round: round ?? 1 };
+  const rowRound = typeof matching.round === "number" ? matching.round : 1;
+  const raw = matching.challengeFindings ?? matching.reviewFindings;
+  const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
+  return { row: matching, findings, round: rowRound };
+}
+
+function headSha(cwd: string): string {
+  const res = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" });
+  return res.status === 0 ? res.stdout.trim() : "";
+}
+
+function commitResolves(cwd: string, sha: string): boolean {
+  if (!sha) return false;
+  const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", `${sha}^{commit}`], {
+    cwd,
+    encoding: "utf-8",
+  });
+  return res.status === 0;
+}
+
+function sameFiles(a: readonly string[], b: readonly string[]): boolean {
+  if (a.length !== b.length) return false;
+  const sa = [...a].sort();
+  const sb = [...b].sort();
+  return sa.every((v, i) => v === sb[i]);
+}
+
+function deriveFid(filePath: string, explicit?: string): string | undefined {
+  if (explicit !== undefined && explicit !== "") return explicit;
+  const dir = path.dirname(filePath);
+  if (path.basename(path.dirname(dir)) === "logs") {
+    const name = path.basename(dir);
+    if (name && name !== "." && name !== "..") return name;
+  }
+  return undefined;
+}
+
+function stripReviewPrefix(msg: string): string {
+  return msg.replace(/^\[bkit-review\]\s*/, "");
+}
+
+function renderOpenArtifact(opts: {
+  step: string;
+  round: number;
+  openFindings: Array<{
+    id: string;
+    severity: string;
+    status: string;
+    statusBasis?: string;
+    location: string;
+    title: string;
+    checks: FindingCheckRow[];
+  }>;
+  widened: string[];
+  diffText?: string;
+  widenedDiffs: Array<{ file: string; diff: string }>;
+}): string {
+  const lines: string[] = [
+    `# Open Review Findings (${opts.step}, round ${opts.round})`,
+    "",
+    "## Open Findings",
+    "",
+  ];
+  if (opts.openFindings.length === 0) {
+    lines.push("None.");
+  } else {
+    for (const f of opts.openFindings) {
+      const basis = f.statusBasis ? ` (${f.statusBasis})` : "";
+      lines.push(`- **${f.id}** [${f.severity}] \`${f.location}\` — ${f.title}`);
+      lines.push(`  - **Status:** ${f.status}${basis}`);
+      for (const c of f.checks) {
+        lines.push(`  - **Check (${c.result}/${c.basis}):** ${c.why}`);
+      }
+    }
+  }
+  if (opts.diffText) {
+    lines.push("", `## Round ${opts.round} Scope Diff`, "", opts.diffText.trimEnd());
+  }
+  if (opts.widened.length > 0) {
+    lines.push("", "## Widened Files (Stale Evidence)", "");
+    for (const file of opts.widened) lines.push(`- \`${file}\``);
+    for (const w of opts.widenedDiffs) {
+      if (w.diff.trim()) {
+        lines.push("", `### \`${w.file}\``, "", "```diff", w.diff.trimEnd(), "```");
+      }
+    }
+  }
+  lines.push("");
+  return lines.join("\n");
+}
+
+export const reviewCommand: CommandSpec = {
+  noun: "review",
+  summary:
+    "Inspect open review findings, build round-2 scope, and record engine-validated finding-check rows.",
+  verbs: {
+    open: {
+      summary:
+        "Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact.",
+      use: "workflow",
+      flags: [
+        {
+          name: "step",
+          type: "string",
+          required: true,
+          help: "review step name (e.g. build-challenge)",
+        },
+        { name: "file", type: "string", required: true, help: "path to the run's status.jsonl" },
+        { name: "plan", type: "string", help: "path to the feature plan markdown" },
+        {
+          name: "artifact",
+          type: "string",
+          help: "path to write the reviewer-readable markdown artifact",
+        },
+        {
+          name: "round",
+          type: "string",
+          help: "review round number (defaults to latest recorded round)",
+        },
+        {
+          name: "workflow",
+          type: "string",
+          help: "workflow name (inferred from step/status when omitted)",
+        },
+        {
+          name: "log",
+          type: "string",
+          help: "clamp record log path (or derive it from --fid and --step)",
+        },
+        {
+          name: "fid",
+          type: "string",
+          help: "feature id, for the derived clamp log path and raw outbox dir",
+        },
+        {
+          name: "attempt",
+          type: "string",
+          help: "attempt, appended to the derived clamp log path",
+        },
+        {
+          name: "reset-log",
+          type: "boolean",
+          help: "empty the clamp log first (the step's first writer)",
+        },
+      ],
+      output: {
+        step: "the review step",
+        round: "the round evaluated",
+        findings: "open findings with derived status, statusBasis, and check history",
+        unsettledHigh:
+          "still-unsettled HIGH/CRITICAL findings with plan task numbers and check history",
+        widened: "normalised repo-relative files widened into scope due to stale check evidence",
+        artifact: "written artifact path when --artifact was passed",
+        fallbackWholeDiff:
+          "true when round-2 base commit was unresolved and fell back to whole-run diff",
+      },
+      exitCodes: {
+        [EXIT_NO_STATUS]: "status.jsonl does not exist",
+      },
+      run: (ctx) => {
+        const step = String(ctx.flags.step);
+        const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
+        const requestedRound = positiveInt(ctx.flags.round, "round");
+        const attempt = positiveInt(ctx.flags.attempt, "attempt");
+        const fid = deriveFid(filePath, str(ctx.flags.fid));
+        const explicitLog = str(ctx.flags.log);
+        const log =
+          explicitLog !== undefined
+            ? path.resolve(ctx.cwd, explicitLog)
+            : fid !== undefined
+              ? clampLogPath(ctx.cwd, fid, step, attempt)
+              : undefined;
+        if (!fs.existsSync(filePath)) {
+          throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
+        }
+        if (ctx.flags.resetLog === true) {
+          if (log === undefined) {
+            throw new CommandError(
+              EXIT.USAGE,
+              "--reset-log needs --log, or --fid (or a logs/<fid>/status.jsonl --file)",
+            );
+          }
+          fs.mkdirSync(path.dirname(log), { recursive: true });
+          fs.writeFileSync(log, "");
+        }
+        const rows = readStatusRows(filePath);
+        const workflow = inferWorkflow(
+          step,
+          rows,
+          ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined,
+        );
+        const active = activeRunRows(rows, workflow);
+        const snap = latestStepSnapshot(active, step, requestedRound);
+        const targetRound = requestedRound ?? snap.round;
+
+        let planTasks: PlanTaskBlock[] = [];
+        if (ctx.flags.plan !== undefined) {
+          const planPath = path.resolve(ctx.cwd, String(ctx.flags.plan));
+          if (fs.existsSync(planPath)) {
+            planTasks = parsePlanBlocks(fs.readFileSync(planPath, "utf-8")).tasks;
+          }
+        }
+        const taskByKey = mapPlanTasksByFindingKey(planTasks, ctx.cwd);
+
+        const logWarn = (m: string) => ctx.log(stripReviewPrefix(m));
+        const checks = activeCheckRows(rows, workflow, step);
+        const stale = checkStaleEvidence(checks, ctx.cwd, logWarn);
+        const derived = deriveFindingStatuses({
+          findings: snap.findings,
+          rows,
+          workflow,
+          step,
+          round: targetRound,
+          planTasks,
+          maxChecksPerRound: planCaps(ctx.cwd).maxPerGroup,
+          staleIds: stale.staleIds,
+          cwd: ctx.cwd,
+          warn: logWarn,
+        });
+
+        const openFindings = derived.findings.filter(
+          (f) => f.status !== "rejected" && f.status !== "accepted",
+        );
+        const unsettledHigh = derived.findings
+          .filter((f) => f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH"))
+          .map((f) => ({
+            id: f.id,
+            key: f.key,
+            severity: f.severity,
+            ...(taskByKey.get(f.key) !== undefined ? { task: taskByKey.get(f.key)!.task } : {}),
+            location: f.location,
+            title: f.title,
+            status: f.status,
+            checks: f.checks,
+          }));
+
+        let fallbackWholeDiff = false;
+        let diffText: string | undefined;
+        const widenedDiffs: Array<{ file: string; diff: string }> = [];
+
+        if (ctx.flags.artifact !== undefined) {
+          const artifactArg = String(ctx.flags.artifact);
+          const artifactAbs = path.resolve(ctx.cwd, artifactArg);
+          fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
+          if (targetRound >= 2) {
+            const r1Row =
+              active
+                .filter((r) => r.type === "step-done" && r.step === step && r.round === 1)
+                .at(-1) ?? snap.row;
+            const baseSha =
+              typeof r1Row?.parentSha === "string"
+                ? r1Row.parentSha
+                : typeof r1Row?.commit === "string"
+                  ? r1Row.commit
+                  : "";
+            let range: string | null = null;
+            if (commitResolves(ctx.cwd, baseSha)) {
+              range = `${baseSha}..HEAD`;
+            } else {
+              fallbackWholeDiff = true;
+              ctx.log(
+                `round-${targetRound} base commit "${baseSha || "missing"}" unresolved; falling back to whole-run diff`,
+              );
+              try {
+                range = defaultRange(ctx.cwd).range;
+              } catch {
+                range = null;
+              }
+            }
+            if (range !== null) {
+              const written = tryWriteDiffArtifact(
+                ctx.cwd,
+                artifactAbs,
+                artifactArg,
+                range,
+                undefined,
+                { rawDir: rawDirFor(ctx.cwd, fid) },
+              );
+              if (written.ok) {
+                if (log !== undefined) appendRecord(log, written.result.record);
+                if (fs.existsSync(artifactAbs)) {
+                  diffText = fs.readFileSync(artifactAbs, "utf-8");
+                }
+              } else {
+                ctx.log(`${artifactArg}: ${written.error}`);
+              }
+            }
+            for (const file of stale.staleFiles) {
+              const ref = commitResolves(ctx.cwd, baseSha) ? baseSha : "HEAD";
+              const res = spawnSync("git", ["diff", ref, "--", file], {
+                cwd: ctx.cwd,
+                encoding: "utf-8",
+              });
+              widenedDiffs.push({ file, diff: res.status === 0 ? res.stdout : "" });
+            }
+          }
+          fs.writeFileSync(
+            artifactAbs,
+            renderOpenArtifact({
+              step,
+              round: targetRound,
+              openFindings,
+              widened: stale.staleFiles,
+              diffText,
+              widenedDiffs,
+            }),
+          );
+        }
+
+        ctx.emit({
+          step,
+          round: targetRound,
+          findings: openFindings,
+          unsettledHigh,
+          widened: stale.staleFiles,
+          ...(ctx.flags.artifact !== undefined ? { artifact: String(ctx.flags.artifact) } : {}),
+          fallbackWholeDiff,
+        });
+        return EXIT.OK;
+      },
+    },
+    check: {
+      summary:
+        "Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement.",
+      use: "workflow",
+      flags: [
+        { name: "file", type: "string", required: true, help: "path to the run's status.jsonl" },
+        {
+          name: "step",
+          type: "string",
+          required: true,
+          help: "review step name (e.g. build-challenge)",
+        },
+        { name: "round", type: "string", required: true, help: "review round number" },
+        { name: "attempt", type: "string", required: true, help: "step attempt number" },
+        { name: "id", type: "string", required: true, help: "finding id (e.g. C1-1)" },
+        {
+          name: "key",
+          type: "string",
+          required: true,
+          help: "finding key (location|severity|title)",
+        },
+        {
+          name: "result",
+          type: "string",
+          required: true,
+          help: "check result: confirmed|rejected|unsettled",
+        },
+        { name: "basis", type: "string", required: true, help: "check basis: ran|read" },
+        {
+          name: "why",
+          type: "string",
+          required: true,
+          help: "short explanation of the check result (scrubbed, max 500 chars)",
+        },
+        {
+          name: "run",
+          type: "string",
+          help: "command or check run summary (scrubbed, max 500 chars)",
+        },
+        {
+          name: "evidence-file",
+          type: "string",
+          repeatable: true,
+          help: "repo-relative file path inspected or tested",
+        },
+        {
+          name: "workflow",
+          type: "string",
+          help: "workflow name (inferred from step/status when omitted)",
+        },
+      ],
+      output: {
+        row: "the finding-check status row",
+        replayed: "true when an identical check row was already recorded in the active run",
+        checksUsed: "number of deduplicated checks used in this round",
+        maxChecksPerRound: "per-round check budget (bkit.workflows.tasks.maxPerGroup)",
+      },
+      exitCodes: {
+        [EXIT_NO_STATUS]: "status.jsonl does not exist",
+        [EXIT_NO_FINDING]: "finding id not found in active-run snapshot",
+        [EXIT_KEY_MISMATCH]: "finding key does not match snapshot entry",
+        [EXIT_CONFLICT]: "a different check result was already recorded for this finding",
+        [EXIT_BUDGET_SPENT]: "per-round check budget is exhausted",
+        [EXIT_INVALID_CHECK]: "invalid result/basis/why or missing evidence for rejection",
+      },
+      run: (ctx) => {
+        const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
+        const step = String(ctx.flags.step);
+        const round = positiveInt(ctx.flags.round, "round")!;
+        const attempt = positiveInt(ctx.flags.attempt, "attempt")!;
+        const id = String(ctx.flags.id);
+        const key = String(ctx.flags.key);
+        const resultRaw = String(ctx.flags.result);
+        const basisRaw = String(ctx.flags.basis);
+        const whyRaw = String(ctx.flags.why ?? "").trim();
+        const runRaw = ctx.flags.run !== undefined ? String(ctx.flags.run) : "";
+        const rawFiles = (ctx.flags.evidenceFile as string[] | undefined) ?? [];
+
+        if (!CHECK_RESULTS.includes(resultRaw as CheckResult)) {
+          throw new CommandError(
+            EXIT_INVALID_CHECK,
+            `invalid --result "${resultRaw}"; expected confirmed|rejected|unsettled`,
+          );
+        }
+        if (!CHECK_BASES.includes(basisRaw as CheckBasis)) {
+          throw new CommandError(
+            EXIT_INVALID_CHECK,
+            `invalid --basis "${basisRaw}"; expected ran|read`,
+          );
+        }
+        if (whyRaw === "") {
+          throw new CommandError(EXIT_INVALID_CHECK, "--why must be non-empty");
+        }
+        const result = resultRaw as CheckResult;
+        const basis = basisRaw as CheckBasis;
+        const evidenceFiles = [
+          ...new Set(rawFiles.map((f) => normalizeEvidenceFile(f, ctx.cwd)).filter(Boolean)),
+        ];
+        if (result === "rejected" && evidenceFiles.length === 0 && runRaw.trim() === "") {
+          throw new CommandError(
+            EXIT_INVALID_CHECK,
+            "--result=rejected requires evidence (--evidence-file or --run)",
+          );
+        }
+        if (!fs.existsSync(filePath)) {
+          throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
+        }
+
+        const rows = readStatusRows(filePath);
+        const workflow = inferWorkflow(
+          step,
+          rows,
+          ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined,
+        );
+        const active = activeRunRows(rows, workflow);
+        const snap = latestStepSnapshot(active, step, round);
+        const target = snap.findings.find((f) => f.id === id);
+        if (!target) {
+          throw new CommandError(
+            EXIT_NO_FINDING,
+            `unknown finding id "${id}" in active-run ${step} snapshot`,
+          );
+        }
+        if (target.key !== key) {
+          throw new CommandError(
+            EXIT_KEY_MISMATCH,
+            `key mismatch for ${id}: expected "${target.key}", got "${key}"`,
+          );
+        }
+
+        const why = scrubSecrets(whyRaw, ctx.cwd).slice(0, MAX_CHECK_TEXT);
+        const run = runRaw ? scrubSecrets(runRaw, ctx.cwd).slice(0, MAX_CHECK_TEXT) : "";
+        const maxChecksPerRound = planCaps(ctx.cwd).maxPerGroup;
+        const existingRoundChecks = activeCheckRows(rows, workflow, step).filter(
+          (c) => c.round === round,
+        );
+
+        const existingForFinding = existingRoundChecks.filter((c) => c.id === id && c.key === key);
+        for (const prev of existingForFinding) {
+          const prevFiles = Array.isArray(prev.evidence?.files)
+            ? prev.evidence.files.map((f) => normalizeEvidenceFile(f, ctx.cwd))
+            : [];
+          if (
+            prev.result === result &&
+            prev.basis === basis &&
+            prev.why === why &&
+            (prev.evidence?.run ?? "") === run &&
+            sameFiles(prevFiles, evidenceFiles)
+          ) {
+            ctx.emit({
+              row: prev,
+              replayed: true,
+              checksUsed: existingRoundChecks.length,
+              maxChecksPerRound,
+            });
+            return EXIT.OK;
+          }
+        }
+        if (existingForFinding.length > 0) {
+          throw new CommandError(
+            EXIT_CONFLICT,
+            `conflicting check result for ${id}: already recorded "${existingForFinding.at(-1)!.result}"`,
+          );
+        }
+        if (existingRoundChecks.length >= maxChecksPerRound) {
+          throw new CommandError(
+            EXIT_BUDGET_SPENT,
+            `check budget spent for round ${round} (${existingRoundChecks.length}/${maxChecksPerRound})`,
+          );
+        }
+
+        const row: FindingCheckRow = {
+          type: "finding-check",
+          workflow,
+          at: statusTimestamp(),
+          id,
+          key,
+          step,
+          round,
+          attempt,
+          result,
+          basis,
+          why,
+          evidence: { run, files: evidenceFiles },
+          sha: headSha(ctx.cwd),
+        };
+        fs.appendFileSync(filePath, appendLine(row));
+        ctx.emit({
+          row,
+          replayed: false,
+          checksUsed: existingRoundChecks.length + 1,
+          maxChecksPerRound,
+        });
+        return EXIT.OK;
+      },
+    },
+  },
+};
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index e2928510b..61e6b1e41 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -552,6 +552,7 @@ export const MARK_ROWS: ReadonlySet<string> = new Set([
   "correction-candidate",
   "correction-succeeded",
   "decision-answer",
+  "finding-check",
 ]);
 
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 41dd6f372..9a5a9d732 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -1756,6 +1756,22 @@ describe("bkit status row", () => {
     }
   });
 
+  it("status row refuses finding-check and points to review check", async () => {
+    const file = log([started("build", "2026-10-01T00:00:00Z")]);
+    const before = fs.readFileSync(file, "utf-8");
+    const r = await run([
+      "status",
+      "row",
+      `--file=${file}`,
+      "--workflow=build",
+      "--type=finding-check",
+      "--field=id=C1-1",
+    ]);
+    expect(r.code).toBe(2);
+    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("review check");
+    expect(fs.readFileSync(file, "utf-8")).toBe(before);
+  });
+
   it("refuses --type=auto-decision and names bkit decisions record", async () => {
     const file = log([started("design", "2026-10-01T00:00:00Z")]);
     const before = fs.readFileSync(file, "utf-8");
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index edce339f0..c3b4c443a 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -1200,7 +1200,7 @@ export const statusCommand: CommandSpec = {
         if (ENGINE_ROW_TYPES.has(type))
           throw new CommandError(
             EXIT.USAGE,
-            `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`,
+            `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : type === "finding-check" ? "`review check`" : "`decisions apply` or `decisions record`"}`,
           );
         const fields = Object.fromEntries(
           ((ctx.flags.field as string[] | undefined) ?? []).map(extraField),
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 9f8ab5377..2a051bfe1 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -49,7 +49,16 @@ import type { AskPoint } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
-import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
+import {
+  countedItems,
+  findingGoal,
+  mergeFindings,
+  parseFindings,
+  reportSection,
+  reviewSectionText,
+  sectionLines,
+  type ReportLine,
+} from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
 import {
@@ -84,7 +93,7 @@ import {
   postForVerb,
   type TrackerOutcome,
 } from "./tracker.js";
-import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
+import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
 import {
   PLAN_TASKS_STEP,
   isGitObjectSha,
@@ -414,38 +423,6 @@ export function readHeader(
 const listContent = (line: string): string =>
   line.trim().replace(/^(?:[-+*]|\d+[.)])(?:\s+|$)(?:\[[ xX]\](?:\s+|$))?/, "");
 
-const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");
-
-/**
- * Read section evidence outside comments, leaving quoted inline examples intact. Fenced
- * lines read as blank, or as written when `keepFenced`; the line count never changes.
- */
-function reviewSectionText(
-  report: string,
-  keepFenced = false,
-): { text: string; openComment: boolean } {
-  let fence: string | null = null;
-  let openComment = false;
-  const lines = report.split(/\r?\n/).map((line) => {
-    if (openComment) {
-      const end = line.indexOf("-->");
-      if (end < 0) return "";
-      openComment = false;
-      line = line.slice(end + 3);
-    } else {
-      const previous = fence;
-      fence = nextFence(line, fence);
-      if (previous !== null || fence !== null) return keepFenced ? line : "";
-    }
-    return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
-      if (!token.startsWith("<!--")) return token;
-      openComment = token.indexOf("-->", 4) < 0;
-      return "";
-    });
-  });
-  return { text: lines.join("\n"), openComment };
-}
-
 /** A line's text without emphasis, brackets and a final period; code-span backticks stay. */
 const plainText = (text: string): string =>
   text
@@ -1416,38 +1393,11 @@ function continueCheck(cwd: string, decisionFile: string | undefined, statusFile
     : { check, ok: false, detail: `${decisionFile}: ${problem}` };
 }
 
-/** One line of a report, numbered from 1 in the file. */
-interface ReportLine {
-  line: number;
-  text: string;
-}
-
-/** The non-blank lines of a report section, read outside comments and code fences. */
-function sectionLines(report: string, heading: string): ReportLine[] {
-  const section = reportSection(reviewSectionText(report).text, heading);
-  return section.body
-    .split("\n")
-    .map((text, i) => ({ line: section.line + i, text }))
-    .filter((l) => l.text.trim() !== "");
-}
-
-/** A list item: a `-`, `*` or `+` marker, or a number with `.` or `)`. */
-const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s/;
-/** `None` alone, or as the only text of a list item. */
-const NONE_LINE = /^(?:(?:[-*+]|\d+[.)])\s+)?None\.?\s*$/;
 /** A gap line's ending once emphasis and code-span backticks are dropped. */
 const FIXABLE_END = /Fixable:\s*(true|false)\.?$/;
 /** A line naming the `Fixable` field, emphasis or a code span allowed before its colon. */
 const FIXABLE_FIELD = /\bFixable[*`]*:/;
 
-/** The top-level items under `heading`, or the first top-level line that is neither an item nor `None`. */
-function countedItems(report: string, heading: string): { items: number; odd?: ReportLine } {
-  const lines = sectionLines(report, heading).filter(
-    (l) => !/^\s/.test(l.text) && !NONE_LINE.test(l.text),
-  );
-  return { items: lines.length, odd: lines.find((l) => !LIST_ITEM.test(l.text)) };
-}
-
 /** The gap-count line the prompt allows first: a number then `gap(s)`, or `Gap(s):` / `Gap count:` then a number. */
 const GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;
 
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.ts b/.bkit/core/engine/commands/workflow/summary-findings.ts
index bf9a9bef2..d333c4cd4 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.ts
@@ -1,13 +1,13 @@
+import { matchesChallengeDeferral } from "./challenge.js";
 import {
   parseFindings,
   mergeFindings,
   normalizeLocation,
   findingKey,
-  matchesChallengeDeferral,
   findingGoal,
   snapshotFindings,
   type Finding,
-} from "./challenge.js";
+} from "./review-findings.js";
 import type { PlanTaskBlock } from "./plan-blocks.js";
 import type { SummaryInput } from "./summary.js";
 import { decisionItems } from "./open-decision.js";
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index d081ec9df..c8707240c 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -402,7 +402,7 @@ const TOKEN_SHAPES: Array<[RegExp, string]> = [
 ];
 
 /** Credentials, URL passwords and local account paths replaced in `input`. */
-function scrubSecrets(input: string, cwd: string): string {
+export function scrubSecrets(input: string, cwd: string): string {
   let text = input;
   const values: Array<[string, string]> = [];
   for (const [name, value] of Object.entries(process.env)) {
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 5ffa8543d..cc21d553d 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -518,11 +518,12 @@ export function fold(events: StatusEvent[]): WorkflowRun[] {
 // rows it skips (runtime-resolved, transport-fallback, close-transport, ...).
 export type StatusRow = { type: string } & Record<string, unknown>;
 
-/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
+/** Row types only the engine appends: `decisions counts`, `decisions apply`, `decisions record`, `ledgers append --ledger=decisions`, and `review check`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES: ReadonlySet<string> = new Set([
   "decision-counts",
   "decision-answer",
   "decision-ledger-append",
+  "finding-check",
 ]);
 
 /** The row `ledgers append --ledger=decisions` writes into a run's `status.jsonl` for each decision revision it appended. */
diff --git a/.bkit/version b/.bkit/version
index b42fabf64..a34db97db 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "306d560a46ad73c99a97f9b95cd175dab686649bc2259dd1f429f407bc7b99b0",
+    ".bkit/cli.md": "b8bd2bdee65cb34dcfd41feedac05d0b6f35c59d9339712ef3c240e36e8041d4",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/DETAILS.md b/DETAILS.md
index 4bddc977e..fe9511586 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2496 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2552 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -355,7 +355,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|570| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|578| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
diff --git a/dist/commands/registry.js b/dist/commands/registry.js
index 85c998564..9cf90630a 100644
--- a/dist/commands/registry.js
+++ b/dist/commands/registry.js
@@ -21,6 +21,7 @@ import { locksCommand } from "./workflow/locks.js";
 import { plansCommand } from "./workflow/plans.js";
 import { prsCommand } from "./workflow/prs.js";
 import { repoCommand } from "./workflow/repo.js";
+import { reviewCommand } from "./workflow/review.js";
 import { roadmapCommand } from "./workflow/roadmap.js";
 import { runsCommand } from "./workflow/runs.js";
 import { runtimeCommand } from "./workflow/runtime.js";
@@ -41,6 +42,7 @@ export const COMMANDS = [
     fidsCommand,
     testsCommand,
     challengeCommand,
+    reviewCommand,
     decisionsCommand,
     locksCommand,
     workflowsCommand,
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 1b3748a72..e2a51c07d 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -29,13 +29,15 @@ import { EXIT_BASE, diffNumstat } from "./context.js";
 import { defaultRange } from "./feature-base.js";
 import { decisionItems } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
-import { challengeGroupTitle, derivedTestMatrix, nextFence, parsePlanBlocks, spansOf, TASK_HEAD, testTier, } from "./plan-blocks.js";
+import { challengeGroupTitle, derivedTestMatrix, parsePlanBlocks, spansOf, testTier, } from "./plan-blocks.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { activeRunStart, grantCount, loopTrend } from "./counters.js";
 import { runStatusRows } from "./run-facts.js";
 import { readStatusEvents } from "./status.js";
 import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
 import { ledgerRows } from "./workflows.js";
+import { EXIT_OLD_FORMAT, SEVERITY_ORDER, fencedLines, findingGoal, findingKey, mergeFindings, metaFields, normalizeLocation, normalizedTitle, parseFindings, reportSection, snapshotFindings, } from "./review-findings.js";
+export { EXIT_OLD_FORMAT, fencedLines, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reportSection, snapshotFindings, };
 /**
  * The most tasks one merge writes: four full groups. More fresh findings than this write
  * nothing and route to the Decision Pause, where the owner picks what to fix.
@@ -43,8 +45,6 @@ import { ledgerRows } from "./workflows.js";
 export const maxChallengeTasks = (caps) => 4 * caps.maxPerGroup;
 /** Exit code: a `--report` file does not exist. */
 export const EXIT_NO_REPORT = 21;
-/** Exit code: a report is not in task-block form. */
-export const EXIT_OLD_FORMAT = 22;
 /** Exit code: the merged plan fails the plan check; nothing was written. */
 export const EXIT_PLAN_CHECK = 23;
 /** A diff under both limits is small: the security reviewer (challenge-2) runs alone. */
@@ -60,164 +60,7 @@ export function challengeGate(stat, limit = CHALLENGE_SMALL) {
             agents: ["bkit-build-challenge-1", "bkit-build-challenge-2"],
         };
 }
-const SEVERITY_ORDER = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
 const rank = (s) => SEVERITY_ORDER.indexOf(s);
-const GOAL_MARKS = ["in", "out", "unnamed-attacker"];
-/** A finding block's line `**Severity:** … · **Class:** … · **Fixable:** … · **Location:** …`. */
-const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal):\*\*/g;
-/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line: the first line after the TASK title line that carries a field. */
-function metaFields(text) {
-    const values = new Map();
-    const lines = text.split("\n");
-    const title = lines.findIndex((line) => TASK_HEAD.test(line));
-    for (const line of lines.slice(title + 1)) {
-        const hits = [...line.matchAll(META)];
-        if (hits.length === 0)
-            continue;
-        hits.forEach((h, i) => {
-            const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
-            values.set(h[1], value.trim().replace(/[\s·]+$/, ""));
-        });
-        break;
-    }
-    return values;
-}
-/** A task block's TEST FIRST entries, each the sub-bullet's text as written. */
-function testEntries(block) {
-    const lines = block.text.split("\n");
-    const at = (line) => lines[line - block.line].trim()
-        .replace(/^- /, "")
-        .replace(/^\*\*TEST FIRST:\*\*\s*/, "");
-    const tf = block.testFirst;
-    if (tf === undefined)
-        return [];
-    return [...tf.tests.map((t) => t.line), ...tf.malformed].sort((a, b) => a - b).map(at);
-}
-/** `path:line` from a location value, the path repo-relative and normalised; null when none. */
-export function normalizeLocation(raw, cwd) {
-    const m = /`?([^`\s]+?):(\d+)/.exec(raw);
-    if (!m)
-        return null;
-    let p = m[1].replace(/\\/g, "/");
-    if (path.isAbsolute(p))
-        p = path.relative(cwd, p).split(path.sep).join("/");
-    p = path.posix.normalize(p).replace(/^\.\//, "");
-    return `${p}:${Number(m[2])}`;
-}
-/** The header line `{name}: value` above `<!-- verdict:end -->`, or undefined. */
-const headerValue = (text, name) => new RegExp(`^${name}:\\s*(\\S+)`, "m").exec(text.split("<!-- verdict:end -->")[0])?.[1];
-/** For each line, whether it sits inside a code fence (the fence lines themselves count as inside). */
-export function fencedLines(lines) {
-    let open = null;
-    return lines.map((line) => {
-        const next = nextFence(line, open);
-        const fenced = open !== null || next !== null;
-        open = next;
-        return fenced;
-    });
-}
-/** The section of a report under `heading` (`## Name`) and its first line's number (1-based); "" when none. A fenced `## ` line neither starts nor ends a section. */
-export function reportSection(text, heading) {
-    const lines = text.split("\n");
-    const fenced = fencedLines(lines);
-    const start = lines.findIndex((l, i) => !fenced[i] && (l === heading || l.startsWith(`${heading} `)));
-    if (start < 0)
-        return { body: "", line: 0 };
-    const end = lines.findIndex((l, i) => i > start && !fenced[i] && /^## /.test(l));
-    return { body: lines.slice(start + 1, end < 0 ? undefined : end).join("\n"), line: start + 2 };
-}
-/** The group wrapper a Findings Log gets when the reviewer wrote task blocks only. */
-const WRAP = ["<!-- bkit:group 1 start -->", "### TASK GROUP 1: Findings"];
-/**
- * One report's findings: each task block under `## Findings Log` (read through
- * `parsePlanBlocks`; a log with no group marker is read as one group) with its
- * `Severity`, `Fixable` and `Location` line and its DONE WHEN field. Refused (exit 22):
- * a header naming findings with no task block, a block format error (old `**Task N:**`
- * task lines included), or a block missing one of those fields.
- */
-export function parseFindings(text, source, cwd) {
-    const log = reportSection(text, "## Findings Log");
-    const wrapped = !/<!--\s*bkit:group\s/.test(log.body);
-    const body = wrapped ? [...WRAP, log.body, "<!-- bkit:group 1 end -->"].join("\n") : log.body;
-    const blocks = parsePlanBlocks(body);
-    const fileLine = (line) => log.line + line - 1 - (wrapped ? WRAP.length : 0);
-    const notBlocks = (why) => new CommandError(EXIT_OLD_FORMAT, `${source}: ${why} — the report is not in task-block form; re-run the challenge`);
-    const error = blocks.errors[0];
-    if (error !== undefined)
-        throw notBlocks(`line ${fileLine(error.line)}: ${error.message}`);
-    const verdict = headerValue(text, "Verdict");
-    const failures = Number(headerValue(text, "Failures") ?? 0);
-    if (blocks.tasks.length === 0 && (verdict !== "PASS" || failures > 0))
-        throw notBlocks(`verdict ${verdict ?? "missing"} but no task block under ## Findings Log`);
-    return blocks.tasks.map((block) => {
-        const values = metaFields(block.text);
-        const refuse = (why) => new CommandError(EXIT_OLD_FORMAT, `${source}: finding TASK ${block.task} ${why}`);
-        const severity = values.get("Severity")?.split(/\s/)[0];
-        if (!SEVERITY_ORDER.includes(severity))
-            throw refuse("has no **Severity:** CRITICAL|HIGH|MEDIUM|LOW");
-        const fixable = values.get("Fixable")?.split(/\s/)[0];
-        if (fixable !== "true" && fixable !== "false")
-            throw refuse("has no **Fixable:** true|false");
-        const location = normalizeLocation(values.get("Location") ?? "", cwd);
-        if (location === null)
-            throw refuse("has no **Location:** path:line");
-        const doneWhen = block.doneWhen ?? "";
-        if (doneWhen === "")
-            throw refuse("has no **DONE WHEN:**");
-        const cls = values.get("Class")?.split(/\s/)[0];
-        const goal = values.get("Goal")?.split(/\s/)[0];
-        if (goal !== undefined && !GOAL_MARKS.includes(goal))
-            throw refuse("has a **Goal:** other than in|out|unnamed-attacker");
-        return {
-            severity: severity,
-            ...(goal ? { goal: goal } : {}),
-            ...(cls ? { cls } : {}),
-            fixable: fixable === "true",
-            location,
-            title: block.title || `Challenge finding at ${location}`,
-            doneWhen,
-            tests: testEntries(block),
-        };
-    });
-}
-/**
- * Whether a finding is built (`in`) or deferred (`out`). `CRITICAL` and `HIGH` always
- * count as in goal; an unnamed-attacker finding below `HIGH` and an `out` finding are out;
- * an unmarked finding is in.
- */
-export function findingGoal(f) {
-    if (f.severity === "CRITICAL" || f.severity === "HIGH")
-        return "in";
-    return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
-}
-/** How strongly a mark keeps a repeated finding in goal. */
-const goalStrength = (goal) => goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
-/**
- * The reports' findings as one list, deduped by location, severity and normalized title.
- * A repeat keeps the first payload and is not fixable when either says so. Findings at an accepted
- * location are dropped and counted.
- */
-export function mergeFindings(reports, accepted) {
-    const byFinding = new Map();
-    for (const f of reports.flat()) {
-        const key = findingKey(f.location, f.severity, f.title);
-        const prior = byFinding.get(key);
-        if (prior === undefined) {
-            byFinding.set(key, f);
-            continue;
-        }
-        const kept = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
-        const { goal: _drop, ...rest } = prior;
-        byFinding.set(key, {
-            ...rest,
-            ...(kept.goal ? { goal: kept.goal } : {}),
-            fixable: prior.fixable && f.fixable,
-        });
-    }
-    const all = [...byFinding.values()];
-    const findings = all.filter((f) => !accepted.has(f.location));
-    return { findings, dropped: all.length - findings.length };
-}
 /**
  * Locations named in a `Decision: Accept` item of any `build-decision-*.md` in `logDir`, the
  * decision read by `parseDecisionItems` (so `Decision: A) Accept …` counts). An
@@ -371,34 +214,6 @@ function planProblems(text, written, added, caps) {
     }
     return problems;
 }
-/**
- * The entries of a `challengeFindings` snapshot, or `undefined` when it is not an array of
- * `{severity, location, title}` entries. An entry with no `goal` resolves as `findingGoal`
- * does for its severity.
- */
-export function snapshotFindings(value) {
-    if (!Array.isArray(value))
-        return undefined;
-    const out = [];
-    for (const f of value) {
-        if (f === null || typeof f !== "object")
-            return undefined;
-        const e = f;
-        if (!SEVERITY_ORDER.includes(e.severity) ||
-            typeof e.location !== "string" ||
-            typeof e.title !== "string" ||
-            (e.goal !== undefined && e.goal !== "in" && e.goal !== "out"))
-            return undefined;
-        const severity = e.severity;
-        out.push({
-            severity,
-            location: e.location,
-            title: e.title,
-            goal: e.goal ?? findingGoal({ severity }),
-        });
-    }
-    return out;
-}
 /** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
 const inGoalCount = (findings, accepted) => findings.filter((f) => f.goal === "in" && f.severity !== "LOW" && !accepted.has(f.location))
     .length;
@@ -441,7 +256,6 @@ function roundTrend(statusFile, roundN, now, accepted, reportPaths, log) {
         inGoalCounts: `${before}->${now}`,
     };
 }
-const normalizedTitle = (title) => title.trim().replace(/\s+/g, " ");
 const deferralLocationKey = (fid, location, category) => `${fid}-challenge-${category}-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
 const titleSuffix = (title) => createHash("sha256").update(normalizedTitle(title)).digest("hex").slice(0, 8);
 /** Stable title-qualified identity shared by the LOW writer and its resolution reader. */
@@ -481,8 +295,6 @@ export function challengeDeferrals(fid, findings) {
         };
     });
 }
-/** The key a finding and an earlier merged task share: location, severity and normalized title. */
-export const findingKey = (location, severity, title) => `${location}|${severity}|${normalizedTitle(title)}`;
 /** Tasks the merge appended earlier, by `findingKey`, in plan order. */
 function mergedTasks(plan, cwd) {
     const out = new Map();
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 8a3268297..c5f58d11c 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -732,7 +732,7 @@ export function diffNumstat(cwd, range) {
 }
 const joinLines = (lines) => lines.length === 0 ? Buffer.alloc(0) : Buffer.concat([...lines.flatMap((l) => [l, lineOf("")])]);
 /** {@link writeDiffArtifact}; the artifact, or the error text when the write fails. */
-function tryWriteDiffArtifact(...args) {
+export function tryWriteDiffArtifact(...args) {
     try {
         return { ok: true, result: writeDiffArtifact(...args) };
     }
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
new file mode 100644
index 000000000..3dacbf042
--- /dev/null
+++ b/dist/commands/workflow/review-findings.js
@@ -0,0 +1,745 @@
+import { spawnSync } from "node:child_process";
+import * as path from "node:path";
+import { CommandError } from "../lib.js";
+import { ANY_SPAN, nextFence, parsePlanBlocks, TASK_HEAD, } from "./plan-blocks.js";
+/** Exit code: a report is not in task-block form or carries an invalid field value. */
+export const EXIT_OLD_FORMAT = 22;
+export const SEVERITY_ORDER = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
+const GOAL_MARKS = ["in", "out", "unnamed-attacker"];
+export const CONFIDENCE_ORDER = ["proven", "likely", "possible"];
+/** A finding block's meta fields on a meta line or heading line. */
+const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal|Confidence|Evidence|Prior):\*\*/g;
+const INLINE_FIELD = /\*\*(Confidence|Evidence|Prior):\*\*/g;
+const OWN_LINE_FIELD = /^\s*(?:[-*+]\s+)?\*\*(Confidence|Evidence|Prior):\*\*\s*(.*)$/;
+/** Collapse whitespace in a finding title so minor spacing differences still share a key. */
+export const normalizedTitle = (title) => title.trim().replace(/\s+/g, " ");
+/** The key a finding and an earlier merged task share: location, severity and normalized title. */
+export const findingKey = (location, severity, title) => `${location}|${severity}|${normalizedTitle(title)}`;
+/** The location+title key shared by two findings that differ only in severity. */
+export const severityPairKey = (location, title) => `${location}|${normalizedTitle(title)}`;
+/** File path portion of a `path:line` location. */
+export const fileOfLocation = (location) => location.replace(/:\d+$/, "");
+/** Normalise a repo-relative file path (stripping `:line`, `./`, and backslashes). */
+export function normalizeEvidenceFile(raw, cwd) {
+    let p = raw
+        .trim()
+        .replace(/^`|`$/g, "")
+        .replace(/:\d+(?::\d+)?$/, "")
+        .replace(/\\/g, "/");
+    if (cwd && path.isAbsolute(p))
+        p = path.relative(cwd, p).split(path.sep).join("/");
+    return path.posix.normalize(p).replace(/^\.\//, "");
+}
+/** Extract `**Field:** value` pairs from a single line using the given field regex. */
+function extractInlineFields(line, pattern) {
+    const out = new Map();
+    const hits = [...line.matchAll(pattern)];
+    hits.forEach((h, i) => {
+        const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
+        out.set(h[1], value.trim().replace(/[\s·]+$/, ""));
+    });
+    return out;
+}
+/** Strip inline `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
+export function stripTitleFields(rawTitle) {
+    const hits = [...rawTitle.matchAll(INLINE_FIELD)];
+    if (hits.length === 0)
+        return { title: rawTitle.trim(), fields: new Map() };
+    const firstIdx = hits[0].index;
+    const title = rawTitle
+        .slice(0, firstIdx)
+        .trim()
+        .replace(/[\s·]+$/, "");
+    const fields = extractInlineFields(rawTitle.slice(firstIdx), INLINE_FIELD);
+    return { title, fields };
+}
+/** The Severity / Class / Fixable / Location / Round / Goal / Confidence / Evidence / Prior values of a task block. */
+export function metaFields(text) {
+    const values = new Map();
+    const lines = text.split("\n");
+    const titleIdx = lines.findIndex((line) => TASK_HEAD.test(line));
+    let sawMeta = false;
+    for (const line of lines.slice(titleIdx + 1)) {
+        const own = OWN_LINE_FIELD.exec(line);
+        if (own) {
+            const rest = own[2].trim();
+            const extra = extractInlineFields(line, INLINE_FIELD);
+            if (extra.size > 1) {
+                for (const [k, v] of extra)
+                    values.set(k, v);
+            }
+            else {
+                values.set(own[1], rest.replace(/[\s·]+$/, ""));
+            }
+            continue;
+        }
+        if (sawMeta)
+            continue;
+        const hits = [...line.matchAll(META)];
+        if (hits.length === 0)
+            continue;
+        sawMeta = true;
+        hits.forEach((h, i) => {
+            const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
+            values.set(h[1], value.trim().replace(/[\s·]+$/, ""));
+        });
+    }
+    return values;
+}
+/** A task block's TEST FIRST entries, each the sub-bullet's text as written. */
+function testEntries(block) {
+    const lines = block.text.split("\n");
+    const at = (line) => lines[line - block.line].trim()
+        .replace(/^- /, "")
+        .replace(/^\*\*TEST FIRST:\*\*\s*/, "");
+    const tf = block.testFirst;
+    if (tf === undefined)
+        return [];
+    return [...tf.tests.map((t) => t.line), ...tf.malformed].sort((a, b) => a - b).map(at);
+}
+/** `path:line` from a location value, the path repo-relative and normalised; null when none. */
+export function normalizeLocation(raw, cwd) {
+    const m = /`?([^`\s]+?):(\d+)/.exec(raw);
+    if (!m)
+        return null;
+    let p = m[1].replace(/\\/g, "/");
+    if (path.isAbsolute(p))
+        p = path.relative(cwd, p).split(path.sep).join("/");
+    p = path.posix.normalize(p).replace(/^\.\//, "");
+    return `${p}:${Number(m[2])}`;
+}
+/** The header line `{name}: value` above `<!-- verdict:end -->`, or undefined. */
+const headerValue = (text, name) => new RegExp(`^${name}:\\s*(\\S+)`, "m").exec(text.split("<!-- verdict:end -->")[0])?.[1];
+/** For each line, whether it sits inside a code fence (the fence lines themselves count as inside). */
+export function fencedLines(lines) {
+    let open = null;
+    return lines.map((line) => {
+        const next = nextFence(line, open);
+        const fenced = open !== null || next !== null;
+        open = next;
+        return fenced;
+    });
+}
+/** The section of a report under `heading` (`## Name`) and its first line's number (1-based); "" when none. A fenced `## ` line neither starts nor ends a section. */
+export function reportSection(text, heading) {
+    const lines = text.split("\n");
+    const fenced = fencedLines(lines);
+    const start = lines.findIndex((l, i) => !fenced[i] && (l === heading || l.startsWith(`${heading} `)));
+    if (start < 0)
+        return { body: "", line: 0 };
+    const end = lines.findIndex((l, i) => i > start && !fenced[i] && /^## /.test(l));
+    return { body: lines.slice(start + 1, end < 0 ? undefined : end).join("\n"), line: start + 2 };
+}
+const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");
+/**
+ * Read section evidence outside comments, leaving quoted inline examples intact. Fenced
+ * lines read as blank, or as written when `keepFenced`; the line count never changes.
+ */
+export function reviewSectionText(report, keepFenced = false) {
+    let fence = null;
+    let openComment = false;
+    const lines = report.split(/\r?\n/).map((line) => {
+        if (openComment) {
+            const end = line.indexOf("-->");
+            if (end < 0)
+                return "";
+            openComment = false;
+            line = line.slice(end + 3);
+        }
+        else {
+            const previous = fence;
+            fence = nextFence(line, fence);
+            if (previous !== null || fence !== null)
+                return keepFenced ? line : "";
+        }
+        return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
+            if (!token.startsWith("<!--"))
+                return token;
+            openComment = token.indexOf("-->", 4) < 0;
+            return "";
+        });
+    });
+    return { text: lines.join("\n"), openComment };
+}
+/** The non-blank lines of a report section, read outside comments and code fences. */
+export function sectionLines(report, heading) {
+    const section = reportSection(reviewSectionText(report).text, heading);
+    return section.body
+        .split("\n")
+        .map((text, i) => ({ line: section.line + i, text }))
+        .filter((l) => l.text.trim() !== "");
+}
+/** A list item: a `-`, `*` or `+` marker, or a number with `.` or `)`. */
+export const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s/;
+/** `None` alone, or as the only text of a list item. */
+export const NONE_LINE = /^(?:(?:[-*+]|\d+[.)])\s+)?None\.?\s*$/;
+/** The top-level items under `heading`, or the first top-level line that is neither an item nor `None`. */
+export function countedItems(report, heading) {
+    const lines = sectionLines(report, heading).filter((l) => !/^\s/.test(l.text) && !NONE_LINE.test(l.text));
+    return { items: lines.length, odd: lines.find((l) => !LIST_ITEM.test(l.text)) };
+}
+/** Deterministic report ordering (e.g. `build-challenge-1.md` before `build-challenge-2.md`). */
+export function orderReportPaths(paths) {
+    return [...paths].sort((a, b) => path.basename(a).localeCompare(path.basename(b), "en", { numeric: true }) ||
+        a.localeCompare(b, "en", { numeric: true }));
+}
+const isConfidence = (v) => CONFIDENCE_ORDER.includes(v);
+const confidenceStrength = (c) => (c === "proven" ? 3 : c === "likely" ? 2 : 1);
+/** The group wrapper a Findings Log gets when the reviewer wrote task blocks only. */
+const WRAP = ["<!-- bkit:group 1 start -->", "### TASK GROUP 1: Findings"];
+/**
+ * One report's findings: each task block under `## Findings Log` (read through
+ * `parsePlanBlocks`; a log with no group marker is read as one group) with its
+ * `Severity`, `Fixable`, `Location`, optional `Goal`, `Confidence`, `Evidence`,
+ * `Prior` fields, and `DONE WHEN`.
+ */
+export function parseFindings(text, source, cwd, warn) {
+    const log = reportSection(text, "## Findings Log");
+    const wrapped = !/<!--\s*bkit:group\s/.test(log.body);
+    const body = wrapped ? [...WRAP, log.body, "<!-- bkit:group 1 end -->"].join("\n") : log.body;
+    const blocks = parsePlanBlocks(body);
+    const fileLine = (line) => log.line + line - 1 - (wrapped ? WRAP.length : 0);
+    const notBlocks = (why) => new CommandError(EXIT_OLD_FORMAT, `${source}: ${why} — the report is not in task-block form; re-run the challenge`);
+    const error = blocks.errors[0];
+    if (error !== undefined)
+        throw notBlocks(`line ${fileLine(error.line)}: ${error.message}`);
+    const verdict = headerValue(text, "Verdict");
+    const failures = Number(headerValue(text, "Failures") ?? 0);
+    if (blocks.tasks.length === 0 && (verdict !== "PASS" || failures > 0))
+        throw notBlocks(`verdict ${verdict ?? "missing"} but no task block under ## Findings Log`);
+    const parsed = blocks.tasks.map((block) => {
+        const values = metaFields(block.text);
+        const { title: strippedTitle, fields: firstLineFields } = stripTitleFields(block.title);
+        const refuse = (why) => new CommandError(EXIT_OLD_FORMAT, `${source}: finding TASK ${block.task} ${why}`);
+        const severity = values.get("Severity")?.split(/\s/)[0];
+        if (!SEVERITY_ORDER.includes(severity))
+            throw refuse("has no **Severity:** CRITICAL|HIGH|MEDIUM|LOW");
+        const fixable = values.get("Fixable")?.split(/\s/)[0];
+        if (fixable !== "true" && fixable !== "false")
+            throw refuse("has no **Fixable:** true|false");
+        const location = normalizeLocation(values.get("Location") ?? "", cwd);
+        if (location === null)
+            throw refuse("has no **Location:** path:line");
+        const doneWhen = block.doneWhen ?? "";
+        if (doneWhen === "")
+            throw refuse("has no **DONE WHEN:**");
+        const cls = values.get("Class")?.split(/\s/)[0];
+        const goal = values.get("Goal")?.split(/\s/)[0];
+        if (goal !== undefined && !GOAL_MARKS.includes(goal))
+            throw refuse("has a **Goal:** other than in|out|unnamed-attacker");
+        // Own-line / meta-line field wins over first-line field.
+        const rawConfidence = values.get("Confidence") ?? firstLineFields.get("Confidence");
+        const rawEvidence = values.get("Evidence") ?? firstLineFields.get("Evidence");
+        const rawPrior = values.get("Prior") ?? firstLineFields.get("Prior");
+        const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
+        const prior = rawPrior?.trim() ? rawPrior.trim().split(/\s/)[0] : undefined;
+        let confidence = "likely";
+        let confidenceMarked = false;
+        if (rawConfidence !== undefined && rawConfidence.trim() !== "") {
+            const norm = rawConfidence.trim().toLowerCase();
+            if (!isConfidence(norm))
+                throw refuse(`has **Confidence:** "${rawConfidence.trim()}" outside proven|likely|possible`);
+            confidenceMarked = true;
+            confidence = norm === "proven" && evidence === undefined ? "likely" : norm;
+        }
+        return {
+            severity: severity,
+            ...(goal ? { goal: goal } : {}),
+            ...(cls ? { cls } : {}),
+            fixable: fixable === "true",
+            location,
+            title: strippedTitle || `Challenge finding at ${location}`,
+            doneWhen,
+            tests: testEntries(block),
+            confidence,
+            confidenceMarked,
+            ...(evidence !== undefined ? { evidence } : {}),
+            ...(prior !== undefined ? { prior } : {}),
+        };
+    });
+    if (parsed.length > 0 && parsed.every((f) => !f.confidenceMarked)) {
+        warn?.(`[bkit-review] warning: ${source}: all ${parsed.length} finding(s) omit **Confidence:**; treating as likely`);
+    }
+    return parsed;
+}
+/**
+ * Whether a finding is built (`in`) or deferred (`out`). `CRITICAL` and `HIGH` always
+ * count as in goal; an unnamed-attacker finding below `HIGH` and an `out` finding are out;
+ * an unmarked finding is in.
+ */
+export function findingGoal(f) {
+    if (f.severity === "CRITICAL" || f.severity === "HIGH")
+        return "in";
+    return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
+}
+/** How strongly a mark keeps a repeated finding in goal. */
+const goalStrength = (goal) => goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
+/**
+ * The reports' findings as one list, deduped by location, severity and normalized title.
+ * A repeat keeps the stronger confidence and goal mark, and is not fixable when either says so.
+ * Findings at an accepted location (or key) are dropped and counted.
+ */
+export function mergeFindings(reports, accepted) {
+    const byFinding = new Map();
+    for (const f of reports.flat()) {
+        const key = findingKey(f.location, f.severity, f.title);
+        const prior = byFinding.get(key);
+        if (prior === undefined) {
+            byFinding.set(key, f);
+            continue;
+        }
+        const keptGoal = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
+        const fStronger = confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
+        const confidence = fStronger ? f.confidence : prior.confidence;
+        const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
+        const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
+        const priorId = prior.prior ?? f.prior;
+        const { goal: _drop, evidence: _e, prior: _p, ...rest } = prior;
+        byFinding.set(key, {
+            ...rest,
+            ...(keptGoal.goal ? { goal: keptGoal.goal } : {}),
+            fixable: prior.fixable && f.fixable,
+            confidence,
+            confidenceMarked,
+            ...(evidence !== undefined ? { evidence } : {}),
+            ...(priorId !== undefined ? { prior: priorId } : {}),
+        });
+    }
+    const all = [...byFinding.values()];
+    const findings = all.filter((f) => !accepted.has(f.location) && !accepted.has(findingKey(f.location, f.severity, f.title)));
+    const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+    const byLocTitle = new Map();
+    for (const f of findings) {
+        const k = severityPairKey(f.location, f.title);
+        byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
+    }
+    const matchedBySeverity = [];
+    for (const group of byLocTitle.values()) {
+        if (group.length < 2)
+            continue;
+        for (let i = 0; i < group.length; i++) {
+            for (let j = i + 1; j < group.length; j++) {
+                if (group[i].severity !== group[j].severity) {
+                    matchedBySeverity.push([group[i], group[j]]);
+                }
+            }
+        }
+    }
+    return { findings, dropped: all.length - findings.length, unmarkedConfidence, matchedBySeverity };
+}
+/** Assign stable `{prefix}{round}-{n}` ids in deterministic merge order, preserving cited `Prior` ids. */
+export function assignFindingIds(findings, opts) {
+    let unknownPrior = 0;
+    const used = new Set();
+    const out = findings.map((f, i) => {
+        const key = findingKey(f.location, f.severity, f.title);
+        let id = `${opts.prefix}${opts.round}-${i + 1}`;
+        if (f.prior !== undefined) {
+            if (opts.priorIds?.has(f.prior) && !used.has(f.prior)) {
+                id = f.prior;
+            }
+            else {
+                unknownPrior++;
+            }
+        }
+        used.add(id);
+        return { ...f, id, key };
+    });
+    return { findings: out, unknownPrior };
+}
+/**
+ * The entries of a `challengeFindings` snapshot, or `undefined` when it is not an array of
+ * `{severity, location, title}` entries. Legacy entries without `id` or `confidence` default
+ * to `confidence: "likely"`, `confidenceMarked: false`, and position-derived ids.
+ */
+export function snapshotFindings(value, opts) {
+    if (!Array.isArray(value))
+        return undefined;
+    const prefix = opts?.prefix ?? "C";
+    const round = opts?.round ?? 1;
+    const out = [];
+    for (let i = 0; i < value.length; i++) {
+        const f = value[i];
+        if (f === null || typeof f !== "object")
+            return undefined;
+        const e = f;
+        if (!SEVERITY_ORDER.includes(e.severity) ||
+            typeof e.location !== "string" ||
+            typeof e.title !== "string" ||
+            (e.goal !== undefined && e.goal !== "in" && e.goal !== "out"))
+            return undefined;
+        const severity = e.severity;
+        const id = typeof e.id === "string" && e.id.trim() !== "" ? e.id : `${prefix}${round}-${i + 1}`;
+        const key = typeof e.key === "string" && e.key.trim() !== ""
+            ? e.key
+            : findingKey(e.location, severity, e.title);
+        const hasConfidence = typeof e.confidence === "string" && isConfidence(e.confidence);
+        const confidence = hasConfidence ? e.confidence : "likely";
+        const confidenceMarked = typeof e.confidenceMarked === "boolean" ? e.confidenceMarked : hasConfidence;
+        const prior = typeof e.prior === "string" && e.prior.trim() !== "" ? e.prior : undefined;
+        const match = e.match === "cited" || e.match === "key" || e.match === "text" || e.match === "new"
+            ? e.match
+            : undefined;
+        out.push({
+            id,
+            key,
+            severity,
+            location: e.location,
+            title: e.title,
+            goal: e.goal ?? findingGoal({ severity }),
+            confidence,
+            confidenceMarked,
+            ...(prior !== undefined ? { prior } : {}),
+            ...(match !== undefined ? { match } : {}),
+        });
+    }
+    return out;
+}
+/** Slice active-run status rows locally from the workflow's last `workflow-started` row. */
+export function activeRunRows(rows, workflow) {
+    let start = -1;
+    for (let i = rows.length - 1; i >= 0; i--) {
+        if (rows[i]?.type === "workflow-started" && rows[i]?.workflow === workflow) {
+            start = i;
+            break;
+        }
+    }
+    return start >= 0 ? rows.slice(start) : [...rows];
+}
+/** Deduplication key for union-merged identical `finding-check` rows. */
+export function findingCheckDedupKey(c) {
+    const files = Array.isArray(c.evidence?.files)
+        ? c.evidence.files.map((f) => normalizeEvidenceFile(f)).sort()
+        : [];
+    return JSON.stringify([
+        c.id,
+        c.key,
+        c.step,
+        c.round,
+        c.attempt,
+        c.result,
+        c.basis,
+        c.why,
+        c.evidence?.run ?? "",
+        files,
+        c.sha,
+    ]);
+}
+/** Extract and deduplicate `finding-check` rows from active-run status rows. */
+export function activeCheckRows(rows, workflow, step) {
+    const active = activeRunRows(rows, workflow);
+    const seen = new Set();
+    const out = [];
+    for (const r of active) {
+        if (r.type !== "finding-check" || r.step !== step)
+            continue;
+        const c = r;
+        const dk = findingCheckDedupKey(c);
+        if (seen.has(dk))
+            continue;
+        seen.add(dk);
+        out.push(c);
+    }
+    return out;
+}
+/**
+ * Check whether any `finding-check` row's normalised `evidence.files` were touched in the
+ * working tree since its recorded `sha`. Fails safe by marking every checked finding stale
+ * if `git diff --name-only {sha}` errors.
+ */
+export function checkStaleEvidence(checks, cwd, warn) {
+    const staleIds = new Set();
+    const staleFilesSet = new Set();
+    let diffFailed = false;
+    if (checks.length === 0)
+        return { staleIds, staleFiles: [], diffFailed };
+    const shas = [
+        ...new Set(checks.map((c) => c.sha).filter((s) => typeof s === "string" && s !== "")),
+    ];
+    const changedBySha = new Map();
+    for (const sha of shas) {
+        const res = spawnSync("git", ["diff", "--name-only", sha], {
+            cwd,
+            encoding: "utf-8",
+        });
+        if (res.status !== 0 || res.error) {
+            diffFailed = true;
+            warn?.(`[bkit-review] stale-evidence git diff failed for ${sha}: treating all checked findings as stale`);
+            for (const c of checks)
+                staleIds.add(c.id);
+            return { staleIds, staleFiles: [], diffFailed };
+        }
+        const files = new Set((res.stdout ?? "")
+            .split(/\r?\n/)
+            .map((l) => l.trim())
+            .filter(Boolean)
+            .map((f) => normalizeEvidenceFile(f, cwd)));
+        changedBySha.set(sha, files);
+    }
+    for (const c of checks) {
+        const changed = changedBySha.get(c.sha);
+        if (!changed)
+            continue;
+        const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
+        for (const raw of evFiles) {
+            const norm = normalizeEvidenceFile(raw, cwd);
+            if (changed.has(norm)) {
+                staleIds.add(c.id);
+                staleFilesSet.add(norm);
+            }
+        }
+    }
+    return { staleIds, staleFiles: [...staleFilesSet].sort(), diffFailed };
+}
+/** Build a map of `findingKey -> PlanTaskBlock` for challenge tasks in the plan. */
+export function mapPlanTasksByFindingKey(planTasks, cwd = process.cwd()) {
+    const out = new Map();
+    for (const t of planTasks) {
+        const values = metaFields(t.text);
+        const loc = normalizeLocation(values.get("Location") ?? "", cwd);
+        const sev = values.get("Severity")?.split(/\s/)[0];
+        if (loc === null || sev === undefined)
+            continue;
+        const { title } = stripTitleFields(t.title);
+        out.set(findingKey(loc, sev, title), t);
+    }
+    return out;
+}
+/**
+ * Derive each finding's live status (`open | needs-validation | confirmed | rejected | accepted`),
+ * check binding (with active-run slicing, union-merge deduplication, severity-pair settlement,
+ * and renumbering support), red-test confirmation via `PlanTaskBlock`, and per-round check budget.
+ */
+export function deriveFindingStatuses(opts) {
+    const active = activeRunRows(opts.rows, opts.workflow);
+    const checks = activeCheckRows(opts.rows, opts.workflow, opts.step).filter((c) => c.round <= opts.round);
+    const byId = new Map();
+    const byKey = new Map();
+    for (const f of opts.findings) {
+        byId.set(f.id, f);
+        byKey.set(f.key, f);
+    }
+    // Bind check rows to findings.
+    const boundChecks = new Map();
+    const validRoundCheckKeys = new Set();
+    for (const c of checks) {
+        if (opts.staleIds?.has(c.id))
+            continue;
+        const byIdMatch = byId.get(c.id);
+        let target;
+        if (byIdMatch !== undefined && byIdMatch.key === c.key) {
+            target = byIdMatch;
+        }
+        else {
+            const byKeyMatch = byKey.get(c.key);
+            if (byKeyMatch !== undefined) {
+                target = byKeyMatch;
+            }
+            else if (byIdMatch !== undefined) {
+                opts.warn?.(`[bkit-review] ignored finding-check for ${c.id}: key mismatch (row=${c.key}, finding=${byIdMatch.key})`);
+                continue;
+            }
+            else {
+                opts.warn?.(`[bkit-review] ignored finding-check for ${c.id}: unknown id and key`);
+                continue;
+            }
+        }
+        boundChecks.set(target.id, [...(boundChecks.get(target.id) ?? []), c]);
+        if (c.round === opts.round) {
+            validRoundCheckKeys.add(findingCheckDedupKey(c));
+        }
+    }
+    // Propagate bound checks across severity pairs (same location + title, different severity).
+    const pairChecks = new Map();
+    for (const f of opts.findings) {
+        const list = boundChecks.get(f.id);
+        if (list && list.length > 0) {
+            const pk = severityPairKey(f.location, f.title);
+            pairChecks.set(pk, [...(pairChecks.get(pk) ?? []), ...list]);
+        }
+    }
+    // Collect red-test confirmed finding keys via PlanTaskBlock join.
+    const redConfirmedKeys = new Set();
+    if (opts.planTasks && opts.planTasks.length > 0) {
+        const redTaskNumbers = new Set();
+        for (const r of active) {
+            if (r.type !== "step-done" || r.step !== "build-tests-red")
+                continue;
+            const tests = Array.isArray(r.tests) ? r.tests : [];
+            for (const t of tests) {
+                if (typeof t.task === "number" && (t.state === "red" || t.state === "red-not-loaded")) {
+                    redTaskNumbers.add(t.task);
+                }
+            }
+        }
+        const byPlanKey = mapPlanTasksByFindingKey(opts.planTasks, opts.cwd);
+        for (const [k, block] of byPlanKey) {
+            if (redTaskNumbers.has(block.task))
+                redConfirmedKeys.add(k);
+        }
+    }
+    const derived = opts.findings.map((f) => {
+        const accepted = opts.acceptedKeys?.has(f.key) === true || opts.acceptedLocations?.has(f.location) === true;
+        const direct = boundChecks.get(f.id);
+        const effectiveChecks = direct && direct.length > 0
+            ? direct
+            : (pairChecks.get(severityPairKey(f.location, f.title)) ?? []);
+        const latestCheck = effectiveChecks.at(-1);
+        if (accepted) {
+            return {
+                ...f,
+                status: "accepted",
+                statusBasis: "owner",
+                unsettled: false,
+                overBudget: false,
+                checks: effectiveChecks,
+            };
+        }
+        if (latestCheck !== undefined) {
+            if (latestCheck.result === "confirmed") {
+                return {
+                    ...f,
+                    status: "confirmed",
+                    statusBasis: "check",
+                    unsettled: false,
+                    overBudget: false,
+                    checks: effectiveChecks,
+                };
+            }
+            if (latestCheck.result === "rejected") {
+                return {
+                    ...f,
+                    status: "rejected",
+                    statusBasis: "check",
+                    unsettled: false,
+                    overBudget: false,
+                    checks: effectiveChecks,
+                };
+            }
+            // latestCheck.result === "unsettled"
+            if (redConfirmedKeys.has(f.key)) {
+                return {
+                    ...f,
+                    status: "confirmed",
+                    statusBasis: "red-test",
+                    unsettled: false,
+                    overBudget: false,
+                    checks: effectiveChecks,
+                };
+            }
+            return {
+                ...f,
+                status: "open",
+                statusBasis: "check",
+                unsettled: true,
+                overBudget: false,
+                checks: effectiveChecks,
+            };
+        }
+        const needsVal = f.confidence === "possible" && (f.severity === "CRITICAL" || f.severity === "HIGH");
+        if (needsVal) {
+            if (redConfirmedKeys.has(f.key)) {
+                return {
+                    ...f,
+                    status: "confirmed",
+                    statusBasis: "red-test",
+                    unsettled: false,
+                    overBudget: false,
+                    checks: [],
+                };
+            }
+            return {
+                ...f,
+                status: "needs-validation",
+                unsettled: true,
+                overBudget: false,
+                checks: [],
+            };
+        }
+        return {
+            ...f,
+            status: "open",
+            unsettled: false,
+            overBudget: false,
+            checks: [],
+        };
+    });
+    const checksUsed = validRoundCheckKeys.size;
+    let overBudget = 0;
+    if (opts.maxChecksPerRound !== undefined) {
+        const remaining = Math.max(0, opts.maxChecksPerRound - checksUsed);
+        const pendingIndices = derived
+            .map((f, idx) => ({ f, idx }))
+            .filter(({ f }) => f.status === "needs-validation")
+            .sort((a, b) => SEVERITY_ORDER.indexOf(a.f.severity) - SEVERITY_ORDER.indexOf(b.f.severity) ||
+            a.idx - b.idx);
+        for (const { idx } of pendingIndices.slice(remaining)) {
+            derived[idx].overBudget = true;
+            derived[idx].unsettled = true;
+            overBudget++;
+        }
+    }
+    return { findings: derived, checksUsed, overBudget };
+}
+/** Derive round-2+ match kind (`cited | key | text | new`) against prior-round findings. */
+export function matchRoundFindings(current, prior) {
+    const priorIds = new Set(prior.map((p) => p.id));
+    const priorKeys = new Set(prior.map((p) => p.key));
+    const priorTextKeys = new Set(prior.map((p) => `${fileOfLocation(p.location)}|${normalizedTitle(p.title)}`));
+    let cameBack = 0;
+    let matchedByText = 0;
+    let newCount = 0;
+    const findings = current.map((f) => {
+        let match;
+        if (f.prior !== undefined && priorIds.has(f.prior)) {
+            match = "cited";
+            cameBack++;
+        }
+        else if (priorKeys.has(f.key)) {
+            match = "key";
+            cameBack++;
+        }
+        else if (priorTextKeys.has(`${fileOfLocation(f.location)}|${normalizedTitle(f.title)}`)) {
+            match = "text";
+            matchedByText++;
+        }
+        else {
+            match = "new";
+            newCount++;
+        }
+        return { ...f, match };
+    });
+    return { findings, cameBack, matchedByText, newCount };
+}
+const VERDICT_RANK = { PASS: 0, CONCERNS: 1, FAIL: 2 };
+function floorVerdict(current, min) {
+    return VERDICT_RANK[min] > VERDICT_RANK[current] ? min : current;
+}
+/**
+ * Derive the floored review verdict: a missing report, an unchecked `needs-validation`
+ * finding, an unsettled `HIGH`/`CRITICAL` finding, or a spent budget with open findings
+ * never yields `PASS` (`CRITICAL` floors to `FAIL`).
+ */
+export function reviewVerdict(opts) {
+    let verdict = opts.headerVerdict === "FAIL"
+        ? "FAIL"
+        : opts.headerVerdict === "CONCERNS"
+            ? "CONCERNS"
+            : "PASS";
+    if (opts.missingReport)
+        verdict = floorVerdict(verdict, "CONCERNS");
+    for (const f of opts.derived) {
+        if (f.status === "rejected" || f.status === "accepted")
+            continue;
+        if (f.status === "needs-validation") {
+            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+        }
+        else if (f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH")) {
+            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+        }
+        else if (opts.budgetSpent) {
+            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+        }
+    }
+    return verdict;
+}
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
new file mode 100644
index 000000000..894b1e987
--- /dev/null
+++ b/dist/commands/workflow/review.js
@@ -0,0 +1,505 @@
+// bkit review — inspect open review findings, build round-2 scope, and record finding-check rows.
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { clampLogPath } from "../../ledgers/clamp-log.js";
+import { appendLine, statusTimestamp } from "../../ledgers/status.js";
+import { CommandError, EXIT } from "../lib.js";
+import { appendRecord, rawDirFor, tryWriteDiffArtifact } from "./context.js";
+import { defaultRange } from "./feature-base.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
+import { activeCheckRows, activeRunRows, checkStaleEvidence, deriveFindingStatuses, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
+import { positiveInt, str } from "./status.js";
+import { planCaps } from "./tests.js";
+import { scrubSecrets } from "./workflows.js";
+/** Exit code: status.jsonl does not exist. */
+export const EXIT_NO_STATUS = 21;
+/** Exit code: finding id is not in the active-run snapshot. */
+export const EXIT_NO_FINDING = 22;
+/** Exit code: finding key does not match the snapshot entry for that id. */
+export const EXIT_KEY_MISMATCH = 23;
+/** Exit code: a conflicting check result was already recorded for this finding. */
+export const EXIT_CONFLICT = 24;
+/** Exit code: per-round finding-check budget is spent. */
+export const EXIT_BUDGET_SPENT = 25;
+/** Exit code: invalid check flag value or missing evidence for rejection. */
+export const EXIT_INVALID_CHECK = 26;
+const CHECK_RESULTS = ["confirmed", "rejected", "unsettled"];
+const CHECK_BASES = ["ran", "read"];
+const MAX_CHECK_TEXT = 500;
+function readStatusRows(filePath) {
+    return fs
+        .readFileSync(filePath, "utf-8")
+        .split(/\r?\n/)
+        .map((l) => l.trim())
+        .filter(Boolean)
+        .map((l) => JSON.parse(l));
+}
+function inferWorkflow(step, rows, explicit) {
+    if (explicit)
+        return explicit;
+    if (step.startsWith("build-"))
+        return "build";
+    if (step.startsWith("plan-"))
+        return "plan";
+    if (step.startsWith("design-"))
+        return "design";
+    for (let i = rows.length - 1; i >= 0; i--) {
+        const wf = rows[i]?.workflow;
+        if (rows[i]?.type === "workflow-started" && typeof wf === "string" && wf !== "")
+            return wf;
+    }
+    return "build";
+}
+function stepPrefix(step) {
+    if (step.startsWith("plan-"))
+        return "P";
+    if (step.startsWith("design-"))
+        return "D";
+    return "C";
+}
+function latestStepSnapshot(active, step, round) {
+    const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
+    const matching = round !== undefined
+        ? (stepRows.filter((r) => r.round === round).at(-1) ?? stepRows.at(-1))
+        : stepRows.at(-1);
+    if (!matching)
+        return { findings: [], round: round ?? 1 };
+    const rowRound = typeof matching.round === "number" ? matching.round : 1;
+    const raw = matching.challengeFindings ?? matching.reviewFindings;
+    const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
+    return { row: matching, findings, round: rowRound };
+}
+function headSha(cwd) {
+    const res = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" });
+    return res.status === 0 ? res.stdout.trim() : "";
+}
+function commitResolves(cwd, sha) {
+    if (!sha)
+        return false;
+    const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", `${sha}^{commit}`], {
+        cwd,
+        encoding: "utf-8",
+    });
+    return res.status === 0;
+}
+function sameFiles(a, b) {
+    if (a.length !== b.length)
+        return false;
+    const sa = [...a].sort();
+    const sb = [...b].sort();
+    return sa.every((v, i) => v === sb[i]);
+}
+function deriveFid(filePath, explicit) {
+    if (explicit !== undefined && explicit !== "")
+        return explicit;
+    const dir = path.dirname(filePath);
+    if (path.basename(path.dirname(dir)) === "logs") {
+        const name = path.basename(dir);
+        if (name && name !== "." && name !== "..")
+            return name;
+    }
+    return undefined;
+}
+function stripReviewPrefix(msg) {
+    return msg.replace(/^\[bkit-review\]\s*/, "");
+}
+function renderOpenArtifact(opts) {
+    const lines = [
+        `# Open Review Findings (${opts.step}, round ${opts.round})`,
+        "",
+        "## Open Findings",
+        "",
+    ];
+    if (opts.openFindings.length === 0) {
+        lines.push("None.");
+    }
+    else {
+        for (const f of opts.openFindings) {
+            const basis = f.statusBasis ? ` (${f.statusBasis})` : "";
+            lines.push(`- **${f.id}** [${f.severity}] \`${f.location}\` — ${f.title}`);
+            lines.push(`  - **Status:** ${f.status}${basis}`);
+            for (const c of f.checks) {
+                lines.push(`  - **Check (${c.result}/${c.basis}):** ${c.why}`);
+            }
+        }
+    }
+    if (opts.diffText) {
+        lines.push("", `## Round ${opts.round} Scope Diff`, "", opts.diffText.trimEnd());
+    }
+    if (opts.widened.length > 0) {
+        lines.push("", "## Widened Files (Stale Evidence)", "");
+        for (const file of opts.widened)
+            lines.push(`- \`${file}\``);
+        for (const w of opts.widenedDiffs) {
+            if (w.diff.trim()) {
+                lines.push("", `### \`${w.file}\``, "", "```diff", w.diff.trimEnd(), "```");
+            }
+        }
+    }
+    lines.push("");
+    return lines.join("\n");
+}
+export const reviewCommand = {
+    noun: "review",
+    summary: "Inspect open review findings, build round-2 scope, and record engine-validated finding-check rows.",
+    verbs: {
+        open: {
+            summary: "Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact.",
+            use: "workflow",
+            flags: [
+                {
+                    name: "step",
+                    type: "string",
+                    required: true,
+                    help: "review step name (e.g. build-challenge)",
+                },
+                { name: "file", type: "string", required: true, help: "path to the run's status.jsonl" },
+                { name: "plan", type: "string", help: "path to the feature plan markdown" },
+                {
+                    name: "artifact",
+                    type: "string",
+                    help: "path to write the reviewer-readable markdown artifact",
+                },
+                {
+                    name: "round",
+                    type: "string",
+                    help: "review round number (defaults to latest recorded round)",
+                },
+                {
+                    name: "workflow",
+                    type: "string",
+                    help: "workflow name (inferred from step/status when omitted)",
+                },
+                {
+                    name: "log",
+                    type: "string",
+                    help: "clamp record log path (or derive it from --fid and --step)",
+                },
+                {
+                    name: "fid",
+                    type: "string",
+                    help: "feature id, for the derived clamp log path and raw outbox dir",
+                },
+                {
+                    name: "attempt",
+                    type: "string",
+                    help: "attempt, appended to the derived clamp log path",
+                },
+                {
+                    name: "reset-log",
+                    type: "boolean",
+                    help: "empty the clamp log first (the step's first writer)",
+                },
+            ],
+            output: {
+                step: "the review step",
+                round: "the round evaluated",
+                findings: "open findings with derived status, statusBasis, and check history",
+                unsettledHigh: "still-unsettled HIGH/CRITICAL findings with plan task numbers and check history",
+                widened: "normalised repo-relative files widened into scope due to stale check evidence",
+                artifact: "written artifact path when --artifact was passed",
+                fallbackWholeDiff: "true when round-2 base commit was unresolved and fell back to whole-run diff",
+            },
+            exitCodes: {
+                [EXIT_NO_STATUS]: "status.jsonl does not exist",
+            },
+            run: (ctx) => {
+                const step = String(ctx.flags.step);
+                const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
+                const requestedRound = positiveInt(ctx.flags.round, "round");
+                const attempt = positiveInt(ctx.flags.attempt, "attempt");
+                const fid = deriveFid(filePath, str(ctx.flags.fid));
+                const explicitLog = str(ctx.flags.log);
+                const log = explicitLog !== undefined
+                    ? path.resolve(ctx.cwd, explicitLog)
+                    : fid !== undefined
+                        ? clampLogPath(ctx.cwd, fid, step, attempt)
+                        : undefined;
+                if (!fs.existsSync(filePath)) {
+                    throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
+                }
+                if (ctx.flags.resetLog === true) {
+                    if (log === undefined) {
+                        throw new CommandError(EXIT.USAGE, "--reset-log needs --log, or --fid (or a logs/<fid>/status.jsonl --file)");
+                    }
+                    fs.mkdirSync(path.dirname(log), { recursive: true });
+                    fs.writeFileSync(log, "");
+                }
+                const rows = readStatusRows(filePath);
+                const workflow = inferWorkflow(step, rows, ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined);
+                const active = activeRunRows(rows, workflow);
+                const snap = latestStepSnapshot(active, step, requestedRound);
+                const targetRound = requestedRound ?? snap.round;
+                let planTasks = [];
+                if (ctx.flags.plan !== undefined) {
+                    const planPath = path.resolve(ctx.cwd, String(ctx.flags.plan));
+                    if (fs.existsSync(planPath)) {
+                        planTasks = parsePlanBlocks(fs.readFileSync(planPath, "utf-8")).tasks;
+                    }
+                }
+                const taskByKey = mapPlanTasksByFindingKey(planTasks, ctx.cwd);
+                const logWarn = (m) => ctx.log(stripReviewPrefix(m));
+                const checks = activeCheckRows(rows, workflow, step);
+                const stale = checkStaleEvidence(checks, ctx.cwd, logWarn);
+                const derived = deriveFindingStatuses({
+                    findings: snap.findings,
+                    rows,
+                    workflow,
+                    step,
+                    round: targetRound,
+                    planTasks,
+                    maxChecksPerRound: planCaps(ctx.cwd).maxPerGroup,
+                    staleIds: stale.staleIds,
+                    cwd: ctx.cwd,
+                    warn: logWarn,
+                });
+                const openFindings = derived.findings.filter((f) => f.status !== "rejected" && f.status !== "accepted");
+                const unsettledHigh = derived.findings
+                    .filter((f) => f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH"))
+                    .map((f) => ({
+                    id: f.id,
+                    key: f.key,
+                    severity: f.severity,
+                    ...(taskByKey.get(f.key) !== undefined ? { task: taskByKey.get(f.key).task } : {}),
+                    location: f.location,
+                    title: f.title,
+                    status: f.status,
+                    checks: f.checks,
+                }));
+                let fallbackWholeDiff = false;
+                let diffText;
+                const widenedDiffs = [];
+                if (ctx.flags.artifact !== undefined) {
+                    const artifactArg = String(ctx.flags.artifact);
+                    const artifactAbs = path.resolve(ctx.cwd, artifactArg);
+                    fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
+                    if (targetRound >= 2) {
+                        const r1Row = active
+                            .filter((r) => r.type === "step-done" && r.step === step && r.round === 1)
+                            .at(-1) ?? snap.row;
+                        const baseSha = typeof r1Row?.parentSha === "string"
+                            ? r1Row.parentSha
+                            : typeof r1Row?.commit === "string"
+                                ? r1Row.commit
+                                : "";
+                        let range = null;
+                        if (commitResolves(ctx.cwd, baseSha)) {
+                            range = `${baseSha}..HEAD`;
+                        }
+                        else {
+                            fallbackWholeDiff = true;
+                            ctx.log(`round-${targetRound} base commit "${baseSha || "missing"}" unresolved; falling back to whole-run diff`);
+                            try {
+                                range = defaultRange(ctx.cwd).range;
+                            }
+                            catch {
+                                range = null;
+                            }
+                        }
+                        if (range !== null) {
+                            const written = tryWriteDiffArtifact(ctx.cwd, artifactAbs, artifactArg, range, undefined, { rawDir: rawDirFor(ctx.cwd, fid) });
+                            if (written.ok) {
+                                if (log !== undefined)
+                                    appendRecord(log, written.result.record);
+                                if (fs.existsSync(artifactAbs)) {
+                                    diffText = fs.readFileSync(artifactAbs, "utf-8");
+                                }
+                            }
+                            else {
+                                ctx.log(`${artifactArg}: ${written.error}`);
+                            }
+                        }
+                        for (const file of stale.staleFiles) {
+                            const ref = commitResolves(ctx.cwd, baseSha) ? baseSha : "HEAD";
+                            const res = spawnSync("git", ["diff", ref, "--", file], {
+                                cwd: ctx.cwd,
+                                encoding: "utf-8",
+                            });
+                            widenedDiffs.push({ file, diff: res.status === 0 ? res.stdout : "" });
+                        }
+                    }
+                    fs.writeFileSync(artifactAbs, renderOpenArtifact({
+                        step,
+                        round: targetRound,
+                        openFindings,
+                        widened: stale.staleFiles,
+                        diffText,
+                        widenedDiffs,
+                    }));
+                }
+                ctx.emit({
+                    step,
+                    round: targetRound,
+                    findings: openFindings,
+                    unsettledHigh,
+                    widened: stale.staleFiles,
+                    ...(ctx.flags.artifact !== undefined ? { artifact: String(ctx.flags.artifact) } : {}),
+                    fallbackWholeDiff,
+                });
+                return EXIT.OK;
+            },
+        },
+        check: {
+            summary: "Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement.",
+            use: "workflow",
+            flags: [
+                { name: "file", type: "string", required: true, help: "path to the run's status.jsonl" },
+                {
+                    name: "step",
+                    type: "string",
+                    required: true,
+                    help: "review step name (e.g. build-challenge)",
+                },
+                { name: "round", type: "string", required: true, help: "review round number" },
+                { name: "attempt", type: "string", required: true, help: "step attempt number" },
+                { name: "id", type: "string", required: true, help: "finding id (e.g. C1-1)" },
+                {
+                    name: "key",
+                    type: "string",
+                    required: true,
+                    help: "finding key (location|severity|title)",
+                },
+                {
+                    name: "result",
+                    type: "string",
+                    required: true,
+                    help: "check result: confirmed|rejected|unsettled",
+                },
+                { name: "basis", type: "string", required: true, help: "check basis: ran|read" },
+                {
+                    name: "why",
+                    type: "string",
+                    required: true,
+                    help: "short explanation of the check result (scrubbed, max 500 chars)",
+                },
+                {
+                    name: "run",
+                    type: "string",
+                    help: "command or check run summary (scrubbed, max 500 chars)",
+                },
+                {
+                    name: "evidence-file",
+                    type: "string",
+                    repeatable: true,
+                    help: "repo-relative file path inspected or tested",
+                },
+                {
+                    name: "workflow",
+                    type: "string",
+                    help: "workflow name (inferred from step/status when omitted)",
+                },
+            ],
+            output: {
+                row: "the finding-check status row",
+                replayed: "true when an identical check row was already recorded in the active run",
+                checksUsed: "number of deduplicated checks used in this round",
+                maxChecksPerRound: "per-round check budget (bkit.workflows.tasks.maxPerGroup)",
+            },
+            exitCodes: {
+                [EXIT_NO_STATUS]: "status.jsonl does not exist",
+                [EXIT_NO_FINDING]: "finding id not found in active-run snapshot",
+                [EXIT_KEY_MISMATCH]: "finding key does not match snapshot entry",
+                [EXIT_CONFLICT]: "a different check result was already recorded for this finding",
+                [EXIT_BUDGET_SPENT]: "per-round check budget is exhausted",
+                [EXIT_INVALID_CHECK]: "invalid result/basis/why or missing evidence for rejection",
+            },
+            run: (ctx) => {
+                const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
+                const step = String(ctx.flags.step);
+                const round = positiveInt(ctx.flags.round, "round");
+                const attempt = positiveInt(ctx.flags.attempt, "attempt");
+                const id = String(ctx.flags.id);
+                const key = String(ctx.flags.key);
+                const resultRaw = String(ctx.flags.result);
+                const basisRaw = String(ctx.flags.basis);
+                const whyRaw = String(ctx.flags.why ?? "").trim();
+                const runRaw = ctx.flags.run !== undefined ? String(ctx.flags.run) : "";
+                const rawFiles = ctx.flags.evidenceFile ?? [];
+                if (!CHECK_RESULTS.includes(resultRaw)) {
+                    throw new CommandError(EXIT_INVALID_CHECK, `invalid --result "${resultRaw}"; expected confirmed|rejected|unsettled`);
+                }
+                if (!CHECK_BASES.includes(basisRaw)) {
+                    throw new CommandError(EXIT_INVALID_CHECK, `invalid --basis "${basisRaw}"; expected ran|read`);
+                }
+                if (whyRaw === "") {
+                    throw new CommandError(EXIT_INVALID_CHECK, "--why must be non-empty");
+                }
+                const result = resultRaw;
+                const basis = basisRaw;
+                const evidenceFiles = [
+                    ...new Set(rawFiles.map((f) => normalizeEvidenceFile(f, ctx.cwd)).filter(Boolean)),
+                ];
+                if (result === "rejected" && evidenceFiles.length === 0 && runRaw.trim() === "") {
+                    throw new CommandError(EXIT_INVALID_CHECK, "--result=rejected requires evidence (--evidence-file or --run)");
+                }
+                if (!fs.existsSync(filePath)) {
+                    throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
+                }
+                const rows = readStatusRows(filePath);
+                const workflow = inferWorkflow(step, rows, ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined);
+                const active = activeRunRows(rows, workflow);
+                const snap = latestStepSnapshot(active, step, round);
+                const target = snap.findings.find((f) => f.id === id);
+                if (!target) {
+                    throw new CommandError(EXIT_NO_FINDING, `unknown finding id "${id}" in active-run ${step} snapshot`);
+                }
+                if (target.key !== key) {
+                    throw new CommandError(EXIT_KEY_MISMATCH, `key mismatch for ${id}: expected "${target.key}", got "${key}"`);
+                }
+                const why = scrubSecrets(whyRaw, ctx.cwd).slice(0, MAX_CHECK_TEXT);
+                const run = runRaw ? scrubSecrets(runRaw, ctx.cwd).slice(0, MAX_CHECK_TEXT) : "";
+                const maxChecksPerRound = planCaps(ctx.cwd).maxPerGroup;
+                const existingRoundChecks = activeCheckRows(rows, workflow, step).filter((c) => c.round === round);
+                const existingForFinding = existingRoundChecks.filter((c) => c.id === id && c.key === key);
+                for (const prev of existingForFinding) {
+                    const prevFiles = Array.isArray(prev.evidence?.files)
+                        ? prev.evidence.files.map((f) => normalizeEvidenceFile(f, ctx.cwd))
+                        : [];
+                    if (prev.result === result &&
+                        prev.basis === basis &&
+                        prev.why === why &&
+                        (prev.evidence?.run ?? "") === run &&
+                        sameFiles(prevFiles, evidenceFiles)) {
+                        ctx.emit({
+                            row: prev,
+                            replayed: true,
+                            checksUsed: existingRoundChecks.length,
+                            maxChecksPerRound,
+                        });
+                        return EXIT.OK;
+                    }
+                }
+                if (existingForFinding.length > 0) {
+                    throw new CommandError(EXIT_CONFLICT, `conflicting check result for ${id}: already recorded "${existingForFinding.at(-1).result}"`);
+                }
+                if (existingRoundChecks.length >= maxChecksPerRound) {
+                    throw new CommandError(EXIT_BUDGET_SPENT, `check budget spent for round ${round} (${existingRoundChecks.length}/${maxChecksPerRound})`);
+                }
+                const row = {
+                    type: "finding-check",
+                    workflow,
+                    at: statusTimestamp(),
+                    id,
+                    key,
+                    step,
+                    round,
+                    attempt,
+                    result,
+                    basis,
+                    why,
+                    evidence: { run, files: evidenceFiles },
+                    sha: headSha(ctx.cwd),
+                };
+                fs.appendFileSync(filePath, appendLine(row));
+                ctx.emit({
+                    row,
+                    replayed: false,
+                    checksUsed: existingRoundChecks.length + 1,
+                    maxChecksPerRound,
+                });
+                return EXIT.OK;
+            },
+        },
+    },
+};
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 0acaa884b..83930e7fc 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -445,6 +445,7 @@ export const MARK_ROWS = new Set([
     "correction-candidate",
     "correction-succeeded",
     "decision-answer",
+    "finding-check",
 ]);
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
 export function runChats(rows) {
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 0e1519ed4..faf033f16 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -974,7 +974,7 @@ export const statusCommand = {
                 if (FOLDED_TYPES.has(type))
                     throw new CommandError(EXIT.USAGE, `--type ${type} is folded; write it with its own verb`);
                 if (ENGINE_ROW_TYPES.has(type))
-                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`);
+                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : type === "finding-check" ? "`review check`" : "`decisions apply` or `decisions record`"}`);
                 const fields = Object.fromEntries((ctx.flags.field ?? []).map(extraField));
                 const clash = ["type", "workflow", "at"].filter((k) => k in fields);
                 if (clash.length > 0)
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 3902e585d..04c032ad6 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -24,14 +24,14 @@ import { activeRunStart, nextDecisionNumber, savedPointLimit } from "./counters.
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
-import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
+import { countedItems, findingGoal, mergeFindings, parseFindings, reportSection, reviewSectionText, sectionLines, } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
 import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledgers.js";
 import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
-import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
+import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
@@ -299,37 +299,6 @@ export function readHeader(file, allowed, require = [], declared = []) {
 }
 /** The content after an ordinary Markdown list marker and optional task checkbox. */
 const listContent = (line) => line.trim().replace(/^(?:[-+*]|\d+[.)])(?:\s+|$)(?:\[[ xX]\](?:\s+|$))?/, "");
-const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");
-/**
- * Read section evidence outside comments, leaving quoted inline examples intact. Fenced
- * lines read as blank, or as written when `keepFenced`; the line count never changes.
- */
-function reviewSectionText(report, keepFenced = false) {
-    let fence = null;
-    let openComment = false;
-    const lines = report.split(/\r?\n/).map((line) => {
-        if (openComment) {
-            const end = line.indexOf("-->");
-            if (end < 0)
-                return "";
-            openComment = false;
-            line = line.slice(end + 3);
-        }
-        else {
-            const previous = fence;
-            fence = nextFence(line, fence);
-            if (previous !== null || fence !== null)
-                return keepFenced ? line : "";
-        }
-        return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
-            if (!token.startsWith("<!--"))
-                return token;
-            openComment = token.indexOf("-->", 4) < 0;
-            return "";
-        });
-    });
-    return { text: lines.join("\n"), openComment };
-}
 /** A line's text without emphasis, brackets and a final period; code-span backticks stay. */
 const plainText = (text) => text
     .replace(/[*_[\]]/g, "")
@@ -1134,27 +1103,10 @@ function continueCheck(cwd, decisionFile, statusFile) {
         ? { check, ok: true, detail: `${decisionFile} passes decisions skip` }
         : { check, ok: false, detail: `${decisionFile}: ${problem}` };
 }
-/** The non-blank lines of a report section, read outside comments and code fences. */
-function sectionLines(report, heading) {
-    const section = reportSection(reviewSectionText(report).text, heading);
-    return section.body
-        .split("\n")
-        .map((text, i) => ({ line: section.line + i, text }))
-        .filter((l) => l.text.trim() !== "");
-}
-/** A list item: a `-`, `*` or `+` marker, or a number with `.` or `)`. */
-const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s/;
-/** `None` alone, or as the only text of a list item. */
-const NONE_LINE = /^(?:(?:[-*+]|\d+[.)])\s+)?None\.?\s*$/;
 /** A gap line's ending once emphasis and code-span backticks are dropped. */
 const FIXABLE_END = /Fixable:\s*(true|false)\.?$/;
 /** A line naming the `Fixable` field, emphasis or a code span allowed before its colon. */
 const FIXABLE_FIELD = /\bFixable[*`]*:/;
-/** The top-level items under `heading`, or the first top-level line that is neither an item nor `None`. */
-function countedItems(report, heading) {
-    const lines = sectionLines(report, heading).filter((l) => !/^\s/.test(l.text) && !NONE_LINE.test(l.text));
-    return { items: lines.length, odd: lines.find((l) => !LIST_ITEM.test(l.text)) };
-}
 /** The gap-count line the prompt allows first: a number then `gap(s)`, or `Gap(s):` / `Gap count:` then a number. */
 const GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;
 /**
diff --git a/dist/commands/workflow/summary-findings.js b/dist/commands/workflow/summary-findings.js
index 72044536b..773098020 100644
--- a/dist/commands/workflow/summary-findings.js
+++ b/dist/commands/workflow/summary-findings.js
@@ -1,4 +1,5 @@
-import { parseFindings, mergeFindings, normalizeLocation, findingKey, matchesChallengeDeferral, findingGoal, snapshotFindings, } from "./challenge.js";
+import { matchesChallengeDeferral } from "./challenge.js";
+import { parseFindings, mergeFindings, normalizeLocation, findingKey, findingGoal, snapshotFindings, } from "./review-findings.js";
 import { decisionItems } from "./open-decision.js";
 const artifacts = (row) => Array.isArray(row.artifacts)
     ? row.artifacts.filter((p) => typeof p === "string")
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 8fd45d5ed..41d2e6fb6 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -233,7 +233,7 @@ const TOKEN_SHAPES = [
     ],
 ];
 /** Credentials, URL passwords and local account paths replaced in `input`. */
-function scrubSecrets(input, cwd) {
+export function scrubSecrets(input, cwd) {
     let text = input;
     const values = [];
     for (const [name, value] of Object.entries(process.env)) {
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index c6ebe6bab..fc88cb949 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -383,11 +383,12 @@ export function fold(events) {
     }
     return runs;
 }
-/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
+/** Row types only the engine appends: `decisions counts`, `decisions apply`, `decisions record`, `ledgers append --ledger=decisions`, and `review check`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES = new Set([
     "decision-counts",
     "decision-answer",
     "decision-ledger-append",
+    "finding-check",
 ]);
 /** The row `ledgers append --ledger=decisions` writes into a run's `status.jsonl` for each decision revision it appended. */
 export const DECISION_LEDGER_APPEND_ROW = "decision-ledger-append";
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fe7eb0ae7..1501e5991 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,16 +89,16 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-15 module-scope side effects in 6 of 132 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+15 module-scope side effects in 6 of 134 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 244 | 151 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 228 | 142 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 228 | 142 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 228 | 142 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 228 | 142 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 249 | 154 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 230 | 143 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 230 | 143 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 230 | 143 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 230 | 143 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2496 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2552 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|570| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|578| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
@@ -277,7 +277,7 @@ flowchart LR
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_branches["branches<br/>161 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>54 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>30 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>101 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>39 symbols · 1 files"]
@@ -295,6 +295,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review["review<br/>18 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>67 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
@@ -302,7 +304,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>20 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>107 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>102 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
@@ -383,7 +385,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
-  n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
+  n_bkit_core_engine_commands_workflow_challenge -->|23| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
@@ -393,6 +395,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|20| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_summary_findings -->|20| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_index -->|19| n_bkit_core_engine_checks_before_repo
@@ -400,10 +403,10 @@ flowchart LR
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_decisions -->|19| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tasks -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
-  n_bkit_core_engine_commands_workflow_challenge -->|18| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
@@ -446,10 +449,12 @@ flowchart LR
   n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
   n_bkit_core_engine_checks_before_index -->|13| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_challenge -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
+  n_bkit_core_engine_commands_workflow_review -->|13| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -461,7 +466,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_open_decision -->|12| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
@@ -482,11 +486,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|10| n_bkit_core_engine_shared_branches
   n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_review_findings -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_runtime -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_status -->|10| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
@@ -519,7 +523,6 @@ flowchart LR
   n_bkit_core_engine_ledgers_journal -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
-  n_bkit_core_engine_commands_workflow_challenge -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|8| n_bkit_core_engine_commands_workflow_loops
   n_bkit_core_engine_commands_workflow_decisions -->|8| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
@@ -566,6 +569,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_counters
+  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
@@ -619,6 +623,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_opencode -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_tools_instructions_sources -->|6| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_checks_tips_catalogue -->|6| n_bkit_core_engine_checks_before_env
+  n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_lib
   style gncustom_health_checks fill:#8250df0a,stroke:#8250df,stroke-width:2px
   style gncustom_install_engine fill:#0a7b830a,stroke:#0a7b83,stroke-width:2px
   style gncustom_telemetry fill:#0969da0a,stroke:#0969da,stroke-width:2px
@@ -694,6 +699,8 @@ flowchart LR
   style n_bkit_core_engine_commands_workflow_plans stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_prs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_repo stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_review stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_review_findings stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_roadmap stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_run_facts stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_runs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -827,7 +834,7 @@ flowchart LR
   linkStyle 88 stroke:#59636e,stroke-width:6px
   linkStyle 89 stroke:#59636e,stroke-width:6px
   linkStyle 90 stroke:#59636e,stroke-width:6px
-  linkStyle 91 stroke:#59636eb3,stroke-width:3px
+  linkStyle 91 stroke:#59636e,stroke-width:6px
   linkStyle 92 stroke:#59636eb3,stroke-width:3px
   linkStyle 93 stroke:#59636eb3,stroke-width:3px
   linkStyle 94 stroke:#59636eb3,stroke-width:3px
@@ -914,58 +921,58 @@ flowchart LR
   linkStyle 175 stroke:#59636eb3,stroke-width:3px
   linkStyle 176 stroke:#59636eb3,stroke-width:3px
   linkStyle 177 stroke:#59636eb3,stroke-width:3px
-  linkStyle 178 stroke:#59636e80,stroke-width:2px
-  linkStyle 179 stroke:#59636e80,stroke-width:2px
-  linkStyle 180 stroke:#59636e80,stroke-width:2px
-  linkStyle 181 stroke:#59636e80,stroke-width:2px
-  linkStyle 182 stroke:#59636e80,stroke-width:2px
-  linkStyle 183 stroke:#59636e80,stroke-width:2px
-  linkStyle 184 stroke:#59636e80,stroke-width:2px
-  linkStyle 185 stroke:#59636e80,stroke-width:2px
-  linkStyle 186 stroke:#59636e80,stroke-width:2px
-  linkStyle 187 stroke:#59636e80,stroke-width:2px
-  linkStyle 188 stroke:#59636e80,stroke-width:2px
-  linkStyle 189 stroke:#59636e80,stroke-width:2px
-  linkStyle 190 stroke:#59636e80,stroke-width:2px
-  linkStyle 191 stroke:#59636e80,stroke-width:2px
-  linkStyle 192 stroke:#59636e80,stroke-width:2px
-  linkStyle 193 stroke:#59636e80,stroke-width:2px
-  linkStyle 194 stroke:#59636e80,stroke-width:2px
-  linkStyle 195 stroke:#59636e80,stroke-width:2px
-  linkStyle 196 stroke:#59636e80,stroke-width:2px
-  linkStyle 197 stroke:#59636e80,stroke-width:2px
-  linkStyle 198 stroke:#59636e80,stroke-width:2px
-  linkStyle 199 stroke:#59636e80,stroke-width:2px
-  linkStyle 200 stroke:#59636e80,stroke-width:2px
-  linkStyle 201 stroke:#59636e80,stroke-width:2px
-  linkStyle 202 stroke:#59636e80,stroke-width:2px
-  linkStyle 203 stroke:#59636e80,stroke-width:2px
-  linkStyle 204 stroke:#59636e80,stroke-width:2px
-  linkStyle 205 stroke:#59636e80,stroke-width:2px
-  linkStyle 206 stroke:#59636e80,stroke-width:2px
-  linkStyle 207 stroke:#59636e80,stroke-width:2px
-  linkStyle 208 stroke:#59636e80,stroke-width:2px
-  linkStyle 209 stroke:#59636e80,stroke-width:2px
-  linkStyle 210 stroke:#59636e80,stroke-width:2px
-  linkStyle 211 stroke:#59636e80,stroke-width:2px
-  linkStyle 212 stroke:#59636e80,stroke-width:2px
-  linkStyle 213 stroke:#59636e80,stroke-width:2px
-  linkStyle 214 stroke:#59636e80,stroke-width:2px
-  linkStyle 215 stroke:#59636e80,stroke-width:2px
-  linkStyle 216 stroke:#59636e80,stroke-width:2px
-  linkStyle 217 stroke:#59636e80,stroke-width:2px
-  linkStyle 218 stroke:#59636e80,stroke-width:2px
-  linkStyle 219 stroke:#59636e80,stroke-width:2px
-  linkStyle 220 stroke:#59636e80,stroke-width:2px
-  linkStyle 221 stroke:#59636e80,stroke-width:2px
-  linkStyle 222 stroke:#59636e80,stroke-width:2px
-  linkStyle 223 stroke:#59636e80,stroke-width:2px
-  linkStyle 224 stroke:#59636e80,stroke-width:2px
-  linkStyle 225 stroke:#59636e80,stroke-width:2px
-  linkStyle 226 stroke:#59636e80,stroke-width:2px
-  linkStyle 227 stroke:#59636e80,stroke-width:2px
-  linkStyle 228 stroke:#59636e80,stroke-width:2px
-  linkStyle 229 stroke:#59636e80,stroke-width:2px
+  linkStyle 178 stroke:#59636eb3,stroke-width:3px
+  linkStyle 179 stroke:#59636eb3,stroke-width:3px
+  linkStyle 180 stroke:#59636eb3,stroke-width:3px
+  linkStyle 181 stroke:#59636eb3,stroke-width:3px
+  linkStyle 182 stroke:#59636eb3,stroke-width:3px
+  linkStyle 183 stroke:#59636eb3,stroke-width:3px
+  linkStyle 184 stroke:#59636eb3,stroke-width:3px
+  linkStyle 185 stroke:#59636eb3,stroke-width:3px
+  linkStyle 186 stroke:#59636eb3,stroke-width:3px
+  linkStyle 187 stroke:#59636eb3,stroke-width:3px
+  linkStyle 188 stroke:#59636eb3,stroke-width:3px
+  linkStyle 189 stroke:#59636eb3,stroke-width:3px
+  linkStyle 190 stroke:#59636eb3,stroke-width:3px
+  linkStyle 191 stroke:#59636eb3,stroke-width:3px
+  linkStyle 192 stroke:#59636eb3,stroke-width:3px
+  linkStyle 193 stroke:#59636eb3,stroke-width:3px
+  linkStyle 194 stroke:#59636eb3,stroke-width:3px
+  linkStyle 195 stroke:#59636eb3,stroke-width:3px
+  linkStyle 196 stroke:#59636eb3,stroke-width:3px
+  linkStyle 197 stroke:#59636eb3,stroke-width:3px
+  linkStyle 198 stroke:#59636eb3,stroke-width:3px
+  linkStyle 199 stroke:#59636eb3,stroke-width:3px
+  linkStyle 200 stroke:#59636eb3,stroke-width:3px
+  linkStyle 201 stroke:#59636eb3,stroke-width:3px
+  linkStyle 202 stroke:#59636eb3,stroke-width:3px
+  linkStyle 203 stroke:#59636eb3,stroke-width:3px
+  linkStyle 204 stroke:#59636eb3,stroke-width:3px
+  linkStyle 205 stroke:#59636eb3,stroke-width:3px
+  linkStyle 206 stroke:#59636eb3,stroke-width:3px
+  linkStyle 207 stroke:#59636eb3,stroke-width:3px
+  linkStyle 208 stroke:#59636eb3,stroke-width:3px
+  linkStyle 209 stroke:#59636eb3,stroke-width:3px
+  linkStyle 210 stroke:#59636eb3,stroke-width:3px
+  linkStyle 211 stroke:#59636eb3,stroke-width:3px
+  linkStyle 212 stroke:#59636eb3,stroke-width:3px
+  linkStyle 213 stroke:#59636eb3,stroke-width:3px
+  linkStyle 214 stroke:#59636eb3,stroke-width:3px
+  linkStyle 215 stroke:#59636eb3,stroke-width:3px
+  linkStyle 216 stroke:#59636eb3,stroke-width:3px
+  linkStyle 217 stroke:#59636eb3,stroke-width:3px
+  linkStyle 218 stroke:#59636eb3,stroke-width:3px
+  linkStyle 219 stroke:#59636eb3,stroke-width:3px
+  linkStyle 220 stroke:#59636eb3,stroke-width:3px
+  linkStyle 221 stroke:#59636eb3,stroke-width:3px
+  linkStyle 222 stroke:#59636eb3,stroke-width:3px
+  linkStyle 223 stroke:#59636eb3,stroke-width:3px
+  linkStyle 224 stroke:#59636eb3,stroke-width:3px
+  linkStyle 225 stroke:#59636eb3,stroke-width:3px
+  linkStyle 226 stroke:#59636eb3,stroke-width:3px
+  linkStyle 227 stroke:#59636eb3,stroke-width:3px
+  linkStyle 228 stroke:#59636eb3,stroke-width:3px
+  linkStyle 229 stroke:#59636eb3,stroke-width:3px
   linkStyle 230 stroke:#59636e80,stroke-width:2px
   linkStyle 231 stroke:#59636e80,stroke-width:2px
   linkStyle 232 stroke:#59636e80,stroke-width:2px
@@ -1003,6 +1010,9 @@ flowchart LR
   linkStyle 264 stroke:#59636e80,stroke-width:2px
   linkStyle 265 stroke:#59636e80,stroke-width:2px
   linkStyle 266 stroke:#59636e80,stroke-width:2px
+  linkStyle 267 stroke:#59636e80,stroke-width:2px
+  linkStyle 268 stroke:#59636e80,stroke-width:2px
+  linkStyle 269 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index d49f8aaeb..7b7a2e0d4 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -1463,6 +1463,7 @@ export const MARK_ROWS = new Set([
   "correction-candidate",
   "correction-succeeded",
   "decision-answer",
+  "finding-check",
 ]);
 
 /** A run row's key: `<fid fp>:<workflow>:<start>`. */
