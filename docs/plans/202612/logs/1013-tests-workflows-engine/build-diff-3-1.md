diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index b2c8ddb76..4316836a1 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -4580,9 +4580,9 @@ describe("loopProgress compares the failing tests of the previous comparable rou
   };
 
   /** Put the latest round on the commit of the round before it: no source changed. */
-  const sameSource = (f: Fixture) => {
+  const sameSource = (f: Fixture, item: (typeof tierLoops)[number] = testsLoop) => {
     const rounds = (f.rows as Record<string, unknown>[]).filter(
-      (row) => row.type === "step-done" && row.step === testsLoop.check,
+      (row) => row.type === "step-done" && row.step === item.check,
     );
     rounds.at(-1)!.parentSha = rounds.at(-2)!.parentSha;
     f.save();
@@ -4735,6 +4735,96 @@ describe("loopProgress compares the failing tests of the previous comparable rou
     });
   });
 
+  it("loopProgress reads a round as closing when fewer cases of an earlier failing name fail beside a new failing test", () => {
+    // `failures` counts failing cases, while `failedTests` keeps each case name once.
+    /** Failing cases `before` under "A", then `after` under "A" and a new "B". */
+    const rounds = (item: (typeof tierLoops)[number], before: number, after: number) => {
+      const f = tierFixture(item);
+      f.check(before, ["A"]);
+      f.check(after, ["A", "B"]);
+      return f;
+    };
+
+    for (const item of [testsLoop, verifyLoop]) {
+      const fewer = progressOf(rounds(item, 3, 2), item);
+      expect(fewer, item.loop).toMatchObject({
+        counts: "3 → 2",
+        codeChanged: true,
+        trend: "closing",
+        recommend: "try-again",
+      });
+      expect(fewer.trendLine).not.toMatch(/no failing test .* now passes/i);
+
+      expect(progressOf(rounds(item, 1, 2), item), item.loop).toMatchObject({
+        counts: "1 → 2",
+        codeChanged: true,
+        trend: "worse",
+        recommend: "stop",
+      });
+
+      const untouched = rounds(item, 3, 2);
+      sameSource(untouched, item);
+      const unchanged = progressOf(untouched, item);
+      expect(unchanged, item.loop).toMatchObject({ codeChanged: false, recommend: "stop" });
+      expect(unchanged.trend).not.toBe("closing");
+    }
+
+    /** Gated verify rounds with open verify gaps beside the gate's failing cases. */
+    const gated = (gate: [number, number], gaps: [number, number]) => {
+      const f = tierFixture(verifyLoop);
+      f.check(gate[0], ["A"]);
+      Object.assign(latest(f).step, { failures: gaps[0] });
+      f.check(gate[1], ["A", "B"]);
+      Object.assign(latest(f).step, { failures: gaps[1] });
+      f.save();
+      return progressOf(f, verifyLoop);
+    };
+    // The gate rows' own counts judge the failing cases, not their sum with the verify gaps.
+    expect(gated([3, 2], [0, 4])).toMatchObject({
+      counts: "3 → 6",
+      gateCounts: "3 → 2",
+      trend: "closing",
+      recommend: "try-again",
+    });
+    expect(gated([1, 2], [5, 0])).toMatchObject({
+      counts: "6 → 2",
+      gateCounts: "1 → 2",
+      trend: "worse",
+      recommend: "stop",
+    });
+  });
+
+  it("loopProgress reads an unnamed failure followed by named failures without a source change as unknown", () => {
+    const failing = tierFixture(testsLoop);
+    unnamed(failing);
+    failing.check(3, ["A", "B", "C"]);
+    sameSource(failing);
+    const stillRed = progressOf(failing);
+    expect(stillRed).toMatchObject({
+      counts: "? → 3",
+      codeChanged: false,
+      trend: "unknown",
+      recommend: null,
+    });
+    expect(stillRed.trendLine).toMatch(/recorded no count/i);
+
+    const passing = tierFixture(testsLoop);
+    unnamed(passing);
+    passing.check(0, []);
+    delete latest(passing).gate.failedTests;
+    Object.assign(latest(passing).gate, { verdict: "PASS", exitCode: 0 });
+    Object.assign(latest(passing).step, { verdict: "PASS" });
+    sameSource(passing);
+    const green = progressOf(passing);
+    expect(green).toMatchObject({
+      counts: "? → 0",
+      codeChanged: false,
+      trend: "unknown",
+      recommend: null,
+    });
+    expect(green.trendLine).toMatch(/recorded no count/i);
+  });
+
   it("loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse", () => {
     const untouched = testRounds(["A"], ["B", "C"]);
     sameSource(untouched);
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index cbde5af90..c2d85a634 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -807,7 +807,8 @@ const newTestsFailed = (n: number) => `${n} new test${n === 1 ? "" : "s"} failed
  * a `sinceClean` loop never closes on a gate that did not run. The last round is compared with the
  * previous one that had the same scope and the same gate state (ran or not): by the names of the
  * failing tests where the test step or gate recorded them, else by the problem counts. The counts
- * also judge two rounds with the same failing names.
+ * also judge two rounds with the same failing names, and the test rows' failing cases judge a
+ * round that adds new names beside every earlier one.
  */
 export function loopProgress(
   file: string,
@@ -947,11 +948,21 @@ export function loopProgress(
     if (byNames) {
       if (lastTests === undefined || cut) return "unknown";
       if (fixed > 0) return progressed;
-      if (added > 0) return "worse";
+      if (added > 0) {
+        // Each new name holds at least one failing case, so the earlier names hold at most the
+        // rest of the test row's cases.
+        const fewerEarlier =
+          typeof prevRow?.failures === "number" &&
+          typeof lastRow?.failures === "number" &&
+          lastRow.failures - added < prevRow.failures;
+        return fewerEarlier && codeChanged !== false ? "closing" : "worse";
+      }
       // The same names fail: the counts show whether fewer cases or verify gaps remain.
       return loopTrend([from, to], codeChanged);
     }
-    return recovered ? progressed : loopTrend([from, to], codeChanged);
+    // With no source change, a round that named no test gives nothing to judge this one by.
+    if (recovered) return codeChanged === false ? "unknown" : "closing";
+    return loopTrend([from, to], codeChanged);
   };
   const trend: LoopTrend =
     rounds.length < 2 ? "first-round" : prev && last ? compare(prev, last) : "unknown";
@@ -972,14 +983,16 @@ export function loopProgress(
     trendLine =
       prev?.failures === undefined || last?.failures === undefined
         ? `A round recorded no count (${rounds.map(countOf).join(" → ")}), so progress cannot be judged.`
-        : `The latest round failed without naming a failing test (${pairCounts}), so progress cannot be judged.`;
+        : `A round failed without naming a failing test (${pairCounts}), so progress cannot be judged.`;
   else if (trend === "closing")
     trendLine =
       fixed > 0
         ? `${fixedLine} and ${newTestsFailed(added)} (${pairCounts}), and the code changed.`
-        : recovered
-          ? `The previous round failed without naming a test and this one names its results (${pairCounts}), and the code changed.`
-          : `The count fell since the previous round (${pairCounts}), and the code changed.`;
+        : added > 0
+          ? `Fewer cases of the earlier failing tests fail and ${newTestsFailed(added)} (failing cases: ${prevRow?.failures} → ${lastRow?.failures}), and the code changed.`
+          : recovered
+            ? `The previous round failed without naming a test and this one names its results (${pairCounts}), and the code changed.`
+            : `The count fell since the previous round (${pairCounts}), and the code changed.`;
   else if (trend === "worse")
     trendLine =
       added > 0
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e01572f97..ccf3a5f05 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -78,3 +78,4 @@
 {"schema":3,"ts":1798878148995,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":18,"lastConfirmed":1798878148995}
 {"schema":3,"ts":1798879019655,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":19,"lastConfirmed":1798879019655}
 {"schema":3,"ts":1798879361751,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":20,"lastConfirmed":1798879361751}
+{"schema":3,"ts":1798881180210,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":21,"lastConfirmed":1798881180210}
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 136dd60b0..dfacbb192 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -558,7 +558,8 @@ const newTestsFailed = (n) => `${n} new test${n === 1 ? "" : "s"} failed`;
  * a `sinceClean` loop never closes on a gate that did not run. The last round is compared with the
  * previous one that had the same scope and the same gate state (ran or not): by the names of the
  * failing tests where the test step or gate recorded them, else by the problem counts. The counts
- * also judge two rounds with the same failing names.
+ * also judge two rounds with the same failing names, and the test rows' failing cases judge a
+ * round that adds new names beside every earlier one.
  */
 export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean = false, gate) {
     const runs = readRuns(file);
@@ -685,12 +686,21 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
                 return "unknown";
             if (fixed > 0)
                 return progressed;
-            if (added > 0)
-                return "worse";
+            if (added > 0) {
+                // Each new name holds at least one failing case, so the earlier names hold at most the
+                // rest of the test row's cases.
+                const fewerEarlier = typeof prevRow?.failures === "number" &&
+                    typeof lastRow?.failures === "number" &&
+                    lastRow.failures - added < prevRow.failures;
+                return fewerEarlier && codeChanged !== false ? "closing" : "worse";
+            }
             // The same names fail: the counts show whether fewer cases or verify gaps remain.
             return loopTrend([from, to], codeChanged);
         }
-        return recovered ? progressed : loopTrend([from, to], codeChanged);
+        // With no source change, a round that named no test gives nothing to judge this one by.
+        if (recovered)
+            return codeChanged === false ? "unknown" : "closing";
+        return loopTrend([from, to], codeChanged);
     };
     const trend = rounds.length < 2 ? "first-round" : prev && last ? compare(prev, last) : "unknown";
     const countOf = (r) => (r?.failures === undefined ? "?" : String(r.failures));
@@ -710,14 +720,16 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
         trendLine =
             prev?.failures === undefined || last?.failures === undefined
                 ? `A round recorded no count (${rounds.map(countOf).join(" → ")}), so progress cannot be judged.`
-                : `The latest round failed without naming a failing test (${pairCounts}), so progress cannot be judged.`;
+                : `A round failed without naming a failing test (${pairCounts}), so progress cannot be judged.`;
     else if (trend === "closing")
         trendLine =
             fixed > 0
                 ? `${fixedLine} and ${newTestsFailed(added)} (${pairCounts}), and the code changed.`
-                : recovered
-                    ? `The previous round failed without naming a test and this one names its results (${pairCounts}), and the code changed.`
-                    : `The count fell since the previous round (${pairCounts}), and the code changed.`;
+                : added > 0
+                    ? `Fewer cases of the earlier failing tests fail and ${newTestsFailed(added)} (failing cases: ${prevRow?.failures} → ${lastRow?.failures}), and the code changed.`
+                    : recovered
+                        ? `The previous round failed without naming a test and this one names its results (${pairCounts}), and the code changed.`
+                        : `The count fell since the previous round (${pairCounts}), and the code changed.`;
     else if (trend === "worse")
         trendLine =
             added > 0
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 7434107b5..c2ecc016a 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1443,3 +1443,5 @@
 {"schema":3,"ts":1798840794888,"firstTs":1798840794888,"updates":1,"kind":"decision","key":"1375-rerun-build-does-not-read-the-failed-runs-handover","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1375#issuecomment-8287399165","1374-build-rerun-handover-has-no-reader"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"A build that is started again after a failure does not read what the failed run already tried.","description":"No helper of /bkit-build gets the build input file in its Read lines for this. /bkit-debug, the named next step after a code failure, reads the handover from its input file.","rationale":"The owner answered in the manager's chat of managed run #1147 on 2027-01-01: \"Q125 B\". Reading it would send more text to the helpers of every build, also when nothing failed before.","alternatives":"Name the build input in the Read lines of the helpers that write code and tests.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798845677436,"firstTs":1798845677436,"updates":1,"kind":"decision","key":"opencode-anthropic-one-hour-prompt-cache","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:opencode-one-hour-cache"},"references":["https://github.com/cbartens/bkit/issues/260#issuecomment-8212037082","https://github.com/cbartens/bkit/issues/1436",".bkit/core/engine/shared/egress.ts",".bkit/core/engine/install/modules/opencode.ts"],"status":"ACTIVE","type":"architecture","category":"config","summary":"On OpenCode's direct `anthropic` provider, bkit ships a one-hour prompt cache for every Claude chat and subagent, in `.opencode/opencode.json`.","description":"The installer writes `provider.anthropic.options.cache.ttl: \"1h\"`. Tested on OpenCode 2.7.0 against a local stand-in for the Anthropic API: the main chat and a subagent both ask for one hour. `settings.cache.ttl`, the form in OpenCode's docs, is ignored inside the `provider` block bkit writes. Not tested against the real API or over a real long pause.","rationale":"The owner answered \"Ship it\" on 2027-01-02 to shipping the setting for all Claude chats in OpenCode. Anthropic drops a saved conversation after five minutes by default, and workers often pause for longer. On one managed run the estimate was about US$100 saved of US$245. Claude Code sets the same lifetime in the manager's start command only, but no OpenCode launch flag for it was found.","alternatives":"Set it only in each owner's personal OpenCode settings, which every owner would have to know about. Set it on the gateways as well, rejected because there OpenCode also adds `prompt_cache_options` to requests for models other than Claude, and no test shows that those models accept it.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798851012072,"firstTs":1798851012072,"updates":1,"kind":"decision","key":"size-follows-the-work-not-the-issue-role","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:sizing-rule"},"references":[".bkit/templates/tracker/bkit-tracker-guide.md",".bkit/core/docs/templates/bkit-audit-issues.md",".bkit/core/prompts/bkit-utility-update-tracker.md",".claude/commands/manage.md"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"Features, Tasks and Bugs take a size for the work left in the issue itself; a parent whose remaining work is all in children takes none. The manager sizes an issue that has no size before it checks for size L or larger.","rationale":"The owner approved this on 2027-01-02. Managed runs hold an issue of size L or larger for the owner's yes on the end result. An issue with no size passed that check unseen: Features that are built directly were never sized, and Tasks were sometimes filed without a size. Sizing by role also counted a Bug twice when its fix was split into child Tasks.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798881087419,"firstTs":1796135647536,"updates":3,"kind":"decision","key":"1013-loop-progress-compares-previous-round-failed-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine","1013","https://github.com/cbartens/bkit/issues/1013","1013-fix-round-progress-is-any-earlier-failure-gone","912-unknown-count-is-an-unknown-trend",".bkit/core/engine/commands/workflow/counters.ts"],"status":"ACTIVE","summary":"loopProgress implements 1013-fix-round-progress-is-any-earlier-failure-gone: it compares failing test names with the previous comparable round, and uses failure counts where the names alone cannot show that an earlier failing case is gone.","description":"loopProgress compares the latest round with the immediately preceding round of the same scope and gate state, using the test-run rows' { verdict, failures, failedTests, failedTestsTruncated }. A PASS row, which omits failedTests, counts as no failing tests. When an earlier failing name is gone, the round reads closing, or stuck with no source change. When the failing names are unchanged, loopTrend judges the two rounds' counts, with or without a gate: lower with changed code reads closing, equal reads stuck, higher reads worse. When every earlier name still fails beside new ones, the round reads closing on changed code if the latest test-run row's failures minus the number of new names is below the previous row's failures, else worse; a gated round uses the gate rows' own failures, not the sum with the verify gaps. A FAIL that named no test, followed by named failures or a PASS, reads closing, but unknown with no source change. A latest FAIL that names no test, and a cut list that hides whether a test was fixed, read unknown.","rationale":"failedTests keeps each name once, while failures counts every failing case, so equal or added names can hide a case that is gone. Each new name holds at least one failing case, so subtracting the new names can miss progress but never claims progress that did not happen. Without the gate-state and verdict handling, a cleared gate beside open verify gaps would read stuck or worse, and a gate that turned red would read closing. Under 912-unknown-count-is-an-unknown-trend, a missing count never recommends Stop.","alternatives":["Compare failing test sets against round 1 and require all round-1 failures to pass.","Check prev.verdict instead of prevRow.verdict or treat omitted failedTests on PASS test-run rows as unnamed failures (misclassifies gated verify and holistic loops).","Judge by names alone (reads a round that cleared some cases under a shared name as stuck or worse)."],"decided":{"by":"owner"}}
+{"schema":3,"ts":1798881218383,"firstTs":1796135647536,"updates":4,"kind":"decision","key":"1013-loop-progress-compares-previous-round-failed-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine","1013","https://github.com/cbartens/bkit/issues/1013","1013-fix-round-progress-is-any-earlier-failure-gone","912-unknown-count-is-an-unknown-trend",".bkit/core/engine/commands/workflow/counters.ts"],"status":"ACTIVE","summary":"loopProgress implements 1013-fix-round-progress-is-any-earlier-failure-gone: it compares failing test names with the previous comparable round, and uses failure counts where the names alone cannot show that an earlier failing case is gone.","description":"loopProgress compares the latest round with the immediately preceding round of the same scope and gate state, using the test-run rows' { verdict, failures, failedTests, failedTestsTruncated }. A PASS row, which omits failedTests, counts as no failing tests. When an earlier failing name is gone, the round reads closing, or stuck with no source change. When the failing names are unchanged, loopTrend judges the two rounds' counts, with or without a gate: lower with changed code reads closing, equal reads stuck, higher reads worse. When every earlier name still fails beside new ones, the round reads closing on changed code if the latest test-run row's failures minus the number of new names is below the previous row's failures, else worse; a gated round uses the gate rows' own failures, not the sum with the verify gaps. A FAIL that named no test, followed by named failures or a PASS, reads closing, but unknown with no source change. A latest FAIL that names no test, and a cut list that hides whether a test was fixed, read unknown.","rationale":"failedTests keeps each name once, while failures counts every failing case, so equal or added names can hide a case that is gone. Each new name holds at least one failing case, so subtracting the new names can miss progress but never claims progress that did not happen. Without the gate-state and verdict handling, a cleared gate beside open verify gaps would read stuck or worse, and a gate that turned red would read closing. Under 912-unknown-count-is-an-unknown-trend, a missing count never recommends Stop. Who decided: the owner decided only 1013-fix-round-progress-is-any-earlier-failure-gone and 912-unknown-count-is-an-unknown-trend. The unchanged-names rule without a gate came from the build (Task 5), and the manager of the run answered the new-names rule and the no-source-change rule on 2027-01-02 (Tasks 6 and 7). The engine stamps decided.by owner on every row an orchestrator appends.","alternatives":["Compare failing test sets against round 1 and require all round-1 failures to pass.","Check prev.verdict instead of prevRow.verdict or treat omitted failedTests on PASS test-run rows as unnamed failures (misclassifies gated verify and holistic loops).","Judge by names alone (reads a round that cleared some cases under a shared name as stuck or worse)."],"decided":{"by":"owner"}}
