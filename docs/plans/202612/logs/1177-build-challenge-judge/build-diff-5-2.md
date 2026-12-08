diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 094fbbe1f..69cb541b9 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -853,6 +853,61 @@ describe("bkit challenge merge", () => {
     });
   });
 
+  it("a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      report({
+        sev: "MEDIUM",
+        loc: "src/a.ts:10",
+        goal: "in",
+        tests: [
+          "`src/a.test.ts` `guards the mark` fails when the merge reads `**Goal:** out` from this text",
+        ],
+      }),
+    );
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ appended: 1 });
+    expect(severities(read(PLAN))).toContain("MEDIUM");
+  });
+
+  it("a goal token in a finding's TASK title does not refuse the report", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      report({
+        sev: "MEDIUM",
+        loc: "src/a.ts:10",
+        goal: "in",
+        title: "merge reads **Goal:** out from quoted diff text",
+      }),
+    );
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ appended: 1 });
+    expect(deferrals().filter((row) => row.reason === "out-of-goal")).toHaveLength(0);
+  });
+
+  it("a goal token in a finding's TEST FIRST prose does not override the meta line's mark", async () => {
+    write(PLAN, plan(2));
+    write(
+      R1,
+      report({
+        sev: "MEDIUM",
+        loc: "src/a.ts:10",
+        goal: "in",
+        tests: [
+          "`src/a.test.ts` `guards the mark` fails when **Goal:** out is read from this text",
+        ],
+      }),
+    );
+    const r = await merge(...args([R1]));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ appended: 1 });
+    expect(deferrals().filter((row) => row.reason === "out-of-goal")).toHaveLength(0);
+  });
+
   it("a re-run with the same reports writes no second out-of-goal row", async () => {
     write(PLAN, plan(2));
     write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out" }));
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index b88c6827f..c7c45dde7 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -111,15 +111,17 @@ export interface Finding {
 /** A finding block's line `**Severity:** … · **Class:** … · **Fixable:** … · **Location:** …`. */
 const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal):\*\*/g;
 
-/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line. */
+/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line: the first line after the start marker and the TASK title that carries a field. */
 function metaFields(text: string): Map<string, string> {
   const values = new Map<string, string>();
-  for (const line of text.split("\n")) {
+  for (const line of text.split("\n").slice(2)) {
     const hits = [...line.matchAll(META)];
+    if (hits.length === 0) continue;
     hits.forEach((h, i) => {
       const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
       values.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
     });
+    break;
   }
   return values;
 }
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 9359cf308..c455b5f96 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -2312,6 +2312,31 @@ describe("bkit ledgers triage", () => {
     expect(adjudicated["reason"]).toBe("unjustified");
   });
 
+  it("triage keeps an out-of-goal row exempt after a same-key update by another step", async () => {
+    const r = triageRepo([
+      deferral({
+        key: "701-challenge-out-of-goal-challenge",
+        reason: "out-of-goal",
+        by: { workflow: "build", step: "build-challenge" },
+      }),
+      deferral({
+        key: "701-challenge-out-of-goal-challenge",
+        reason: "out-of-goal",
+        ts: 1793000000002,
+        by: { workflow: "utility", step: "bkit-utility-update-deferrals" },
+        remediation: "Add the check in src/a.ts beside the guard, then a test in src/b.ts.",
+      }),
+    ]);
+    const res = await triage(r);
+    expect(res.code).toBe(0);
+    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
+      ["701-challenge-out-of-goal-challenge", "Exempt"],
+    ]);
+    expect(res.json.rows[0].tests).toEqual([]);
+    expect(res.json.written).toBe(0);
+    expect(lines(r)).toHaveLength(2);
+  });
+
   it("triage keeps an own-cycle deferral exempt", async () => {
     const r = triageRepo([
       deferral({ key: "701-new-architecture", reason: "own-cycle", status: "OPEN" }),
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 2d6fe13ae..8250e8109 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -2984,8 +2984,14 @@ export function triageDeferrals(root: string, fid: string, planPath: string): Tr
       out.push({ key, bucket: "Exempt", tests: [], written: false });
       continue;
     }
-    const writer = row["by"] as { step?: unknown } | undefined;
-    if (row["reason"] === "out-of-goal" && writer?.step === "build-challenge") {
+    if (
+      row["reason"] === "out-of-goal" &&
+      typeof row["key"] === "string" &&
+      [fid, issue].some(
+        (id) =>
+          id !== "" && String(row["key"]).startsWith(`${id}-challenge-out-of-goal-`.toLowerCase()),
+      )
+    ) {
       out.push({ key, bucket: "Exempt", tests: [], written: false });
       continue;
     }
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 6fb7b54f8..8d333ed85 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -64,15 +64,18 @@ const rank = (s) => SEVERITY_ORDER.indexOf(s);
 const GOAL_MARKS = ["in", "out", "unnamed-attacker"];
 /** A finding block's line `**Severity:** … · **Class:** … · **Fixable:** … · **Location:** …`. */
 const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal):\*\*/g;
-/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line. */
+/** The Severity / Class / Fixable / Location / Round / Goal values of a task block's meta line: the first line after the start marker and the TASK title that carries a field. */
 function metaFields(text) {
     const values = new Map();
-    for (const line of text.split("\n")) {
+    for (const line of text.split("\n").slice(2)) {
         const hits = [...line.matchAll(META)];
+        if (hits.length === 0)
+            continue;
         hits.forEach((h, i) => {
             const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
             values.set(h[1], value.trim().replace(/[\s·]+$/, ""));
         });
+        break;
     }
     return values;
 }
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index fc3aa2c63..9fe24df92 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -2443,8 +2443,9 @@ export function triageDeferrals(root, fid, planPath) {
             out.push({ key, bucket: "Exempt", tests: [], written: false });
             continue;
         }
-        const writer = row["by"];
-        if (row["reason"] === "out-of-goal" && writer?.step === "build-challenge") {
+        if (row["reason"] === "out-of-goal" &&
+            typeof row["key"] === "string" &&
+            [fid, issue].some((id) => id !== "" && String(row["key"]).startsWith(`${id}-challenge-out-of-goal-`.toLowerCase()))) {
             out.push({ key, bucket: "Exempt", tests: [], written: false });
             continue;
         }
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 7230b4313..a5cb702b7 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -614,3 +614,4 @@
 {"schema":3,"ts":1796542750618,"firstTs":1796539495239,"updates":2,"kind":"deferral","key":"1173-skip-gateguard-checklists-challenge-low-bkit-core-hooks-guardrails-cmd-js-294","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1173-skip-gateguard-checklists","bdcaeec98","docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-3.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent in a linked worktree placed beside the main checkout (`git worktree add ../repo-a`), or in any worktree of a bare repository, runs `sed -i s/a/b/ ../repo-b/src/a.ts` into a sibling worktree of the same repository and gets no output, because only the main checkout is exempt from \"outside the repository\"","description":"Closed by bdcaeec98 (1173 task 10, owner answer in build-decision-1-3.md). Outside the checkout, only the system temp folders count as scratch, and the main-checkout exemption (`mainCheckout`, `editMainCheckout`) is deleted, so a write into a sibling worktree or any other checkout keeps its advisory on both channels.","source":".bkit/core/hooks/guardrails-cmd.js:294","status":"CLOSED"}
 {"schema":3,"ts":1796542750619,"firstTs":1796539495240,"updates":2,"kind":"deferral","key":"1173-skip-gateguard-checklists-challenge-low-bkit-core-hooks-gateguard-engine-js-446","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1173-skip-gateguard-checklists","bdcaeec98"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An archive from outside, extracted into `tmp/pkg`, holds a `.git` file reading `gitdir: .` and a FIFO named `commondir`; while the agent's working directory is inside it, every shell write and every retried edit-tool write to a file outside that folder hangs the guardrails and GateGuard hooks until the host kills them","description":"Closed by bdcaeec98 (1173 task 10). `editMainCheckout` and its `commondir` read are deleted from `.bkit/core/hooks/gateguard-engine.js` and the rendered hooks, so the hooks no longer open `commondir` and cannot wait on a FIFO there.","source":".bkit/core/hooks/gateguard-engine.js:446","status":"CLOSED"}
 {"schema":3,"ts":1796601582228,"firstTs":1796601582228,"updates":1,"kind":"deferral","key":"1177-build-challenge-judge-challenge-low-bkit-core-engine-commands-workflow-challenge-ts-842","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1177-build-challenge-judge"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A finding deferred out of goal in round 1 is reported in goal in round 2; the merge adds a task but leaves the OPEN `out-of-goal` deferral row, so one defect sits both in the plan and in `docs/deferrals.jsonl` and triage later reopens fixed work","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/challenge.ts:842: A finding deferred out of goal in round 1 is reported in goal in round 2; the merge adds a task but leaves the OPEN `out-of-goal` deferral row, so one defect sits both in the plan and in `docs/deferrals.jsonl` and triage later reopens fixed work. Done when: a fresh in-goal task at a location that has an OPEN `{fid}-challenge-out-of-goal-{slug}` row appends a same-key `CLOSED` row in the same merge, so the deferral ledger holds no open row for a finding the plan now fixes.","source":".bkit/core/engine/commands/workflow/challenge.ts:842","status":"OPEN"}
+{"schema":3,"ts":1796612300724,"firstTs":1796612300724,"updates":1,"kind":"deferral","key":"1177-build-challenge-judge-challenge-low-bkit-core-engine-commands-workflow-challenge-ts-217","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1177-build-challenge-judge"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Untrusted diff text that a reviewer quotes in a finding's prose, carrying the bold Goal label followed by out, overrides the reviewer's in-goal mark and moves a MEDIUM finding out of the build into a triage-exempt deferral row","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/challenge.ts:217: Untrusted diff text that a reviewer quotes in a finding's prose, carrying the bold Goal label followed by out, overrides the reviewer's in-goal mark and moves a MEDIUM finding out of the build into a triage-exempt deferral row. Done when: `parseFindings` takes the Goal value (and every other meta value) only from the block's meta line, so a bold Goal label quoted from untrusted content in the title, DONE WHEN or TEST FIRST text no longer changes where the finding goes; a MEDIUM finding marked in goal whose TEST FIRST quotes the bold Goal label followed by out still becomes a plan task, and the OPEN `docs/failures.jsonl` row `challenge-meta-fields-last-line-wins` can close.","source":".bkit/core/engine/commands/workflow/challenge.ts:217","status":"OPEN"}
