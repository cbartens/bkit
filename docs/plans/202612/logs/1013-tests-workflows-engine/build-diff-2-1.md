diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 08bae06be..bfb6f3607 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1072,7 +1072,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
   - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
   - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
-- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
+- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, or by the counts when those names are unchanged, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
 - **Fix-loop tier raising:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` take their tier from `bkit counters progress --loop=<loop>`.
   - The tier is `raised` when `trend` is `stuck` or `worse`, or when a failing test repeats. Otherwise it is `normal`, even after a raised round. Only an owner-granted round after the limit keeps an earlier raise.
   - Only the fixer (`bkit-build-plan-gaps-remediate`) and the diagnoser (`bkit-debug-failure-diagnose`) have a `-raised` twin. Checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups stay normal.
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 14b115adf..b2c8ddb76 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -4702,6 +4702,39 @@ describe("loopProgress compares the failing tests of the previous comparable rou
     }
   });
 
+  it("loopProgress reads an ungated round as closing when fewer cases of the same failing name fail", () => {
+    // `failures` counts failing cases, while `failedTests` keeps each case name once.
+    const rounds = (before: number, after: number) => {
+      const f = tierFixture(testsLoop);
+      f.check(before, ["A"]);
+      f.check(after, ["A"]);
+      return f;
+    };
+
+    const fewer = progressOf(rounds(3, 1));
+    expect(fewer).toMatchObject({
+      counts: "3 → 1",
+      codeChanged: true,
+      trend: "closing",
+      recommend: "try-again",
+    });
+    expect(fewer.trendLine).not.toMatch(/no failing test .* now passes/i);
+
+    expect(progressOf(rounds(3, 3))).toMatchObject({
+      codeChanged: true,
+      trend: "stuck",
+      recommend: "stop",
+    });
+
+    const untouched = rounds(3, 1);
+    sameSource(untouched);
+    expect(progressOf(untouched)).toMatchObject({
+      codeChanged: false,
+      trend: "stuck",
+      recommend: "stop",
+    });
+  });
+
   it("loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse", () => {
     const untouched = testRounds(["A"], ["B", "C"]);
     sameSource(untouched);
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 551d47c14..cbde5af90 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -806,7 +806,8 @@ const newTestsFailed = (n: number) => `${n} new test${n === 1 ? "" : "s"} failed
  * so a clean verify with no gate row (not run) is not clean once the gate ran in any round, and
  * a `sinceClean` loop never closes on a gate that did not run. The last round is compared with the
  * previous one that had the same scope and the same gate state (ran or not): by the names of the
- * failing tests where the test step or gate recorded them, else by the problem counts.
+ * failing tests where the test step or gate recorded them, else by the problem counts. The counts
+ * also judge two rounds with the same failing names.
  */
 export function loopProgress(
   file: string,
@@ -947,9 +948,8 @@ export function loopProgress(
       if (lastTests === undefined || cut) return "unknown";
       if (fixed > 0) return progressed;
       if (added > 0) return "worse";
-      if (from.failures === undefined || to.failures === undefined) return "unknown";
-      // The same tests fail: a gated round can still close verify gaps.
-      return gateStep === undefined ? "stuck" : loopTrend([from, to], codeChanged);
+      // The same names fail: the counts show whether fewer cases or verify gaps remain.
+      return loopTrend([from, to], codeChanged);
     }
     return recovered ? progressed : loopTrend([from, to], codeChanged);
   };
@@ -992,8 +992,6 @@ export function loopProgress(
         : countFell
           ? `The count fell since the previous round (${pairCounts}), but no source code changed.`
           : `The count did not fall since the previous round (${pairCounts}), and no source code changed.`;
-  else if (countFell)
-    trendLine = `No failing test from the previous round now passes (${pairCounts}).`;
   else trendLine = `The count did not fall since the previous round (${pairCounts}).`;
   const span =
     rounds[0] && last && rounds.length > 1
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b4eb42684..7423eeec9 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -72,3 +72,5 @@
 {"schema":3,"ts":1798875535454,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":12,"lastConfirmed":1798875535454}
 {"schema":3,"ts":1798876553318,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":13,"lastConfirmed":1798876553318}
 {"schema":3,"ts":1798876912697,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":14,"lastConfirmed":1798876912697}
+{"schema":3,"ts":1798877032164,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":15,"lastConfirmed":1798877032164}
+{"schema":3,"ts":1798877435751,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":16,"lastConfirmed":1798877435751}
diff --git a/.bkit/version b/.bkit/version
index aa412cb76..a8b854b35 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "630d9ad446f974c6a59aeda71208438bbcd9b48c368bcb8599a7580d64f1dde7",
     ".bkit/prompts.md": "c75159cb854f96c293088e013747713c71ee2da76952b903950167e2243e8db0",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "883c5bdd7d2f522cb74a4ed2c56557739e4e6d317080c39bcc27dfffff096b41",
+    ".bkit/workflows.md": "0fd15bfb45b4e51b42a4648aff1e8b3152d8f153f86e9959605ad19c5b98880f",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 2aa9c7c32..fe19921e3 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1072,7 +1072,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
   - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
   - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
-- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
+- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. The last round is compared with the previous round that ran the same tests, by the names of the failing tests, or by the counts when those names are unchanged, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
 - **Fix-loop tier raising:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` take their tier from `bkit counters progress --loop=<loop>`.
   - The tier is `raised` when `trend` is `stuck` or `worse`, or when a failing test repeats. Otherwise it is `normal`, even after a raised round. Only an owner-granted round after the limit keeps an earlier raise.
   - Only the fixer (`bkit-build-plan-gaps-remediate`) and the diagnoser (`bkit-debug-failure-diagnose`) have a `-raised` twin. Checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups stay normal.
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index a8414e620..136dd60b0 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -557,7 +557,8 @@ const newTestsFailed = (n) => `${n} new test${n === 1 ? "" : "s"} failed`;
  * so a clean verify with no gate row (not run) is not clean once the gate ran in any round, and
  * a `sinceClean` loop never closes on a gate that did not run. The last round is compared with the
  * previous one that had the same scope and the same gate state (ran or not): by the names of the
- * failing tests where the test step or gate recorded them, else by the problem counts.
+ * failing tests where the test step or gate recorded them, else by the problem counts. The counts
+ * also judge two rounds with the same failing names.
  */
 export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean = false, gate) {
     const runs = readRuns(file);
@@ -686,10 +687,8 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
                 return progressed;
             if (added > 0)
                 return "worse";
-            if (from.failures === undefined || to.failures === undefined)
-                return "unknown";
-            // The same tests fail: a gated round can still close verify gaps.
-            return gateStep === undefined ? "stuck" : loopTrend([from, to], codeChanged);
+            // The same names fail: the counts show whether fewer cases or verify gaps remain.
+            return loopTrend([from, to], codeChanged);
         }
         return recovered ? progressed : loopTrend([from, to], codeChanged);
     };
@@ -731,8 +730,6 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
                 : countFell
                     ? `The count fell since the previous round (${pairCounts}), but no source code changed.`
                     : `The count did not fall since the previous round (${pairCounts}), and no source code changed.`;
-    else if (countFell)
-        trendLine = `No failing test from the previous round now passes (${pairCounts}).`;
     else
         trendLine = `The count did not fall since the previous round (${pairCounts}).`;
     const span = rounds[0] && last && rounds.length > 1
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 075f7fca8..b84547e3c 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1373,3 +1373,4 @@
 {"schema":3,"ts":1798845069947,"firstTs":1798616409133,"updates":2,"kind":"deferral","key":"1282-antigravity-deny-list-beyond-eight-commands","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-summary"},"references":["1282-smooth-run-settings","https://github.com/cbartens/bkit/issues/1282#issuecomment-8213612712"],"type":"issue","category":"security","severity":"MEDIUM","reason":"needs-decision","summary":"bkit check calls the Antigravity Deny list complete at six commands, so a /swarm worker under Turbo can still delete a repository, publish a package or skip git hooks","description":"Build challenge round 1 finding C1-10, now at .bkit/core/engine/checks/after/host-permissions.ts:315. An Antigravity /swarm worker runs without bkit's hooks, so only the native Deny list stops it, and the advisory names six literal prefixes. The hard-deny rules also cover commands such as `gh repo delete`, `npm publish`, `doas` and `git commit --no-verify`. The owner approved the grants on 2026-12-20 and ordered the two entries for `bkit manage end`, a command that does not exist, removed on 2027-01-01 (Q109 A). There is no owner approval for a longer list. Decision for the owner: A) keep the six, or B) list every hard-deny command that a literal prefix can state, and name the others in providers.md as not stopped for a /swarm worker.","remediation":"If the owner picks B: extend ANTIGRAVITY_DENY_GRANTS, update the test `lists missing Antigravity Deny grants only when the project installs Antigravity`, and update § Permissions / auto-approve and § Smooth managed runs of .bkit/core/.bkit/providers.md.","source":".bkit/core/engine/checks/after/host-permissions.ts:315","status":"OPEN"}
 {"schema":3,"ts":1798845069952,"firstTs":1798620783017,"updates":3,"kind":"deferral","key":"1282-codex-config-merge-strip-can-loosen-consumer-lines","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-summary"},"references":["1282-smooth-run-settings","https://github.com/cbartens/bkit/issues/1282#issuecomment-8214587428"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"needs-decision","summary":"Uninstall can remove a consumer's own restricting line that equals bkit's or sits in the `bkit` profile, and the merge replaces an unknown value on bkit's own keys","description":"Two limits of the Codex config merge and strip, both reproduced from dist/ on 2027-01-02 and left unfixed, because the owner limited further changes to codex-config.ts. Severity is an estimate, not a reviewer's rating. 1) Strip: a root `approval_policy = \"on-request\"` that the consumer wrote is removed, because it equals bkit's line, so a looser home value may apply (not checked with Codex). A `[permissions.bkit]` profile that the consumer tightened with `extends = \":read-only\"` is removed whole together with `default_permissions = \"bkit\"`, so the project selects no profile of its own. Uninstall removing equal lines is what the owner chose (Q66 B), but the stated premise that this only makes the config stricter does not hold for these lines. When a consumer's own line names the `bkit` profile, the profile stays whole, its `.git/hooks` line included. 2) Merge: `\"~/.cache/bkit\" = \"some-later-mode\"` becomes `\"write\"`, although an unknown value on a folder above counts as closed. Decision: accept both, or change the strip and the merge once more.","source":".bkit/core/engine/install/codex-config.ts","status":"OPEN"}
 {"schema":3,"ts":1798845069953,"firstTs":1798740041920,"updates":2,"kind":"deferral","key":"1282-smooth-run-settings-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-281-205007db","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-summary"},"references":["1282-smooth-run-settings","1282-smooth-run-settings-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-281-e3e09259"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a project without bkit's Codex module, `bkit check` says to remove `sandbox_mode = \"read-only\"` and run `bkit upgrade` for the `bkit` profile; the profile never arrives, and Codex is no longer read-only","description":"Closed as a duplicate: `1282-smooth-run-settings-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-281-e3e09259` holds the same finding and stays open. Its fix also needs the owner's recorded approval as a sensitive-file change. LOW build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:281: In a project without bkit's Codex module, `bkit check` says to remove `sandbox_mode = \"read-only\"` and run `bkit upgrade` for the `bkit` profile; the profile never arrives, and Codex is no longer read-only. Done when: without bkit's Codex module, a project file with only the older sandbox settings gets no advice to remove them and no promise of the `bkit` profile; with the module, today's advisory stays word for word. The failure row is closed, the changed check has the owner's recorded approval as a sensitive-file change, and `dist/` is rebuilt. The planned test `says that bkit left a project's older Codex sandbox settings alone` and the older-setting case of `flags a legacy sandbox_mode in the project Codex config` use projects without the module, so they need a takeover that adds a `bkit-*.toml` agent","source":".bkit/core/engine/checks/after/host-permissions.ts:281","status":"CLOSED"}
+{"schema":3,"ts":1798876915804,"firstTs":1798876915804,"updates":1,"kind":"deferral","key":"1013-tests-workflows-engine-challenge-low-bkit-core-engine-commands-workflow-counters-ts-937-3268cd3a","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1013-tests-workflows-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`trendLine` blames the cut list of failing tests when the latest round failed without naming a test","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:937: `trendLine` blames the cut list of failing tests when the latest round failed without naming a test. Done when: The second half of `cut` also needs `lastTests !== undefined`, so this case prints `A round recorded no count (300 → ?), so progress cannot be judged.`, with `trend` `unknown` and `recommend` null as now, and the `docs/failures.jsonl` row is closed under its key.","source":".bkit/core/engine/commands/workflow/counters.ts:937","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index 551f1ab07..9498a3579 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -812,7 +812,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 <!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
-| `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend comparing the last round's failing test names with the previous round's (problem counts where no names were recorded) over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), omitting removed strategy fields; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
+| `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend comparing the last round's failing test names with the previous round's (problem counts where no names were recorded or the names are unchanged) over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), omitting removed strategy fields; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
 | `commands/workflow/status.test.ts` | Unit | `debugMode`/`pushMode` meta (run-level over step); last verdict / failures; `repeatTests` from failing tests that repeat across distinct earlier attempts of every run (per group gate, a row without `failedTests` counting as none; a gate row from an older attempt or run than the round the fix follows gives no repeats; legacy rows carrying `strategy` fold and resume cleanly); `--require` failures (including `--require=strategy` rejected) |
 | `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a design spike FAIL answered by a later design update that scores PASS or CONCERNS, with its unsettled claims kept as a concern (a FAIL update, or a missing or empty `Unsettled` section, keeps the FAIL); a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `why` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice including settled-question rows with their evidence, `None` when empty, ship rollup of the feature's earlier design, plan, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. Build skills given/read deduplication and ship pruned-skill reports. |
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
