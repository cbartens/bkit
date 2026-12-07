diff --git a/.bkit/cli.md b/.bkit/cli.md
index 22e0346fc..1fd4e1cb6 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -100,13 +100,13 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 
 ### `challenge`
 
-Size the build challenge (gate) and fold its reports into the plan (merge): findings become plan tasks or LOW deferrals.
+Size the build challenge (gate) and fold its reports into the plan (merge): in-goal findings become plan tasks, LOW and out-of-goal findings become deferrals.
 
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `gate` | workflow | **`--file`** `--base` | Size the run's diff ({base}...HEAD, docs/plans/** excluded) and name the reviewers: small runs challenge-2 alone, large runs both. Writes a challenge-gate status row. |
-| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW → deferral rows); prints the route: fix \| pause \| none. |
+| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix \| pause \| none. |
 
 ### `ci`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index fa218be89..9b7fd21a6 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -100,13 +100,13 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 
 ### `challenge`
 
-Size the build challenge (gate) and fold its reports into the plan (merge): findings become plan tasks or LOW deferrals.
+Size the build challenge (gate) and fold its reports into the plan (merge): in-goal findings become plan tasks, LOW and out-of-goal findings become deferrals.
 
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `gate` | workflow | **`--file`** `--base` | Size the run's diff ({base}...HEAD, docs/plans/** excluded) and name the reviewers: small runs challenge-2 alone, large runs both. Writes a challenge-gate status row. |
-| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW → deferral rows); prints the route: fix \| pause \| none. |
+| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix \| pause \| none. |
 
 ### `ci`
 
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 04bd4d572..51a4a98f8 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -94,7 +94,7 @@ Each `kind` goes to one file. Its writers:
 | `chat` | `harvest/stats.jsonl` (bkit repo only) | bkit's harvest script: per agent chat on the maintainer's machine, any repo or host |
 | `run` | `harvest/stats.jsonl` (bkit repo only) | Same script: per workflow run in the run logs of every repo a chat ran in |
 | `friction` | `.bkit/friction.jsonl` | orchestrator workflows (design / plan / build / debug / ship / auto) on observed friction; utility orchestrator (a direct chat outside any workflow that meets friction); the engine itself, as the active workflow, on a bkit command's undeclared non-zero exit (`category: "tool-failure"`, `scope: "bkit-repo"`, in the active run's own book root; `BKIT_ENGINE_JOURNAL=off` disables it), and from `status row --type=owner-pause` on each owner pause (`category: "human-confirm"`, same book root and kill switch) |
-| `deferral` | `docs/deferrals.jsonl` | `@bkit-design-generate`, `@bkit-design-update`, `@bkit-plan-generate`, `@bkit-plan-update`, `@bkit-debug-abort-handover`, `@bkit-ship-deferred-sweep` (adjudication only), `@bkit-utility-update-deferrals` (close / triage / locator), build orchestrator (`LOW` challenge finding → `low-severity`, through `bkit challenge merge`), ship orchestrator (assumed accept nobody confirmed → `needs-decision`, through `bkit decisions pending --defer`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
+| `deferral` | `docs/deferrals.jsonl` | `@bkit-design-generate`, `@bkit-design-update`, `@bkit-plan-generate`, `@bkit-plan-update`, `@bkit-debug-abort-handover`, `@bkit-ship-deferred-sweep` (adjudication only), `@bkit-utility-update-deferrals` (close / triage / locator), build orchestrator (`LOW` challenge finding → `low-severity`, out-of-goal challenge finding → `out-of-goal`, through `bkit challenge merge`), ship orchestrator (assumed accept nobody confirmed → `needs-decision`, through `bkit decisions pending --defer`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `failure` | `docs/failures.jsonl` | any agent on a discovered bug; `@bkit-debug-abort-handover`; `@bkit-audit-generate` (`MEDIUM`+ findings; rerun closes rows it no longer finds); `@bkit-utility-update-failures` (close / triage / locator) |
 | `knowledge` | `docs/knowledge.jsonl` | any agent on a discovered gotcha; `@bkit-build-plan-tests`, `@bkit-build-plan-tasks`, `@bkit-build-plan-gaps-remediate`, `@bkit-debug-failure-remediate` (after verified fix), `@bkit-utility-update-knowledge` (supersede / correct) |
 | `decision` | `docs/decisions.jsonl` | `@bkit-debug-failure-remediate` (forced arch), `@bkit-plan-generate`, `@bkit-plan-update` (decision changed by review), `@bkit-utility-update-decisions` (supersede / correct), build orchestrator (Decision Pause accept), design orchestrator (owner's answer to an open question after close), plan orchestrator (open question answered after close), ship orchestrator (assumed accept confirmed by the owner, through `bkit decisions apply --by=owner`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it); orchestrators ONLY after explicit human approval |
@@ -261,15 +261,16 @@ Every new entry across all 11 ledger kinds requires a single-line, one-sentence
 | `needs-decision` | human decision missing; guessing worse than waiting. | State decision + options. |
 | `own-cycle` | plan-sized — new architecture, not a mechanical fix. | Say what makes it plan-sized. |
 | `low-severity` | `LOW` challenge finding, written by `bkit challenge merge`. | Name the finding. |
+| `out-of-goal` | Challenge finding outside the plan's goal, written by `bkit challenge merge`. | Name the finding. |
 | `unjustified` | adjudicator-only — in-scope work that should have been finished. | Which test it failed. |
 
-- **If** one of the first four fits, or `low-severity` where it applies → it is a deferral.
+- **If** one of the first four fits, `low-severity` or `out-of-goal` where it applies → it is a deferral.
 - **Else** → it is unfinished work, so do it (`.agents/rules.md` § "Finish over deferrals").
 - `unjustified` is never self-assigned. The writer picks from the first four. A reviewer adjudicating another agent's deferral sets it through a same-`key` append.
 - It is set once and carried verbatim by every later row, because the rate it feeds counts the deferral that should not have been written.
 - It is never free prose. A reason nobody can adjudicate reads as a justification while being none, and the closed enum prevents that.
 
-**The four tests.** A reviewer marks a row `unjustified` when all four hold. The tests never apply to a `low-severity` row:
+**The four tests.** A reviewer marks a row `unjustified` when all four hold. The tests never apply to a `low-severity` row or to an `out-of-goal` row from `build-challenge`:
 
 1. `remediation` names specific files and a bounded edit, not a new architecture.
 2. The surface is inside files the cycle already touched.
diff --git a/.bkit/core/docs/templates/bkit-audit-deferrals.md b/.bkit/core/docs/templates/bkit-audit-deferrals.md
index 9681838bf..b0acf4766 100644
--- a/.bkit/core/docs/templates/bkit-audit-deferrals.md
+++ b/.bkit/core/docs/templates/bkit-audit-deferrals.md
@@ -137,7 +137,7 @@ When you repair a missing or illegal `reason`, use one of the first four enum va
 | --- | --- | --- |
 | `ts` | Not numeric Unix milliseconds: a string, seconds, or missing. The fold order is then undefined | The same row with a fresh `ts` |
 | `status` | Outside `OPEN` / `TRIAGED` / `CLOSED` (`RESOLVED`, `BLOCKED`, `SUPERSEDED`, free text) | `TRIAGED` where the row records analysis, otherwise `OPEN`, with the old word kept in `description`. `CLOSED` comes only from a verdict |
-| `reason` | Missing, or outside `scope-declared` / `hard-blocked` / `needs-decision` / `own-cycle` / `low-severity` / `unjustified` | One of the first four values that the row's text supports, with the old text kept in `description`. Never `unjustified`, and `low-severity` only on a `LOW` row |
+| `reason` | Missing, or outside `scope-declared` / `hard-blocked` / `needs-decision` / `own-cycle` / `low-severity` / `out-of-goal` / `unjustified` | One of the first four values that the row's text supports, with the old text kept in `description`. Never `unjustified`, `low-severity` only on a `LOW` row, and `out-of-goal` only from `build-challenge` |
 
 **If** a winning row has a future `ts` → name its `key` in a finding for the owner, and propose no correction row. **Done when:** `Defects` holds the count of each defect and each `Expected` row, or `none`.
 
@@ -162,6 +162,7 @@ Pace the reference queries. Re-run an empty or surprisingly low result before gi
 | `needs-decision` | Was the decision made since? Search `docs/decisions.jsonl` |
 | `own-cycle` | Does a plan or an issue for it exist? |
 | `low-severity` | Is it still `LOW`? The four tests never make it `unjustified` |
+| `out-of-goal` | Is the finding still outside the plan's goal, and does the row come from `build-challenge`? The four tests never make it `unjustified` |
 | `scope-declared` | Does the cited doc section exist, and does it predate the row? |
 
 A lifted blocker is the highest-yield finding, so flag it on the verdict. Apply the KEEP trigger rule. **Done when:** every verified row's reason and every KEEP trigger has a result on its finding.
diff --git a/.bkit/core/engine/commands/workflow/challenge.integration.test.ts b/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
new file mode 100644
index 000000000..227fddc27
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
@@ -0,0 +1,173 @@
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it } from "vitest";
+
+import { runCommand } from "../lib";
+import { COMMANDS } from "../registry";
+
+const FID = "701-engine-work-build";
+const MONTH = "202612";
+const PLAN = `docs/plans/${MONTH}/${FID}-plan.md`;
+const LOG = `docs/plans/${MONTH}/logs/${FID}`;
+const REPORT = `${LOG}/build-challenge-1.md`;
+const LOCATION = "src/a.ts:10";
+
+const dirs: string[] = [];
+afterEach(() => {
+  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+});
+
+const git = (cwd: string, ...args: string[]) => {
+  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
+  if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr);
+  return result.stdout.trim();
+};
+const write = (cwd: string, file: string, body: string) => {
+  fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
+  fs.writeFileSync(path.join(cwd, file), body);
+};
+
+/** A checkout holding the plan, the source file the finding names and one challenge report. */
+function repo() {
+  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-challenge-int-")));
+  dirs.push(cwd);
+  git(cwd, "init", "-q", "-b", `feat/${FID}`);
+  git(cwd, "config", "user.email", "test@example.invalid");
+  git(cwd, "config", "user.name", "test");
+  write(
+    cwd,
+    "package.json",
+    JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 3 } } } }),
+  );
+  write(cwd, "src/a.ts", "export const guard = 1;\n");
+  write(
+    cwd,
+    PLAN,
+    [
+      "# Plan",
+      "",
+      "## Out of Scope",
+      "",
+      "| Excluded item | Why `Exempt` | Where it belongs |",
+      "| --- | --- | --- |",
+      "| Something else entirely | declared before work | `docs/elsewhere.md` |",
+      "",
+      "## Agent Execution Runbook",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: The group",
+      "",
+      "<!-- bkit:task 1 start -->",
+      "- [x] **TASK 1:** Guard the call.",
+      "  - **UPDATE:** `guard` in `src/a.ts`: add the check",
+      "  - **DONE WHEN:** the guard runs",
+      "  - **TEST FIRST:**",
+      "    - `src/a.test.ts` `guards the call` fails on the unguarded call",
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:group 1 end -->",
+      "",
+    ].join("\n"),
+  );
+  write(
+    cwd,
+    REPORT,
+    [
+      "Verdict: CONCERNS",
+      "Failures: 0",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "## Findings Log",
+      "",
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Odd retry path",
+      `  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** \`${LOCATION}\` · **Goal:** out`,
+      "  - **DONE WHEN:** the retry in `src/a.ts` stops after three tries",
+      "  - **TEST FIRST:**",
+      "    - `src/a.test.ts` `stops retrying` fails on the endless retry",
+      "<!-- bkit:task 1 end -->",
+      "",
+    ].join("\n"),
+  );
+  git(cwd, "add", "-A");
+  git(cwd, "commit", "-q", "-m", "init");
+  return cwd;
+}
+
+async function run(cwd: string, argv: string[]) {
+  const out: string[] = [];
+  const err: string[] = [];
+  const code = await runCommand([...argv, "--json"], COMMANDS, {
+    classicVerbs: new Set(),
+    cwd,
+    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+  });
+  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
+}
+
+const deferralRows = (cwd: string): Record<string, unknown>[] =>
+  fs
+    .readFileSync(path.join(cwd, "docs/deferrals.jsonl"), "utf8")
+    .split("\n")
+    .filter(Boolean)
+    .map((line) => JSON.parse(line) as Record<string, unknown>);
+
+describe("bkit challenge merge with the real ledger commands", () => {
+  it("an out-of-goal row passes the ledger check and triage keeps it Exempt", async () => {
+    const cwd = repo();
+    const planBefore = fs.readFileSync(path.join(cwd, PLAN), "utf8");
+
+    const merged = await run(cwd, [
+      "challenge",
+      "merge",
+      `--report=${REPORT}`,
+      `--plan=${PLAN}`,
+      `--log=${LOG}`,
+      "--round=1",
+    ]);
+    expect(merged.code).toBe(0);
+    expect(merged.json).toMatchObject({ route: "none", appended: 0, outOfGoal: 1 });
+    expect(fs.readFileSync(path.join(cwd, PLAN), "utf8")).toBe(planBefore);
+
+    // The real merge appended the row to the ledger file.
+    const rows = deferralRows(cwd);
+    expect(rows).toHaveLength(1);
+    const key = `${FID}-challenge-out-of-goal-src-a-ts-10`;
+    expect(rows[0]).toMatchObject({
+      kind: "deferral",
+      key,
+      reason: "out-of-goal",
+      severity: "MEDIUM",
+      by: { workflow: "build", step: "build-challenge" },
+    });
+
+    // The real ledger check finds the key on disk.
+    write(
+      cwd,
+      "check-plan.md",
+      `# Plan\n\n## Architecture & Component Changes\n\n**Ledger rows:** \`${key}\`\n`,
+    );
+    const checked = await run(cwd, ["ledgers", "check", `--root=${cwd}`, "--plan=check-plan.md"]);
+    expect(checked.code).toBe(0);
+    expect(checked.json).toEqual({ plan: "check-plan.md", keys: [key], missing: [] });
+
+    // The row names an existing in-scope path and no Out of Scope declaration, so the four
+    // tests would all hold: only the writer step keeps it Exempt.
+    const triaged = await run(cwd, [
+      "ledgers",
+      "triage",
+      `--root=${cwd}`,
+      `--fid=${FID}`,
+      `--plan=${PLAN}`,
+    ]);
+    expect(triaged.code).toBe(0);
+    expect(triaged.json).toMatchObject({ total: 1, written: 0 });
+    expect(
+      triaged.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket]),
+    ).toEqual([[key, "Exempt"]]);
+    expect(deferralRows(cwd)).toHaveLength(1);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 1e5353df7..c76a5a6a7 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -6,7 +6,16 @@ import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
-import { acceptedLocations, CHALLENGE_SMALL, challengeCommand, challengeGate } from "./challenge";
+import {
+  acceptedLocations,
+  CHALLENGE_SMALL,
+  challengeCommand,
+  challengeGate,
+  findingGoal,
+  mergeFindings,
+  parseFindings,
+} from "./challenge";
+import type { Finding } from "./challenge";
 import { derivedTestMatrix, parsePlanBlocks } from "./plan-blocks";
 import { checkPlanText, planCaps, readTestFirst } from "./tests";
 
@@ -91,13 +100,15 @@ interface F {
   title?: string;
   /** TEST FIRST entries; default one test guarding `loc`. */
   tests?: string[];
+  /** The `**Goal:**` mark as the reviewer wrote it; absent writes no mark. Any string, so a test can write one outside the closed set. */
+  goal?: string;
 }
 /** One finding as the reviewers write it: a task block under `## Findings Log`. */
 const finding = (f: F, n = 1) =>
   [
     `<!-- bkit:task ${n} start -->`,
     `- [ ] **TASK ${n}:** ${f.title ?? `Fix ${f.loc}`}`,
-    `  **Severity:** ${f.sev} · **Class:** mechanical · **Fixable:** ${f.fixable === false ? "false" : "true"} · **Location:** \`${f.loc}\``,
+    `  **Severity:** ${f.sev} · **Class:** mechanical · **Fixable:** ${f.fixable === false ? "false" : "true"} · **Location:** \`${f.loc}\`${f.goal === undefined ? "" : ` · **Goal:** ${f.goal}`}`,
     `  - **DONE WHEN:** the bug at ${f.loc} is gone`,
     "  - **TEST FIRST:**",
     ...(f.tests ?? [`\`src/a.test.ts\` \`guards ${f.loc}\` fails on the bug at ${f.loc}`]).map(
@@ -756,7 +767,7 @@ describe("bkit challenge merge", () => {
     expect(read(PLAN)).toBe(before);
   });
 
-  it("routes more findings than one round may add to pause and writes nothing", async () => {
+  it("routes more findings than one round may add to pause and writes only the deferral rows", async () => {
     write(PLAN, plan(11));
     // One finding is already a task in the plan: it is not one the pause must choose from.
     write(R2, report({ sev: "HIGH", loc: "src/a.ts:1" }));
@@ -778,14 +789,200 @@ describe("bkit challenge merge", () => {
       route: "pause",
       fixTasks: "",
       appended: 0,
-      deferred: 0,
+      deferred: 1,
       overflow: 13,
       plan: PLAN,
     });
     expect(read(PLAN)).toBe(before);
+    expect(deferrals()).toHaveLength(1);
+    expect(deferrals()[0]).toMatchObject({
+      reason: "low-severity",
+      severity: "LOW",
+      source: "src/c.ts:1",
+    });
+  });
+
+  it("an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task", async () => {
+    write(PLAN, plan(2));
+    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out", title: "Odd retry path" }));
+    const before = read(PLAN);
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "none", fixTasks: "", appended: 0, outOfGoal: 1 });
+    expect(read(PLAN)).toBe(before);
+    const rows = deferrals();
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      kind: "deferral",
+      key: `${FID}-challenge-out-of-goal-src-a-ts-10`,
+      reason: "out-of-goal",
+      severity: "MEDIUM",
+      source: "src/a.ts:10",
+      summary: "Odd retry path",
+      remediation: "the bug at src/a.ts:10 is gone",
+      by: { workflow: "build", step: "build-challenge" },
+    });
+    const description = String(rows[0]!.description);
+    expect(description).toContain("src/a.ts:10");
+    expect(description).toContain("Odd retry path");
+    expect(description).toContain("the bug at src/a.ts:10 is gone");
+    expect(description).toContain("src/a.test.ts");
+  });
+
+  it("a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      report(
+        { sev: "MEDIUM", loc: "src/a.ts:10", goal: "unnamed-attacker" },
+        { sev: "HIGH", loc: "src/b.ts:4", goal: "unnamed-attacker" },
+      ),
+    );
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 1, outOfGoal: 1 });
+    expect(severities(read(PLAN))).toEqual(["HIGH"]);
+    expect(read(PLAN)).toContain("src/b.ts:4");
+    expect(read(PLAN)).not.toContain("src/a.ts:10");
+    const rows = deferrals();
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      reason: "out-of-goal",
+      severity: "MEDIUM",
+      source: "src/a.ts:10",
+    });
+  });
+
+  it("a re-run with the same reports writes no second out-of-goal row", async () => {
+    write(PLAN, plan(2));
+    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out" }));
+    const first = await merge(...args([R1]));
+    expect(first.json).toMatchObject({ outOfGoal: 1 });
+    const second = await merge(...args([R1]));
+    expect(second.code).toBe(0);
+    expect(second.json).toMatchObject({ outOfGoal: 0, appended: 0, route: "none" });
+    const rows = deferrals().filter((row) => row.reason === "out-of-goal");
+    expect(rows).toHaveLength(1);
+    expect(rows[0]!.key).toBe(`${FID}-challenge-out-of-goal-src-a-ts-10`);
+  });
+
+  it("a report with no Goal marks merges every finding as in goal and prints unmarked", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      report(
+        { sev: "HIGH", loc: "src/a.ts:10" },
+        { sev: "MEDIUM", loc: "src/b.ts:4" },
+        { sev: "HIGH", loc: "src/c.ts:7", goal: "in" },
+      ),
+    );
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "fix",
+      appended: 3,
+      fixTasks: "3,4,5",
+      outOfGoal: 0,
+      unmarked: 2,
+    });
     expect(deferrals()).toEqual([]);
   });
 
+  it("more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations", async () => {
+    write(PLAN, plan(11));
+    const inGoal = Array.from({ length: 13 }, (_, k) => `src/a.ts:${k + 1}`);
+    write(
+      R1,
+      report(
+        ...inGoal.map((loc) => ({ sev: "HIGH" as const, loc })),
+        { sev: "MEDIUM", loc: "src/b.ts:2", goal: "out" },
+        { sev: "LOW", loc: "src/c.ts:1" },
+      ),
+    );
+    const before = read(PLAN);
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "pause",
+      fixTasks: "",
+      appended: 0,
+      overflow: 13,
+      outOfGoal: 1,
+    });
+    // The locations print as a list or as one comma-joined value; either names only the in-goal findings.
+    const locations = [r.json.overflowLocations]
+      .flat()
+      .flatMap((value: unknown) => String(value).split(","))
+      .sort();
+    expect(locations).toEqual([...inGoal].sort());
+    expect(read(PLAN)).toBe(before);
+    expect(
+      deferrals()
+        .map((row) => [row.reason, row.source])
+        .sort(),
+    ).toEqual([
+      ["low-severity", "src/c.ts:1"],
+      ["out-of-goal", "src/b.ts:2"],
+    ]);
+  });
+
+  it("a round whose findings are all out of goal routes none", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      report(
+        { sev: "MEDIUM", loc: "src/a.ts:10", goal: "out" },
+        { sev: "MEDIUM", loc: "src/b.ts:4", goal: "unnamed-attacker" },
+      ),
+    );
+    const before = read(PLAN);
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "none", fixTasks: "", appended: 0, outOfGoal: 2 });
+    expect(read(PLAN)).toBe(before);
+    expect(deferrals().map((row) => row.reason)).toEqual(["out-of-goal", "out-of-goal"]);
+  });
+
+  it("a LOW finding marked out or unnamed-attacker becomes a low-severity row", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      report(
+        { sev: "LOW", loc: "src/c.ts:1", goal: "out" },
+        { sev: "LOW", loc: "src/d.ts:2", goal: "unnamed-attacker" },
+      ),
+    );
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "none", appended: 0, deferred: 2, outOfGoal: 0 });
+    const rows = deferrals();
+    expect(rows.map((row) => [row.reason, row.severity, row.source])).toEqual([
+      ["low-severity", "LOW", "src/c.ts:1"],
+      ["low-severity", "LOW", "src/d.ts:2"],
+    ]);
+    for (const row of rows) expect(String(row.key)).toContain("-challenge-low-");
+  });
+
+  it("an out-of-goal finding at an open task's location reports the task again and writes no deferral row", async () => {
+    write(PLAN, plan(2));
+    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10" }));
+    const first = await merge(...args([R1], 1));
+    expect(first.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 1 });
+    // Task 3 stays open; round 2 reports the same location and severity, marked out of goal.
+    write(R2, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out" }));
+    const second = await merge(...args([R2], 2));
+    expect(second.code).toBe(0);
+    expect(second.json).toMatchObject({
+      route: "fix",
+      fixTasks: "3",
+      reopened: "3",
+      appended: 0,
+      outOfGoal: 0,
+    });
+    expect(deferrals()).toEqual([]);
+    expect(parsePlanBlocks(read(PLAN)).tasks.map((t) => t.task)).toEqual([1, 2, 3]);
+  });
+
   it("LOW finding becomes a deferral row", async () => {
     write(PLAN, plan(2));
     write(R1, report({ sev: "LOW", loc: "src/c.ts:1" }, { sev: "LOW", loc: "src/d.ts:2" }));
@@ -890,6 +1087,85 @@ describe("bkit challenge merge", () => {
   });
 });
 
+describe("challenge finding goal mark", () => {
+  const found = (over: Partial<Finding> = {}): Finding => ({
+    severity: "MEDIUM",
+    fixable: true,
+    location: "src/a.ts:10",
+    title: "Null deref",
+    doneWhen: "guarded",
+    tests: [],
+    ...over,
+  });
+
+  it("parseFindings reads each finding's Goal mark", () => {
+    const text = report(
+      { sev: "MEDIUM", loc: "src/a.ts:1", goal: "in" },
+      { sev: "MEDIUM", loc: "src/b.ts:2", goal: "out" },
+      { sev: "HIGH", loc: "src/c.ts:3", goal: "unnamed-attacker" },
+      { sev: "HIGH", loc: "src/d.ts:4" },
+    );
+    const parsed = parseFindings(text, R1, cwd);
+    expect(parsed.map((f) => f.goal)).toEqual(["in", "out", "unnamed-attacker", undefined]);
+    expect(parsed[3]).not.toHaveProperty("goal");
+    expect(parsed.map((f) => f.location)).toEqual([
+      "src/a.ts:1",
+      "src/b.ts:2",
+      "src/c.ts:3",
+      "src/d.ts:4",
+    ]);
+  });
+
+  it("refuses a finding whose Goal is not in, out or unnamed-attacker", async () => {
+    write(PLAN, plan(2));
+    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "maybe" }));
+    const before = read(PLAN);
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(22);
+    expect(r.err).toContain("TASK 1");
+    expect(r.err).toContain("has a **Goal:** other than");
+    expect(read(PLAN)).toBe(before);
+    expect(deferrals()).toEqual([]);
+  });
+
+  it("findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM", () => {
+    expect(findingGoal({ severity: "HIGH", goal: "unnamed-attacker" })).toBe("in");
+    expect(findingGoal({ severity: "MEDIUM", goal: "unnamed-attacker" })).toBe("out");
+    expect(findingGoal({ severity: "LOW", goal: "unnamed-attacker" })).toBe("out");
+  });
+
+  it("findingGoal keeps a HIGH or CRITICAL finding in goal whatever its mark", () => {
+    for (const severity of ["CRITICAL", "HIGH"] as const)
+      for (const goal of ["in", "out", "unnamed-attacker", undefined] as const)
+        expect(findingGoal({ severity, goal }), `${severity} ${goal}`).toBe("in");
+    expect(findingGoal({ severity: "MEDIUM", goal: "out" })).toBe("out");
+    expect(findingGoal({ severity: "LOW", goal: "out" })).toBe("out");
+  });
+
+  it("findingGoal reads a finding with no Goal mark as in goal", () => {
+    for (const severity of ["CRITICAL", "HIGH", "MEDIUM", "LOW"] as const) {
+      expect(findingGoal({ severity }), severity).toBe("in");
+      expect(findingGoal({ severity, goal: "in" }), severity).toBe("in");
+    }
+  });
+
+  it("merging two reports at one location keeps in goal over out", () => {
+    // The out report comes first at the same severity: mergeFindings keeps the earlier finding then.
+    const out = found({ goal: "out" });
+    const marked = found({ goal: "in" });
+    const unnamed = found({ goal: "unnamed-attacker" });
+    expect(mergeFindings([[out], [marked]], new Set()).findings[0]!.goal).toBe("in");
+    expect(mergeFindings([[marked], [out]], new Set()).findings[0]!.goal).toBe("in");
+    // No mark counts as in goal, so it beats out too.
+    const unmarked = mergeFindings([[out], [found()]], new Set()).findings;
+    expect(unmarked).toHaveLength(1);
+    expect(findingGoal(unmarked[0]!)).toBe("in");
+    // unnamed-attacker sits between them.
+    expect(mergeFindings([[out], [unnamed]], new Set()).findings[0]!.goal).toBe("unnamed-attacker");
+    expect(mergeFindings([[unnamed], [marked]], new Set()).findings[0]!.goal).toBe("in");
+  });
+});
+
 describe("bkit challenge gate", () => {
   const stat = (linesChanged: number, filesChanged: number) => ({
     linesChanged,
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index cbd7cbcbb..6a4ab281e 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -87,8 +87,14 @@ export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
 const SEVERITY_ORDER: readonly Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
 const rank = (s: Severity) => SEVERITY_ORDER.indexOf(s);
 
+/** A finding's `**Goal:**` mark: inside the plan's goal, outside it, or a security finding whose attacker the plan does not name. */
+export type GoalMark = "in" | "out" | "unnamed-attacker";
+const GOAL_MARKS: readonly string[] = ["in", "out", "unnamed-attacker"];
+
 export interface Finding {
   severity: Severity;
+  /** The reviewer's goal mark; absent when not given. */
+  goal?: GoalMark;
   /** `mechanical` | `architectural`, as the reviewer wrote it; absent when not given. */
   cls?: string;
   fixable: boolean;
@@ -101,9 +107,9 @@ export interface Finding {
 }
 
 /** A finding block's line `**Severity:** … · **Class:** … · **Fixable:** … · **Location:** …`. */
-const META = /\*\*(Severity|Class|Fixable|Location|Round):\*\*/g;
+const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal):\*\*/g;
 
-/** The Severity / Class / Fixable / Location / Round values of a task block's meta line. */
+/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line. */
 function metaFields(text: string): Map<string, string> {
   const values = new Map<string, string>();
   for (const line of text.split("\n")) {
@@ -206,8 +212,12 @@ export function parseFindings(text: string, source: string, cwd: string): Findin
     const doneWhen = block.doneWhen ?? "";
     if (doneWhen === "") throw refuse("has no **DONE WHEN:**");
     const cls = values.get("Class")?.split(/\s/)[0];
+    const goal = values.get("Goal")?.split(/\s/)[0];
+    if (goal !== undefined && !GOAL_MARKS.includes(goal))
+      throw refuse("has a **Goal:** other than in|out|unnamed-attacker");
     return {
       severity: severity as Severity,
+      ...(goal ? { goal: goal as GoalMark } : {}),
       ...(cls ? { cls } : {}),
       fixable: fixable === "true",
       location,
@@ -218,6 +228,20 @@ export function parseFindings(text: string, source: string, cwd: string): Findin
   });
 }
 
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
+/** How strongly a mark keeps a finding in goal when two reports meet at one location. */
+const goalStrength = (goal: GoalMark | undefined): number =>
+  goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
+
 /**
  * The reports' findings as one list, deduped by location: the worse severity's
  * finding wins, and it is not fixable when either says so. Findings at an accepted
@@ -235,7 +259,13 @@ export function mergeFindings(
       continue;
     }
     const worse = rank(f.severity) < rank(prior.severity) ? f : prior;
-    byLocation.set(f.location, { ...worse, fixable: prior.fixable && f.fixable });
+    const kept = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
+    const { goal: _drop, ...rest } = worse;
+    byLocation.set(f.location, {
+      ...rest,
+      ...(kept.goal ? { goal: kept.goal } : {}),
+      fixable: prior.fixable && f.fixable,
+    });
   }
   const all = [...byLocation.values()];
   const findings = all.filter((f) => !accepted.has(f.location));
@@ -435,23 +465,37 @@ function planProblems(text: string, written: Written, added: number[], caps: Tas
 export const lowDeferralKey = (fid: string, location: string): string =>
   `${fid}-challenge-low-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
 
-/** LOW findings as `docs/deferrals.jsonl` rows, keyed by FID and location. */
-export function lowDeferrals(fid: string, findings: Finding[]): Array<Record<string, unknown>> {
-  return findings
-    .filter((f) => f.severity === "LOW")
-    .map((f) => ({
+/** Stable identity of an out-of-goal finding's deferral row. */
+export const outOfGoalDeferralKey = (fid: string, location: string): string =>
+  `${fid}-challenge-out-of-goal-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+
+/**
+ * `docs/deferrals.jsonl` rows for the findings the merge does not build: a `LOW` finding is
+ * a `low-severity` row, any other finding passed in is an `out-of-goal` row.
+ */
+export function challengeDeferrals(
+  fid: string,
+  findings: Finding[],
+): Array<Record<string, unknown>> {
+  return findings.map((f) => {
+    const low = f.severity === "LOW";
+    return {
       kind: "deferral",
-      key: lowDeferralKey(fid, f.location),
+      key: low ? lowDeferralKey(fid, f.location) : outOfGoalDeferralKey(fid, f.location),
       type: "issue",
       category: "correctness",
-      severity: "LOW",
-      reason: "low-severity",
+      severity: f.severity,
+      reason: low ? "low-severity" : "out-of-goal",
       summary: f.title,
-      description: `LOW build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}`,
+      description: low
+        ? `LOW build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}`
+        : `Out-of-goal ${f.severity} build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}${f.tests.length > 0 ? `. Tests: ${f.tests.join("; ")}` : ""}`,
+      ...(low ? {} : { remediation: f.doneWhen }),
       source: f.location,
       references: [fid],
       by: { workflow: "build", step: "build-challenge" },
-    }));
+    };
+  });
 }
 
 /** A task the merge appended earlier: its number, tick, the rounds that reported it, its lines. */
@@ -509,7 +553,7 @@ function writeAtomic(file: string, text: string): void {
 export const challengeCommand: CommandSpec = {
   noun: "challenge",
   summary:
-    "Size the build challenge (gate) and fold its reports into the plan (merge): findings become plan tasks or LOW deferrals.",
+    "Size the build challenge (gate) and fold its reports into the plan (merge): in-goal findings become plan tasks, LOW and out-of-goal findings become deferrals.",
   verbs: {
     gate: {
       summary:
@@ -585,7 +629,7 @@ export const challengeCommand: CommandSpec = {
     },
     merge: {
       summary:
-        "Merge the challenge reports' findings into the plan as tasks (LOW → deferral rows); prints the route: fix | pause | none.",
+        "Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix | pause | none.",
       use: "workflow",
       flags: [
         {
@@ -623,16 +667,20 @@ export const challengeCommand: CommandSpec = {
         reopened:
           "comma-separated numbers of open earlier tasks a finding reported again (same location and severity); this round is added to their **Round:** value; empty when none",
         deferred:
-          "`docs/deferrals.jsonl` rows this run wrote (one per LOW finding not already deferred)",
+          "`docs/deferrals.jsonl` `low-severity` rows this run wrote (one per LOW finding not already deferred)",
+        outOfGoal:
+          "`docs/deferrals.jsonl` `out-of-goal` rows this run wrote (one per out-of-goal CRITICAL / HIGH / MEDIUM finding not already deferred and not reported again as an open task)",
+        unmarked: "findings that carried no **Goal:** mark; each was read as in goal",
         dropped: "findings at a location a Decision Pause accepted",
         plan: "the plan file the tasks are in (repo-relative as given)",
         round: "the round, as given",
-        overflow: `set only when the findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; nothing was written`,
+        overflow: `set only when the in-goal findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; the plan was not changed, the deferral rows were written`,
+        overflowLocations: "set with overflow: the in-goal findings' locations, comma-separated",
         problems: "on exit 23: why the merged plan failed the plan check",
       },
       exitCodes: {
         [EXIT_STAGE]: "docs/deferrals.jsonl could not be written",
-        [EXIT_ROW_REFUSED]: "a LOW deferral row was refused by the ledger check",
+        [EXIT_ROW_REFUSED]: "a deferral row was refused by the ledger check",
         [EXIT_NO_REPORT]: "a --report file does not exist",
         [EXIT_OLD_FORMAT]:
           "a report is not in task-block form: findings but no task block, a block format error, or a block missing Severity, Fixable, Location or DONE WHEN",
@@ -668,10 +716,13 @@ export const challengeCommand: CommandSpec = {
           return parseFindings(fs.readFileSync(abs(r), "utf-8"), r, ctx.cwd);
         });
         const { findings, dropped } = mergeFindings(reports, acceptedLocations(logDir, ctx.cwd));
-        const tasks = findings
+        const unmarked = findings.filter((f) => f.goal === undefined).length;
+        const low = findings.filter((f) => f.severity === "LOW");
+        const notLow = findings
           .filter((f) => f.severity !== "LOW")
           .sort((a, b) => rank(a.severity) - rank(b.severity));
-        const low = findings.filter((f) => f.severity === "LOW");
+        const tasks = notLow.filter((f) => findingGoal(f) === "in");
+        const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
 
         const planAbs = abs(planArg);
         if (!fs.existsSync(planAbs))
@@ -684,6 +735,12 @@ export const challengeCommand: CommandSpec = {
         const merged = mergedTasks(before, ctx.cwd);
         const fresh: Finding[] = [];
         const open: Array<{ f: Finding; at: MergedTask }> = [];
+        const deferred: Finding[] = [...low];
+        for (const f of outOfGoal) {
+          const at = (merged.get(findingKey(f.location, f.severity)) ?? []).find((t) => !t.done);
+          if (at !== undefined) open.push({ f, at });
+          else deferred.push(f);
+        }
         for (const f of tasks) {
           const earlier = merged.get(findingKey(f.location, f.severity)) ?? [];
           const at = earlier.find((t) => !t.done);
@@ -691,23 +748,35 @@ export const challengeCommand: CommandSpec = {
           else if (!earlier.some((t) => t.rounds.includes(roundN))) fresh.push(f);
         }
 
-        // More findings than one merge may add: write nothing, the owner picks at the pause.
+        // The deferral rows are appended before the overflow check; a re-run skips known keys.
+        const known = new Set(
+          ledgerRows(path.join(top, "docs", "deferrals.jsonl")).map((r) => String(r.key)),
+        );
+        const rows = challengeDeferrals(fid, deferred).filter((r) => !known.has(String(r.key)));
+        const lowRows = rows.filter((r) => r.reason === "low-severity").length;
+        const outRows = rows.length - lowRows;
+
+        // More findings than one merge may add: no plan change, the owner picks at the pause.
         const caps = planCaps(ctx.cwd);
         const most = maxChallengeTasks(caps);
         if (fresh.length > most) {
+          if (rows.length > 0) appendLedgerRows(top, "deferrals", rows);
           ctx.emit({
             route: "pause",
             fixTasks: "",
             appended: 0,
             reopened: "",
-            deferred: 0,
+            deferred: lowRows,
+            outOfGoal: outRows,
+            unmarked,
             dropped,
             overflow: fresh.length,
+            overflowLocations: fresh.map((f) => f.location).join(","),
             plan: rel(planAbs),
             round: roundN,
           });
           ctx.log(
-            `challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); nothing written`,
+            `challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); plan unchanged, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written`,
           );
           return EXIT.OK;
         }
@@ -740,10 +809,6 @@ export const challengeCommand: CommandSpec = {
 
         // Deferrals before the plan: a refused or failed append changes nothing, and a re-run
         // after a failed plan write skips the rows already appended (same key).
-        const known = new Set(
-          ledgerRows(path.join(top, "docs", "deferrals.jsonl")).map((r) => String(r.key)),
-        );
-        const rows = lowDeferrals(fid, low).filter((r) => !known.has(String(r.key)));
         if (rows.length > 0) appendLedgerRows(top, "deferrals", rows);
         if (after !== before) writeAtomic(planAbs, after);
 
@@ -755,13 +820,15 @@ export const challengeCommand: CommandSpec = {
           fixTasks: fixTasks.join(","),
           appended: fresh.length,
           reopened: reopened.map((t) => t.task).join(","),
-          deferred: rows.length,
+          deferred: lowRows,
+          outOfGoal: outRows,
+          unmarked,
           dropped,
           plan: rel(planAbs),
           round: roundN,
         });
         ctx.log(
-          `challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${rows.length} LOW deferral row(s) written, ${dropped} accepted`,
+          `challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written, ${dropped} accepted`,
         );
         return EXIT.OK;
       },
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 96be7859f..9359cf308 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -2275,6 +2275,43 @@ describe("bkit ledgers triage", () => {
     expect(lines(r)).toHaveLength(1);
   });
 
+  it("triage keeps an out-of-goal deferral exempt", async () => {
+    // Both rows hold all four tests (an existing in-scope path, a reason that is not
+    // hard-blocked or needs-decision, no Out of Scope declaration), so only the writer
+    // step separates the Exempt row from the judged one.
+    const r = triageRepo([
+      deferral({
+        key: "701-challenge-out-of-goal-challenge",
+        reason: "out-of-goal",
+        by: { workflow: "build", step: "build-challenge" },
+      }),
+      deferral({
+        key: "701-hand-written-out-of-goal",
+        reason: "out-of-goal",
+        by: { workflow: "plan", step: "plan-generate" },
+      }),
+    ]);
+    const res = await triage(r);
+    expect(res.code).toBe(0);
+    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
+      ["701-challenge-out-of-goal-challenge", "Exempt"],
+      ["701-hand-written-out-of-goal", "Lazy"],
+    ]);
+    expect(res.json.rows[0].tests).toEqual([]);
+    expect(held(res.json.rows[1])).toEqual([
+      "bounded-remediation",
+      "in-scope-surface",
+      "no-external-blocker",
+      "own-declaration",
+    ]);
+    expect(res.json.written).toBe(1);
+    const wrote = lines(r);
+    expect(wrote).toHaveLength(3);
+    const adjudicated = wrote[2] as Record<string, unknown>;
+    expect(adjudicated["key"]).toBe("701-hand-written-out-of-goal");
+    expect(adjudicated["reason"]).toBe("unjustified");
+  });
+
   it("triage keeps an own-cycle deferral exempt", async () => {
     const r = triageRepo([
       deferral({ key: "701-new-architecture", reason: "own-cycle", status: "OPEN" }),
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 776a9c501..2d6fe13ae 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -2984,6 +2984,11 @@ export function triageDeferrals(root: string, fid: string, planPath: string): Tr
       out.push({ key, bucket: "Exempt", tests: [], written: false });
       continue;
     }
+    const writer = row["by"] as { step?: unknown } | undefined;
+    if (row["reason"] === "out-of-goal" && writer?.step === "build-challenge") {
+      out.push({ key, bucket: "Exempt", tests: [], written: false });
+      continue;
+    }
     const paths = namedPaths(row);
     const verdicts: Record<DeferralTest, boolean> = {
       // Test 1 reads "not a new architecture": an `own-cycle` row declares itself plan-sized.
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 387356ca4..b9fb74216 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -4692,6 +4692,26 @@ describe("bkit steps finish", () => {
     expect(r.json.reask).toMatchObject({ agent: "bkit-build-challenge-1" });
   });
 
+  it("steps finish re-asks a build-challenge report whose Goal mark is out of set", async () => {
+    const cwd = repo();
+    const marked = (goal: string) =>
+      block(1, "HIGH").map((l) =>
+        l.replace("**Location:** `a.ts:1`", `**Location:** \`a.ts:1\` · **Goal:** ${goal}`),
+      );
+    // A mark in the closed set is read as it stands.
+    write(cwd, "logs/c1.md", challenge("CONCERNS", 0, [marked("unnamed-attacker")]));
+    const ok = await run(cwd, CHALLENGE());
+    expect(ok.code).toBe(0);
+    expect(ok.json.problem).toBeUndefined();
+    // A mark outside it is handed back as an incomplete task block.
+    write(cwd, "logs/c1.md", challenge("CONCERNS", 0, [marked("maybe")]));
+    const r = await run(cwd, CHALLENGE());
+    expect(r.code).toBe(6);
+    expect(r.json.problem).toContain("incomplete task block");
+    expect(r.json.problem).toContain("has a **Goal:** other than");
+    expect(r.json.reask).toMatchObject({ agent: "bkit-build-challenge-1" });
+  });
+
   it("refuses a report the old render wrote whose Failures counted an OPTIONAL item", async () => {
     const cwd = repo();
     write(
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 78e08ff11..fd81d8c1c 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -485,11 +485,12 @@ describe("severity — per-kind requirement + closed enum", () => {
 
   // reason — the deferral justification. A bare declaration is written by the agent
   // that wants out of the work; the enum is what makes the claim adjudicable.
-  it("DEFERRAL_REASONS is exactly the four justifications, low-severity and the adjudicator verdict", () => {
+  it("DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict", () => {
     expect([...DEFERRAL_REASONS].sort()).toEqual([
       "hard-blocked",
       "low-severity",
       "needs-decision",
+      "out-of-goal",
       "own-cycle",
       "scope-declared",
       "unjustified",
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 89b16146c..094f41ab5 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -339,6 +339,8 @@ export const FEATURE_STATUSES: Set<string> = new Set([
  * - `own-cycle` — genuinely plan-sized: a new architecture, not a mechanical fix.
  * - `low-severity` — a `LOW` challenge finding, written by `bkit challenge merge`;
  *   that writer and that severity only.
+ * - `out-of-goal` — a challenge finding outside the plan's goal, written by
+ *   `bkit challenge merge` only; it is never built.
  * - `unjustified` — ADJUDICATOR-ONLY (see UNJUSTIFIED_REASON).
  *
  * A writer who cannot pick one of the first four, or `low-severity` where it
@@ -351,6 +353,7 @@ export type DeferralReason =
   | "needs-decision"
   | "own-cycle"
   | "low-severity"
+  | "out-of-goal"
   | "unjustified";
 
 export const DEFERRAL_REASONS: Set<string> = new Set([
@@ -359,6 +362,7 @@ export const DEFERRAL_REASONS: Set<string> = new Set([
   "needs-decision",
   "own-cycle",
   "low-severity",
+  "out-of-goal",
   "unjustified",
 ]);
 
@@ -449,7 +453,8 @@ export const KIND_WRITERS: Record<AppendKind, KindWriters> = {
     // All ONLY after explicit human approval.
     orchestrators: new Set(["design", "build", "plan", "ship", "utility"]),
   },
-  // Build: `bkit challenge merge` writes each LOW challenge finding (`low-severity`). Ship:
+  // Build: `bkit challenge merge` writes each LOW challenge finding (`low-severity`) and each
+  // out-of-goal finding (`out-of-goal`). Ship:
   // `bkit decisions pending --defer` writes each assumed accept nobody confirmed (`needs-decision`).
   // Utility: a direct chat outside any workflow (`by.step` `manual`), the owner deciding in it.
   deferral: { subagents: DEFERRAL_WRITERS, orchestrators: new Set(["build", "ship", "utility"]) },
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 411e5bacc..03d50328d 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -94,7 +94,7 @@ Each `kind` goes to one file. Its writers:
 | `chat` | `harvest/stats.jsonl` (bkit repo only) | bkit's harvest script: per agent chat on the maintainer's machine, any repo or host |
 | `run` | `harvest/stats.jsonl` (bkit repo only) | Same script: per workflow run in the run logs of every repo a chat ran in |
 | `friction` | `.bkit/friction.jsonl` | orchestrator workflows (design / plan / build / debug / ship / auto) on observed friction; utility orchestrator (a direct chat outside any workflow that meets friction); the engine itself, as the active workflow, on a bkit command's undeclared non-zero exit (`category: "tool-failure"`, `scope: "bkit-repo"`, in the active run's own book root; `BKIT_ENGINE_JOURNAL=off` disables it), and from `status row --type=owner-pause` on each owner pause (`category: "human-confirm"`, same book root and kill switch) |
-| `deferral` | `docs/deferrals.jsonl` | `@bkit-design-generate`, `@bkit-design-update`, `@bkit-plan-generate`, `@bkit-plan-update`, `@bkit-debug-abort-handover`, `@bkit-ship-deferred-sweep` (adjudication only), `@bkit-utility-update-deferrals` (close / triage / locator), build orchestrator (`LOW` challenge finding → `low-severity`, through `bkit challenge merge`), ship orchestrator (assumed accept nobody confirmed → `needs-decision`, through `bkit decisions pending --defer`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
+| `deferral` | `docs/deferrals.jsonl` | `@bkit-design-generate`, `@bkit-design-update`, `@bkit-plan-generate`, `@bkit-plan-update`, `@bkit-debug-abort-handover`, `@bkit-ship-deferred-sweep` (adjudication only), `@bkit-utility-update-deferrals` (close / triage / locator), build orchestrator (`LOW` challenge finding → `low-severity`, out-of-goal challenge finding → `out-of-goal`, through `bkit challenge merge`), ship orchestrator (assumed accept nobody confirmed → `needs-decision`, through `bkit decisions pending --defer`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `failure` | `docs/failures.jsonl` | any agent on a discovered bug; `@bkit-debug-abort-handover`; `@bkit-audit-generate` (`MEDIUM`+ findings; rerun closes rows it no longer finds); `@bkit-utility-update-failures` (close / triage / locator) |
 | `knowledge` | `docs/knowledge.jsonl` | any agent on a discovered gotcha; `@bkit-build-plan-tests`, `@bkit-build-plan-tasks`, `@bkit-build-plan-gaps-remediate`, `@bkit-debug-failure-remediate` (after verified fix), `@bkit-utility-update-knowledge` (supersede / correct) |
 | `decision` | `docs/decisions.jsonl` | `@bkit-debug-failure-remediate` (forced arch), `@bkit-plan-generate`, `@bkit-plan-update` (decision changed by review), `@bkit-utility-update-decisions` (supersede / correct), build orchestrator (Decision Pause accept), design orchestrator (owner's answer to an open question after close), plan orchestrator (open question answered after close), ship orchestrator (assumed accept confirmed by the owner, through `bkit decisions apply --by=owner`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it); orchestrators ONLY after explicit human approval |
@@ -261,15 +261,16 @@ Every new entry across all 11 ledger kinds requires a single-line, one-sentence
 | `needs-decision` | human decision missing; guessing worse than waiting. | State decision + options. |
 | `own-cycle` | plan-sized — new architecture, not a mechanical fix. | Say what makes it plan-sized. |
 | `low-severity` | `LOW` challenge finding, written by `bkit challenge merge`. | Name the finding. |
+| `out-of-goal` | Challenge finding outside the plan's goal, written by `bkit challenge merge`. | Name the finding. |
 | `unjustified` | adjudicator-only — in-scope work that should have been finished. | Which test it failed. |
 
-- **If** one of the first four fits, or `low-severity` where it applies → it is a deferral.
+- **If** one of the first four fits, `low-severity` or `out-of-goal` where it applies → it is a deferral.
 - **Else** → it is unfinished work, so do it (`.agents/rules.md` § "Finish over deferrals").
 - `unjustified` is never self-assigned. The writer picks from the first four. A reviewer adjudicating another agent's deferral sets it through a same-`key` append.
 - It is set once and carried verbatim by every later row, because the rate it feeds counts the deferral that should not have been written.
 - It is never free prose. A reason nobody can adjudicate reads as a justification while being none, and the closed enum prevents that.
 
-**The four tests.** A reviewer marks a row `unjustified` when all four hold. The tests never apply to a `low-severity` row:
+**The four tests.** A reviewer marks a row `unjustified` when all four hold. The tests never apply to a `low-severity` row or to an `out-of-goal` row from `build-challenge`:
 
 1. `remediation` names specific files and a bounded edit, not a new architecture.
 2. The surface is inside files the cycle already touched.
diff --git a/.bkit/version b/.bkit/version
index e59111124..12270c71c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -189,7 +189,7 @@
     "docs/templates/bkit-audit-config.md": "d45f01734015f7d15d73308e1b27792c8ee0c4542ddcfdc94a1911aebff7cde6",
     "docs/templates/bkit-audit-cost.md": "9f7c045d4e0179c5d463aed390badd17be50117b3b0819f078ef6620cb87ab43",
     "docs/templates/bkit-audit-coverage.md": "68d3e3f81565703e3f8b4798fb83699670bc576f9ac0c6110da241ec1ce39dc0",
-    "docs/templates/bkit-audit-deferrals.md": "003a66c8dd6ad79ee7ba4f7e3dc2b5538a7cb925e2251cce1a8a60f7b5141fd0",
+    "docs/templates/bkit-audit-deferrals.md": "b8c89e3889455aa3791b711558346743aa35db99504a912b83a1442869a6ceaf",
     "docs/templates/bkit-audit-dependencies.md": "ff1adb7fee99c91a0bbcd8d01e599efa788e3ec84a5744940273417ff9f7cb14",
     "docs/templates/bkit-audit-failures.md": "4540790710f82656635d2d71d262318b51f981ac4754258fe4ded0444164247b",
     "docs/templates/bkit-audit-flakes.md": "3b9b7a447b0c6b9830913444514e29bae41765278f319b13f55d5cc459c721a9",
@@ -207,7 +207,7 @@
     ".bkit/cloud.md": "945c4abe584a15aeca979d5e13b2ea5f8915c5198dc8dd9226b1d020118c4c7d",
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "c1b34cd55d1e73140812432ec575971a2d417a856ecdff9f5cd23766bad99f9d",
-    ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
+    ".bkit/jsonl.md": "7bf7b95fe098f478b0000ed56a99e81b8fb984ea2022b51dbdf030c1fcbd4ce5",
     ".bkit/providers.md": "26042d5d76f67e1c45e50c2c82e66470b9754119952a5432c160cb237bac2f0d",
     ".bkit/prompts.md": "fac74cadf0adc5584c3d80c6b78e593954518342c63c4fe62c17e0c4d65a3af8",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "e02d4bfcb45c432d598c67c5ce4a97dd2377cca9c678e40f7f100d4c9bc98ff2",
     ".opencode/plugin/bkit-rules.js": "d0571568e3846aeb933ae75ce8cc899815adf76d04d96dad2d880223e887cb58",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "5df754189df4f574bf9b0106c2feda93078e0d37085e2d4ff68b1f72254d517b",
+    ".bkit/cli.md": "3467ec2c6f0ad37b94906d633a57f211173744085ac498ce3196ed7b157b784f",
     ".claude/agents/bkit-build-plan-tests.md": "1c492c5a2fc652f18b7fd0ac7e13a921b11edde0396f45d6961a7ea9e1979e06",
     ".cursor/agents/bkit-build-plan-tests.md": "b53eb803485c2965825cf74e47992ff94473b483c46cc49655f19e51bed8f659",
     ".opencode/agents/bkit-build-plan-tests.md": "e18ccc8adda26a1db72104c8d2a94dc2db657fb719d0712bf7c487e649a19ae4",
diff --git a/DETAILS.md b/DETAILS.md
index 729d6ad04..e1ab5ce7c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2210 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index ac2af7f85..a41fc7e11 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -59,9 +59,10 @@ export function challengeGate(stat, limit = CHALLENGE_SMALL) {
 }
 const SEVERITY_ORDER = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
 const rank = (s) => SEVERITY_ORDER.indexOf(s);
+const GOAL_MARKS = ["in", "out", "unnamed-attacker"];
 /** A finding block's line `**Severity:** … · **Class:** … · **Fixable:** … · **Location:** …`. */
-const META = /\*\*(Severity|Class|Fixable|Location|Round):\*\*/g;
-/** The Severity / Class / Fixable / Location / Round values of a task block's meta line. */
+const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal):\*\*/g;
+/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line. */
 function metaFields(text) {
     const values = new Map();
     for (const line of text.split("\n")) {
@@ -156,8 +157,12 @@ export function parseFindings(text, source, cwd) {
         if (doneWhen === "")
             throw refuse("has no **DONE WHEN:**");
         const cls = values.get("Class")?.split(/\s/)[0];
+        const goal = values.get("Goal")?.split(/\s/)[0];
+        if (goal !== undefined && !GOAL_MARKS.includes(goal))
+            throw refuse("has a **Goal:** other than in|out|unnamed-attacker");
         return {
             severity: severity,
+            ...(goal ? { goal: goal } : {}),
             ...(cls ? { cls } : {}),
             fixable: fixable === "true",
             location,
@@ -167,6 +172,18 @@ export function parseFindings(text, source, cwd) {
         };
     });
 }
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
+/** How strongly a mark keeps a finding in goal when two reports meet at one location. */
+const goalStrength = (goal) => goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
 /**
  * The reports' findings as one list, deduped by location: the worse severity's
  * finding wins, and it is not fixable when either says so. Findings at an accepted
@@ -181,7 +198,13 @@ export function mergeFindings(reports, accepted) {
             continue;
         }
         const worse = rank(f.severity) < rank(prior.severity) ? f : prior;
-        byLocation.set(f.location, { ...worse, fixable: prior.fixable && f.fixable });
+        const kept = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
+        const { goal: _drop, ...rest } = worse;
+        byLocation.set(f.location, {
+            ...rest,
+            ...(kept.goal ? { goal: kept.goal } : {}),
+            fixable: prior.fixable && f.fixable,
+        });
     }
     const all = [...byLocation.values()];
     const findings = all.filter((f) => !accepted.has(f.location));
@@ -342,23 +365,32 @@ function planProblems(text, written, added, caps) {
 }
 /** Stable identity shared by the challenge writer and its resolution reader. */
 export const lowDeferralKey = (fid, location) => `${fid}-challenge-low-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
-/** LOW findings as `docs/deferrals.jsonl` rows, keyed by FID and location. */
-export function lowDeferrals(fid, findings) {
-    return findings
-        .filter((f) => f.severity === "LOW")
-        .map((f) => ({
-        kind: "deferral",
-        key: lowDeferralKey(fid, f.location),
-        type: "issue",
-        category: "correctness",
-        severity: "LOW",
-        reason: "low-severity",
-        summary: f.title,
-        description: `LOW build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}`,
-        source: f.location,
-        references: [fid],
-        by: { workflow: "build", step: "build-challenge" },
-    }));
+/** Stable identity of an out-of-goal finding's deferral row. */
+export const outOfGoalDeferralKey = (fid, location) => `${fid}-challenge-out-of-goal-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+/**
+ * `docs/deferrals.jsonl` rows for the findings the merge does not build: a `LOW` finding is
+ * a `low-severity` row, any other finding passed in is an `out-of-goal` row.
+ */
+export function challengeDeferrals(fid, findings) {
+    return findings.map((f) => {
+        const low = f.severity === "LOW";
+        return {
+            kind: "deferral",
+            key: low ? lowDeferralKey(fid, f.location) : outOfGoalDeferralKey(fid, f.location),
+            type: "issue",
+            category: "correctness",
+            severity: f.severity,
+            reason: low ? "low-severity" : "out-of-goal",
+            summary: f.title,
+            description: low
+                ? `LOW build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}`
+                : `Out-of-goal ${f.severity} build challenge finding at ${f.location}: ${f.title}. Done when: ${f.doneWhen}${f.tests.length > 0 ? `. Tests: ${f.tests.join("; ")}` : ""}`,
+            ...(low ? {} : { remediation: f.doneWhen }),
+            source: f.location,
+            references: [fid],
+            by: { workflow: "build", step: "build-challenge" },
+        };
+    });
 }
 /** The key a finding and an earlier merged task share: location and severity. */
 const findingKey = (location, severity) => `${location}|${severity}`;
@@ -399,7 +431,7 @@ function writeAtomic(file, text) {
 }
 export const challengeCommand = {
     noun: "challenge",
-    summary: "Size the build challenge (gate) and fold its reports into the plan (merge): findings become plan tasks or LOW deferrals.",
+    summary: "Size the build challenge (gate) and fold its reports into the plan (merge): in-goal findings become plan tasks, LOW and out-of-goal findings become deferrals.",
     verbs: {
         gate: {
             summary: "Size the run's diff ({base}...HEAD, docs/plans/** excluded) and name the reviewers: small runs challenge-2 alone, large runs both. Writes a challenge-gate status row.",
@@ -466,7 +498,7 @@ export const challengeCommand = {
             },
         },
         merge: {
-            summary: "Merge the challenge reports' findings into the plan as tasks (LOW → deferral rows); prints the route: fix | pause | none.",
+            summary: "Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: fix | pause | none.",
             use: "workflow",
             flags: [
                 {
@@ -500,16 +532,19 @@ export const challengeCommand = {
                 fixTasks: "comma-separated task numbers in `plan` this round runs: every task reopened, then every task appended; empty when none",
                 appended: "how many tasks this run wrote",
                 reopened: "comma-separated numbers of open earlier tasks a finding reported again (same location and severity); this round is added to their **Round:** value; empty when none",
-                deferred: "`docs/deferrals.jsonl` rows this run wrote (one per LOW finding not already deferred)",
+                deferred: "`docs/deferrals.jsonl` `low-severity` rows this run wrote (one per LOW finding not already deferred)",
+                outOfGoal: "`docs/deferrals.jsonl` `out-of-goal` rows this run wrote (one per out-of-goal CRITICAL / HIGH / MEDIUM finding not already deferred and not reported again as an open task)",
+                unmarked: "findings that carried no **Goal:** mark; each was read as in goal",
                 dropped: "findings at a location a Decision Pause accepted",
                 plan: "the plan file the tasks are in (repo-relative as given)",
                 round: "the round, as given",
-                overflow: `set only when the findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; nothing was written`,
+                overflow: `set only when the in-goal findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; the plan was not changed, the deferral rows were written`,
+                overflowLocations: "set with overflow: the in-goal findings' locations, comma-separated",
                 problems: "on exit 23: why the merged plan failed the plan check",
             },
             exitCodes: {
                 [EXIT_STAGE]: "docs/deferrals.jsonl could not be written",
-                [EXIT_ROW_REFUSED]: "a LOW deferral row was refused by the ledger check",
+                [EXIT_ROW_REFUSED]: "a deferral row was refused by the ledger check",
                 [EXIT_NO_REPORT]: "a --report file does not exist",
                 [EXIT_OLD_FORMAT]: "a report is not in task-block form: findings but no task block, a block format error, or a block missing Severity, Fixable, Location or DONE WHEN",
                 [EXIT_PLAN_CHECK]: "the merged plan fails the plan check; no file was changed",
@@ -534,10 +569,13 @@ export const challengeCommand = {
                     return parseFindings(fs.readFileSync(abs(r), "utf-8"), r, ctx.cwd);
                 });
                 const { findings, dropped } = mergeFindings(reports, acceptedLocations(logDir, ctx.cwd));
-                const tasks = findings
+                const unmarked = findings.filter((f) => f.goal === undefined).length;
+                const low = findings.filter((f) => f.severity === "LOW");
+                const notLow = findings
                     .filter((f) => f.severity !== "LOW")
                     .sort((a, b) => rank(a.severity) - rank(b.severity));
-                const low = findings.filter((f) => f.severity === "LOW");
+                const tasks = notLow.filter((f) => findingGoal(f) === "in");
+                const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
                 const planAbs = abs(planArg);
                 if (!fs.existsSync(planAbs))
                     throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
@@ -549,6 +587,14 @@ export const challengeCommand = {
                 const merged = mergedTasks(before, ctx.cwd);
                 const fresh = [];
                 const open = [];
+                const deferred = [...low];
+                for (const f of outOfGoal) {
+                    const at = (merged.get(findingKey(f.location, f.severity)) ?? []).find((t) => !t.done);
+                    if (at !== undefined)
+                        open.push({ f, at });
+                    else
+                        deferred.push(f);
+                }
                 for (const f of tasks) {
                     const earlier = merged.get(findingKey(f.location, f.severity)) ?? [];
                     const at = earlier.find((t) => !t.done);
@@ -557,22 +603,32 @@ export const challengeCommand = {
                     else if (!earlier.some((t) => t.rounds.includes(roundN)))
                         fresh.push(f);
                 }
-                // More findings than one merge may add: write nothing, the owner picks at the pause.
+                // The deferral rows are appended before the overflow check; a re-run skips known keys.
+                const known = new Set(ledgerRows(path.join(top, "docs", "deferrals.jsonl")).map((r) => String(r.key)));
+                const rows = challengeDeferrals(fid, deferred).filter((r) => !known.has(String(r.key)));
+                const lowRows = rows.filter((r) => r.reason === "low-severity").length;
+                const outRows = rows.length - lowRows;
+                // More findings than one merge may add: no plan change, the owner picks at the pause.
                 const caps = planCaps(ctx.cwd);
                 const most = maxChallengeTasks(caps);
                 if (fresh.length > most) {
+                    if (rows.length > 0)
+                        appendLedgerRows(top, "deferrals", rows);
                     ctx.emit({
                         route: "pause",
                         fixTasks: "",
                         appended: 0,
                         reopened: "",
-                        deferred: 0,
+                        deferred: lowRows,
+                        outOfGoal: outRows,
+                        unmarked,
                         dropped,
                         overflow: fresh.length,
+                        overflowLocations: fresh.map((f) => f.location).join(","),
                         plan: rel(planAbs),
                         round: roundN,
                     });
-                    ctx.log(`challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); nothing written`);
+                    ctx.log(`challenge merge: pause — ${fresh.length} task(s) exceed what one merge adds (${most}); plan unchanged, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written`);
                     return EXIT.OK;
                 }
                 // Reopened tasks carry this round in their Round value; the plan's lines keep their count.
@@ -594,8 +650,6 @@ export const challengeCommand = {
                 }
                 // Deferrals before the plan: a refused or failed append changes nothing, and a re-run
                 // after a failed plan write skips the rows already appended (same key).
-                const known = new Set(ledgerRows(path.join(top, "docs", "deferrals.jsonl")).map((r) => String(r.key)));
-                const rows = lowDeferrals(fid, low).filter((r) => !known.has(String(r.key)));
                 if (rows.length > 0)
                     appendLedgerRows(top, "deferrals", rows);
                 if (after !== before)
@@ -607,12 +661,14 @@ export const challengeCommand = {
                     fixTasks: fixTasks.join(","),
                     appended: fresh.length,
                     reopened: reopened.map((t) => t.task).join(","),
-                    deferred: rows.length,
+                    deferred: lowRows,
+                    outOfGoal: outRows,
+                    unmarked,
                     dropped,
                     plan: rel(planAbs),
                     round: roundN,
                 });
-                ctx.log(`challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${rows.length} LOW deferral row(s) written, ${dropped} accepted`);
+                ctx.log(`challenge merge: ${route} — ${fresh.length} task(s) appended to ${rel(planAbs)}, ${reopened.length} open task(s) reported again, ${lowRows} LOW and ${outRows} out-of-goal deferral row(s) written, ${dropped} accepted`);
                 return EXIT.OK;
             },
         },
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 6ee2120ef..fc3aa2c63 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -2443,6 +2443,11 @@ export function triageDeferrals(root, fid, planPath) {
             out.push({ key, bucket: "Exempt", tests: [], written: false });
             continue;
         }
+        const writer = row["by"];
+        if (row["reason"] === "out-of-goal" && writer?.step === "build-challenge") {
+            out.push({ key, bucket: "Exempt", tests: [], written: false });
+            continue;
+        }
         const paths = namedPaths(row);
         const verdicts = {
             // Test 1 reads "not a new architecture": an `own-cycle` row declares itself plan-sized.
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 780641662..512c0b835 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -167,6 +167,7 @@ export const DEFERRAL_REASONS = new Set([
     "needs-decision",
     "own-cycle",
     "low-severity",
+    "out-of-goal",
     "unjustified",
 ]);
 /**
@@ -240,7 +241,8 @@ export const KIND_WRITERS = {
         // All ONLY after explicit human approval.
         orchestrators: new Set(["design", "build", "plan", "ship", "utility"]),
     },
-    // Build: `bkit challenge merge` writes each LOW challenge finding (`low-severity`). Ship:
+    // Build: `bkit challenge merge` writes each LOW challenge finding (`low-severity`) and each
+    // out-of-goal finding (`out-of-goal`). Ship:
     // `bkit decisions pending --defer` writes each assumed accept nobody confirmed (`needs-decision`).
     // Utility: a direct chat outside any workflow (`by.step` `manual`), the owner deciding in it.
     deferral: { subagents: DEFERRAL_WRITERS, orchestrators: new Set(["build", "ship", "utility"]) },
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a55905756..393f89e12 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,11 +94,11 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 242 | 149 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 224 | 139 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 224 | 139 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 224 | 139 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 224 | 139 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 243 | 150 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 225 | 140 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 225 | 140 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 225 | 140 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 225 | 140 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2210 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -275,7 +275,7 @@ flowchart LR
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>24 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_branches["branches<br/>140 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>36 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>30 symbols · 1 files"]
diff --git a/docs/templates/bkit-audit-deferrals.md b/docs/templates/bkit-audit-deferrals.md
index 10dc617d6..b05b9da29 100644
--- a/docs/templates/bkit-audit-deferrals.md
+++ b/docs/templates/bkit-audit-deferrals.md
@@ -137,7 +137,7 @@ When you repair a missing or illegal `reason`, use one of the first four enum va
 | --- | --- | --- |
 | `ts` | Not numeric Unix milliseconds: a string, seconds, or missing. The fold order is then undefined | The same row with a fresh `ts` |
 | `status` | Outside `OPEN` / `TRIAGED` / `CLOSED` (`RESOLVED`, `BLOCKED`, `SUPERSEDED`, free text) | `TRIAGED` where the row records analysis, otherwise `OPEN`, with the old word kept in `description`. `CLOSED` comes only from a verdict |
-| `reason` | Missing, or outside `scope-declared` / `hard-blocked` / `needs-decision` / `own-cycle` / `low-severity` / `unjustified` | One of the first four values that the row's text supports, with the old text kept in `description`. Never `unjustified`, and `low-severity` only on a `LOW` row |
+| `reason` | Missing, or outside `scope-declared` / `hard-blocked` / `needs-decision` / `own-cycle` / `low-severity` / `out-of-goal` / `unjustified` | One of the first four values that the row's text supports, with the old text kept in `description`. Never `unjustified`, `low-severity` only on a `LOW` row, and `out-of-goal` only from `build-challenge` |
 
 **If** a winning row has a future `ts` → name its `key` in a finding for the owner, and propose no correction row. **Done when:** `Defects` holds the count of each defect and each `Expected` row, or `none`.
 
@@ -162,6 +162,7 @@ Pace the reference queries. Re-run an empty or surprisingly low result before gi
 | `needs-decision` | Was the decision made since? Search `docs/decisions.jsonl` |
 | `own-cycle` | Does a plan or an issue for it exist? |
 | `low-severity` | Is it still `LOW`? The four tests never make it `unjustified` |
+| `out-of-goal` | Is the finding still outside the plan's goal, and does the row come from `build-challenge`? The four tests never make it `unjustified` |
 | `scope-declared` | Does the cited doc section exist, and does it predate the row? |
 
 A lifted blocker is the highest-yield finding, so flag it on the verdict. Apply the KEEP trigger rule. **Done when:** every verified row's reason and every KEEP trigger has a result on its finding.
diff --git a/docs/testing.md b/docs/testing.md
index f473d5906..680303d4d 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -975,7 +975,8 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact |
 | `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
-| `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, dedupe by `path:line`, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing nothing, exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
+| `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. |
+| `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, dedupe by `path:line`, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts` | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status` and `sourceChanged` (the `Source changed` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
 | `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktree.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
