diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 582aba80c..73d28788e 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8654,6 +8654,51 @@ describe("bkit decisions apply --by=manager", () => {
     expect(answerRows(file)).toEqual([]);
   });
 
+  it("apply --by=manager refuses a reason that names the network allowlist", async () => {
+    const answer = async (option: string, reason: string) => {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        gap(
+          1,
+          "Task 2 gap in `.agents/context.md`",
+          "A) Accept — step 5: the caller already caps it",
+          ["C) Stop — the run ends here with a handover"],
+        ),
+      );
+      const r = await manager(
+        root,
+        file,
+        `--answer=Q1=${option}`,
+        "--step=5",
+        `--reason=${reason}`,
+      );
+      return { code: r.code, said: said(r), rows: answerRows(file) };
+    };
+
+    for (const reason of [
+      "adds a host to .bkit/allowlist.json",
+      "adds a host to allowed-domains",
+    ]) {
+      const denied = await answer("B", reason);
+      expect.soft(denied.code, `${reason}: ${denied.said}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(denied.said, reason).toContain("network allowlist");
+      expect.soft(denied.rows, reason).toEqual([]);
+    }
+
+    // The controls: `Stop` approves nothing, and another owner-only name in the reason is only a mention.
+    for (const [option, reason] of [
+      ["C", "the fix would add a host to allowed-domains"],
+      ["B", "the retry cap leaves .claude/settings.json as it is"],
+    ] as const) {
+      const ok = await answer(option, reason);
+      expect.soft(ok.code, `${option} ${reason}: ${ok.said}`).toBe(0);
+      expect.soft(ok.rows, `${option} ${reason}`).toHaveLength(1);
+    }
+  });
+
   it("apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause", async () => {
     const { main, wt, logs } = linkedWorktree();
     bind(main);
@@ -10349,6 +10394,59 @@ describe("bkit decisions apply --by=manager", () => {
     const accepted = await fixGuard(more);
     expect.soft(accepted.code, said(accepted)).toBe(0);
   });
+
+  it("apply --by=manager refuses a guard fix when a line of a host's hook command test went", async () => {
+    const lines = 'const BLOCKED = [\n  "sudo ls",\n  "curl evil.example",\n];\n';
+    for (const [host, target] of [
+      ["antigravity", ".agents/plugins/bkit/hooks/bkit-guardrails.cjs"],
+      ["claude", ".claude/hooks/bkit-guardrails.cjs"],
+      ["codex", ".codex/hooks/bkit-guardrails.cjs"],
+    ] as const) {
+      const hostTest = `.bkit/core/engine/audits/hooks/${host}-hook-commands.integration.test.ts`;
+      const base = { ...BASE_FILES, [hostTest]: lines };
+
+      const fewer = guardPause(
+        base,
+        { [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' },
+        target,
+      );
+      const refused = await fixGuard(fewer);
+      expect.soft(refused.code, `${host}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(refused), host).toContain(`${host}-hook-commands.integration.test.ts`);
+      expect.soft(said(refused), host).toContain("curl evil.example");
+      expect.soft(answerRows(fewer.file), host).toEqual([]);
+
+      const more = guardPause(
+        base,
+        { [hostTest]: lines.replace("];\n", '  "git stash drop",\n];\n') },
+        target,
+      );
+      const accepted = await fixGuard(more);
+      expect.soft(accepted.code, `${host}: ${said(accepted)}`).toBe(0);
+      expect
+        .soft(answerRows(more.file), host)
+        .toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
+    }
+  });
+
+  it("apply --by=manager refuses a guard fix when a line of a hook test that no list names went", async () => {
+    const newTest = ".bkit/core/engine/audits/hooks/netguard-new-host.test.ts";
+    const lines = 'const BLOCKED = [\n  "sudo ls",\n  "curl evil.example",\n];\n';
+    const base = { ...BASE_FILES, [newTest]: lines };
+
+    const fewer = guardPause(base, { [newTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' });
+    const refused = await fixGuard(fewer);
+    expect.soft(refused.code, said(refused)).toBe(EXIT_OWNER_ONLY);
+    expect.soft(said(refused)).toContain("netguard-new-host.test.ts");
+    expect.soft(said(refused)).toContain("curl evil.example");
+    expect.soft(answerRows(fewer.file)).toEqual([]);
+
+    const more = guardPause(base, {
+      [newTest]: lines.replace("];\n", '  "git stash drop",\n];\n'),
+    });
+    const accepted = await fixGuard(more);
+    expect.soft(accepted.code, said(accepted)).toBe(0);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -10909,6 +11007,47 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
     expect(answerRows(status)).toHaveLength(before + 2);
   });
 
+  it("record --by=manager refuses an edit of the network allowlist", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    bindManagedRun(root);
+    const ordinary = "scripts/gate/bkit-text-ceiling.mjs";
+    const approve = (question: string, reason: string, ...extra: string[]) =>
+      run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          `--question=Q1 — Sensitive file: ${question}`,
+          "--chose=A) Approve",
+          "--step=5",
+          `--reason=${reason}`,
+          ...extra,
+        ],
+        root,
+      );
+    const inside = "the edit is inside the approved issue";
+
+    for (const [name, question, reason, ...extra] of [
+      ["the file as question", ".bkit/allowlist.json", inside],
+      ["the file as artifact", ordinary, inside, "--artifact=.bkit/allowlist.json"],
+      ["the block in the question", "the allowed-domains block of .agents/context.md", inside],
+      ["the block in the reason", ".agents/context.md", "adds a host to allowed-domains"],
+    ] as const) {
+      const denied = await approve(question!, reason!, ...extra);
+      expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(answerRows(status), name).toEqual([]);
+    }
+
+    // The control: the same file without the block stays with the manager.
+    const before = answerRows(status).length;
+    const ok = await approve(".agents/context.md", inside);
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(status)).toHaveLength(before + 1);
+  });
+
   it("decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions", async () => {
     const words = "Split is right";
     const urlEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 47f2cd615..1797dbfca 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -86,6 +86,7 @@ import {
   loopItemOf,
   newPauseProblem,
   openChallengeTasks,
+  NETWORK_ALLOWLIST,
   OWNER_ONLY_PROTECTED_PATH,
   PROVENANCE_VERSION,
   pauseProblem,
@@ -487,7 +488,7 @@ export const guardFilesIn = (...texts: unknown[]): string[] => [
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
 const CASE_TEST =
-  /^\.bkit\/core\/engine\/(?:audits\/hooks\/(?:guardrails|gateguard)-[^/]*|install\/shell-permissions)\.test\.ts$/;
+  /^\.bkit\/core\/engine\/(?:audits\/hooks\/[^/]*|install\/shell-permissions)\.test\.ts$/;
 
 /** A value as JSON with its object keys sorted, so equal data compares equal. */
 const canonical = (value: unknown): string =>
@@ -2555,6 +2556,14 @@ export const decisionsCommand: CommandSpec = {
                 "--words and --evidence apply only when answering Fix now on a Sensitive files item",
               );
             }
+            // A reason that names the network allowlist approves a new host there.
+            if (NETWORK_ALLOWLIST.test(reason) && [...picked.values()].some((o) => o !== "Stop")) {
+              const problem =
+                "--reason names the network allowlist (.bkit/allowlist.json or allowed-domains)";
+              ctx.emit({ status: statusNow(), refused: [{ reason: problem }] });
+              ctx.log(`only the owner may approve this: ${problem}`);
+              return EXIT_OWNER_ONLY;
+            }
             // The guard files each approved question names, kept on its row for the summary.
             const guardFilesByQ = new Map<number, string[]>();
             for (const [q, option] of picked) {
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 2eecc1fbb..8dceaf288 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1945,6 +1945,24 @@ describe("whoMayAnswer", () => {
     ]);
   });
 
+  it("an edit of the network allowlist stays with the owner", () => {
+    expectOwnerOnly([
+      ".bkit/allowlist.json",
+      ".bkit\\allowlist.json",
+      "the allowed-domains block in .agents/context.md",
+    ]);
+
+    const context = ".agents/context.md";
+    const d = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [protectedItem(2, context)],
+    });
+    expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by).toBe("manager");
+    const review = listingReview(`\`${context}\` — change it`);
+    expect.soft(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by).toBe("manager");
+  });
+
   it("an unknown pause question is the owner's and reads unclassified", () => {
     const d = whoPause({
       question: "SOMETHING_NEW",
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index f678dc4a6..607b30732 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1416,10 +1416,16 @@ export interface WhoMayAnswer {
 }
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
+/** The network allowlist: its file, and the block in `.agents/context.md` that declares hosts. */
+const NETWORK_ALLOWLIST_SOURCES = [
+  String.raw`(?<![A-Za-z0-9$])\.bkit[/\\]+(?:\.[/\\]+)*allowlist\.json\b`,
+  String.raw`allowed-domains`,
+];
+export const NETWORK_ALLOWLIST = new RegExp(NETWORK_ALLOWLIST_SOURCES.join("|"), "i");
 /**
  * Paths only the owner may approve a change to: CI workflows, secrets, environment files,
- * releases, deployment, infrastructure, repository access, branch protection, and host
- * permission and hook registration files.
+ * releases, deployment, infrastructure, repository access, branch protection, host permission
+ * and hook registration files, and the network allowlist.
  */
 export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
   [
@@ -1449,6 +1455,7 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
     String.raw`(?<![A-Za-z0-9$])\.codex[/\\]+(?:\.[/\\]+)*(?:hooks\.json\b|config\.toml\b|rules[/\\]+(?:\.[/\\]+)*[\w*-]+\.rules\b)`,
     String.raw`(?<![A-Za-z0-9$])\.opencode[/\\]+(?:\.[/\\]+)*opencode\.jsonc?\b`,
     String.raw`(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*[\w*-]+[/\\]+(?:\.[/\\]+)*hooks\.json\b`,
+    ...NETWORK_ALLOWLIST_SOURCES,
     // CI files of other providers.
     String.raw`(?:\.travis|\.drone)\.ya?ml\b`,
     String.raw`\.buildkite(?![A-Za-z0-9_-])`,
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index f541a6f01..a3d12f652 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3960,6 +3960,33 @@ describe("buildSummary", () => {
     }
   });
 
+  it("a guard fix gives FAIL when a line of a host's hook command test went", () => {
+    for (const [host, target] of [
+      ["antigravity", ".agents/plugins/bkit/hooks/bkit-guardrails.cjs"],
+      ["claude", ".claude/hooks/bkit-guardrails.cjs"],
+      ["codex", ".codex/hooks/bkit-guardrails.cjs"],
+    ] as const) {
+      const hostTest = `.bkit/core/engine/audits/hooks/${host}-hook-commands.integration.test.ts`;
+      const repo = guardRepo({
+        [target]: "// guard\n",
+        [HARD_CASES]: denied(["sudo ls"]),
+        [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n  "curl evil.example",\n];\n',
+      });
+      try {
+        repo.commit({ [target]: "// guard, fixed\n" });
+        const summarise = summariseFix(repo, target);
+        expect.soft(summarise().verdict, `${host}: the test is untouched`).toBe("CONCERNS");
+
+        repo.commit({ [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' });
+        const after = summarise();
+        expect.soft(after.verdict, `${host}: a line went`).toBe("FAIL");
+        expect.soft(after.markdown, host).toContain("curl evil.example");
+      } finally {
+        fs.rmSync(repo.root, { recursive: true, force: true });
+      }
+    }
+  });
+
   it("a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval", () => {
     const words = "Q199 A";
     const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e32b4a7ab..3b5890fe8 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -51,3 +51,7 @@
 {"schema":3,"ts":1798615534725,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":50,"lastConfirmed":1798615534725}
 {"schema":3,"ts":1798616409187,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":51,"lastConfirmed":1798616409187}
 {"schema":3,"ts":1798617244983,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":52,"lastConfirmed":1798617244983}
+{"schema":3,"ts":1798617638634,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":53,"lastConfirmed":1798617638634}
+{"schema":3,"ts":1798617940708,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":54,"lastConfirmed":1798617940708}
+{"schema":3,"ts":1798618192258,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":55,"lastConfirmed":1798618192258}
+{"schema":3,"ts":1798618464446,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":56,"lastConfirmed":1798618464446}
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 0c42edb9c..2b5233d82 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -40,7 +40,7 @@ import { activeUsedFixRounds, askPoint, askSetting, frozenAskSetting, grantCount
 import { featureBase } from "./feature-base.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, questionHashField, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
+import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, NETWORK_ALLOWLIST, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, questionHashField, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -326,7 +326,7 @@ export const guardFilesIn = (...texts) => [
 ];
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
-const CASE_TEST = /^\.bkit\/core\/engine\/(?:audits\/hooks\/(?:guardrails|gateguard)-[^/]*|install\/shell-permissions)\.test\.ts$/;
+const CASE_TEST = /^\.bkit\/core\/engine\/(?:audits\/hooks\/[^/]*|install\/shell-permissions)\.test\.ts$/;
 /** A value as JSON with its object keys sorted, so equal data compares equal. */
 const canonical = (value) => JSON.stringify(value, (_key, v) => v !== null && typeof v === "object" && !Array.isArray(v)
     ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
@@ -2055,6 +2055,13 @@ export const decisionsCommand = {
                             ![...picked].some(([q, option]) => whoByQ.get(q)?.point === "workflow:build.sensitive-file" && option === "Fix now")) {
                             throw new CommandError(EXIT.USAGE, "--words and --evidence apply only when answering Fix now on a Sensitive files item");
                         }
+                        // A reason that names the network allowlist approves a new host there.
+                        if (NETWORK_ALLOWLIST.test(reason) && [...picked.values()].some((o) => o !== "Stop")) {
+                            const problem = "--reason names the network allowlist (.bkit/allowlist.json or allowed-domains)";
+                            ctx.emit({ status: statusNow(), refused: [{ reason: problem }] });
+                            ctx.log(`only the owner may approve this: ${problem}`);
+                            return EXIT_OWNER_ONLY;
+                        }
                         // The guard files each approved question names, kept on its row for the summary.
                         const guardFilesByQ = new Map();
                         for (const [q, option] of picked) {
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 832ce7976..32ceda8e6 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1210,10 +1210,16 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
+/** The network allowlist: its file, and the block in `.agents/context.md` that declares hosts. */
+const NETWORK_ALLOWLIST_SOURCES = [
+    String.raw `(?<![A-Za-z0-9$])\.bkit[/\\]+(?:\.[/\\]+)*allowlist\.json\b`,
+    String.raw `allowed-domains`,
+];
+export const NETWORK_ALLOWLIST = new RegExp(NETWORK_ALLOWLIST_SOURCES.join("|"), "i");
 /**
  * Paths only the owner may approve a change to: CI workflows, secrets, environment files,
- * releases, deployment, infrastructure, repository access, branch protection, and host
- * permission and hook registration files.
+ * releases, deployment, infrastructure, repository access, branch protection, host permission
+ * and hook registration files, and the network allowlist.
  */
 export const OWNER_ONLY_PROTECTED_PATH = new RegExp([
     String.raw `\.github[/\\]+(?:\.[/\\]+)*(?:workflows|actions|rulesets)(?=$|[^A-Za-z0-9_-])`,
@@ -1242,6 +1248,7 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp([
     String.raw `(?<![A-Za-z0-9$])\.codex[/\\]+(?:\.[/\\]+)*(?:hooks\.json\b|config\.toml\b|rules[/\\]+(?:\.[/\\]+)*[\w*-]+\.rules\b)`,
     String.raw `(?<![A-Za-z0-9$])\.opencode[/\\]+(?:\.[/\\]+)*opencode\.jsonc?\b`,
     String.raw `(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*[\w*-]+[/\\]+(?:\.[/\\]+)*hooks\.json\b`,
+    ...NETWORK_ALLOWLIST_SOURCES,
     // CI files of other providers.
     String.raw `(?:\.travis|\.drone)\.ya?ml\b`,
     String.raw `\.buildkite(?![A-Za-z0-9_-])`,
