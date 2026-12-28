diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index ef241a5b8..c7e8bd04e 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -9117,6 +9117,181 @@ describe("bkit decisions apply --by=manager", () => {
     expect(said(ov)).toContain("workflow:build.hard-blocker-accept");
     expect(answerRows(ovFile)).toEqual([]);
   });
+
+  it("apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths", async () => {
+    const blockedCases = [
+      "Sensitive file:.env",
+      "file=.env",
+      "foo.ts,.env",
+      "{.env}",
+      "<.env>",
+      "foo/.env/bar",
+      "Sensitive file:scripts/secrets/bkit-secrets.mjs",
+      "Sensitive file:.claude/bkit-cloud.md",
+    ];
+    for (const target of blockedCases) {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        sensitiveItem(target),
+      );
+      const applied = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${OWNER_EVIDENCE}`,
+      );
+      expect(applied.code, `apply ${target}: ${said(applied)}`).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(file), `apply ${target}`).toEqual([]);
+
+      const status = seedStatus(logs);
+      const recorded = await run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          "--chose=A) Approve",
+          "--step=2",
+          `--question=Q1 — ${target}`,
+          "--reason=carries out owner decision",
+          `--words=${OWNER_WORDS}`,
+          `--evidence=${OWNER_EVIDENCE}`,
+        ],
+        root,
+      );
+      expect(recorded.code, `record ${target}: ${recorded.err}`).toBe(EXIT_OWNER_ONLY);
+      expect(fs.readFileSync(status, "utf-8"), `record ${target}`).not.toContain(
+        '"decision-answer"',
+      );
+    }
+
+    for (const safe of ["process.env", "import.meta.env"]) {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        sensitiveItem(safe),
+      );
+      const applied = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${OWNER_EVIDENCE}`,
+      );
+      expect(applied.code, `safe apply ${safe}: ${said(applied)}`).toBe(0);
+
+      const status = seedStatus(logs);
+      const recorded = await run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          "--chose=A) Approve",
+          "--step=2",
+          `--question=Q1 — Sensitive file: ${safe}`,
+          "--reason=carries out owner decision",
+          `--words=${OWNER_WORDS}`,
+          `--evidence=${OWNER_EVIDENCE}`,
+        ],
+        root,
+      );
+      expect(recorded.code, `safe record ${safe}: ${recorded.err}`).toBe(0);
+    }
+  });
+
+  it("apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths", async () => {
+    const blockedCases = [
+      ".github//workflows/bkit-ci.yml",
+      ".github/./workflows/bkit-ci.yml",
+      "scripts//secrets/bkit-secrets.mjs",
+      "scripts/./secrets/bkit-secrets.mjs",
+      ".claude//bkit-cloud.md",
+      ".claude/./bkit-cloud.md",
+      "target:.github/workflows/bkit-ci.yml",
+      "file=.env.local",
+      "{.envrc}",
+      "<.env>",
+      ".env~",
+      ".env/",
+      "path=scripts/secrets/bkit-secrets.mjs",
+      "{.codex/bkit-cloud.md}",
+    ];
+    for (const target of blockedCases) {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        sensitiveItem(target),
+      );
+      const applied = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${OWNER_EVIDENCE}`,
+      );
+      expect(applied.code, `apply ${target}: ${said(applied)}`).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(file), `apply ${target}`).toEqual([]);
+
+      const status = seedStatus(logs);
+      const recorded = await run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          "--chose=A) Approve",
+          "--step=2",
+          `--question=Q1 — ${target}`,
+          "--reason=carries out owner decision",
+          `--words=${OWNER_WORDS}`,
+          `--evidence=${OWNER_EVIDENCE}`,
+        ],
+        root,
+      );
+      expect(recorded.code, `record ${target}: ${recorded.err}`).toBe(EXIT_OWNER_ONLY);
+      expect(fs.readFileSync(status, "utf-8"), `record ${target}`).not.toContain(
+        '"decision-answer"',
+      );
+    }
+
+    for (const safe of ["process.env", "import.meta.env"]) {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        sensitiveItem(safe),
+      );
+      const applied = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${OWNER_EVIDENCE}`,
+      );
+      expect(applied.code, `safe apply ${safe}: ${said(applied)}`).toBe(0);
+    }
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -9950,4 +10125,85 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
     expect(byKey.code, byKey.err).toBe(0);
     expect(byKey.json).toMatchObject({ recorded: 1 });
   });
+
+  it("decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const status = seedStatus(logs);
+    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=debug",
+      "--by=manager",
+      "--step=2",
+      "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+      "--reason=carries out owner decision",
+      "--words=Q226 B.1",
+      `--evidence=${evidence}`,
+    ];
+
+    const stopChoice = await run([...base, "--chose=B) Stop"], root);
+    expect(stopChoice.code, stopChoice.err).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');
+
+    const acceptChoice = await run([...base, "--chose=Accept"], root);
+    expect(acceptChoice.code, acceptChoice.err).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');
+
+    const ciChoice = await run([...base, "--chose=A) Approve .github/workflows/bkit-ci.yml"], root);
+    expect(ciChoice.code, ciChoice.err).toBe(EXIT_OWNER_ONLY);
+    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');
+
+    const envChoice = await run([...base, "--chose=A) Approve .env.local"], root);
+    expect(envChoice.code, envChoice.err).toBe(EXIT_OWNER_ONLY);
+    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');
+
+    const ok = await run([...base, "--chose=A) Approve"], root);
+    expect(ok.code, ok.err).toBe(0);
+    expect(ok.json).toMatchObject({ recorded: 1 });
+  });
+
+  it("decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const status = seedStatus(logs);
+    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=debug",
+      "--by=manager",
+      "--step=2",
+      "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+      "--reason=carries out owner decision",
+      "--words=Q226 B.1",
+      `--evidence=${evidence}`,
+    ];
+
+    for (const badChoice of ["Accept", "A) Accept", "B) Stop"]) {
+      const r = await run([...base, `--chose=${badChoice}`], root);
+      expect(r.code, `${badChoice}: ${r.err}`).toBe(2);
+      expect(fs.readFileSync(status, "utf-8"), badChoice).not.toContain('"decision-answer"');
+    }
+
+    for (const ownerOnlyChoice of [
+      "A) Approve .github/workflows/bkit-ci.yml",
+      "A) Approve .envrc",
+      "A) Approve scripts/secrets/bkit-secrets.mjs",
+      "A) Approve .claude/bkit-cloud.md",
+    ]) {
+      const r = await run([...base, `--chose=${ownerOnlyChoice}`], root);
+      expect(r.code, `${ownerOnlyChoice}: ${r.err}`).toBe(EXIT_OWNER_ONLY);
+      expect(fs.readFileSync(status, "utf-8"), ownerOnlyChoice).not.toContain('"decision-answer"');
+    }
+
+    for (const validChoice of ["Approve", "A) Approve"]) {
+      const r = await run([...base, `--chose=${validChoice}`], root);
+      expect(r.code, `${validChoice}: ${r.err}`).toBe(0);
+      expect(r.json).toMatchObject({ recorded: 1 });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 2089e0197..79e36cec5 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -63,6 +63,7 @@ import {
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { type FixLoop, LOOPS, loopGateStep } from "./loop-defs.js";
 import {
+  bareName,
   checkProblem,
   checkoutOf,
   decisionFileHeader,
@@ -1483,6 +1484,7 @@ export const decisionsCommand: CommandSpec = {
           const stepInfo = stepFlags(f.step, f.goal);
           if (
             OWNER_ONLY_PROTECTED_PATH.test(question) ||
+            OWNER_ONLY_PROTECTED_PATH.test(chose) ||
             OWNER_ONLY_PROTECTED_PATH.test(reason) ||
             (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))
           ) {
@@ -1492,6 +1494,11 @@ export const decisionsCommand: CommandSpec = {
             );
             return EXIT_OWNER_ONLY;
           }
+          if (bareName(chose.trim()) !== "Approve")
+            throw new CommandError(
+              EXIT.USAGE,
+              `--by=manager on decisions record requires an Approve choice, not ${chose}`,
+            );
           if (!fs.existsSync(status))
             throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
           const runtime = classifyAt(ctx.cwd);
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 0abd1e6ad..29c67e5ae 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -97,7 +97,7 @@ const lineOf = (text: string, key: string): string | null =>
 /** `A`, `B`, … for option index `i`. */
 export const letterAt = (i: number): string => String.fromCharCode(65 + i);
 /** An option entry's leading letter (`A) `) dropped, so a parsed name stays bare. */
-const bareName = (s: string): string => s.replace(/^[A-Z]\)[ \t]*/, "");
+export const bareName = (s: string): string => s.replace(/^[A-Z]\)[ \t]*/, "");
 /** A reply opening on an option letter: `B`, `B)`, `B — …`, `B) {option} …`, `B {option} …`. */
 const LETTER_REPLY = /^([A-Za-z])(?:\)|(?=[ \t—:,.-]|$))[ \t]*(?:[—:,.-][ \t]*)?/;
 
@@ -1236,7 +1236,7 @@ export interface WhoMayAnswer {
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 export const OWNER_ONLY_PROTECTED_PATH =
-  /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])|(?:^|[\s`'"([*_/\\])scripts[/\\]secrets(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.(?:claude|cursor|codex)[/\\]bkit-cloud\.md(?=$|[\s`'")\]:,;!?.*_—–])/i;
+  /\.github[/\\]+(?:\.[/\\]+)*workflows(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER =
   /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable:(?:\*\*)?\s*false\b|\bClass:(?:\*\*)?\s*architectural\b/i;
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 288640df6..93b7b55a2 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3141,6 +3141,67 @@ describe("buildSummary", () => {
     expect(section).toContain("(manager, managed-run, LOCAL)");
   });
 
+  it("buildSummary displays the latest amended words and evidence for debug.sensitive-file rows", () => {
+    const staleEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-1111111111";
+    const latestEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
+    const s = buildSummary(
+      input({
+        workflow: "debug",
+        rows: [
+          { type: "workflow-started", workflow: "debug", at: "2026-12-28T00:00:00Z" },
+          {
+            type: "decision-answer",
+            workflow: "debug",
+            at: "2026-12-28T00:01:00Z",
+            point: "debug.sensitive-file",
+            question: "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+            chose: "A) Approve",
+            reason: "initial owner decision",
+            by: "manager",
+            why: "managed-run",
+            runtime: "LOCAL",
+            step: 2,
+            words: "stale owner words",
+            evidence: staleEvidence,
+          },
+          {
+            type: "decision-answer",
+            workflow: "debug",
+            at: "2026-12-28T00:02:00Z",
+            point: "debug.sensitive-file",
+            question: "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+            chose: "A) Approve",
+            reason: "amended owner decision",
+            by: "manager",
+            why: "managed-run",
+            runtime: "LOCAL",
+            step: 2,
+            words: "Q226 B.1 amended",
+            evidence: latestEvidence,
+          },
+          {
+            type: "step-done",
+            workflow: "debug",
+            step: "debug-run-tests",
+            verdict: "PASS",
+            failures: 0,
+            attempt: 1,
+          },
+        ],
+      }),
+    );
+    expect(s.verdict).toBe("CONCERNS");
+    expect(s.reasons.join("\n")).toContain(latestEvidence);
+    expect(s.reasons.join("\n")).not.toContain(staleEvidence);
+    const section = sectionOf(s.markdown);
+    expect(section).toContain("Q226 B.1 amended");
+    expect(section).toContain("amended owner decision");
+    expect(section).toContain(latestEvidence);
+    expect(section).not.toContain("stale owner words");
+    expect(section).not.toContain("initial owner decision");
+    expect(section).not.toContain(staleEvidence);
+  });
+
   it("buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence", () => {
     const decText = [
       "Question: VERIFY_GAPS",
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index ba68e5948..84c3f1853 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -402,7 +402,7 @@ function exceptionEntries(lines: string[], fieldLines: number[]): string[] {
   return out;
 }
 
-/** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and deduplicating others. */
+/** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and `debug.sensitive-file` key and deduplicating others. */
 function choiceRowsOf(rows: Row[]): Row[] {
   const byKey = new Map<string, number>();
   const out: Row[] = [];
@@ -415,7 +415,7 @@ function choiceRowsOf(rows: Row[]): Row[] {
       : JSON.stringify([r.workflow, r.point, r.artifact ?? r.file, r.q, r.question, r.chose]);
     const prev = byKey.get(key);
     if (prev !== undefined) {
-      if (isFileBacked) out[prev] = r;
+      if (isFileBacked || r.point === "debug.sensitive-file") out[prev] = r;
       continue;
     }
     byKey.set(key, out.length);
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 691dd2409..966dcc97e 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -37,7 +37,7 @@ import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../li
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
+import { bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -1173,12 +1173,15 @@ export const decisionsCommand = {
                         : relArtifactAt(targetTop, lineFlag("artifact", f.artifact));
                     const stepInfo = stepFlags(f.step, f.goal);
                     if (OWNER_ONLY_PROTECTED_PATH.test(question) ||
+                        OWNER_ONLY_PROTECTED_PATH.test(chose) ||
                         OWNER_ONLY_PROTECTED_PATH.test(reason) ||
                         (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))) {
                         ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
                         ctx.log("only the owner may approve a CI workflow, environment or secrets file (workflow:debug.sensitive-file)");
                         return EXIT_OWNER_ONLY;
                     }
+                    if (bareName(chose.trim()) !== "Approve")
+                        throw new CommandError(EXIT.USAGE, `--by=manager on decisions record requires an Approve choice, not ${chose}`);
                     if (!fs.existsSync(status))
                         throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
                     const runtime = classifyAt(ctx.cwd);
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 7dde937e5..3739a7983 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -43,7 +43,7 @@ const lineOf = (text, key) => new RegExp(`^${key}:[ \\t]*(.+?)[ \\t]*$`, "m").ex
 /** `A`, `B`, … for option index `i`. */
 export const letterAt = (i) => String.fromCharCode(65 + i);
 /** An option entry's leading letter (`A) `) dropped, so a parsed name stays bare. */
-const bareName = (s) => s.replace(/^[A-Z]\)[ \t]*/, "");
+export const bareName = (s) => s.replace(/^[A-Z]\)[ \t]*/, "");
 /** A reply opening on an option letter: `B`, `B)`, `B — …`, `B) {option} …`, `B {option} …`. */
 const LETTER_REPLY = /^([A-Za-z])(?:\)|(?=[ \t—:,.-]|$))[ \t]*(?:[—:,.-][ \t]*)?/;
 /**
@@ -1058,7 +1058,7 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-export const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])|(?:^|[\s`'"([*_/\\])scripts[/\\]secrets(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.(?:claude|cursor|codex)[/\\]bkit-cloud\.md(?=$|[\s`'")\]:,;!?.*_—–])/i;
+export const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]+(?:\.[/\\]+)*workflows(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable:(?:\*\*)?\s*false\b|\bClass:(?:\*\*)?\s*architectural\b/i;
 /**
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 5352d95b2..d080a8b5f 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -273,7 +273,7 @@ function exceptionEntries(lines, fieldLines) {
     }
     return out;
 }
-/** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and deduplicating others. */
+/** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and `debug.sensitive-file` key and deduplicating others. */
 function choiceRowsOf(rows) {
     const byKey = new Map();
     const out = [];
@@ -288,7 +288,7 @@ function choiceRowsOf(rows) {
             : JSON.stringify([r.workflow, r.point, r.artifact ?? r.file, r.q, r.question, r.chose]);
         const prev = byKey.get(key);
         if (prev !== undefined) {
-            if (isFileBacked)
+            if (isFileBacked || r.point === "debug.sensitive-file")
                 out[prev] = r;
             continue;
         }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index acc40c9eb..70ed48d9c 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -372,7 +372,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|60| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_decisions -->|55| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_decisions -->|56| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
