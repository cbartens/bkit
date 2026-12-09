diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c9df2a5a9..fa6186380 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -537,11 +537,11 @@ Each step posts its own fenced section as a fresh comment.
 | Failed group verification, group gate or holistic gate | A later passing holistic verification (verify) or a later passing Step 12 run (group gate, holistic gate), with 0 failures. |
 | Failed group execution, verification or gap remediation before a verify pause | The pause's decision file answers every item, and each `Fix now` item's `fixTask` names a task that is ticked and covered by a passing verification in its own group after the pause. A pause whose items are all `Accept` needs no fix task. FAIL rows only: remediation warnings and the accepted items stay concerns. An unanswered item, a missing or wrong `fixTask`, or an unticked or unverified fix task keeps the FAIL. |
 | Failed diagnose or test-fix step (build Steps 13 and 14, debug Steps 6 and 7) | A later passing test run in the same run with 0 failures on the same scope as the run the step followed clears a failed test fix. A failed build diagnose step (build Step 13) it answers is reported as a concern (`{step} FAIL, tests passed since ({run})`), not cleared, so the verdict is CONCERNS. A scope that differs or is missing keeps the FAIL. A failed debug diagnose step (debug Step 6) or soak step (debug Step 8) is not cleared by a later pass. The failed run stays listed under `## Tests` and `Assessment History`, and the flake behind it is not a concern. |
-| Build challenge finding | A completed plan task with matching location, severity and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a closed deferral resolves a LOW finding or an out-of-goal finding, and an open out-of-goal deferral leaves it a concern labelled "out of goal — deferred". |
+| Build challenge finding | A completed plan task with matching location, severity, normalized title and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a closed deferral resolves a LOW finding or an out-of-goal finding, and an open out-of-goal deferral leaves it a concern labelled "out of goal — deferred". |
 | Plan currency | Later passing verification covers every task in the plan. A passing unrelated group does not resolve it. |
 | Deferral | The latest ledger row for that key determines whether it remains open, including a closure written by another workflow. |
 
-**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title, goal}` entries, deduplicated by location, before another round can overwrite its report. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
+**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title, goal}` entries, deduplicated by location, severity and normalized title, before another round can overwrite its report. Titles are trimmed and whitespace runs collapse to one space. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
 
 ```comment
 ###### bkit:generated
diff --git a/.bkit/core/engine/commands/workflow/challenge.integration.test.ts b/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
index ebefc0321..35691c5f2 100644
--- a/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
@@ -1,4 +1,5 @@
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -135,7 +136,7 @@ describe("bkit challenge merge with the real ledger commands", () => {
     // The real merge appended the row to the ledger file.
     const rows = deferralRows(cwd);
     expect(rows).toHaveLength(1);
-    const key = `${FID}-challenge-out-of-goal-src-a-ts-10`;
+    const key = `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update("Odd retry path").digest("hex").slice(0, 8)}`;
     expect(rows[0]).toMatchObject({
       kind: "deferral",
       key,
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 5776727d6..3b523ed0c 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -1,4 +1,5 @@
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -170,6 +171,178 @@ const deferrals = () => {
 };
 
 describe("bkit challenge merge", () => {
+  it("keeps two findings at one line with different titles", async () => {
+    write(PLAN, plan(2));
+    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops" }));
+    write(R2, report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Result is discarded" }));
+    const result = await merge(...args([R1, R2]));
+    expect(result.code).toBe(0);
+    expect(result.json).toMatchObject({ appended: 2, route: "fix" });
+    expect(
+      parsePlanBlocks(read(PLAN))
+        .tasks.slice(2)
+        .map((t) => t.title),
+    ).toEqual(["Retry never stops", "Result is discarded"]);
+    // Whitespace repeats still fold, while a different severity is its own finding.
+    const repeated = parseFindings(
+      report(
+        { sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry   never stops" },
+        { sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops", fixable: false },
+        { sev: "HIGH", loc: "src/a.ts:10", title: "Retry never stops" },
+      ),
+      R1,
+      cwd,
+    );
+    const folded = mergeFindings([repeated], new Set()).findings;
+    expect(folded.map((f) => [f.severity, f.fixable])).toEqual([
+      ["MEDIUM", false],
+      ["HIGH", true],
+    ]);
+  });
+
+  it("a second finding at the line of an open earlier task gets its own task", async () => {
+    write(PLAN, plan(2));
+    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10", title: "Retry never stops" }));
+    expect((await merge(...args([R1], 1))).json).toMatchObject({ appended: 1, fixTasks: "3" });
+    write(R2, report({ sev: "HIGH", loc: "src/a.ts:10", title: "Result is discarded" }));
+    const second = await merge(...args([R2], 2));
+    expect(second.code).toBe(0);
+    expect(second.json).toMatchObject({ appended: 1, reopened: "", fixTasks: "4" });
+    expect(
+      parsePlanBlocks(read(PLAN))
+        .tasks.slice(2)
+        .map((t) => t.title),
+    ).toEqual(["Retry never stops", "Result is discarded"]);
+    // A different out-of-goal MEDIUM must not borrow the earlier task either.
+    write(PLAN, plan(2));
+    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops" }));
+    await merge(...args([R1], 1));
+    write(
+      R2,
+      report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Result is discarded", goal: "out" }),
+    );
+    const outside = await merge(...args([R2], 2));
+    expect(outside.code).toBe(0);
+    expect(outside.json).toMatchObject({ appended: 0, reopened: "", outOfGoal: 1 });
+    expect(deferrals().map((row) => row.summary)).toEqual(["Result is discarded"]);
+  });
+
+  it("keeps each goal for different MEDIUM titles at one line", async () => {
+    for (const reports of [
+      [R1, R2],
+      [R2, R1],
+    ]) {
+      write(PLAN, plan(2));
+      write("docs/deferrals.jsonl", "");
+      write(
+        R1,
+        report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops", goal: "in" }),
+      );
+      write(
+        R2,
+        report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Result is discarded", goal: "out" }),
+      );
+      const result = await merge(...args(reports));
+      expect(result.code).toBe(0);
+      expect(result.json).toMatchObject({ appended: 1, outOfGoal: 1, deferred: 0 });
+      expect(
+        parsePlanBlocks(read(PLAN))
+          .tasks.slice(2)
+          .map((t) => t.title),
+      ).toEqual(["Retry never stops"]);
+      expect(deferrals()).toHaveLength(1);
+      expect(deferrals()[0]).toMatchObject({
+        summary: "Result is discarded",
+        reason: "out-of-goal",
+      });
+    }
+  });
+
+  it("two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written", async () => {
+    write(PLAN, plan(2));
+    const titles = ["Retry never stops", "Result is discarded"];
+    const keys = titles.map(
+      (title) =>
+        `${FID}-challenge-low-src-c-ts-1-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`,
+    );
+    write(R1, report(...titles.map((title): F => ({ sev: "LOW", loc: "src/c.ts:1", title }))));
+    const first = await merge(...args([R1]));
+    expect(first.code).toBe(0);
+    expect(first.json).toMatchObject({ appended: 0, deferred: 2 });
+    expect(deferrals().map((row) => row.key)).toEqual(keys);
+    const stored = read("docs/deferrals.jsonl");
+    write(
+      R1,
+      report(
+        { sev: "LOW", loc: "src/c.ts:1", title: "  Retry   never stops  " },
+        { sev: "LOW", loc: "src/c.ts:1", title: titles[1] },
+      ),
+    );
+    expect((await merge(...args([R1]))).code).toBe(0);
+    expect(read("docs/deferrals.jsonl")).toBe(stored);
+    const legacy = {
+      kind: "deferral",
+      key: `${FID}-challenge-low-src-d-ts-2`,
+      source: "src/d.ts:2",
+      severity: "LOW",
+      reason: "low-severity",
+      summary: "Historical finding",
+    };
+    write("docs/deferrals.jsonl", `${stored}${JSON.stringify(legacy)}\n`);
+    const withLegacy = read("docs/deferrals.jsonl");
+    write(R2, report({ sev: "LOW", loc: "src/d.ts:2", title: "Another finding" }));
+    expect((await merge(...args([R2]))).code).toBe(0);
+    expect(deferrals()).toHaveLength(3);
+    expect(read("docs/deferrals.jsonl")).toBe(withLegacy);
+  });
+
+  it("writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys", async () => {
+    write(PLAN, plan(2));
+    const low = {
+      kind: "deferral",
+      key: `${FID}-challenge-low-src-a-ts-10`,
+      source: "src/a.ts:10",
+      severity: "LOW",
+      reason: "low-severity",
+      summary: "Historical LOW",
+    };
+    const lowBytes = `${JSON.stringify(low)}\n`;
+    write("docs/deferrals.jsonl", lowBytes);
+    const titles = ["Retry never stops", "Result is discarded"];
+    const keys = titles.map(
+      (title) =>
+        `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`,
+    );
+    write(
+      R1,
+      report(
+        ...titles.map((title): F => ({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out", title })),
+      ),
+    );
+    const first = await merge(...args([R1]));
+    expect(first.code).toBe(0);
+    expect(first.json).toMatchObject({ appended: 0, deferred: 0, outOfGoal: 2 });
+    expect(deferrals().map((row) => row.key)).toEqual([low.key, ...keys]);
+    expect(read("docs/deferrals.jsonl").startsWith(lowBytes)).toBe(true);
+    const stored = read("docs/deferrals.jsonl");
+    expect((await merge(...args([R1]))).code).toBe(0);
+    expect(read("docs/deferrals.jsonl")).toBe(stored);
+    const legacy = {
+      kind: "deferral",
+      key: `${FID}-challenge-out-of-goal-src-d-ts-2`,
+      source: "src/d.ts:2",
+      severity: "MEDIUM",
+      reason: "out-of-goal",
+      summary: "Historical MEDIUM",
+    };
+    write("docs/deferrals.jsonl", `${stored}${JSON.stringify(legacy)}\n`);
+    const withLegacy = read("docs/deferrals.jsonl");
+    write(R2, report({ sev: "MEDIUM", loc: "src/d.ts:2", title: "Another finding", goal: "out" }));
+    expect((await merge(...args([R2]))).code).toBe(0);
+    expect(deferrals()).toHaveLength(4);
+    expect(read("docs/deferrals.jsonl")).toBe(withLegacy);
+  });
+
   it("merges one report", async () => {
     write(PLAN, plan(2));
     write(
@@ -195,13 +368,17 @@ describe("bkit challenge merge", () => {
     expect(severities(read(PLAN))).toEqual(["HIGH", "MEDIUM"]);
   });
 
-  it("keeps the worse severity", async () => {
+  it("merges a repeat of one finding into one task that is not fixable when either report says so", async () => {
     write(PLAN, plan(2));
-    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10" }));
-    write(R2, report({ sev: "HIGH", loc: "./src/a.ts:10" }));
+    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10", title: "Missing field" }));
+    write(
+      R2,
+      report({ sev: "HIGH", loc: "./src/a.ts:10", title: "Missing   field", fixable: false }),
+    );
     const r = await merge(...args([R1, R2]));
     expect(r.code).toBe(0);
     expect(r.json.appended).toBe(1);
+    expect(r.json.route).toBe("pause");
     expect(severities(read(PLAN))).toEqual(["HIGH"]);
   });
 
@@ -814,7 +991,7 @@ describe("bkit challenge merge", () => {
     expect(rows).toHaveLength(1);
     expect(rows[0]).toMatchObject({
       kind: "deferral",
-      key: `${FID}-challenge-out-of-goal-src-a-ts-10`,
+      key: `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update("Odd retry path").digest("hex").slice(0, 8)}`,
       reason: "out-of-goal",
       severity: "MEDIUM",
       source: "src/a.ts:10",
@@ -936,7 +1113,9 @@ describe("bkit challenge merge", () => {
     expect(second.json).toMatchObject({ outOfGoal: 0, appended: 0, route: "none" });
     const rows = deferrals().filter((row) => row.reason === "out-of-goal");
     expect(rows).toHaveLength(1);
-    expect(rows[0]!.key).toBe(`${FID}-challenge-out-of-goal-src-a-ts-10`);
+    expect(rows[0]!.key).toBe(
+      `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update("Fix src/a.ts:10").digest("hex").slice(0, 8)}`,
+    );
   });
 
   it("a report with no Goal marks merges every finding as in goal and prints unmarked", async () => {
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index e0815d7b3..85e6bba8c 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -2,11 +2,11 @@
 //
 // Each reviewer writes its findings as task blocks (`<!-- bkit:task N start -->`) under
 // `## Findings Log`, read through `parsePlanBlocks` like the plan's own tasks. The merge
-// dedupes them by location, drops the ones an earlier Decision Pause accepted, writes the
+// dedupes them by location, severity and normalized title, drops the ones an earlier Decision Pause accepted, writes the
 // CRITICAL / HIGH / MEDIUM ones into the plan as task blocks in new last groups (at most
 // `bkit.workflows.tasks.maxPerGroup` tasks and `maxTestsPerGroup` tests each) and writes each LOW one
 // as a deferral row. Task numbers carry on from the highest in the plan, so they stay
-// unique. A finding at the location and severity of an earlier task that is still open
+// unique. A finding at the location, severity and normalized title of an earlier task that is still open
 // reruns that task (its Round value gains this round) rather than adding a twin; one whose
 // earlier task is done from an earlier round is a new task. It then names the route:
 // `fix` (run the tasks: every one is fixable, in any round), `pause` (a task is not
@@ -22,6 +22,7 @@
 // `challenge-gate` status row.
 
 import * as fs from "node:fs";
+import { createHash } from "node:crypto";
 import * as path from "node:path";
 
 import { appendLine, statusTimestamp } from "../../ledgers/status.js";
@@ -245,36 +246,36 @@ export function findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out"
   return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
 }
 
-/** How strongly a mark keeps a finding in goal when two reports meet at one location. */
+/** How strongly a mark keeps a repeated finding in goal. */
 const goalStrength = (goal: GoalMark | undefined): number =>
   goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
 
 /**
- * The reports' findings as one list, deduped by location: the worse severity's
- * finding wins, and it is not fixable when either says so. Findings at an accepted
+ * The reports' findings as one list, deduped by location, severity and normalized title.
+ * A repeat keeps the first payload and is not fixable when either says so. Findings at an accepted
  * location are dropped and counted.
  */
 export function mergeFindings(
   reports: Finding[][],
   accepted: ReadonlySet<string>,
 ): { findings: Finding[]; dropped: number } {
-  const byLocation = new Map<string, Finding>();
+  const byFinding = new Map<string, Finding>();
   for (const f of reports.flat()) {
-    const prior = byLocation.get(f.location);
+    const key = findingKey(f.location, f.severity, f.title);
+    const prior = byFinding.get(key);
     if (prior === undefined) {
-      byLocation.set(f.location, f);
+      byFinding.set(key, f);
       continue;
     }
-    const worse = rank(f.severity) < rank(prior.severity) ? f : prior;
     const kept = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
-    const { goal: _drop, ...rest } = worse;
-    byLocation.set(f.location, {
+    const { goal: _drop, ...rest } = prior;
+    byFinding.set(key, {
       ...rest,
       ...(kept.goal ? { goal: kept.goal } : {}),
       fixable: prior.fixable && f.fixable,
     });
   }
-  const all = [...byLocation.values()];
+  const all = [...byFinding.values()];
   const findings = all.filter((f) => !accepted.has(f.location));
   return { findings, dropped: all.length - findings.length };
 }
@@ -563,13 +564,36 @@ function roundTrend(
   };
 }
 
-/** Stable identity shared by the challenge writer and its resolution reader. */
-export const lowDeferralKey = (fid: string, location: string): string =>
-  `${fid}-challenge-low-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+const normalizedTitle = (title: string): string => title.trim().replace(/\s+/g, " ");
+
+const deferralLocationKey = (
+  fid: string,
+  location: string,
+  category: "low" | "out-of-goal",
+): string =>
+  `${fid}-challenge-${category}-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+
+const titleSuffix = (title: string): string =>
+  createHash("sha256").update(normalizedTitle(title)).digest("hex").slice(0, 8);
+
+/** Stable title-qualified identity shared by the LOW writer and its resolution reader. */
+export const lowDeferralKey = (fid: string, location: string, title: string): string =>
+  `${deferralLocationKey(fid, location, "low")}-${titleSuffix(title)}`;
 
 /** Stable identity of an out-of-goal finding's deferral row. */
-export const outOfGoalDeferralKey = (fid: string, location: string): string =>
-  `${fid}-challenge-out-of-goal-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+export const outOfGoalDeferralKey = (fid: string, location: string, title: string): string =>
+  `${deferralLocationKey(fid, location, "out-of-goal")}-${titleSuffix(title)}`;
+
+/** Match a title-qualified or historical location-only key within the finding's category. */
+export function matchesChallengeDeferral(
+  key: string,
+  fid: string,
+  finding: Pick<Finding, "severity" | "location" | "title">,
+): boolean {
+  const category = finding.severity === "LOW" ? "low" : "out-of-goal";
+  const locationKey = deferralLocationKey(fid, finding.location, category);
+  return key === locationKey || key === `${locationKey}-${titleSuffix(finding.title)}`;
+}
 
 /**
  * `docs/deferrals.jsonl` rows for the findings the merge does not build: a `LOW` finding is
@@ -583,7 +607,9 @@ export function challengeDeferrals(
     const low = f.severity === "LOW";
     return {
       kind: "deferral",
-      key: low ? lowDeferralKey(fid, f.location) : outOfGoalDeferralKey(fid, f.location),
+      key: low
+        ? lowDeferralKey(fid, f.location, f.title)
+        : outOfGoalDeferralKey(fid, f.location, f.title),
       type: "issue",
       category: "correctness",
       severity: f.severity,
@@ -609,8 +635,9 @@ interface MergedTask {
   end: number;
 }
 
-/** The key a finding and an earlier merged task share: location and severity. */
-const findingKey = (location: string, severity: string) => `${location}|${severity}`;
+/** The key a finding and an earlier merged task share: location, severity and normalized title. */
+export const findingKey = (location: string, severity: string, title: string) =>
+  `${location}|${severity}|${normalizedTitle(title)}`;
 
 /** Tasks the merge appended earlier, by `findingKey`, in plan order. */
 function mergedTasks(plan: string, cwd: string): Map<string, MergedTask[]> {
@@ -624,7 +651,7 @@ function mergedTasks(plan: string, cwd: string): Map<string, MergedTask[]> {
       .filter((r) => /^\d+$/.test(r))
       .map(Number);
     if (loc === null || sev === undefined || rounds.length === 0) continue;
-    const key = findingKey(loc, sev);
+    const key = findingKey(loc, sev, t.title);
     out.set(key, [
       ...(out.get(key) ?? []),
       { task: t.task, done: t.done, rounds, line: t.line, end: t.end },
@@ -844,7 +871,7 @@ export const challengeCommand: CommandSpec = {
         if (!fs.existsSync(planAbs))
           throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
         const before = fs.readFileSync(planAbs, "utf-8");
-        // Each finding against the earlier tasks at its location and severity: an open one
+        // Each finding against earlier tasks with its location, severity and normalized title: an open one
         // runs again; a done one from this round is this round's re-run and is left alone;
         // otherwise (none, or every match done in an earlier round: the fix did not hold)
         // the finding is a new task.
@@ -853,12 +880,14 @@ export const challengeCommand: CommandSpec = {
         const open: Array<{ f: Finding; at: MergedTask }> = [];
         const deferred: Finding[] = [...low];
         for (const f of outOfGoal) {
-          const at = (merged.get(findingKey(f.location, f.severity)) ?? []).find((t) => !t.done);
+          const at = (merged.get(findingKey(f.location, f.severity, f.title)) ?? []).find(
+            (t) => !t.done,
+          );
           if (at !== undefined) open.push({ f, at });
           else deferred.push(f);
         }
         for (const f of tasks) {
-          const earlier = merged.get(findingKey(f.location, f.severity)) ?? [];
+          const earlier = merged.get(findingKey(f.location, f.severity, f.title)) ?? [];
           const at = earlier.find((t) => !t.done);
           if (at !== undefined) open.push({ f, at });
           else if (!earlier.some((t) => t.rounds.includes(roundN))) fresh.push(f);
@@ -868,7 +897,10 @@ export const challengeCommand: CommandSpec = {
         const known = new Set(
           ledgerRows(path.join(top, "docs", "deferrals.jsonl")).map((r) => String(r.key)),
         );
-        const rows = challengeDeferrals(fid, deferred).filter((r) => !known.has(String(r.key)));
+        const rows = challengeDeferrals(
+          fid,
+          deferred.filter((f) => ![...known].some((key) => matchesChallengeDeferral(key, fid, f))),
+        );
         const lowRows = rows.filter((r) => r.reason === "low-severity").length;
         const outRows = rows.length - lowRows;
 
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.test.ts b/.bkit/core/engine/commands/workflow/summary-findings.test.ts
index 8087c2510..aaf9eef08 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.test.ts
@@ -1,9 +1,12 @@
 import { describe, expect, it } from "vitest";
+import { createHash } from "node:crypto";
 import { outOfGoalDeferralKey } from "./challenge";
 import { challengeResolution, taskVerified } from "./summary-findings";
 import { parsePlanBlocks } from "./plan-blocks";
 import type { SummaryInput } from "./summary";
 
+const readFiles = (files: Record<string, string>) => (p: string) => files[p] ?? null;
+
 const plan = `<!-- bkit:group 2 start -->
 ### GROUP 2: Fixes
 <!-- bkit:task 3 start -->
@@ -20,7 +23,9 @@ const finding = {
   verdict: "FAIL",
   round: 1,
   artifacts: ["challenge.md"],
-  challengeFindings: [{ severity: "CRITICAL", location: "src/check.ts:10", title: "Defect" }],
+  challengeFindings: [
+    { severity: "CRITICAL", location: "src/check.ts:10", title: "Fix the finding." },
+  ],
 };
 const verify = {
   type: "step-done",
@@ -63,6 +68,86 @@ describe("task verification evidence", () => {
 });
 
 describe("challenge resolution evidence", () => {
+  it("matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key", () => {
+    const location = "src/odd.ts:7";
+    const titles = ["Retry never stops", "Result is discarded"];
+    const legacy = "summary-findings-challenge-out-of-goal-src-odd-ts-7";
+    const keys = titles.map(
+      (title) => `${legacy}-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`,
+    );
+    const row = {
+      ...finding,
+      verdict: "CONCERNS",
+      challengeFindings: titles.map((title) => ({
+        severity: "MEDIUM",
+        location,
+        title,
+        goal: "out",
+      })),
+    };
+    const deferrals = keys.map((key, i) => ({
+      key,
+      source: `./${location}`,
+      status: ["OPEN", "CLOSED"][i],
+      severity: "MEDIUM",
+      reason: "out-of-goal",
+    }));
+    const resolve = (over: Partial<SummaryInput> = {}) =>
+      challengeResolution(input({ rows: [row], deferrals, ...over }), row, 0, []);
+    expect(resolve()).toEqual({
+      failures: [],
+      concerns: [`build-challenge round 1: MEDIUM ${location}, out of goal — deferred`],
+      resolved: [`build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`],
+    });
+    for (const [status, concerns, resolved] of [
+      [
+        "OPEN",
+        Array(2).fill(`build-challenge round 1: MEDIUM ${location}, out of goal — deferred`),
+        [],
+      ],
+      [
+        "CLOSED",
+        [],
+        Array(2).fill(`build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`),
+      ],
+    ] as const) {
+      const result = resolve({ deferrals: [{ ...deferrals[0]!, key: legacy, status }] });
+      expect(result?.failures).toEqual([]);
+      expect(result?.concerns).toEqual(concerns);
+      expect(result?.resolved).toEqual(resolved);
+      const low = resolve({
+        deferrals: [
+          {
+            ...deferrals[0]!,
+            key: "summary-findings-challenge-low-src-odd-ts-7",
+            status,
+            severity: "LOW",
+          },
+        ],
+      });
+      expect(low?.resolved).toEqual([]);
+      expect(low?.concerns).toEqual(Array(2).fill(`build-challenge round 1: MEDIUM ${location}`));
+    }
+    const wrongSource = resolve({
+      deferrals: deferrals.map((d) => ({ ...d, source: "src/other.ts:7" })),
+    });
+    expect(wrongSource?.resolved).toEqual([]);
+    expect(wrongSource?.concerns).toEqual(
+      Array(2).fill(`build-challenge round 1: MEDIUM ${location}`),
+    );
+    const accepted = resolve({
+      decisionFiles: ["log/build-decision-1-1.md"],
+      read: readFiles({
+        "log/status.jsonl": `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
+        "log/build-decision-1-1.md": `Status: DECIDED\n\n**Q1 — Gap:** ${location}\nDecision: Accept — known limitation`,
+      }),
+    });
+    expect(accepted?.resolved).toEqual([]);
+    expect(accepted?.concerns).toEqual(
+      Array(2).fill(`build-challenge round 1: MEDIUM ${location}, accepted limitation`),
+    );
+  });
+
   it("resolves a recorded finding only through its matching verified task", () => {
     const resolved = challengeResolution(input(), finding, 0, [task]);
     expect(resolved?.failures).toEqual([]);
@@ -107,7 +192,7 @@ describe("challenge resolution evidence", () => {
     const { challengeFindings: _snapshot, ...noSnapshot } = finding;
     const row = { ...noSnapshot, verdict: "CONCERNS" };
     const deferral = {
-      key: outOfGoalDeferralKey("summary-findings", location),
+      key: outOfGoalDeferralKey("summary-findings", location, "Odd retry path"),
       source: location,
       status: "OPEN",
       reason: "out-of-goal",
@@ -143,7 +228,7 @@ describe("challenge resolution evidence", () => {
         rows: [row],
         deferrals: [
           {
-            key: outOfGoalDeferralKey("summary-findings", location),
+            key: outOfGoalDeferralKey("summary-findings", location, "Odd retry path"),
             source: location,
             status: "CLOSED",
             reason: "out-of-goal",
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.ts b/.bkit/core/engine/commands/workflow/summary-findings.ts
index 19fd43d5c..bf9a9bef2 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.ts
@@ -2,8 +2,8 @@ import {
   parseFindings,
   mergeFindings,
   normalizeLocation,
-  lowDeferralKey,
-  outOfGoalDeferralKey,
+  findingKey,
+  matchesChallengeDeferral,
   findingGoal,
   snapshotFindings,
   type Finding,
@@ -130,11 +130,13 @@ export function challengeResolution(
     const matches = tasks.filter((t) => {
       const location = /\*\*Location:\*\*\s*([^\n·]+)/.exec(t.text)?.[1];
       const severity = /\*\*Severity:\*\*\s*(\w+)/.exec(t.text)?.[1];
+      const normalizedLocation = normalizeLocation(location ?? "", input.root ?? process.cwd());
       const rounds = /\*\*Round:\*\*\s*([\d, ]+)/.exec(t.text)?.[1]?.split(",").map(Number) ?? [];
       return (
-        location !== undefined &&
-        normalizeLocation(location, input.root ?? process.cwd()) === f.location &&
-        severity === f.severity &&
+        normalizedLocation !== null &&
+        severity !== undefined &&
+        findingKey(normalizedLocation, severity, t.title) ===
+          findingKey(f.location, f.severity, f.title) &&
         rounds.includes(round)
       );
     });
@@ -149,18 +151,13 @@ export function challengeResolution(
       ),
     );
     const outOfGoal = f.severity !== "LOW" && f.goal === "out";
-    const deferralKey =
-      f.severity === "LOW"
-        ? lowDeferralKey(input.fid, f.location)
-        : outOfGoal
-          ? outOfGoalDeferralKey(input.fid, f.location)
-          : undefined;
     const rowFor = (status: string) =>
-      deferralKey !== undefined &&
+      (f.severity === "LOW" || outOfGoal) &&
       input.deferrals.some(
         (d) =>
           d.status === status &&
-          d.key === deferralKey &&
+          typeof d.key === "string" &&
+          matchesChallengeDeferral(d.key, input.fid, f) &&
           typeof d.source === "string" &&
           normalizeLocation(d.source, input.root ?? process.cwd()) === f.location,
       );
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index d88bb6cce..774456460 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -1,4 +1,5 @@
 import * as fs from "node:fs";
+import { createHash } from "node:crypto";
 import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
@@ -405,6 +406,96 @@ describe("buildSummary", () => {
     expect(s.markdown).toContain("build-plan-verify (group 1) | PASS");
   });
 
+  it("resolves two challenge findings at one line through their own verified tasks", () => {
+    const titles = ["Retry never stops", "Result is discarded"];
+    const tasks = titles.map((title, i) =>
+      [
+        `<!-- bkit:task ${i + 2} start -->`,
+        `- [x] **TASK ${i + 2}:** ${title}`,
+        "  **Severity:** MEDIUM · **Fixable:** true · **Location:** `a.ts:10` · **Round:** 1",
+        "  - **DONE WHEN:** fixed.",
+        `<!-- bkit:task ${i + 2} end -->`,
+      ].join("\n"),
+    );
+    const plan = `<!-- bkit:group 2 start -->\n### TASK GROUP 2: Fixes\n${tasks.join("\n")}\n<!-- bkit:group 2 end -->`;
+    const challenge = {
+      type: "step-done",
+      step: "build-challenge",
+      verdict: "CONCERNS",
+      round: 1,
+      artifacts: ["challenge.md"],
+      challengeFindings: titles.map((title) => ({
+        severity: "MEDIUM",
+        location: "a.ts:10",
+        title,
+      })),
+    };
+    const verify = {
+      type: "step-done",
+      step: "build-plan-verify",
+      verdict: "PASS",
+      group: 2,
+      artifacts: ["verify.md"],
+    };
+    const params = {
+      rows: [challenge, verify],
+      plans: [{ path: "p.md", text: plan }],
+      read: reader({ "verify.md": "Verdict: PASS\nTasks: 2, 3\n<!-- verdict:end -->" }),
+    };
+    const result = buildSummary(input(params));
+    expect(result.verdict).toBe("PASS");
+    expect(result.markdown).toContain("group 2, task 2");
+    expect(result.markdown).toContain("group 2, task 3");
+    const partial = buildSummary(
+      input({
+        ...params,
+        read: reader({ "verify.md": "Verdict: PASS\nTasks: 2\n<!-- verdict:end -->" }),
+      }),
+    );
+    expect(partial.verdict).toBe("CONCERNS");
+    expect(partial.markdown).toContain("group 2, task 2");
+    expect(partial.markdown).not.toContain("group 2, task 3");
+    expect(
+      buildSummary(
+        input({
+          ...params,
+          plans: [{ path: "p.md", text: plan.replaceAll("**Round:** 1", "**Round:** 2") }],
+        }),
+      ).verdict,
+    ).toBe("CONCERNS");
+  });
+
+  it("a closed LOW deferral resolves its finding under the title key or a location-only key", () => {
+    const title = "Retry never stops";
+    const legacy = "682-summary-verb-challenge-low-c-ts-30";
+    const titleKey = `${legacy}-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`;
+    const challenge = {
+      type: "step-done",
+      step: "build-challenge",
+      verdict: "CONCERNS",
+      round: 1,
+      artifacts: ["challenge.md"],
+      challengeFindings: [
+        { severity: "LOW", location: "c.ts:30", title: "  Retry   never stops  " },
+      ],
+    };
+    for (const key of [titleKey, legacy]) {
+      const deferral = { key, source: "./c.ts:30", status: "CLOSED", severity: "LOW" };
+      const result = buildSummary(input({ rows: [challenge], deferrals: [deferral] }));
+      expect(result.verdict).toBe("PASS");
+      expect(result.markdown).toContain("resolved by closed deferral");
+      for (const over of [
+        { source: "c.ts:31" },
+        { status: "OPEN" },
+        { key: `${titleKey}-other` },
+      ]) {
+        expect(
+          buildSummary(input({ rows: [challenge], deferrals: [{ ...deferral, ...over }] })).verdict,
+        ).toBe("CONCERNS");
+      }
+    }
+  });
+
   it("resolves challenge findings only through their matching round's verified tasks", () => {
     const finding = (n: number, severity: string, location: string) =>
       [
@@ -483,8 +574,8 @@ describe("buildSummary", () => {
           {
             ...challenge,
             challengeFindings: [
-              { severity: "CRITICAL", location: "a.ts:10", title: "Old defect" },
-              { severity: "HIGH", location: "b.ts:20", title: "Old second defect" },
+              { severity: "CRITICAL", location: "a.ts:10", title: "Fix a.ts:10." },
+              { severity: "HIGH", location: "b.ts:20", title: "Fix b.ts:20." },
             ],
           },
           verify,
diff --git a/.bkit/version b/.bkit/version
index f932ca88f..1cec8e319 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "6ae9c5046d5e398b926ad53e72c884fdfd2cfb13760e334f8dcbb9b2aa9f9dfd",
     ".bkit/prompts.md": "6ea3629ff4f30fe5756b2c354f13f79d886677d457ded49f78eb1d3b02dbd0e3",
     ".bkit/trackers.md": "643ad077f84bdeaf46cfd07a3e526373970c8223838d1b5679aa1502b6fb8551",
-    ".bkit/workflows.md": "c3603ad21c200c8fbda5f40f312eb42c5ca579c48d50d217f0dabf90ad3b9260",
+    ".bkit/workflows.md": "47176f9923ae382d434e1bd9b473bb4303c0949076fb6b72d903f26574c78521",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 8102fa310..59cc19858 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -537,11 +537,11 @@ Each step posts its own fenced section as a fresh comment.
 | Failed group verification, group gate or holistic gate | A later passing holistic verification (verify) or a later passing Step 12 run (group gate, holistic gate), with 0 failures. |
 | Failed group execution, verification or gap remediation before a verify pause | The pause's decision file answers every item, and each `Fix now` item's `fixTask` names a task that is ticked and covered by a passing verification in its own group after the pause. A pause whose items are all `Accept` needs no fix task. FAIL rows only: remediation warnings and the accepted items stay concerns. An unanswered item, a missing or wrong `fixTask`, or an unticked or unverified fix task keeps the FAIL. |
 | Failed diagnose or test-fix step (build Steps 13 and 14, debug Steps 6 and 7) | A later passing test run in the same run with 0 failures on the same scope as the run the step followed clears a failed test fix. A failed build diagnose step (build Step 13) it answers is reported as a concern (`{step} FAIL, tests passed since ({run})`), not cleared, so the verdict is CONCERNS. A scope that differs or is missing keeps the FAIL. A failed debug diagnose step (debug Step 6) or soak step (debug Step 8) is not cleared by a later pass. The failed run stays listed under `## Tests` and `Assessment History`, and the flake behind it is not a concern. |
-| Build challenge finding | A completed plan task with matching location, severity and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a closed deferral resolves a LOW finding or an out-of-goal finding, and an open out-of-goal deferral leaves it a concern labelled "out of goal — deferred". |
+| Build challenge finding | A completed plan task with matching location, severity, normalized title and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a closed deferral resolves a LOW finding or an out-of-goal finding, and an open out-of-goal deferral leaves it a concern labelled "out of goal — deferred". |
 | Plan currency | Later passing verification covers every task in the plan. A passing unrelated group does not resolve it. |
 | Deferral | The latest ledger row for that key determines whether it remains open, including a closure written by another workflow. |
 
-**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title, goal}` entries, deduplicated by location, before another round can overwrite its report. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
+**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title, goal}` entries, deduplicated by location, severity and normalized title, before another round can overwrite its report. Titles are trimmed and whitespace runs collapse to one space. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
 
 ```comment
 ###### bkit:generated
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 83790768e..1b3748a72 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -2,11 +2,11 @@
 //
 // Each reviewer writes its findings as task blocks (`<!-- bkit:task N start -->`) under
 // `## Findings Log`, read through `parsePlanBlocks` like the plan's own tasks. The merge
-// dedupes them by location, drops the ones an earlier Decision Pause accepted, writes the
+// dedupes them by location, severity and normalized title, drops the ones an earlier Decision Pause accepted, writes the
 // CRITICAL / HIGH / MEDIUM ones into the plan as task blocks in new last groups (at most
 // `bkit.workflows.tasks.maxPerGroup` tasks and `maxTestsPerGroup` tests each) and writes each LOW one
 // as a deferral row. Task numbers carry on from the highest in the plan, so they stay
-// unique. A finding at the location and severity of an earlier task that is still open
+// unique. A finding at the location, severity and normalized title of an earlier task that is still open
 // reruns that task (its Round value gains this round) rather than adding a twin; one whose
 // earlier task is done from an earlier round is a new task. It then names the route:
 // `fix` (run the tasks: every one is fixable, in any round), `pause` (a task is not
@@ -21,6 +21,7 @@
 // first; offline it measures against the local origin/dev. Each pass writes a
 // `challenge-gate` status row.
 import * as fs from "node:fs";
+import { createHash } from "node:crypto";
 import * as path from "node:path";
 import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { CommandError, DEV, EXIT, git, runGit } from "../lib.js";
@@ -189,31 +190,31 @@ export function findingGoal(f) {
         return "in";
     return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
 }
-/** How strongly a mark keeps a finding in goal when two reports meet at one location. */
+/** How strongly a mark keeps a repeated finding in goal. */
 const goalStrength = (goal) => goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;
 /**
- * The reports' findings as one list, deduped by location: the worse severity's
- * finding wins, and it is not fixable when either says so. Findings at an accepted
+ * The reports' findings as one list, deduped by location, severity and normalized title.
+ * A repeat keeps the first payload and is not fixable when either says so. Findings at an accepted
  * location are dropped and counted.
  */
 export function mergeFindings(reports, accepted) {
-    const byLocation = new Map();
+    const byFinding = new Map();
     for (const f of reports.flat()) {
-        const prior = byLocation.get(f.location);
+        const key = findingKey(f.location, f.severity, f.title);
+        const prior = byFinding.get(key);
         if (prior === undefined) {
-            byLocation.set(f.location, f);
+            byFinding.set(key, f);
             continue;
         }
-        const worse = rank(f.severity) < rank(prior.severity) ? f : prior;
         const kept = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
-        const { goal: _drop, ...rest } = worse;
-        byLocation.set(f.location, {
+        const { goal: _drop, ...rest } = prior;
+        byFinding.set(key, {
             ...rest,
             ...(kept.goal ? { goal: kept.goal } : {}),
             fixable: prior.fixable && f.fixable,
         });
     }
-    const all = [...byLocation.values()];
+    const all = [...byFinding.values()];
     const findings = all.filter((f) => !accepted.has(f.location));
     return { findings, dropped: all.length - findings.length };
 }
@@ -440,10 +441,19 @@ function roundTrend(statusFile, roundN, now, accepted, reportPaths, log) {
         inGoalCounts: `${before}->${now}`,
     };
 }
-/** Stable identity shared by the challenge writer and its resolution reader. */
-export const lowDeferralKey = (fid, location) => `${fid}-challenge-low-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+const normalizedTitle = (title) => title.trim().replace(/\s+/g, " ");
+const deferralLocationKey = (fid, location, category) => `${fid}-challenge-${category}-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+const titleSuffix = (title) => createHash("sha256").update(normalizedTitle(title)).digest("hex").slice(0, 8);
+/** Stable title-qualified identity shared by the LOW writer and its resolution reader. */
+export const lowDeferralKey = (fid, location, title) => `${deferralLocationKey(fid, location, "low")}-${titleSuffix(title)}`;
 /** Stable identity of an out-of-goal finding's deferral row. */
-export const outOfGoalDeferralKey = (fid, location) => `${fid}-challenge-out-of-goal-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
+export const outOfGoalDeferralKey = (fid, location, title) => `${deferralLocationKey(fid, location, "out-of-goal")}-${titleSuffix(title)}`;
+/** Match a title-qualified or historical location-only key within the finding's category. */
+export function matchesChallengeDeferral(key, fid, finding) {
+    const category = finding.severity === "LOW" ? "low" : "out-of-goal";
+    const locationKey = deferralLocationKey(fid, finding.location, category);
+    return key === locationKey || key === `${locationKey}-${titleSuffix(finding.title)}`;
+}
 /**
  * `docs/deferrals.jsonl` rows for the findings the merge does not build: a `LOW` finding is
  * a `low-severity` row, any other finding passed in is an `out-of-goal` row.
@@ -453,7 +463,9 @@ export function challengeDeferrals(fid, findings) {
         const low = f.severity === "LOW";
         return {
             kind: "deferral",
-            key: low ? lowDeferralKey(fid, f.location) : outOfGoalDeferralKey(fid, f.location),
+            key: low
+                ? lowDeferralKey(fid, f.location, f.title)
+                : outOfGoalDeferralKey(fid, f.location, f.title),
             type: "issue",
             category: "correctness",
             severity: f.severity,
@@ -469,8 +481,8 @@ export function challengeDeferrals(fid, findings) {
         };
     });
 }
-/** The key a finding and an earlier merged task share: location and severity. */
-const findingKey = (location, severity) => `${location}|${severity}`;
+/** The key a finding and an earlier merged task share: location, severity and normalized title. */
+export const findingKey = (location, severity, title) => `${location}|${severity}|${normalizedTitle(title)}`;
 /** Tasks the merge appended earlier, by `findingKey`, in plan order. */
 function mergedTasks(plan, cwd) {
     const out = new Map();
@@ -484,7 +496,7 @@ function mergedTasks(plan, cwd) {
             .map(Number);
         if (loc === null || sev === undefined || rounds.length === 0)
             continue;
-        const key = findingKey(loc, sev);
+        const key = findingKey(loc, sev, t.title);
         out.set(key, [
             ...(out.get(key) ?? []),
             { task: t.task, done: t.done, rounds, line: t.line, end: t.end },
@@ -662,7 +674,7 @@ export const challengeCommand = {
                 if (!fs.existsSync(planAbs))
                     throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
                 const before = fs.readFileSync(planAbs, "utf-8");
-                // Each finding against the earlier tasks at its location and severity: an open one
+                // Each finding against earlier tasks with its location, severity and normalized title: an open one
                 // runs again; a done one from this round is this round's re-run and is left alone;
                 // otherwise (none, or every match done in an earlier round: the fix did not hold)
                 // the finding is a new task.
@@ -671,14 +683,14 @@ export const challengeCommand = {
                 const open = [];
                 const deferred = [...low];
                 for (const f of outOfGoal) {
-                    const at = (merged.get(findingKey(f.location, f.severity)) ?? []).find((t) => !t.done);
+                    const at = (merged.get(findingKey(f.location, f.severity, f.title)) ?? []).find((t) => !t.done);
                     if (at !== undefined)
                         open.push({ f, at });
                     else
                         deferred.push(f);
                 }
                 for (const f of tasks) {
-                    const earlier = merged.get(findingKey(f.location, f.severity)) ?? [];
+                    const earlier = merged.get(findingKey(f.location, f.severity, f.title)) ?? [];
                     const at = earlier.find((t) => !t.done);
                     if (at !== undefined)
                         open.push({ f, at });
@@ -687,7 +699,7 @@ export const challengeCommand = {
                 }
                 // The deferral rows are appended before the overflow check; a re-run skips known keys.
                 const known = new Set(ledgerRows(path.join(top, "docs", "deferrals.jsonl")).map((r) => String(r.key)));
-                const rows = challengeDeferrals(fid, deferred).filter((r) => !known.has(String(r.key)));
+                const rows = challengeDeferrals(fid, deferred.filter((f) => ![...known].some((key) => matchesChallengeDeferral(key, fid, f))));
                 const lowRows = rows.filter((r) => r.reason === "low-severity").length;
                 const outRows = rows.length - lowRows;
                 // More findings than one merge may add: no plan change, the owner picks at the pause.
diff --git a/dist/commands/workflow/summary-findings.js b/dist/commands/workflow/summary-findings.js
index 3f6ccc8eb..72044536b 100644
--- a/dist/commands/workflow/summary-findings.js
+++ b/dist/commands/workflow/summary-findings.js
@@ -1,4 +1,4 @@
-import { parseFindings, mergeFindings, normalizeLocation, lowDeferralKey, outOfGoalDeferralKey, findingGoal, snapshotFindings, } from "./challenge.js";
+import { parseFindings, mergeFindings, normalizeLocation, findingKey, matchesChallengeDeferral, findingGoal, snapshotFindings, } from "./challenge.js";
 import { decisionItems } from "./open-decision.js";
 const artifacts = (row) => Array.isArray(row.artifacts)
     ? row.artifacts.filter((p) => typeof p === "string")
@@ -85,24 +85,22 @@ export function challengeResolution(input, row, index, tasks) {
         const matches = tasks.filter((t) => {
             const location = /\*\*Location:\*\*\s*([^\n·]+)/.exec(t.text)?.[1];
             const severity = /\*\*Severity:\*\*\s*(\w+)/.exec(t.text)?.[1];
+            const normalizedLocation = normalizeLocation(location ?? "", input.root ?? process.cwd());
             const rounds = /\*\*Round:\*\*\s*([\d, ]+)/.exec(t.text)?.[1]?.split(",").map(Number) ?? [];
-            return (location !== undefined &&
-                normalizeLocation(location, input.root ?? process.cwd()) === f.location &&
-                severity === f.severity &&
+            return (normalizedLocation !== null &&
+                severity !== undefined &&
+                findingKey(normalizedLocation, severity, t.title) ===
+                    findingKey(f.location, f.severity, f.title) &&
                 rounds.includes(round));
         });
         const label = `build-challenge round ${round}: ${f.severity} ${f.location}`;
         const accepted = input.decisionFiles.some((p) => decisionItems(input.read, p).some((item) => /^Accept\b/.test(item.decision ?? "") &&
             [...item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)].some((m) => normalizeLocation(m[0], input.root ?? process.cwd()) === f.location)));
         const outOfGoal = f.severity !== "LOW" && f.goal === "out";
-        const deferralKey = f.severity === "LOW"
-            ? lowDeferralKey(input.fid, f.location)
-            : outOfGoal
-                ? outOfGoalDeferralKey(input.fid, f.location)
-                : undefined;
-        const rowFor = (status) => deferralKey !== undefined &&
+        const rowFor = (status) => (f.severity === "LOW" || outOfGoal) &&
             input.deferrals.some((d) => d.status === status &&
-                d.key === deferralKey &&
+                typeof d.key === "string" &&
+                matchesChallengeDeferral(d.key, input.fid, f) &&
                 typeof d.source === "string" &&
                 normalizeLocation(d.source, input.root ?? process.cwd()) === f.location);
         if (accepted)
diff --git a/docs/testing.md b/docs/testing.md
index 05e4cf84c..feb8d82e9 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -978,7 +978,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
 | `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. Two `steps finish` rows drive the round-2 merge to `pause` on a `stuck` trend. |
-| `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, dedupe by `path:line`, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
+| `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts` | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status` and `sourceChanged` (the `Source changed` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
 | `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktree.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
