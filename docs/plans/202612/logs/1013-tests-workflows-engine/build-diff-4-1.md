diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index ca6f361e8..09a314f9a 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1072,7 +1072,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
   - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
   - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
-- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, or by the counts when no names were recorded, those names are unchanged or new names fail beside every earlier one, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
+- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, or by the counts when no names were recorded, those names are unchanged or new names fail beside every earlier one, and a gate that did not run reads `?`, never `0`. A static check's name is matched by stage and file, and passes when the file no longer fails the stage or an earlier rule is gone. `bkit counters progress --help` names each field.
 - **Fix-loop tier raising:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` take their tier from `bkit counters progress --loop=<loop>`.
   - The tier is `raised` when `trend` is `stuck` or `worse`, or when a failing test repeats. Otherwise it is `normal`, even after a raised round. Only an owner-granted round after the limit keeps an earlier raise.
   - Only the fixer (`bkit-build-plan-gaps-remediate`) and the diagnoser (`bkit-debug-failure-diagnose`) have a `-raised` twin. Checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups stay normal.
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 4316836a1..36c0fffd6 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -4794,6 +4794,110 @@ describe("loopProgress compares the failing tests of the previous comparable rou
     });
   });
 
+  it("loopProgress takes the cases of new failing tests off the latest count", () => {
+    // The new "B" holds two cases itself, so "A" fell from 3 to 1 under the same total.
+    for (const item of [testsLoop, verifyLoop]) {
+      const f = tierFixture(item);
+      f.check(3, ["A"]);
+      f.check(3, ["A", "B"]);
+      expect(progressOf(f, item), item.loop).toMatchObject({
+        counts: "3 → 3",
+        codeChanged: true,
+        trend: "closing",
+        recommend: "try-again",
+      });
+    }
+  });
+
+  /** A gated verify loop with one fixed round per list of failing names. */
+  const gatedRounds = (...names: string[][]) => {
+    const f = tierFixture(verifyLoop);
+    for (const [i, failing] of names.entries()) {
+      if (i > 0) f.fixed("normal");
+      f.check(failing.length, failing);
+    }
+    return f;
+  };
+
+  it("loopProgress reads a static check that still fails in the same file as unchanged when only its scope label differs or a rule is added", async () => {
+    // A static stage's case name holds the file's scope label and its rules, or the exit code.
+    const imported = "src/caller.ts > types [in scope by import]: TS2322";
+    const edited = "src/caller.ts > types [directly changed]: TS2322";
+    for (const [before, after] of [
+      [imported, edited],
+      [imported, "src/caller.ts > types [directly changed]: TS2322, TS2345"],
+      ["types > types [stage]: exit 1", "types > types [stage]: exit 2"],
+    ] as const) {
+      const f = gatedRounds([before], [after]);
+      expect(progressOf(f, verifyLoop), after).toMatchObject({
+        counts: "1 → 1",
+        codeChanged: true,
+        trend: "stuck",
+        recommend: "stop",
+      });
+      const raised = await f.progress();
+      expect(raised.code, raised.err).toBe(0);
+      expect(raised.json, after).toMatchObject({
+        rowTrend: "stuck",
+        tier: "raised",
+        agent: `${verifyLoop.agent}-raised`,
+      });
+    }
+
+    // A file that fails the stage for the first time is a new failure.
+    const spread = progressOf(
+      gatedRounds([imported], [edited, "src/other.ts > types [in scope by import]: TS2322"]),
+      verifyLoop,
+    );
+    expect(spread).toMatchObject({ counts: "1 → 2", trend: "worse", recommend: "stop" });
+    expect(spread.trendLine).toMatch(/\b1 new test failed\b/);
+
+    // A real test's title may hold brackets and a colon: it is compared whole.
+    const retitled = progressOf(
+      gatedRounds(
+        ["src/parser.test.ts > parses a row [draft]: keeps its label"],
+        ["src/parser.test.ts > parses a row [final]: keeps its label"],
+      ),
+      verifyLoop,
+    );
+    expect(retitled).toMatchObject({ trend: "closing", recommend: "try-again" });
+    expect(retitled.trendLine).toMatch(/\b1 of 1 failing test\b.*\b1 new test failed\b/);
+  });
+
+  it("loopProgress counts a static check's rule that is gone from the same file as an earlier failure gone", () => {
+    const both = "src/caller.ts > types [in scope by import]: TS2322, TS2345";
+    const one = "src/caller.ts > types [directly changed]: TS2322";
+    const cleared = progressOf(gatedRounds([both], [one]), verifyLoop);
+    expect(cleared).toMatchObject({
+      counts: "1 → 1",
+      codeChanged: true,
+      trend: "closing",
+      recommend: "try-again",
+    });
+    expect(cleared.trendLine).toMatch(/\b1 of 1 failing test\b.*\b0 new tests failed\b/);
+
+    // A file that no longer fails the stage is fixed, beside one that still does.
+    const left = progressOf(
+      gatedRounds(
+        [
+          "src/caller.ts > types [in scope by import]: TS2322",
+          "src/other.ts > types [in scope by import]: TS2322",
+        ],
+        [one],
+      ),
+      verifyLoop,
+    );
+    expect(left).toMatchObject({ counts: "2 → 1", trend: "closing", recommend: "try-again" });
+    expect(left.trendLine).toMatch(/\b1 of 2 failing tests\b.*\b0 new tests failed\b/);
+
+    // Another stage failing in the same file is not the same check.
+    const other = progressOf(
+      gatedRounds([one], ["src/caller.ts > lint [directly changed]: no-console"]),
+      verifyLoop,
+    );
+    expect(other.trendLine).toMatch(/\b1 of 1 failing test\b.*\b1 new test failed\b/);
+  });
+
   it("loopProgress reads an unnamed failure followed by named failures without a source change as unknown", () => {
     const failing = tierFixture(testsLoop);
     unnamed(failing);
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index c2d85a634..6cf67c4c2 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -794,6 +794,44 @@ function failingTests(row: ReturnType<typeof testRunOf>): string[] | undefined {
     : undefined;
 }
 
+/**
+ * A static gate stage's failed name, as `caseLabel` joins it: `{file or stage} > {stage}
+ * [{scope label}]: {rules, or exit code}`. A test directly under its file with a title of this
+ * shape reads the same.
+ */
+const STATIC_CHECK =
+  /^([^>]+) > ([^\s>[\]]+) \[(?:directly changed|in scope by import|stage)\]: (.+)$/;
+
+/**
+ * The check a failed name stands for, with the rules it lists. A static name is its stage and
+ * file, whatever its scope label says, and an exit code or the stage's own name is no rule. Any
+ * other name is its own check.
+ */
+function checkOf(name: string): { check: string; rules: string[] } {
+  const [, where, stage, list] = STATIC_CHECK.exec(name) ?? [];
+  if (list === undefined) return { check: name, rules: [] };
+  const rules = /^exit \d+$/.test(list) ? [] : list.split(", ").filter((r) => r !== stage);
+  return { check: `${where}\0${stage}`, rules };
+}
+
+/** Each check the names stand for, with every rule they list for it. */
+function rulesByCheck(names: string[]): Map<string, Set<string>> {
+  const checks = new Map<string, Set<string>>();
+  for (const { check, rules } of names.map(checkOf))
+    checks.set(check, new Set([...(checks.get(check) ?? []), ...rules]));
+  return checks;
+}
+
+/**
+ * Whether an earlier failed name no longer fails: its check is gone, or the later names list
+ * rules for it that lack one of its rules.
+ */
+function passesIn(name: string, later: Map<string, Set<string>>): boolean {
+  const { check, rules } = checkOf(name);
+  const now = later.get(check);
+  return now === undefined || (now.size > 0 && rules.some((r) => !now.has(r)));
+}
+
 const newTestsFailed = (n: number) => `${n} new test${n === 1 ? "" : "s"} failed`;
 
 /**
@@ -806,9 +844,11 @@ const newTestsFailed = (n: number) => `${n} new test${n === 1 ? "" : "s"} failed
  * so a clean verify with no gate row (not run) is not clean once the gate ran in any round, and
  * a `sinceClean` loop never closes on a gate that did not run. The last round is compared with the
  * previous one that had the same scope and the same gate state (ran or not): by the names of the
- * failing tests where the test step or gate recorded them, else by the problem counts. The counts
- * also judge two rounds with the same failing names, and the test rows' failing cases judge a
- * round that adds new names beside every earlier one.
+ * failing tests where the test step or gate recorded them, else by the problem counts. A static
+ * stage's name is matched by its stage and file, and passes when the file no longer fails the
+ * stage or an earlier rule is gone. The counts also judge two rounds where no earlier name passes
+ * and none is new, and the test rows' failing cases judge a round that adds new names while every
+ * earlier one still fails.
  */
 export function loopProgress(
   file: string,
@@ -930,8 +970,14 @@ export function loopProgress(
   // Whether the two rounds are judged by test names: the previous round named its failing
   // tests, or it passed and the last one is red.
   const byNames = prevTests !== undefined && (prevTests.length > 0 || lastRow?.verdict === "FAIL");
-  const fixed = byNames && lastTests ? prevTests.filter((t) => !lastTests.includes(t)).length : 0;
-  const added = byNames && lastTests ? lastTests.filter((t) => !prevTests.includes(t)).length : 0;
+  let fixed = 0;
+  let added = 0;
+  if (byNames && lastTests) {
+    const before = rulesByCheck(prevTests);
+    const after = rulesByCheck(lastTests);
+    fixed = prevTests.filter((t) => passesIn(t, after)).length;
+    added = lastTests.filter((t) => !before.has(checkOf(t).check)).length;
+  }
   // A name missing from a cut list may be past the cut: a test missing from the last one may
   // still fail, and with no gate a test past the previous one's cut may now pass.
   const cut =
@@ -957,7 +1003,8 @@ export function loopProgress(
           lastRow.failures - added < prevRow.failures;
         return fewerEarlier && codeChanged !== false ? "closing" : "worse";
       }
-      // The same names fail: the counts show whether fewer cases or verify gaps remain.
+      // No earlier name passes and none is new: the counts show whether fewer cases or verify
+      // gaps remain.
       return loopTrend([from, to], codeChanged);
     }
     // With no source change, a round that named no test gives nothing to judge this one by.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7f75d5cac..c94632874 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -83,3 +83,5 @@
 {"schema":3,"ts":1798881970612,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":23,"lastConfirmed":1798881970612}
 {"schema":3,"ts":1798883261673,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":24,"lastConfirmed":1798883261673}
 {"schema":3,"ts":1798883745354,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":25,"lastConfirmed":1798883745354}
+{"schema":3,"ts":1798890799335,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/install/modules/core.integration.test.ts` \"replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3d658a60e1da66a89812d5e0899e1f45a95a805f"},"recurrenceCount":4,"lastConfirmed":1798890799335}
+{"schema":3,"ts":1798891317963,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":26,"lastConfirmed":1798891317963}
diff --git a/.bkit/version b/.bkit/version
index ff80d6b1d..650c3aff8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "630d9ad446f974c6a59aeda71208438bbcd9b48c368bcb8599a7580d64f1dde7",
     ".bkit/prompts.md": "c75159cb854f96c293088e013747713c71ee2da76952b903950167e2243e8db0",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "933c21fb363c424253e661732a0dcdc075519ac05ae8f615f9ae425a7c238a06",
+    ".bkit/workflows.md": "b888ea19d5dedc4bafde257fa286af7a3a308af1a9419422b56339b5e2e79dae",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 962ea48b0..bed0d706e 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1072,7 +1072,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
   - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
   - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
-- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, or by the counts when no names were recorded, those names are unchanged or new names fail beside every earlier one, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
+- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, or by the counts when no names were recorded, those names are unchanged or new names fail beside every earlier one, and a gate that did not run reads `?`, never `0`. A static check's name is matched by stage and file, and passes when the file no longer fails the stage or an earlier rule is gone. `bkit counters progress --help` names each field.
 - **Fix-loop tier raising:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` take their tier from `bkit counters progress --loop=<loop>`.
   - The tier is `raised` when `trend` is `stuck` or `worse`, or when a failing test repeats. Otherwise it is `normal`, even after a raised round. Only an owner-granted round after the limit keeps an earlier raise.
   - Only the fixer (`bkit-build-plan-gaps-remediate`) and the diagnoser (`bkit-debug-failure-diagnose`) have a `-raised` twin. Checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups stay normal.
diff --git a/DETAILS.md b/DETAILS.md
index 82aaffc8e..2c7c83579 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3206 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3209 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index dfacbb192..97560d18a 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -546,6 +546,40 @@ function failingTests(row) {
         ? row.failedTests.filter((t) => typeof t === "string")
         : undefined;
 }
+/**
+ * A static gate stage's failed name, as `caseLabel` joins it: `{file or stage} > {stage}
+ * [{scope label}]: {rules, or exit code}`. A test directly under its file with a title of this
+ * shape reads the same.
+ */
+const STATIC_CHECK = /^([^>]+) > ([^\s>[\]]+) \[(?:directly changed|in scope by import|stage)\]: (.+)$/;
+/**
+ * The check a failed name stands for, with the rules it lists. A static name is its stage and
+ * file, whatever its scope label says, and an exit code or the stage's own name is no rule. Any
+ * other name is its own check.
+ */
+function checkOf(name) {
+    const [, where, stage, list] = STATIC_CHECK.exec(name) ?? [];
+    if (list === undefined)
+        return { check: name, rules: [] };
+    const rules = /^exit \d+$/.test(list) ? [] : list.split(", ").filter((r) => r !== stage);
+    return { check: `${where}\0${stage}`, rules };
+}
+/** Each check the names stand for, with every rule they list for it. */
+function rulesByCheck(names) {
+    const checks = new Map();
+    for (const { check, rules } of names.map(checkOf))
+        checks.set(check, new Set([...(checks.get(check) ?? []), ...rules]));
+    return checks;
+}
+/**
+ * Whether an earlier failed name no longer fails: its check is gone, or the later names list
+ * rules for it that lack one of its rules.
+ */
+function passesIn(name, later) {
+    const { check, rules } = checkOf(name);
+    const now = later.get(check);
+    return now === undefined || (now.size > 0 && rules.some((r) => !now.has(r)));
+}
 const newTestsFailed = (n) => `${n} new test${n === 1 ? "" : "s"} failed`;
 /**
  * A fix loop's progress in the active run: `check` counts problems, `fix` fixes them. With
@@ -557,9 +591,11 @@ const newTestsFailed = (n) => `${n} new test${n === 1 ? "" : "s"} failed`;
  * so a clean verify with no gate row (not run) is not clean once the gate ran in any round, and
  * a `sinceClean` loop never closes on a gate that did not run. The last round is compared with the
  * previous one that had the same scope and the same gate state (ran or not): by the names of the
- * failing tests where the test step or gate recorded them, else by the problem counts. The counts
- * also judge two rounds with the same failing names, and the test rows' failing cases judge a
- * round that adds new names beside every earlier one.
+ * failing tests where the test step or gate recorded them, else by the problem counts. A static
+ * stage's name is matched by its stage and file, and passes when the file no longer fails the
+ * stage or an earlier rule is gone. The counts also judge two rounds where no earlier name passes
+ * and none is new, and the test rows' failing cases judge a round that adds new names while every
+ * earlier one still fails.
  */
 export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean = false, gate) {
     const runs = readRuns(file);
@@ -668,8 +704,14 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
     // Whether the two rounds are judged by test names: the previous round named its failing
     // tests, or it passed and the last one is red.
     const byNames = prevTests !== undefined && (prevTests.length > 0 || lastRow?.verdict === "FAIL");
-    const fixed = byNames && lastTests ? prevTests.filter((t) => !lastTests.includes(t)).length : 0;
-    const added = byNames && lastTests ? lastTests.filter((t) => !prevTests.includes(t)).length : 0;
+    let fixed = 0;
+    let added = 0;
+    if (byNames && lastTests) {
+        const before = rulesByCheck(prevTests);
+        const after = rulesByCheck(lastTests);
+        fixed = prevTests.filter((t) => passesIn(t, after)).length;
+        added = lastTests.filter((t) => !before.has(checkOf(t).check)).length;
+    }
     // A name missing from a cut list may be past the cut: a test missing from the last one may
     // still fail, and with no gate a test past the previous one's cut may now pass.
     const cut = (fixed > 0 && lastRow?.failedTestsTruncated === true && (lastTests?.length ?? 0) > 0) ||
@@ -694,7 +736,8 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
                     lastRow.failures - added < prevRow.failures;
                 return fewerEarlier && codeChanged !== false ? "closing" : "worse";
             }
-            // The same names fail: the counts show whether fewer cases or verify gaps remain.
+            // No earlier name passes and none is new: the counts show whether fewer cases or verify
+            // gaps remain.
             return loopTrend([from, to], codeChanged);
         }
         // With no source change, a round that named no test gives nothing to judge this one by.
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 3b345973b..85a212724 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3206 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3209 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>148 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>74 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>77 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>78 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index d65e949cc..e18ad827b 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1380,3 +1380,4 @@
 {"schema":3,"ts":1798883748770,"firstTs":1798883748770,"updates":1,"kind":"deferral","key":"1013-tests-workflows-engine-challenge-low-bkit-core-engine-commands-workflow-counters-ts-990-f934d573","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`trendLine` reports old failures as new ones when the previous round's list of failing tests was cut at 100 names and the latest list was not","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:990: `trendLine` reports old failures as new ones when the previous round's list of failing tests was cut at 100 names and the latest list was not. Done when: When the previous round's list was cut, the `closing` and `stuck` sentences state neither a number of new failing tests nor the cut list's length as the number of earlier failures. The `trend` and `recommend` values stay as they are, and the `docs/deferrals.jsonl` row is closed under its key.","source":".bkit/core/engine/commands/workflow/counters.ts:990","status":"OPEN"}
 {"schema":3,"ts":1798883748775,"firstTs":1798883748775,"updates":1,"kind":"deferral","key":"1013-tests-workflows-engine-challenge-low-bkit-core-engine-commands-workflow-counters-ts-961-caccaf2d","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On a loop with a gate step, a round with more verify gaps and fewer failing cases reads `worse`, but the same round with one more failing test reads `closing`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:961: On a loop with a gate step, a round with more verify gaps and fewer failing cases reads `worse`, but the same round with one more failing test reads `closing`. Done when: Under `1013-fix-round-progress-is-any-earlier-failure-gone`, a gated round whose failing names are unchanged and whose gate rows count fewer failing cases reads `closing` on changed code, also when the verify gaps rose, so the round with the extra failing test never reads better than the one without it. With equal gate counts, the verify gaps decide as now.","source":".bkit/core/engine/commands/workflow/counters.ts:961","status":"OPEN"}
 {"schema":3,"ts":1798883748776,"firstTs":1798883748776,"updates":1,"kind":"deferral","key":"1013-tests-workflows-engine-challenge-low-bkit-core-engine-commands-workflow-counters-ts-999-d72f9b71","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`trendLine` hides that fewer earlier cases fail when no code changed, and counts too few new tests when the latest list was cut at 100 names","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:999: `trendLine` hides that fewer earlier cases fail when no code changed, and counts too few new tests when the latest list was cut at 100 names. Done when: The first case says that fewer earlier cases fail and that no source code changed, and a cut latest list gives no exact number of new tests. The `trend` and `recommend` values stay as they are.","source":".bkit/core/engine/commands/workflow/counters.ts:999","status":"OPEN"}
+{"schema":3,"ts":1798891325788,"firstTs":1798883748770,"updates":2,"kind":"deferral","key":"1013-tests-workflows-engine-challenge-low-bkit-core-engine-commands-workflow-counters-ts-990-f934d573","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine","1013-tests-workflows-engine-challenge-low-bkit-core-engine-commands-workflow-counters-ts-979-f934d573"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`trendLine` reports old failures as new ones when the previous round's list of failing tests was cut at 100 names and the latest list was not","description":"Closed as a duplicate: `1013-tests-workflows-engine-challenge-low-bkit-core-engine-commands-workflow-counters-ts-979-f934d573` holds the same finding and stays open. LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:990: `trendLine` reports old failures as new ones when the previous round's list of failing tests was cut at 100 names and the latest list was not. Done when: When the previous round's list was cut, the `closing` and `stuck` sentences state neither a number of new failing tests nor the cut list's length as the number of earlier failures. The `trend` and `recommend` values stay as they are.","source":".bkit/core/engine/commands/workflow/counters.ts:990","status":"CLOSED"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index be0dab27d..58517cac4 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -717,3 +717,4 @@
 {"schema":3,"ts":1798843719393,"firstTs":1798637867692,"updates":2,"kind":"failure","key":"steps-finish-generate-timeout-leaves-children-in-test-queue","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/commands/workflow/steps.ts","#1003","#1401"],"category":"engine","severity":"MEDIUM","status":"OPEN","summary":"When `bkit steps finish` times out `bkit:generate` after 30 minutes, the rest of that process tree keeps running and keeps its place in the test queue","description":"Seen once on feat/1003-ship-merge-gate: after `spawnSync pnpm ETIMEDOUT`, the `pnpm bkit:generate`, `vitest run .bkit/core/engine/render -u` and machine-lock processes were still alive in the worktree, where they could write files during a retry. A second timeout left no such process when checked. Both timeouts were spent waiting for the shared `tests` slot, because a longer `BKIT_LOCK_WAIT_S` does not raise the 30-minute limit. Seen again on 1 January 2027 on feat/1401-helpers-stall-recover: two `steps finish` tries timed out in the queue and cost about 60 minutes. Workaround: take the lock first, with `LOCAL_STACK_LOCK_WAIT_S=7200 bash scripts/ci/bkit-machine-lock.sh run \"steps finish {N}\" --lock tests -- {command}`, so that the 30 minutes start only once the slot is held.","rootCause":"`steps.ts` runs `bkit:generate` with `spawnSync` and `killSignal: \"SIGKILL\"`, which signals only the direct child, and `GENERATE_TIMEOUT_MS` counts the time spent waiting for the lock."}
 {"schema":3,"ts":1798843719394,"firstTs":1798843719394,"updates":1,"kind":"failure","key":"gate-changed-does-not-run-the-rules-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["scripts/gate/bkit-gate-changed.mjs","#1400"],"status":"OPEN","severity":"LOW","category":"testing","summary":"`bkit:gate:changed` does not run `bkit:test:rules`, so a landing on local `dev` can turn a rule test red without any gate of the build noticing","description":"Seen on 1 January 2027: the landing of #1400 left a rule test red on `dev`, found by hand and repaired in e7b4a864d. The full suite before a push and CI run the rule tests, so the fault shows only then. Until the gate covers it, run `pnpm run bkit:test:rules` at each local landing."}
 {"schema":3,"ts":1798881533197,"firstTs":1798881533197,"updates":1,"kind":"failure","key":"ledgers-append-stamps-orchestrator-decisions-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine","#1013",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/core/engine/ledgers/telemetry.ts"],"status":"OPEN","severity":"LOW","category":"correctness","summary":"`bkit ledgers append --ledger=decisions` marks a manager's or a worker's choice as decided by the owner, and no flag changes it","description":"`decidedByWriter` in `telemetry.ts` returns `agent` only when the row's `by` block names a subagent, and `owner` for every other writer. An orchestrator that records a choice of its own, or an answer from the manager of a managed run, therefore gets `decided.by: owner`, although the owner never decided it. `--step` and `--goal` do not change the stamp. Seen on 2 January 2027 in the build of #1013. Until it is fixed, leave such a row to the decisions agent, whose rows read `agent`."}
+{"schema":3,"ts":1798891325989,"firstTs":1798891325989,"updates":1,"kind":"failure","key":"loop-progress-reads-a-stage-wide-static-failure-as-fixed-files","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine","#1013",".bkit/core/engine/commands/workflow/counters.ts"],"status":"OPEN","severity":"LOW","category":"correctness","summary":"`loopProgress` reads a round as progress when a static stage that named failing files in the previous round fails as a whole stage in the latest one, or the other way round","description":"The changed-files gate names a static failure by file (`src/a.ts > types [directly changed]: TS2322`), but names only the stage when it cannot parse the stage's output (`types > types [stage]: exit 2`). When one round has the first form and the next the second, the earlier name is no longer listed, so it counts as fixed: on changed code the round reads `closing` and recommends another try, although no check passed. Found by reading the code in the build of #1013; not seen in a recorded run. A possible fix in `counters.ts`: a stage-wide name leaves that stage's file checks unknown."}
diff --git a/docs/testing.md b/docs/testing.md
index b85bfb62f..64e37b8be 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -812,7 +812,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 <!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
-| `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend comparing the last round's failing test names with the previous round's (problem counts where no names were recorded or the names are unchanged; the test rows' failing-case counts where new names fail beside every earlier one) over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), omitting removed strategy fields; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
+| `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend comparing the last round's failing test names with the previous round's (problem counts where no names were recorded or the names are unchanged; the test rows' failing-case counts where new names fail beside every earlier one; a static check matched by stage, file and rules) over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), omitting removed strategy fields; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
 | `commands/workflow/status.test.ts` | Unit | `debugMode`/`pushMode` meta (run-level over step); last verdict / failures; `repeatTests` from failing tests that repeat across distinct earlier attempts of every run (per group gate, a row without `failedTests` counting as none; a gate row from an older attempt or run than the round the fix follows gives no repeats; legacy rows carrying `strategy` fold and resume cleanly); `--require` failures (including `--require=strategy` rejected) |
 | `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a design spike FAIL answered by a later design update that scores PASS or CONCERNS, with its unsettled claims kept as a concern (a FAIL update, or a missing or empty `Unsettled` section, keeps the FAIL); a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `why` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice including settled-question rows with their evidence, `None` when empty, ship rollup of the feature's earlier design, plan, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. Build skills given/read deduplication and ship pruned-skill reports. |
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
