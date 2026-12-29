diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 74365c161..2c0612783 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -463,6 +463,10 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 - `decision-answer.why` holds a fixed set (`ask:false|headless|settled|rerun|managed-run`) and says how. A re-run row says `by: manager` in a bound managed run, else `by: owner`.
 - `decision-answer.verified` (optional `true`) and `decision-answer.proofRef` (optional `proofId` string) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`), skipped by `bkit decisions pending`.
 - Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
+- Every `decision-answer` row for `Q1` of a plan review holds `questionHash`, the SHA-256 hex of the question shown:
+  - The hashed text runs from the `**Q1` heading to just before the first option, `Recommended:` or `Default if unanswered:` line that starts at column 0. Line endings become `\n`, trailing spaces are cut from each line, and blank lines are cut from the end.
+  - An `Accept` row counts only when its `questionHash` matches the question file's. An `Accept` row without one counts only when the question has no `Sensitive-file changes:` label. A `Stop` or another rejection counts whatever its hash.
+  - Option lines are outside the hash, so it does not cover a reworded option effect.
 - When the manager approves a protected-file edit carrying out an earlier owner decision (`bkit decisions apply --by=manager --words=... --evidence=...`), the `decision-answer` row records `words` (the owner's exact words) and `evidence` (the decision link or key).
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 34b4d9ab0..b9db0362c 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -6,7 +6,7 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
 
-import type { StatusRow } from "../../ledgers/status";
+import { actionHash, type StatusRow } from "../../ledgers/status";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import {
@@ -32,6 +32,18 @@ import { ownerStops, ownerWaitSpans } from "./time-split";
 
 vi.mock("node:fs", { spy: true });
 
+/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line. */
+function planReviewHash(decision: string): string {
+  const lines = decision.split(/\r?\n/);
+  const from = lines.findIndex((l) => l.startsWith("**Q1"));
+  const end = lines.findIndex(
+    (l, i) => i > from && /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/.test(l),
+  );
+  const shown = lines.slice(from, end < 0 ? undefined : end).map((l) => l.trimEnd());
+  while (shown.at(-1) === "") shown.pop();
+  return actionHash(shown.join("\n"));
+}
+
 const dirs: string[] = [];
 const runtimeBefore = process.env.BKIT_RUNTIME;
 afterEach(() => {
@@ -11479,6 +11491,7 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
         q: 1,
         answer: "Accept (assumed) — ready",
         by: "worker",
+        questionHash: planReviewHash(fs.readFileSync(workerForged, "utf-8")),
         assumed: true,
       }) + "\n",
     );
@@ -11499,6 +11512,7 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
         q: 1,
         answer: "Accept — ready",
         by: "manager",
+        questionHash: planReviewHash(fs.readFileSync(managerForged, "utf-8")),
         assumed: false,
       }) + "\n",
     );
@@ -11839,6 +11853,7 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
         q: 1,
         answer: "Accept (assumed) — ready",
         by: "worker",
+        questionHash: planReviewHash(fs.readFileSync(forgedPause, "utf-8")),
         assumed: true,
       }) + "\n",
     );
@@ -11977,6 +11992,7 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
           q: 1,
           answer: "Accept — approve and build",
           by: "owner",
+          questionHash: planReviewHash(fs.readFileSync(pause, "utf-8")),
           assumed: false,
         })}\n`,
       );
@@ -12066,3 +12082,234 @@ describe("sensitive-file list in decisions check and apply", () => {
     expect(checked.json.problem).toEqual(expect.stringContaining("omits"));
   });
 });
+
+describe("the questionHash of a plan review answer", () => {
+  const planRel = "docs/plans/202610/7-x-plan.md";
+  const ciChange = "`.github/workflows/ci.yml` — add cache step";
+  const releaseChange = "`.github/workflows/release.yml` — bump node";
+
+  const writePlan = (root: string, entry: string) =>
+    fs.writeFileSync(
+      path.join(root, planRel),
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        `**Sensitive-file changes:** ${entry}`,
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+
+  const review = (change: string | null) =>
+    [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** Is the plan ready?",
+      ...(change === null ? [] : ["", `Sensitive-file changes: ${change}`, ""]),
+      "A) Accept — build",
+      "B) Stop — stop",
+      change === null
+        ? "Recommended: A) Accept — step 5: the plan is ready"
+        : "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+
+  function setup(entry: string) {
+    const { root, logs } = checkout();
+    fs.writeFileSync(
+      path.join(root, "package.json"),
+      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }),
+    );
+    writePlan(root, entry);
+    seedStatus(logs);
+    return { root, logs, pause: path.join(logs, "build-decision-1-1.md") };
+  }
+  const count = async (root: string, pause: string) => {
+    const r = await run(["decisions", "counts", `--decision=${pause}`], root);
+    expect(r.code, r.err).toBe(0);
+  };
+  const ownerAccept = async (root: string, pause: string) => {
+    const r = await run(
+      ["decisions", "apply", "--by=owner", `--file=${pause}`, "--answer=Q1=A"],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+  };
+  const answersOf = async (root: string, pause: string) => {
+    const r = await run(["decisions", "answers", `--file=${pause}`], root);
+    expect(r.code, r.err).toBe(0);
+    return r.json;
+  };
+  const answerRowOf = (pause: string) =>
+    statusRows(pause)
+      .filter((r) => r.type === "decision-answer")
+      .at(-1);
+  /** Accepts `shown`, then writes the plan and the question with `change` and checks again. */
+  async function acceptThenRewrite(shown: string | null, change: string) {
+    const { root, pause } = setup(shown ?? "None.");
+    fs.writeFileSync(pause, review(shown));
+    await count(root, pause);
+    await ownerAccept(root, pause);
+    writePlan(root, change);
+    fs.writeFileSync(pause, review(change));
+    await count(root, pause);
+    const checked = await run(["decisions", "check", `--file=${pause}`], root);
+    expect(checked.code, checked.err).toBe(0);
+    return { root, pause };
+  }
+
+  it("an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question", async () => {
+    const { root, pause } = await acceptThenRewrite(null, ciChange);
+    const answers = await answersOf(root, pause);
+    expect(answers.approvedSensitive).toBeNull();
+    expect(answers.status).toBe("OPEN");
+    expect(answers.items[0].answer).toBeNull();
+    const worker = await run(
+      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`],
+      root,
+    );
+    expect(worker.code).toBe(EXIT_HARD_BLOCKERS);
+    expect(worker.json.hardBlockers).toEqual([1]);
+  });
+
+  it("an owner Accept does not approve a PLAN_REVIEW list written after it", async () => {
+    for (const shown of [ciChange, null]) {
+      const { root, pause } = await acceptThenRewrite(shown, releaseChange);
+      const answers = await answersOf(root, pause);
+      expect.soft(answers.approvedSensitive, String(shown)).toBeNull();
+      expect.soft(answers.items[0].answer, String(shown)).toBeNull();
+    }
+  });
+
+  it("decisions apply stores the questionHash of a plan review for owner, manager and worker answers", async () => {
+    const owner = setup(ciChange);
+    fs.writeFileSync(owner.pause, review(ciChange));
+    await count(owner.root, owner.pause);
+    await ownerAccept(owner.root, owner.pause);
+    expect(answerRowOf(owner.pause)).toMatchObject({
+      by: "owner",
+      questionHash: planReviewHash(review(ciChange)),
+    });
+
+    const manager = setup("None.");
+    bindManagedRun(manager.root);
+    fs.writeFileSync(manager.pause, review(null));
+    await count(manager.root, manager.pause);
+    const managed = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${manager.pause}`,
+        "--answer=Q1=A",
+        "--step=5",
+        "--reason=ready",
+      ],
+      manager.root,
+    );
+    expect(managed.code, managed.err).toBe(0);
+    expect(answerRowOf(manager.pause)).toMatchObject({
+      by: "manager",
+      questionHash: planReviewHash(review(null)),
+    });
+
+    const worker = setup("None.");
+    fs.writeFileSync(worker.pause, review(null));
+    await count(worker.root, worker.pause);
+    const applied = await run(
+      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${worker.pause}`],
+      worker.root,
+    );
+    expect(applied.code, applied.err).toBe(0);
+    expect(answerRowOf(worker.pause)).toMatchObject({
+      by: "worker",
+      questionHash: planReviewHash(review(null)),
+    });
+
+    const deferred = await run(
+      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
+      worker.root,
+    );
+    expect(deferred.code, deferred.err).toBe(0);
+    expect(answerRowOf(worker.pause)).toMatchObject({
+      by: "ship",
+      questionHash: planReviewHash(review(null)),
+    });
+  });
+
+  it("an owner Stop on a plan review stands after the question is reworded and a headless worker answers it", async () => {
+    const { root, pause } = setup("None.");
+    fs.writeFileSync(pause, review(null));
+    await count(root, pause);
+    const stopped = await run(
+      ["decisions", "apply", "--by=owner", `--file=${pause}`, "--answer=Q1=B"],
+      root,
+    );
+    expect(stopped.code, stopped.err).toBe(0);
+    const stopRow = answerRowOf(pause);
+    const reworded = review(null).replace("Is the plan ready?", "Is the plan ready to build?");
+    expect(planReviewHash(reworded)).not.toBe(planReviewHash(review(null)));
+    expect(stopRow).toMatchObject({ by: "owner", questionHash: planReviewHash(review(null)) });
+
+    fs.writeFileSync(pause, reworded);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    await run(["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`], root);
+    const answers = await answersOf(root, pause);
+    expect(answers.items[0]).toMatchObject({ by: "owner" });
+    expect(answers.items[0].answer).toMatch(/^Stop/);
+    const routed = await run(["decisions", "route", `--file=${pause}`], root);
+    expect(routed.code).toBe(6);
+  });
+
+  it("line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are", async () => {
+    const { root, pause } = setup(ciChange);
+    fs.writeFileSync(pause, review(ciChange));
+    await count(root, pause);
+    await ownerAccept(root, pause);
+    expect(answerRowOf(pause)).toMatchObject({ questionHash: planReviewHash(review(ciChange)) });
+
+    const rewritten = `${review(ciChange)
+      .replace("Is the plan ready?", "Is the plan ready?   ")
+      .replace("add cache step\n\n", "add cache step  \n\n\n\n")}\nOwner (2026-12-29): go ahead\n`;
+    fs.writeFileSync(pause, rewritten.replace(/\n/g, "\r\n"));
+    const answers = await answersOf(root, pause);
+    expect(answers.status).toBe("DECIDED");
+    expect(answers.items[0]).toMatchObject({ by: "owner" });
+    expect(answers.approvedSensitive).toBe(ciChange);
+  });
+
+  it("decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list", async () => {
+    const { root, logs, pause } = setup(ciChange);
+    fs.writeFileSync(pause, review(null));
+    await count(root, pause);
+    fs.appendFileSync(
+      path.join(logs, "status.jsonl"),
+      `${JSON.stringify({
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-29T00:05:00Z",
+        file: path.relative(root, pause),
+        q: 1,
+        answer: "Accept (assumed) — ready",
+        by: "worker",
+        assumed: true,
+        questionHash: planReviewHash(review(null)),
+      })}\n`,
+    );
+    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
+    expect(pending.code, pending.err).toBe(0);
+    expect(pending.json.count).toBe(1);
+    expect(pending.json.items[0]).toMatchObject({ q: 1, state: "pending" });
+
+    const checked = await run(["decisions", "check", `--file=${pause}`], root);
+    expect(checked.code).toBe(6);
+    expect(checked.json.problem).toEqual(expect.stringContaining("Sensitive-file changes"));
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 530418112..57cfa1a99 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -92,6 +92,7 @@ import {
   pendingTakeoverGroup,
   planReviewSensitiveChanges,
   planUntickedSensitiveChanges,
+  questionHashField,
   readRunPlan,
   routeProblem,
   readContainedText,
@@ -670,7 +671,15 @@ const answerRow = (
   answer: string,
   by: string,
   extra: Record<string, unknown> = {},
-) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
+) =>
+  appendRow(file, cwd, {
+    type: "decision-answer",
+    q,
+    answer,
+    by,
+    ...questionHashField(readIf(path.resolve(cwd, file)) ?? "", q),
+    ...extra,
+  });
 
 /**
  * The gate re-run an earlier `route --rerun` answer already started: the pause's only answer since
@@ -2020,6 +2029,7 @@ export const decisionsCommand: CommandSpec = {
             const at = it.recommended === null ? -1 : it.options.indexOf(it.recommended);
             appendRow(file, ctx.cwd, {
               ...row,
+              ...questionHashField(pause.text, row.q),
               point,
               why,
               question: it.title,
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 983b68aa7..a88e86f6e 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -35,10 +35,23 @@ import {
   unprovenProofCheck,
   whoMayAnswer,
 } from "./open-decision.js";
+import { actionHash } from "../../ledgers/status.js";
 import { extractSensitiveChanges } from "./plan-blocks.js";
 import { blockHash } from "./test-identity.js";
 
 const tmpDirs: string[] = [];
+
+/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line at column 0. */
+function planReviewHash(decision: string): string {
+  const lines = decision.split(/\r?\n/);
+  const from = lines.findIndex((l) => l.startsWith("**Q1"));
+  const end = lines.findIndex(
+    (l, i) => i > from && /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/.test(l),
+  );
+  const shown = lines.slice(from, end < 0 ? undefined : end).map((l) => l.trimEnd());
+  while (shown.at(-1) === "") shown.pop();
+  return actionHash(shown.join("\n"));
+}
 function countedTestPause(text: string) {
   const f = pauseDir(text.replace("Status: OPEN", "Question: CHALLENGE"));
   fs.writeFileSync(
@@ -2469,36 +2482,38 @@ describe("planReviewSensitiveChanges", () => {
     const planRel = "docs/plans/202612/1155-demo-plan.md";
     const decRel = "docs/plans/202612/logs/1155-demo/build-decision-1-1.md";
     const statusRel = "docs/plans/202612/logs/1155-demo/status.jsonl";
-    const statusText = [
-      JSON.stringify({
-        type: "workflow-started",
-        workflow: "build",
-        at: "2026-12-27T00:00:00Z",
-        plan: planRel,
-      }),
-      JSON.stringify({
-        type: "decision-counts",
-        workflow: "build",
-        file: decRel,
-        at: "2026-12-27T00:01:00Z",
-      }),
-      JSON.stringify({
-        type: "decision-answer",
-        workflow: "build",
-        file: decRel,
-        q: 1,
-        answer: "Accept — owner approved",
-        by: "owner",
-        assumed: false,
-        at: "2026-12-27T00:02:00Z",
-      }),
-    ].join("\n");
+    const statusText = (decision: string) =>
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-27T00:00:00Z",
+          plan: planRel,
+        }),
+        JSON.stringify({
+          type: "decision-counts",
+          workflow: "build",
+          file: decRel,
+          at: "2026-12-27T00:01:00Z",
+        }),
+        JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          file: decRel,
+          q: 1,
+          answer: "Accept — owner approved",
+          by: "owner",
+          questionHash: planReviewHash(decision),
+          assumed: false,
+          at: "2026-12-27T00:02:00Z",
+        }),
+      ].join("\n");
 
     const makeRead = (planText: string, decisionText: string) =>
       makePlanReviewRead({
         [planRel]: planText,
         [decRel]: decisionText,
-        [statusRel]: `${statusText}\n`,
+        [statusRel]: `${statusText(decisionText)}\n`,
       });
 
     const nonePlan = [
@@ -2636,6 +2651,7 @@ describe("planReviewSensitiveChanges", () => {
         q: 1,
         answer: "Accept — owner approved",
         by: "owner",
+        questionHash: planReviewHash(decisionText),
         assumed: false,
         at: "2026-12-27T00:02:00Z",
       }),
@@ -2717,6 +2733,7 @@ describe("planReviewSensitiveChanges", () => {
           q: 1,
           answer: "Accept — owner approved",
           by: "owner",
+          questionHash: planReviewHash(decText),
           assumed: false,
           at: "2026-12-27T00:02:00Z",
         }),
@@ -2761,30 +2778,32 @@ describe("planReviewSensitiveChanges", () => {
     const planRel = "docs/plans/202612/1155-t19-plan.md";
     const decRel = "docs/plans/202612/logs/1155-t19/build-decision-1-1.md";
     const statusRel = "docs/plans/202612/logs/1155-t19/status.jsonl";
-    const ownerStatus = `${[
-      JSON.stringify({
-        type: "workflow-started",
-        workflow: "build",
-        at: "2026-12-27T00:00:00Z",
-        plan: planRel,
-      }),
-      JSON.stringify({
-        type: "decision-counts",
-        workflow: "build",
-        file: decRel,
-        at: "2026-12-27T00:01:00Z",
-      }),
-      JSON.stringify({
-        type: "decision-answer",
-        workflow: "build",
-        file: decRel,
-        q: 1,
-        answer: "Accept — owner approved",
-        by: "owner",
-        assumed: false,
-        at: "2026-12-27T00:02:00Z",
-      }),
-    ].join("\n")}\n`;
+    const ownerStatus = (decision: string) =>
+      `${[
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-27T00:00:00Z",
+          plan: planRel,
+        }),
+        JSON.stringify({
+          type: "decision-counts",
+          workflow: "build",
+          file: decRel,
+          at: "2026-12-27T00:01:00Z",
+        }),
+        JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          file: decRel,
+          q: 1,
+          answer: "Accept — owner approved",
+          by: "owner",
+          questionHash: planReviewHash(decision),
+          assumed: false,
+          at: "2026-12-27T00:02:00Z",
+        }),
+      ].join("\n")}\n`;
 
     // 1. Period-terminated plan entry paired with ". Choosing Accept approves them."
     const periodPlan = [
@@ -2813,7 +2832,7 @@ describe("planReviewSensitiveChanges", () => {
     const periodRead = makePlanReviewRead({
       [planRel]: periodPlan,
       [decRel]: periodDecision,
-      [statusRel]: ownerStatus,
+      [statusRel]: ownerStatus(periodDecision),
     });
     expect(checkProblem(periodRead, decRel)).toBeNull();
     expect(approvedPlanReviewSensitiveChanges(periodRead, decRel)).toContain(
@@ -2851,7 +2870,7 @@ describe("planReviewSensitiveChanges", () => {
     const closingProseRead = makePlanReviewRead({
       [planRel]: bulletPlan,
       [decRel]: closingProseDecision,
-      [statusRel]: ownerStatus,
+      [statusRel]: ownerStatus(closingProseDecision),
     });
     expect(checkProblem(closingProseRead, decRel)).toBeNull();
     expect(approvedPlanReviewSensitiveChanges(closingProseRead, decRel)).toBe(
@@ -2878,7 +2897,7 @@ describe("planReviewSensitiveChanges", () => {
     const extraLineRead = makePlanReviewRead({
       [planRel]: bulletPlan,
       [decRel]: extraLineDecision,
-      [statusRel]: ownerStatus,
+      [statusRel]: ownerStatus(extraLineDecision),
     });
     expect(checkProblem(extraLineRead, decRel)).not.toBeNull();
     expect(approvedPlanReviewSensitiveChanges(extraLineRead, decRel)).toBeNull();
@@ -2926,7 +2945,7 @@ describe("planReviewSensitiveChanges", () => {
     const multiBlockRead = makePlanReviewRead({
       [planRel]: multiBlockPlan,
       [decRel]: multiBlockDecision,
-      [statusRel]: ownerStatus,
+      [statusRel]: ownerStatus(multiBlockDecision),
     });
     expect(checkProblem(multiBlockRead, decRel)).toBeNull();
     expect(approvedPlanReviewSensitiveChanges(multiBlockRead, decRel)).toContain(
@@ -3124,24 +3143,26 @@ describe("planReviewSensitiveChanges", () => {
 
     // 3. approvedPlanReviewSensitiveChanges fails closed when Plan: is omitted and no plan file exists,
     //    or when Plan: escapes the checkout even if an outside file matches.
-    const ownerStatus = `${[
-      JSON.stringify({
-        type: "decision-counts",
-        workflow: "build",
-        file: decRel,
-        at: "2026-12-28T00:01:00Z",
-      }),
-      JSON.stringify({
-        type: "decision-answer",
-        workflow: "build",
-        at: "2026-12-28T00:02:00Z",
-        file: decRel,
-        q: 1,
-        answer: "Accept — approve and build",
-        by: "owner",
-        assumed: false,
-      }),
-    ].join("\n")}\n`;
+    const ownerStatus = (decision: string) =>
+      `${[
+        JSON.stringify({
+          type: "decision-counts",
+          workflow: "build",
+          file: decRel,
+          at: "2026-12-28T00:01:00Z",
+        }),
+        JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-28T00:02:00Z",
+          file: decRel,
+          q: 1,
+          answer: "Accept — approve and build",
+          by: "owner",
+          assumed: false,
+          questionHash: planReviewHash(decision),
+        }),
+      ].join("\n")}\n`;
     const noPlanDec = [
       "Question: PLAN_REVIEW",
       "From: plan",
@@ -3157,7 +3178,7 @@ describe("planReviewSensitiveChanges", () => {
     ].join("\n");
     const noPlanRead = makePlanReviewRead({
       [decRel]: noPlanDec,
-      [statusRel]: ownerStatus,
+      [statusRel]: ownerStatus(noPlanDec),
     });
     expect(approvedPlanReviewSensitiveChanges(noPlanRead, decRel)).toBeNull();
 
@@ -3178,7 +3199,7 @@ describe("planReviewSensitiveChanges", () => {
     const escapingApprovedRead = makePlanReviewRead({
       "../../outside-sensitive-plan.md": sensitivePlan,
       [decRel]: escapingApprovedDec,
-      [statusRel]: ownerStatus,
+      [statusRel]: ownerStatus(escapingApprovedDec),
     });
     expect(approvedPlanReviewSensitiveChanges(escapingApprovedRead, decRel)).toBeNull();
   });
@@ -3266,24 +3287,43 @@ describe("sensitive-file list shown whole", () => {
   const decRel = "docs/plans/202612/logs/1155-whole/build-decision-1-1.md";
   const statusRel = "docs/plans/202612/logs/1155-whole/status.jsonl";
   const at = "2026-12-29T00:00:00Z";
-  const status = `${[
-    { type: "workflow-started", workflow: "build", at, plan: planRel },
-    { type: "decision-counts", workflow: "build", file: decRel, at },
-    {
-      type: "decision-answer",
-      workflow: "build",
-      file: decRel,
-      q: 1,
-      answer: "Accept — owner approved",
-      by: "owner",
-      assumed: false,
-      at,
-    },
-  ]
-    .map((row) => JSON.stringify(row))
-    .join("\n")}\n`;
+  const status = (decision: string) =>
+    `${[
+      { type: "workflow-started", workflow: "build", at, plan: planRel },
+      { type: "decision-counts", workflow: "build", file: decRel, at },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        file: decRel,
+        q: 1,
+        answer: "Accept — owner approved",
+        by: "owner",
+        questionHash: planReviewHash(decision),
+        assumed: false,
+        at,
+      },
+    ]
+      .map((row) => JSON.stringify(row))
+      .join("\n")}\n`;
 
   const shown = (list: string[], question: string) => {
+    const decision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** Is the plan ready?",
+      "",
+      `Sensitive-file changes: ${question}`,
+      "",
+      "Choosing Accept approves them.",
+      "A) Accept — build",
+      "B) Stop — stop",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
     const files: Record<string, string> = {
       [planRel]: [
         "# Plan",
@@ -3297,24 +3337,8 @@ describe("sensitive-file list shown whole", () => {
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n"),
-      [decRel]: [
-        "Question: PLAN_REVIEW",
-        "From: plan",
-        `Plan: ${planRel}`,
-        "Pause step: 4",
-        "",
-        "**Q1 — Plan review:** Is the plan ready?",
-        "",
-        `Sensitive-file changes: ${question}`,
-        "",
-        "Choosing Accept approves them.",
-        "A) Accept — build",
-        "B) Stop — stop",
-        "Recommended: none — only you can approve a sensitive-file change",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
-      [statusRel]: status,
+      [decRel]: decision,
+      [statusRel]: status(decision),
     };
     const read = (rel: string) => files[rel] ?? null;
     return {
@@ -3371,3 +3395,258 @@ describe("sensitive-file list shown whole", () => {
     expect(cut.approved).toBeNull();
   });
 });
+
+describe("the questionHash of a plan review answer", () => {
+  const planRel = "docs/plans/202612/1155-hash-plan.md";
+  const decRel = "docs/plans/202612/logs/1155-hash/build-decision-1-1.md";
+  const statusRel = "docs/plans/202612/logs/1155-hash/status.jsonl";
+  const at = "2026-12-29T00:00:00Z";
+  const ciChange = "`.github/workflows/ci.yml` — add cache step";
+
+  const planWith = (entry: string) =>
+    [
+      "# Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      `**Sensitive-file changes:** ${entry}`,
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+
+  const review = (stem: string[], tail: string[] = [], recommended = "none — only you can") =>
+    [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** Is the plan ready?",
+      ...stem,
+      "A) Accept — build",
+      "B) Stop — stop",
+      `Recommended: ${recommended}`,
+      "Default if unanswered: the run waits for you",
+      ...tail,
+      "",
+    ].join("\n");
+  const generic = review([], [], "A) Accept — step 5: the plan is ready");
+  const listing = review(["", `Sensitive-file changes: ${ciChange}`]);
+
+  const writers = [
+    { by: "owner", answer: "Accept — owner approved", assumed: false },
+    { by: "manager", answer: "Accept — ready", assumed: false },
+    { by: "worker", answer: "Accept (assumed) — ready", assumed: true },
+  ];
+
+  /** The reader over a plan (null = no plan file), a question and its answer rows, oldest first. */
+  const readerOf = (
+    plan: string | null,
+    decision: string,
+    ...answers: Record<string, unknown>[]
+  ) => {
+    const files: Record<string, string> = {
+      [decRel]: decision,
+      [statusRel]: `${[
+        { type: "workflow-started", workflow: "build", at, plan: planRel, decisionLayout: "rows" },
+        { type: "decision-counts", workflow: "build", file: decRel, at },
+        ...(answers.length > 0 ? answers : [writers[0]!]).map((answer) => ({
+          type: "decision-answer",
+          workflow: "build",
+          file: decRel,
+          q: 1,
+          at,
+          ...answer,
+        })),
+      ]
+        .map((row) => JSON.stringify(row))
+        .join("\n")}\n`,
+    };
+    if (plan !== null) files[planRel] = plan;
+    return (rel: string) => files[rel] ?? null;
+  };
+  const answerOf = (read: (rel: string) => string | null) => decisionItems(read, decRel)[0]!;
+
+  it("openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list", () => {
+    const releaseChange = "`.github/workflows/release.yml` — bump node";
+    const decisionWith = (change: string) =>
+      review(["", `Sensitive-file changes: ${change}`]).replace(
+        `Plan: ${planRel}`,
+        "Plan: plan.md",
+      );
+    const f = rowDir(decisionWith(ciChange), [
+      { ...startRow(true), plan: "plan.md" },
+      statusRow("decision-counts", { sourceChanged: false, gate: "PASS" }),
+      answerRow(1, "Accept — owner approved", {
+        questionHash: planReviewHash(decisionWith(ciChange)),
+      }),
+    ]);
+    fs.writeFileSync(path.join(f.tree, "plan.md"), planWith(ciChange));
+    // The unchanged question keeps its answer across a resume.
+    expect(openDecision(f.logDir, f.tree, "build", 1, [f.rel])).toBeNull();
+
+    fs.writeFileSync(path.join(f.tree, "plan.md"), planWith(releaseChange));
+    fs.writeFileSync(path.join(f.logDir, "build-decision-1-1.md"), decisionWith(releaseChange));
+    expect(openDecision(f.logDir, f.tree, "build", 1, [f.rel])).toMatchObject({
+      file: f.rel,
+      status: "OPEN",
+      questions: 1,
+    });
+  });
+
+  it("a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows", () => {
+    const widened = review([
+      "",
+      `Sensitive-file changes: ${ciChange}`,
+      "",
+      "Also change `.github/workflows/release.yml` to bump node.",
+    ]);
+    for (const writer of writers) {
+      const row = { ...writer, questionHash: planReviewHash(listing) };
+      expect(
+        answerOf(readerOf(planWith(ciChange), listing, row)).decision,
+        writer.by,
+      ).not.toBeNull();
+      const read = readerOf(planWith(ciChange), widened, row);
+      expect.soft(answerOf(read).decision, writer.by).toBeNull();
+      expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), writer.by).toBeNull();
+    }
+
+    // An indented option-like line ends neither the question nor the hashed text.
+    const noted = (after: string) =>
+      review(["", `Sensitive-file changes: ${ciChange}`, "", "  A) note", after]);
+    const shown = noted("The release job stays.");
+    const changed = noted("The release job is removed too.");
+    for (const writer of writers) {
+      const row = { ...writer, questionHash: planReviewHash(shown) };
+      expect(answerOf(readerOf(planWith(ciChange), shown, row)).decision, writer.by).not.toBeNull();
+      const read = readerOf(planWith(ciChange), changed, row);
+      expect.soft(answerOf(read).decision, `${writer.by} indented`).toBeNull();
+      expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), writer.by).toBeNull();
+    }
+  });
+
+  it("the newest plan review answer decides when the question returns to an earlier accepted list", () => {
+    const widerChange = "`.github/workflows/release.yml` — bump node";
+    const first = listing;
+    const second = review(["", `Sensitive-file changes: ${widerChange}`]);
+    const accepted = { ...writers[0]!, questionHash: planReviewHash(first) };
+    const stopped = {
+      by: "owner",
+      answer: "Stop — stop",
+      assumed: false,
+      questionHash: planReviewHash(second),
+    };
+    expect(answerOf(readerOf(planWith(ciChange), first, accepted)).decision).toMatch(/^Accept/);
+
+    const rewritten = readerOf(planWith(widerChange), second, accepted);
+    expect.soft(answerOf(rewritten).decision).toBeNull();
+
+    const reverted = readerOf(planWith(ciChange), first, accepted, stopped);
+    expect.soft(answerOf(reverted).decision).toMatch(/^Stop/);
+    expect.soft(approvedPlanReviewSensitiveChanges(reverted, decRel)).toBeNull();
+  });
+
+  it("an answer without a questionHash counts only for a plan review with no Sensitive-file changes label", () => {
+    for (const writer of writers) {
+      const plain = readerOf(planWith("None."), generic, writer);
+      expect(answerOf(plain).decision, writer.by).toMatch(/^Accept/);
+
+      // The reader finds no entry under this label; the label alone decides.
+      const explainedNone = review(["", "Sensitive-file changes: None."]);
+      expect(planReviewSensitiveChanges(explainedNone)).toBeNull();
+      const none = readerOf(planWith("None."), explainedNone, writer);
+      expect.soft(answerOf(none).decision, `${writer.by} None`).toBeNull();
+
+      const listed = readerOf(planWith(ciChange), listing, writer);
+      expect.soft(answerOf(listed).decision, `${writer.by} list`).toBeNull();
+      expect.soft(approvedPlanReviewSensitiveChanges(listed, decRel), writer.by).toBeNull();
+    }
+  });
+
+  it("a Sensitive-file changes label after the first option line is refused and never approved", () => {
+    const below = ["", `Sensitive-file changes: ${ciChange}`];
+    const cases: [string, string, string][] = [
+      ["a list below the options only", ciChange, review([], below)],
+      ["a second label below the options", ciChange, review(below, below)],
+      ["a label below a plan with no change", "None.", review([], below)],
+    ];
+    for (const [name, entry, decision] of cases) {
+      const row = { ...writers[0]!, questionHash: planReviewHash(decision) };
+      const read = readerOf(planWith(entry), decision, row);
+      expect.soft(checkProblem(read, decRel), name).toMatch(/Sensitive-file changes/);
+      expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), name).toBeNull();
+    }
+    // The owner's reply appended to the end of the file stays allowed.
+    const replied = review(below, ["", "Owner (2026-12-29): go ahead"]);
+    expect(checkProblem(readerOf(planWith(ciChange), replied), decRel)).toBeNull();
+  });
+
+  it("an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone", () => {
+    const row = { ...writers[0]!, questionHash: planReviewHash(generic) };
+    expect(answerOf(readerOf(planWith("None."), generic, row)).decision).toMatch(/^Accept/);
+
+    const gained = readerOf(planWith(ciChange), generic, row);
+    expect.soft(answerOf(gained).decision).toMatch(/^Accept/);
+    expect.soft(hasOwnerPlanReview(gained, statusRel, [decRel])).toBe(true);
+    // The live plan is still compared where the question is checked and where it approves edits.
+    expect.soft(checkProblem(gained, decRel)).toMatch(/Sensitive-file changes/);
+    expect.soft(approvedPlanReviewSensitiveChanges(gained, decRel)).toBeNull();
+
+    const gone = readerOf(null, generic, row);
+    expect.soft(answerOf(gone).decision).toMatch(/^Accept/);
+    expect.soft(hasOwnerPlanReview(gone, statusRel, [decRel])).toBe(true);
+  });
+
+  it("checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list", () => {
+    const hookChange = "`.husky/pre-push` — enforce gate order";
+    const oneLine = [`Sensitive-file changes: ${ciChange}`];
+    const twoEntries = ["Sensitive-file changes:", `- ${ciChange}`, `- ${hookChange}`];
+    const oneLinePlan = planWith(ciChange);
+    const twoEntryPlan = planWith(`\n- ${ciChange}\n- ${hookChange}`);
+    const problemOf = (plan: string, stem: string[]) =>
+      checkProblem(readerOf(plan, review(["", ...stem])), decRel);
+
+    // [wording, plan, refused question, the line at fault, the same question as advised]
+    const cases: [string, string, string[], string, string[]][] = [
+      [
+        "a Note: line",
+        oneLinePlan,
+        [...oneLine, "Note: Accept approves them."],
+        "Note: Accept approves them.",
+        [...oneLine, "", "Note: Accept approves them."],
+      ],
+      [
+        "an Accepting line",
+        oneLinePlan,
+        [...oneLine, "Accepting approves these edits."],
+        "Accepting approves these edits.",
+        [...oneLine, "", "Accepting approves these edits."],
+      ],
+      [
+        "a bracketed note on a one-line list",
+        oneLinePlan,
+        [`${oneLine[0]} (Accept approves them)`],
+        `${ciChange} (Accept approves them)`,
+        [...oneLine, "", "(Accept approves them)"],
+      ],
+      [
+        "a bracketed note on the last of several entries",
+        twoEntryPlan,
+        [...twoEntries.slice(0, 2), `${twoEntries[2]} (Accept approves them)`],
+        `${hookChange} (Accept approves them)`,
+        [...twoEntries, "", "(Accept approves them)"],
+      ],
+    ];
+    for (const [name, plan, refused, atFault, advised] of cases) {
+      const problem = problemOf(plan, refused);
+      expect.soft(problem, name).not.toBeNull();
+      expect.soft(problem, name).toContain(atFault);
+      expect.soft(problem, name).toMatch(/own paragraph/i);
+      expect.soft(problem, name).toMatch(/blank line/i);
+      expect.soft(problemOf(plan, advised), name).toBeNull();
+    }
+    expect(problemOf(oneLinePlan, [...oneLine, "Choosing Accept approves them."])).toBeNull();
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 5561cabba..3fc115989 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -4,7 +4,8 @@
 // open pause, and the two rules read from them — whether a resume re-runs a red gate
 // (`gateRerun`) and whether a pause may route `continue` (`skipProblem`). The row appended last
 // wins for a question; `at` is never compared. An old file (`isOldLayout`) keeps its own answer
-// lines; any other file settles only through rows, and only once `checkProblem` passes. The module imports
+// lines; any other file settles only through rows, and only once `fileProblem` passes. A plan
+// review's `Accept` also has to belong to the question text the file shows (`staleAccept`). The module imports
 // nothing from the command modules, so `status.ts`, `steps.ts` and `workflows.ts` read it
 // without an import cycle.
 
@@ -13,6 +14,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import {
+  actionHash,
   fold,
   parseStatusLines,
   type DecisionAnswerRow,
@@ -347,24 +349,21 @@ function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly
   if (textOnly || (old && rows.length === 0)) {
     return { items: own, header, hasLoop: hasProgress(text) };
   }
-  // A file `checkProblem` refuses settles nothing: no answer row counts for it.
-  const settles = old || checkProblem(read, rel) === null;
+  // A file `fileProblem` refuses settles nothing: no answer row counts for it.
+  const settles = old || fileProblem(read, rel) === null;
   const counts = lastOf<DecisionCountsRow>(rows, "decision-counts");
-  const items: DecisionItem[] = own.map((i) =>
-    old
-      ? i
-      : {
-          ...i,
-          decision: null,
-          fixTask: null,
-          assumed: false,
-          rejected: false,
-          deferred: false,
-          by: null,
-          verified: false,
-          proofRef: null,
-        },
-  );
+  const unanswered = (i: DecisionItem): DecisionItem => ({
+    ...i,
+    decision: null,
+    fixTask: null,
+    assumed: false,
+    rejected: false,
+    deferred: false,
+    by: null,
+    verified: false,
+    proofRef: null,
+  });
+  const items: DecisionItem[] = old ? [...own] : own.map(unanswered);
   const loop = counts?.loop;
   if (loop !== undefined && !items.some((i) => i.n === 1)) {
     items.push({
@@ -403,6 +402,7 @@ function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly
   const folded = items.map((i) => {
     const a = answers.get(i.n);
     if (a === undefined) return i;
+    if (staleAccept(header, i, a)) return unanswered(i);
     return {
       ...i,
       decision: optionAnswer(String(a.answer), i.options),
@@ -433,7 +433,8 @@ const hasProgress = (text: string | null | undefined): boolean =>
  * `decision-counts` row, each answer from the row appended last for its question. `read` returns
  * a path's text, or null when the file is absent. An old file (`isOldLayout`) is the base: its
  * in-file answers stand, and a row overrides only the question it names. Any other file reads
- * no answer while `checkProblem` refuses it. `answersOf` keeps only that workflow's answer rows.
+ * no answer while `fileProblem` refuses it. A plan review's `Q1` reads as unanswered while its
+ * newest row is a `staleAccept`. `answersOf` keeps only that workflow's answer rows.
  */
 export function decisionItems(read: ReadText, rel: string, answersOf?: string): DecisionItem[] {
   return foldDecision(read, rel, answersOf).items;
@@ -654,11 +655,12 @@ export function itemProblem(
 }
 
 /**
- * The first rule a pause file breaks, or null: no `decision-counts` row names it, or its text
- * breaks an item rule (`itemProblem`, the loop question from the last counts row). `decisions
- * check`, `decisions apply` and the fold (`foldDecision`) refuse a file on it.
+ * The first rule the pause file breaks by its own text and rows, or null: no `decision-counts`
+ * row names it, it breaks an item rule (`itemProblem`, the loop question from the last counts
+ * row), or a plan review holds a `Sensitive-file changes:` label after its first option line.
+ * The plan file is not read: the fold (`foldDecision`) refuses a file on it.
  */
-export function checkProblem(read: ReadText, rel: string): string | null {
+function fileProblem(read: ReadText, rel: string): string | null {
   const counts = lastOf<DecisionCountsRow>(decisionRows(read, rel), "decision-counts");
   if (counts === null)
     return `no \`decision-counts\` row names ${path.basename(rel)}; run Decision Pause step 2's \`decisions counts\` block for it, then check again`;
@@ -677,7 +679,21 @@ export function checkProblem(read: ReadText, rel: string): string | null {
     typeof counts.provenance === "number" ? counts.provenance : 0,
   );
   if (problem !== null) return problem;
-  if (header.Question === "PLAN_REVIEW" || header.From === "plan") {
+  if (!asksPlanReview(header)) return null;
+  const q1 = parseDecisionItems(read(rel) ?? "").find((i) => i.n === 1);
+  const afterOptions = q1?.text.split(/\r?\n/).slice(questionLines(q1.text).length) ?? [];
+  return afterOptions.some(hasSensitiveLabel)
+    ? 'Q1: a "Sensitive-file changes:" label stands after the first option line; put the label and its list above the options'
+    : null;
+}
+
+/**
+ * The first way a plan review differs from the plan on disk, or null: its `Plan:` header is
+ * wrong, or its question does not show exactly the plan's unticked `Sensitive-file changes`.
+ */
+function planProblem(read: ReadText, rel: string): string | null {
+  const header = decisionHeader(read(rel) ?? "");
+  if (asksPlanReview(header)) {
     const fromHeader = header.Plan?.trim() ?? "";
     const runPlan = readRunPlanText(read, rel);
     if (fromHeader !== "") {
@@ -709,15 +725,14 @@ export function checkProblem(read: ReadText, rel: string): string | null {
         const listedSet = new Set(listedLines);
         const planLines = normalizeSensitiveLines(untickedSensitive);
         const planSet = new Set(planLines);
-        if (!planLines.every((line) => listedSet.has(line))) {
-          return "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
-        }
+        const omits =
+          "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
+        const differs = differingLine(listed, untickedSensitive);
+        if (!planLines.every((line) => listedSet.has(line))) return `${omits}; ${differs}`;
         if (listedLines.length === 0 || !listedLines.every((line) => planSet.has(line))) {
-          return "Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan";
-        }
-        if (listed !== untickedSensitive) {
-          return "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
+          return `Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan; ${differs}`;
         }
+        if (listed !== untickedSensitive) return `${omits}; ${differs}`;
         if (q1.recommended !== null) {
           return 'Q1: PLAN_REVIEW with unticked Sensitive-file changes must set "Recommended: none — {why}"';
         }
@@ -727,6 +742,43 @@ export function checkProblem(read: ReadText, rel: string): string | null {
   return null;
 }
 
+/**
+ * The line where a question's list and the plan's list part, quoted: the first question line the
+ * plan does not hold, else the first plan line the question lacks, else the first line out of
+ * place. Ends with how to keep a note out of the list.
+ */
+function differingLine(listed: string, planList: string): string {
+  const linesOf = (text: string) =>
+    text
+      .split("\n")
+      .map((line) => line.trim())
+      .filter((line) => line !== "");
+  const lacking = (from: string[], other: string) => {
+    const known = new Set(normalizeSensitiveLines(other));
+    return from.find((line) => normalizeSensitiveLines(line).some((n) => !known.has(n)));
+  };
+  const asked = linesOf(listed);
+  const planned = linesOf(planList);
+  const extra = lacking(asked, planList);
+  const missing = lacking(planned, listed);
+  const fault =
+    extra !== undefined
+      ? `the question line "${extra}" is not in the plan`
+      : missing !== undefined
+        ? `the question lacks the plan line "${missing}"`
+        : `the question line "${asked.find((line, i) => line !== planned[i]) ?? asked.at(-1)}" is not as the plan writes it`;
+  return `${fault}. Copy the plan's list as written, and put a note in its own paragraph after a blank line`;
+}
+
+/**
+ * The first rule a pause file breaks, or null: a rule of the file itself (`fileProblem`), or a
+ * difference from the plan on disk (`planProblem`). `decisions check` and `decisions apply`
+ * refuse a file on it, and it approves no sensitive-file change.
+ */
+export function checkProblem(read: ReadText, rel: string): string | null {
+  return fileProblem(read, rel) ?? planProblem(read, rel);
+}
+
 /**
  * The `checkProblem` of a pause a resume reads; null for an old file (`isOldLayout`), which is
  * read as written. `decisions apply` and `decisions route` refuse a file on it.
@@ -1526,12 +1578,61 @@ function maskInlineCode(line: string): string {
   return out;
 }
 
+/** Whether a decision file header asks for a plan review, by `From` or `Question`. */
+const asksPlanReview = (header: Record<string, string>): boolean =>
+  header.Question === "PLAN_REVIEW" || header.From === "plan";
+
+/** Whether a question line holds the `Sensitive-file changes` label outside inline code. */
+const hasSensitiveLabel = (line: string): boolean =>
+  PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(line.trimStart()));
+
+/**
+ * A question's lines up to its first option or meta line, which starts at column 0 as the parser
+ * reads options. The `questionHash` and the sensitive-file readers read these lines only.
+ */
+function questionLines(itemText: string): string[] {
+  const lines = itemText.split(/\r?\n/);
+  const end = lines.findIndex((line) => PLAN_REVIEW_OPTION_OR_META.test(line));
+  return end < 0 ? lines : lines.slice(0, end);
+}
+
+/** The hash of the question text shown, whatever its line endings and trailing spaces. */
+function shownQuestionHash(itemText: string): string {
+  const lines = questionLines(itemText).map((line) => line.trimEnd());
+  while (lines.at(-1) === "") lines.pop();
+  return actionHash(lines.join("\n"));
+}
+
+/** The `questionHash` field of an answer row for question `q` of the decision file's text: `Q1` of a plan review only. */
+export function questionHashField(text: string, q: number): { questionHash?: string } {
+  if (q !== 1 || !asksPlanReview(decisionHeader(text))) return {};
+  const q1 = parseDecisionItems(text).find((i) => i.n === 1);
+  return q1 === undefined ? {} : { questionHash: shownQuestionHash(q1.text) };
+}
+
+/**
+ * Whether a plan review's answer row is an `Accept` that does not belong to the question the file
+ * shows: its `questionHash` differs, or it has none and the question holds a `Sensitive-file
+ * changes` label. A `Stop` or another rejection stands whatever its hash.
+ */
+function staleAccept(
+  header: Record<string, string>,
+  item: DecisionItem,
+  row: DecisionAnswerRow,
+): boolean {
+  if (item.n !== 1 || !asksPlanReview(header) || row.rejected === true) return false;
+  if (!/^Accept\b/i.test(optionAnswer(String(row.answer), item.options))) return false;
+  return typeof row.questionHash === "string"
+    ? row.questionHash !== shownQuestionHash(item.text)
+    : questionLines(item.text).some(hasSensitiveLabel);
+}
+
 /**
  * Whether the question holds every line of `whole` in order, starting at a `Sensitive-file
  * changes` label; a closing note may follow the last line.
  */
 function showsWholeList(itemText: string, whole: string): boolean {
-  const lines = itemText.split(/\r?\n/);
+  const lines = questionLines(itemText);
   const want = normalizeSensitiveLines(whole);
   const labelOf = (line: string) =>
     PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(line.trimStart()));
@@ -1570,12 +1671,7 @@ export function planReviewSensitiveChanges(
 
 /** The list as the question's lines after each label read it. */
 function listedSensitiveChanges(itemText: string): string | null {
-  const lines = itemText.split(/\r?\n/);
-  const stem: string[] = [];
-  for (const line of lines) {
-    if (PLAN_REVIEW_OPTION_OR_META.test(line.trim())) break;
-    stem.push(line);
-  }
+  const stem = questionLines(itemText);
   const blocks: string[] = [];
   for (let start = 0; start < stem.length; start++) {
     const trimmedStart = stem[start]!.trimStart();
@@ -1990,6 +2086,7 @@ export function approvedPlanReviewSensitiveChanges(
   if ("line" in parsedStatus) return null;
   const strictRead: ReadText = (target) =>
     target === besideRel || (statusRel !== "" && target === statusRel) ? rawStatus : read(target);
+  if (pauseProblem(strictRead, rel) !== null) return null;
   const items = decisionItems(strictRead, rel);
   const q1 = items.find((i) => i.n === 1);
   if (
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 933c6cf9f..5c4a51d14 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -5,6 +5,7 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it } from "vitest";
 
+import { actionHash } from "../../ledgers/status";
 import { EXIT, runCommand } from "../lib";
 import { sensitiveFileChanges } from "./context";
 import {
@@ -122,6 +123,18 @@ The item screen.
 
 const ORGANISED = `${WORKSTREAMS}${PLANS}`;
 
+/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line. */
+function planReviewHash(decision: string): string {
+  const lines = decision.split(/\r?\n/);
+  const from = lines.findIndex((l) => l.startsWith("**Q1"));
+  const end = lines.findIndex(
+    (l, i) => i > from && /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/.test(l),
+  );
+  const shown = lines.slice(from, end < 0 ? undefined : end).map((l) => l.trimEnd());
+  while (shown.at(-1) === "") shown.pop();
+  return actionHash(shown.join("\n"));
+}
+
 describe("parseWorkstreams", () => {
   it("reads every WS block under the Suggested Workstreams heading, with its Requires", () => {
     expect(parseWorkstreams(ORGANISED)).toEqual([
@@ -1189,22 +1202,20 @@ describe("plan review summary and unreviewed listing", () => {
       const decRel = `${logDirRel}/build-decision-1-1.md`;
       fs.mkdirSync(path.join(dir, logDirRel), { recursive: true });
       fs.writeFileSync(path.join(dir, planRel), planText);
-      fs.writeFileSync(
-        path.join(dir, decRel),
-        [
-          "Question: PLAN_REVIEW",
-          "From: plan",
-          `Plan: ${planRel}`,
-          "Pause step: 4",
-          "",
-          decisionBody,
-          "A) Accept — approve and build",
-          "B) Stop — hand over",
-          "Recommended: none — only you can approve a sensitive-file change",
-          "Default if unanswered: the run waits for you",
-          "",
-        ].join("\n"),
-      );
+      const decision = [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        `Plan: ${planRel}`,
+        "Pause step: 4",
+        "",
+        decisionBody,
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n");
+      fs.writeFileSync(path.join(dir, decRel), decision);
       fs.writeFileSync(
         path.join(dir, statusRel),
         [
@@ -1227,6 +1238,7 @@ describe("plan review summary and unreviewed listing", () => {
             q: 1,
             answer: "Accept — owner approved",
             by: "owner",
+            questionHash: planReviewHash(decision),
             assumed: false,
             at: "2026-12-27T00:02:00Z",
           }),
@@ -1310,22 +1322,20 @@ describe("plan review summary and unreviewed listing", () => {
       const decRel = `${logDirRel}/build-decision-1-1.md`;
       fs.mkdirSync(path.join(dir, logDirRel), { recursive: true });
       fs.writeFileSync(path.join(dir, planRel), planText);
-      fs.writeFileSync(
-        path.join(dir, decRel),
-        [
-          "Question: PLAN_REVIEW",
-          "From: plan",
-          `Plan: ${planRel}`,
-          "Pause step: 4",
-          "",
-          decisionBody,
-          "A) Accept — approve and build",
-          "B) Stop — hand over",
-          "Recommended: none — only you can approve a sensitive-file change",
-          "Default if unanswered: the run waits for you",
-          "",
-        ].join("\n"),
-      );
+      const decision = [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        `Plan: ${planRel}`,
+        "Pause step: 4",
+        "",
+        decisionBody,
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n");
+      fs.writeFileSync(path.join(dir, decRel), decision);
       fs.writeFileSync(
         path.join(dir, statusRel),
         [
@@ -1348,6 +1358,7 @@ describe("plan review summary and unreviewed listing", () => {
             q: 1,
             answer: "Accept — owner approved",
             by: "owner",
+            questionHash: planReviewHash(decision),
             assumed: false,
             at: "2026-12-27T00:02:00Z",
           }),
@@ -1600,22 +1611,20 @@ describe("plan review summary and unreviewed listing", () => {
         "",
       ].join("\n"),
     );
-    fs.writeFileSync(
-      path.join(wtRoot, decInWt),
-      [
-        "Question: PLAN_REVIEW",
-        "From: plan",
-        `Plan: ${planInWt}`,
-        "Pause step: 4",
-        "",
-        "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard. Choosing Accept approves those listed edits.",
-        "A) Accept — approve and build",
-        "B) Stop — hand over",
-        "Recommended: none — only you can approve a sensitive-file change",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
-    );
+    const decision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planInWt}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard. Choosing Accept approves those listed edits.",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(wtRoot, decInWt), decision);
     fs.writeFileSync(
       path.join(wtRoot, statusInWt),
       `${[
@@ -1638,6 +1647,7 @@ describe("plan review summary and unreviewed listing", () => {
           q: 1,
           answer: "Accept — owner approved",
           by: "owner",
+          questionHash: planReviewHash(decision),
           assumed: false,
           at: "2026-12-27T00:02:00Z",
         }),
@@ -1716,24 +1726,22 @@ describe("plan review summary and unreviewed listing", () => {
         "",
       ].join("\n"),
     );
-    fs.writeFileSync(
-      path.join(validWtRoot, decInWt),
-      [
-        "Question: PLAN_REVIEW",
-        "From: plan",
-        `Plan: ${planInWt}`,
-        "Pause step: 4",
-        "",
-        "**Q1 — Plan review:**",
-        "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
-        "Choosing Accept approves those listed edits.",
-        "A) Accept — approve and build",
-        "B) Stop — hand over",
-        "Recommended: none — only you can approve a sensitive-file change",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
-    );
+    const validDecision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planInWt}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:**",
+      "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
+      "Choosing Accept approves those listed edits.",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(validWtRoot, decInWt), validDecision);
     fs.writeFileSync(
       path.join(validWtRoot, statusInWt),
       `${[
@@ -1756,6 +1764,7 @@ describe("plan review summary and unreviewed listing", () => {
           q: 1,
           answer: "Accept — owner approved",
           by: "owner",
+          questionHash: planReviewHash(validDecision),
           assumed: false,
           at: "2026-12-28T00:02:00Z",
         }),
@@ -1801,26 +1810,24 @@ describe("plan review summary and unreviewed listing", () => {
         "",
       ].join("\n"),
     );
-    fs.writeFileSync(
-      path.join(invalidWtRoot, decInWt),
-      [
-        "Question: PLAN_REVIEW",
-        "From: plan",
-        `Plan: ${planInWt}`,
-        "Pause step: 4",
-        "",
-        "**Q1 — Plan review:**",
-        "**Sensitive-file changes:**",
-        "- `.github/workflows/ci.yml` — add unit shard",
-        "- `.github/workflows/stale.yml` — stale main change",
-        "Choosing Accept approves those listed edits.",
-        "A) Accept — approve and build",
-        "B) Stop — hand over",
-        "Recommended: none — only you can approve a sensitive-file change",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
-    );
+    const invalidDecision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planInWt}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:**",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml` — add unit shard",
+      "- `.github/workflows/stale.yml` — stale main change",
+      "Choosing Accept approves those listed edits.",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(invalidWtRoot, decInWt), invalidDecision);
     fs.writeFileSync(
       path.join(invalidWtRoot, statusInWt),
       `${[
@@ -1843,6 +1850,7 @@ describe("plan review summary and unreviewed listing", () => {
           q: 1,
           answer: "Accept — owner approved",
           by: "owner",
+          questionHash: planReviewHash(invalidDecision),
           assumed: false,
           at: "2026-12-28T00:02:00Z",
         }),
@@ -1871,3 +1879,111 @@ describe("plan review summary and unreviewed listing", () => {
     expect(invalidParsed.reviewed).toBe(false);
   });
 });
+
+describe("plan review answers and the question they were given to", () => {
+  const planRel = "docs/plans/202612/1155-hash-plan.md";
+  const ciChange = "`.github/workflows/ci.yml` — add cache step";
+  const planText = [
+    "# Feature Plan",
+    "",
+    "## Breaking Changes & Naming Review",
+    `**Sensitive-file changes:** ${ciChange}`,
+    "",
+    "### Human Confirmation",
+    "- [ ] **Breaking Changes confirmed**",
+    "",
+  ].join("\n");
+
+  const review = (change: string | null) =>
+    [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** Is the plan ready?",
+      ...(change === null ? [] : ["", `Sensitive-file changes: ${change}`, ""]),
+      "A) Accept — build",
+      "B) Stop — stop",
+      change === null
+        ? "Recommended: A) Accept — step 5: the plan is ready"
+        : "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+
+  /** A log folder of `fid` holding `decision` and one `Q1` answer row. */
+  function seedReview(
+    root: string,
+    fid: string,
+    decision: string,
+    answer: Record<string, unknown>,
+  ) {
+    const logDirRel = `docs/plans/202612/logs/${fid}`;
+    const statusRel = `${logDirRel}/status.jsonl`;
+    const file = `${logDirRel}/build-decision-1-1.md`;
+    const at = "2026-12-29T00:00:00Z";
+    fs.mkdirSync(path.join(root, logDirRel), { recursive: true });
+    fs.writeFileSync(path.join(root, planRel), planText);
+    fs.writeFileSync(path.join(root, file), decision);
+    fs.writeFileSync(
+      path.join(root, statusRel),
+      `${[
+        { type: "workflow-started", workflow: "build", at, plan: planRel, decisionLayout: "rows" },
+        { type: "decision-counts", workflow: "build", file, at },
+        { type: "decision-answer", workflow: "build", file, q: 1, at, ...answer },
+      ]
+        .map((row) => JSON.stringify(row))
+        .join("\n")}\n`,
+    );
+    return { statusRel, file };
+  }
+  const tmp = (prefix: string) => {
+    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+    dirs.push(dir);
+    return dir;
+  };
+  const ownerAnswer = { answer: "Accept — owner approved", by: "owner", assumed: false };
+
+  it("plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes", async () => {
+    // The old answer was given to the question without the list; the file now shows the list.
+    const rows: [string, Record<string, unknown>][] = [
+      ["the earlier question's hash", { questionHash: planReviewHash(review(null)) }],
+      ["no hash", {}],
+    ];
+    for (const [name, hash] of rows) {
+      const dir = tmp("bkit-plans-t29-");
+      const { statusRel } = seedReview(dir, "1155-t29", review(ciChange), {
+        ...ownerAnswer,
+        ...hash,
+      });
+      const out: string[] = [];
+      const err: string[] = [];
+      const code = await runCommand(
+        ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
+        [plansCommand],
+        {
+          classicVerbs: new Set(),
+          cwd: dir,
+          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+        },
+      );
+      expect(code, err.join("")).toBe(EXIT.OK);
+      expect.soft(JSON.parse(out.join("")), name).toMatchObject({ reviewed: false });
+    }
+  });
+
+  it("plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked", () => {
+    const repo = tmp("bkit-plans-t30-");
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: repo }).status).toBe(0);
+    const questionHash = planReviewHash(review(null));
+    seedReview(repo, "1155-accepted", review(null), { ...ownerAnswer, questionHash });
+    seedReview(repo, "1155-waiting", review(null), {
+      answer: "Accept (assumed) — ready",
+      by: "worker",
+      assumed: true,
+      questionHash,
+    });
+    expect(pendingPlanReviews(repo).map((p) => p.fid)).toEqual(["1155-waiting"]);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 378d69ed5..953bd2ed2 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -951,6 +951,8 @@ export type DecisionAnswerRow = {
   fixTask?: number;
   reasonFile?: string;
   runtime?: string;
+  /** `actionHash` of the question text a plan review's `Q1` showed; an `Accept` counts only for that text. */
+  questionHash?: string;
   /** The `Decision order` step that picked the answer, and the goal when one decided. */
   step?: number;
   goal?: string;
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 66268e9f7..9a564c31b 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -463,6 +463,10 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 - `decision-answer.why` holds a fixed set (`ask:false|headless|settled|rerun|managed-run`) and says how. A re-run row says `by: manager` in a bound managed run, else `by: owner`.
 - `decision-answer.verified` (optional `true`) and `decision-answer.proofRef` (optional `proofId` string) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`), skipped by `bkit decisions pending`.
 - Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
+- Every `decision-answer` row for `Q1` of a plan review holds `questionHash`, the SHA-256 hex of the question shown:
+  - The hashed text runs from the `**Q1` heading to just before the first option, `Recommended:` or `Default if unanswered:` line that starts at column 0. Line endings become `\n`, trailing spaces are cut from each line, and blank lines are cut from the end.
+  - An `Accept` row counts only when its `questionHash` matches the question file's. An `Accept` row without one counts only when the question has no `Sensitive-file changes:` label. A `Stop` or another rejection counts whatever its hash.
+  - Option lines are outside the hash, so it does not cover a reworded option effect.
 - When the manager approves a protected-file edit carrying out an earlier owner decision (`bkit decisions apply --by=manager --words=... --evidence=...`), the `decision-answer` row records `words` (the owner's exact words) and `evidence` (the decision link or key).
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/version b/.bkit/version
index 62d319966..14a9b6268 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,7 +207,7 @@
     ".bkit/cloud.md": "aa1d9df80d7a46c639071e768c258c81dcca3416145497e0cc385db526206d00",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "a59841865e0ba0a7af36073157b0fe15b65d75fceb98288301187f55a5ec558e",
-    ".bkit/jsonl.md": "cf4925db40fe7aa7a6f0b1ebdfd5b3db56da9f2dfd099f48bb8ce6fa9be7b834",
+    ".bkit/jsonl.md": "79143be0499ee1d5bbb6ebabe98b9517141bce585f959be0c75f8af4f1cd4912",
     ".bkit/providers.md": "4e6bfef862f39e7bc31197c26382f2a85720a27b3569ca39c09fccdd918de95d",
     ".bkit/prompts.md": "bc27efe2e59072776f0490c67e831396bc422fc2ca3d4451132e5abd86e29e81",
     ".bkit/trackers.md": "d54e9fb9a34a26f36b945eed5eb658f6d9ba035b2e9ce572123c74df06360195",
diff --git a/DETAILS.md b/DETAILS.md
index c70815e91..9b2366d8b 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>374 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2988 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3000 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|672| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|674| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|603| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 95743cb61..ac5f652e3 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -39,7 +39,7 @@ import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../li
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
+import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, questionHashField, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -501,7 +501,14 @@ function earlierUsedUpPause(decision, title, decisionText) {
     });
 }
 /** One `decision-answer` row for question `q` of the decision file. */
-const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
+const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, {
+    type: "decision-answer",
+    q,
+    answer,
+    by,
+    ...questionHashField(readIf(path.resolve(cwd, file)) ?? "", q),
+    ...extra,
+});
 /**
  * The gate re-run an earlier `route --rerun` answer already started: the pause's only answer since
  * its last `decision-counts` row is the engine's `rerun` Q1 and no `build-decision` row names the
@@ -1620,6 +1627,7 @@ export const decisionsCommand = {
                         const at = it.recommended === null ? -1 : it.options.indexOf(it.recommended);
                         appendRow(file, ctx.cwd, {
                             ...row,
+                            ...questionHashField(pause.text, row.q),
                             point,
                             why,
                             question: it.title,
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 93d66820a..8936c9ff5 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -4,13 +4,14 @@
 // open pause, and the two rules read from them — whether a resume re-runs a red gate
 // (`gateRerun`) and whether a pause may route `continue` (`skipProblem`). The row appended last
 // wins for a question; `at` is never compared. An old file (`isOldLayout`) keeps its own answer
-// lines; any other file settles only through rows, and only once `checkProblem` passes. The module imports
+// lines; any other file settles only through rows, and only once `fileProblem` passes. A plan
+// review's `Accept` also has to belong to the question text the file shows (`staleAccept`). The module imports
 // nothing from the command modules, so `status.ts`, `steps.ts` and `workflows.ts` read it
 // without an import cycle.
 import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { fold, parseStatusLines, } from "../../ledgers/status.js";
+import { actionHash, fold, parseStatusLines, } from "../../ledgers/status.js";
 import { CommandError, runGit } from "../lib.js";
 import { doneTasks, extractSensitiveChanges, isNoSensitiveChange, SENSITIVE_LABEL_SOURCE, isBreakingChangesConfirmed, normalizeSensitiveLines, parsePlanBlocks, SEVERITY, } from "./plan-blocks.js";
 import { activeRunRows, normalizeLocation, snapshotFindings, } from "./review-findings.js";
@@ -232,22 +233,21 @@ function foldDecision(read, rel, answersOf, textOnly = false) {
     if (textOnly || (old && rows.length === 0)) {
         return { items: own, header, hasLoop: hasProgress(text) };
     }
-    // A file `checkProblem` refuses settles nothing: no answer row counts for it.
-    const settles = old || checkProblem(read, rel) === null;
+    // A file `fileProblem` refuses settles nothing: no answer row counts for it.
+    const settles = old || fileProblem(read, rel) === null;
     const counts = lastOf(rows, "decision-counts");
-    const items = own.map((i) => old
-        ? i
-        : {
-            ...i,
-            decision: null,
-            fixTask: null,
-            assumed: false,
-            rejected: false,
-            deferred: false,
-            by: null,
-            verified: false,
-            proofRef: null,
-        });
+    const unanswered = (i) => ({
+        ...i,
+        decision: null,
+        fixTask: null,
+        assumed: false,
+        rejected: false,
+        deferred: false,
+        by: null,
+        verified: false,
+        proofRef: null,
+    });
+    const items = old ? [...own] : own.map(unanswered);
     const loop = counts?.loop;
     if (loop !== undefined && !items.some((i) => i.n === 1)) {
         items.push({
@@ -286,6 +286,8 @@ function foldDecision(read, rel, answersOf, textOnly = false) {
         const a = answers.get(i.n);
         if (a === undefined)
             return i;
+        if (staleAccept(header, i, a))
+            return unanswered(i);
         return {
             ...i,
             decision: optionAnswer(String(a.answer), i.options),
@@ -317,7 +319,8 @@ const hasProgress = (text) => text != null && /^## Progress$/m.test(text.split(I
  * `decision-counts` row, each answer from the row appended last for its question. `read` returns
  * a path's text, or null when the file is absent. An old file (`isOldLayout`) is the base: its
  * in-file answers stand, and a row overrides only the question it names. Any other file reads
- * no answer while `checkProblem` refuses it. `answersOf` keeps only that workflow's answer rows.
+ * no answer while `fileProblem` refuses it. A plan review's `Q1` reads as unanswered while its
+ * newest row is a `staleAccept`. `answersOf` keeps only that workflow's answer rows.
  */
 export function decisionItems(read, rel, answersOf) {
     return foldDecision(read, rel, answersOf).items;
@@ -517,11 +520,12 @@ export function itemProblem(text, loop, strict = false) {
     return null;
 }
 /**
- * The first rule a pause file breaks, or null: no `decision-counts` row names it, or its text
- * breaks an item rule (`itemProblem`, the loop question from the last counts row). `decisions
- * check`, `decisions apply` and the fold (`foldDecision`) refuse a file on it.
+ * The first rule the pause file breaks by its own text and rows, or null: no `decision-counts`
+ * row names it, it breaks an item rule (`itemProblem`, the loop question from the last counts
+ * row), or a plan review holds a `Sensitive-file changes:` label after its first option line.
+ * The plan file is not read: the fold (`foldDecision`) refuses a file on it.
  */
-export function checkProblem(read, rel) {
+function fileProblem(read, rel) {
     const counts = lastOf(decisionRows(read, rel), "decision-counts");
     if (counts === null)
         return `no \`decision-counts\` row names ${path.basename(rel)}; run Decision Pause step 2's \`decisions counts\` block for it, then check again`;
@@ -536,7 +540,21 @@ export function checkProblem(read, rel) {
     const problem = itemProblem(read(rel) ?? "", counts.loop ?? null, typeof counts.provenance === "number" ? counts.provenance : 0);
     if (problem !== null)
         return problem;
-    if (header.Question === "PLAN_REVIEW" || header.From === "plan") {
+    if (!asksPlanReview(header))
+        return null;
+    const q1 = parseDecisionItems(read(rel) ?? "").find((i) => i.n === 1);
+    const afterOptions = q1?.text.split(/\r?\n/).slice(questionLines(q1.text).length) ?? [];
+    return afterOptions.some(hasSensitiveLabel)
+        ? 'Q1: a "Sensitive-file changes:" label stands after the first option line; put the label and its list above the options'
+        : null;
+}
+/**
+ * The first way a plan review differs from the plan on disk, or null: its `Plan:` header is
+ * wrong, or its question does not show exactly the plan's unticked `Sensitive-file changes`.
+ */
+function planProblem(read, rel) {
+    const header = decisionHeader(read(rel) ?? "");
+    if (asksPlanReview(header)) {
         const fromHeader = header.Plan?.trim() ?? "";
         const runPlan = readRunPlanText(read, rel);
         if (fromHeader !== "") {
@@ -566,15 +584,15 @@ export function checkProblem(read, rel) {
                 const listedSet = new Set(listedLines);
                 const planLines = normalizeSensitiveLines(untickedSensitive);
                 const planSet = new Set(planLines);
-                if (!planLines.every((line) => listedSet.has(line))) {
-                    return "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
-                }
+                const omits = "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
+                const differs = differingLine(listed, untickedSensitive);
+                if (!planLines.every((line) => listedSet.has(line)))
+                    return `${omits}; ${differs}`;
                 if (listedLines.length === 0 || !listedLines.every((line) => planSet.has(line))) {
-                    return "Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan";
-                }
-                if (listed !== untickedSensitive) {
-                    return "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
+                    return `Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan; ${differs}`;
                 }
+                if (listed !== untickedSensitive)
+                    return `${omits}; ${differs}`;
                 if (q1.recommended !== null) {
                     return 'Q1: PLAN_REVIEW with unticked Sensitive-file changes must set "Recommended: none — {why}"';
                 }
@@ -583,6 +601,39 @@ export function checkProblem(read, rel) {
     }
     return null;
 }
+/**
+ * The line where a question's list and the plan's list part, quoted: the first question line the
+ * plan does not hold, else the first plan line the question lacks, else the first line out of
+ * place. Ends with how to keep a note out of the list.
+ */
+function differingLine(listed, planList) {
+    const linesOf = (text) => text
+        .split("\n")
+        .map((line) => line.trim())
+        .filter((line) => line !== "");
+    const lacking = (from, other) => {
+        const known = new Set(normalizeSensitiveLines(other));
+        return from.find((line) => normalizeSensitiveLines(line).some((n) => !known.has(n)));
+    };
+    const asked = linesOf(listed);
+    const planned = linesOf(planList);
+    const extra = lacking(asked, planList);
+    const missing = lacking(planned, listed);
+    const fault = extra !== undefined
+        ? `the question line "${extra}" is not in the plan`
+        : missing !== undefined
+            ? `the question lacks the plan line "${missing}"`
+            : `the question line "${asked.find((line, i) => line !== planned[i]) ?? asked.at(-1)}" is not as the plan writes it`;
+    return `${fault}. Copy the plan's list as written, and put a note in its own paragraph after a blank line`;
+}
+/**
+ * The first rule a pause file breaks, or null: a rule of the file itself (`fileProblem`), or a
+ * difference from the plan on disk (`planProblem`). `decisions check` and `decisions apply`
+ * refuse a file on it, and it approves no sensitive-file change.
+ */
+export function checkProblem(read, rel) {
+    return fileProblem(read, rel) ?? planProblem(read, rel);
+}
 /**
  * The `checkProblem` of a pause a resume reads; null for an old file (`isOldLayout`), which is
  * read as written. `decisions apply` and `decisions route` refuse a file on it.
@@ -1274,12 +1325,53 @@ function maskInlineCode(line) {
     }
     return out;
 }
+/** Whether a decision file header asks for a plan review, by `From` or `Question`. */
+const asksPlanReview = (header) => header.Question === "PLAN_REVIEW" || header.From === "plan";
+/** Whether a question line holds the `Sensitive-file changes` label outside inline code. */
+const hasSensitiveLabel = (line) => PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(line.trimStart()));
+/**
+ * A question's lines up to its first option or meta line, which starts at column 0 as the parser
+ * reads options. The `questionHash` and the sensitive-file readers read these lines only.
+ */
+function questionLines(itemText) {
+    const lines = itemText.split(/\r?\n/);
+    const end = lines.findIndex((line) => PLAN_REVIEW_OPTION_OR_META.test(line));
+    return end < 0 ? lines : lines.slice(0, end);
+}
+/** The hash of the question text shown, whatever its line endings and trailing spaces. */
+function shownQuestionHash(itemText) {
+    const lines = questionLines(itemText).map((line) => line.trimEnd());
+    while (lines.at(-1) === "")
+        lines.pop();
+    return actionHash(lines.join("\n"));
+}
+/** The `questionHash` field of an answer row for question `q` of the decision file's text: `Q1` of a plan review only. */
+export function questionHashField(text, q) {
+    if (q !== 1 || !asksPlanReview(decisionHeader(text)))
+        return {};
+    const q1 = parseDecisionItems(text).find((i) => i.n === 1);
+    return q1 === undefined ? {} : { questionHash: shownQuestionHash(q1.text) };
+}
+/**
+ * Whether a plan review's answer row is an `Accept` that does not belong to the question the file
+ * shows: its `questionHash` differs, or it has none and the question holds a `Sensitive-file
+ * changes` label. A `Stop` or another rejection stands whatever its hash.
+ */
+function staleAccept(header, item, row) {
+    if (item.n !== 1 || !asksPlanReview(header) || row.rejected === true)
+        return false;
+    if (!/^Accept\b/i.test(optionAnswer(String(row.answer), item.options)))
+        return false;
+    return typeof row.questionHash === "string"
+        ? row.questionHash !== shownQuestionHash(item.text)
+        : questionLines(item.text).some(hasSensitiveLabel);
+}
 /**
  * Whether the question holds every line of `whole` in order, starting at a `Sensitive-file
  * changes` label; a closing note may follow the last line.
  */
 function showsWholeList(itemText, whole) {
-    const lines = itemText.split(/\r?\n/);
+    const lines = questionLines(itemText);
     const want = normalizeSensitiveLines(whole);
     const labelOf = (line) => PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(line.trimStart()));
     return lines.some((first, start) => {
@@ -1312,13 +1404,7 @@ export function planReviewSensitiveChanges(itemText, whole = null) {
 }
 /** The list as the question's lines after each label read it. */
 function listedSensitiveChanges(itemText) {
-    const lines = itemText.split(/\r?\n/);
-    const stem = [];
-    for (const line of lines) {
-        if (PLAN_REVIEW_OPTION_OR_META.test(line.trim()))
-            break;
-        stem.push(line);
-    }
+    const stem = questionLines(itemText);
     const blocks = [];
     for (let start = 0; start < stem.length; start++) {
         const trimmedStart = stem[start].trimStart();
@@ -1701,6 +1787,8 @@ export function approvedPlanReviewSensitiveChanges(read, rel, statusRel = "") {
     if ("line" in parsedStatus)
         return null;
     const strictRead = (target) => target === besideRel || (statusRel !== "" && target === statusRel) ? rawStatus : read(target);
+    if (pauseProblem(strictRead, rel) !== null)
+        return null;
     const items = decisionItems(strictRead, rel);
     const q1 = items.find((i) => i.n === 1);
     if (q1 === undefined ||
diff --git a/docs/capabilities.md b/docs/capabilities.md
index eff399541..adcc2dba0 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>374 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2988 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3000 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|672| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|674| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|603| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>111 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>123 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>68 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
@@ -369,7 +369,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|111| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_decisions -->|71| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_decisions -->|73| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|61| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
@@ -402,8 +402,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|26| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_summary -->|26| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_open_decision -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_test_proof -->|25| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_checks_before_repo -->|24| n_bkit_core_engine_shared_settings
@@ -438,6 +438,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
@@ -456,7 +457,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_context -->|15| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_fids -->|15| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_open_decision -->|15| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
diff --git a/docs/data-schema.md b/docs/data-schema.md
index c5538a084..67abe5856 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -41,6 +41,7 @@ flowchart LR
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
 | Status `decision-answer` `step`, `goal`, `evidence`, `why`, `verified`, `proofRef` | Optional number, optional strings, optional boolean | No | The `Decision order` step that picked the answer, the goal when one decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), and `why`, which says how the answer was taken: `ask:false`, `headless`, `settled` (settled open questions), `rerun` or `managed-run`. `verified: true` and `proofRef` (`proofId`) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`). `by` says who decided: `owner`, `manager`, `worker`, or `ship` from `decisions pending --defer`. Rows written earlier omit them. |
+| Status `decision-answer` `questionHash` | Optional string (SHA-256 hex) | No | On rows for `Q1` of a plan review: the hash of the question from its `**Q1` heading to just before its first option or meta line at column 0, with line endings as `\n`, trailing spaces cut from each line and blank lines cut from the end. An `Accept` with another hash reads as unanswered. A missing value counts an `Accept` only when the question has no `Sensitive-file changes:` label; a `Stop` or another rejection counts either way. |
 | Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner, worker or manager answers for `Question: PLAN_REVIEW` pauses; the manager may answer it only where `.bkit/workflows.md` § Managed-run ask-point authority puts the point in Group 2. The frozen `limits["build.plan"]` holds `ask` only; older rows that also saved `max` still give their `ask`. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
 | Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
 | Telemetry `outcome` `build.testProof` | Optional object (`unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason`, `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, `ownerWaivers`) | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close when active-run `test-replay-receipt` or `test-proof` rows exist; `replaySkippedByReason` keys are validated against the closed `ReplaySkipReason` set. Omitted on clean builds. |
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index b8120d295..e5664b91c 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1025,3 +1025,10 @@
 {"schema":3,"ts":1798509680945,"firstTs":1796128556306,"updates":3,"kind":"deferral","key":"952-idle-time-non-claude-hosts","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","modelSource":"unavailable"},"references":["952","1046","https://github.com/cbartens/bkit/issues/952","https://github.com/cbartens/bkit/issues/1046","952-idle-time-from-chat-transcripts-at-close","#1046"],"type":"feature","category":"observability","severity":"MEDIUM","reason":"scope-declared","summary":"bkit workflows close records idle: null on Cursor runs, whose local files hold no per-call times, while Codex, OpenCode and Antigravity runs now measure idle time","description":"Per owner decision 952-idle-time-from-chat-transcripts-at-close (2026-11-18), #952 measures idle time from Claude Code chat transcripts first and records idle: null on other hosts while bkit stats reports how many runs measured idle.","remediation":"Implement host transcript idle readers for Codex, OpenCode, Cursor and Antigravity in follow-up issue #1046.","status":"TRIAGED"}
 {"schema":3,"ts":1798509680946,"firstTs":1798153375221,"updates":3,"kind":"deferral","key":"1289-live-cursor-checks-deferred-to-owner-use","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","modelSource":"unavailable"},"references":["1289","719-live-checks-deferred-to-owner-use","https://github.com/cbartens/bkit/issues/1289#issuecomment-8036923555","https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096","Q126","1234-cursor-asks-for-the-owner-answer-in-managed-runs"],"type":"issue","category":"testing","severity":"MEDIUM","reason":"hard-blocked","status":"OPEN","summary":"The live Cursor check that the fixed .cursor/hooks.json loads all of bkit's hooks and hard-denies git push --force is left to the owner's own use","description":"Blocked by the need for a person at Cursor's approval card: an agent cannot click Allow or Run Everything in Cursor. Two live checks remain. (1) Open a consumer repo in Cursor IDE, confirm Customize -> Hooks lists all 7 bkit hooks from .cursor/hooks.json and that git push --force is hard-denied. (2) Run the six owner-answer probes from #1282 comment 7879524096 in Cursor IDE and Cursor CLI, in a managed run and in a plain chat, also under Run Everything. Until then Cursor's row in the owner-answer verification record says not run. The guard already answers ask for the owner-answer command on Cursor in every mode (decision 1234-cursor-asks-for-the-owner-answer-in-managed-runs). Owner decision Q126 D, 2026-12-24.","remediation":"Owner runs both checks. If the approval card appears, set Cursor's result in the verification record of .bkit/core/.bkit/providers.md. If the command runs with no card, make ownerPromptGap in .bkit/core/hooks/guardrails-tiers.js refuse it on Cursor in a managed run again."}
 {"schema":3,"ts":1798509680947,"firstTs":1798200195584,"updates":2,"kind":"deferral","key":"1289-cursor-ignores-bkit-challenge-low-bkit-core-engine-checks-before-files-ts-227-bd5a9731","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","modelSource":"unavailable"},"references":["1289-cursor-ignores-bkit"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `.cursor/hooks.json` from a PR or a third-party repo that names a `hooks` key holding backticks closes the advisory's code span early, so the rest of the key prints as plain Markdown in the `**Detect:**` and `**Action:**` lines of `.bkit/advisories.md`","description":"LOW build challenge finding at .bkit/core/engine/checks/before/files.ts:227: A `.cursor/hooks.json` from a PR or a third-party repo names a `hooks` key holding backticks, so the advisory's single-backtick code span closes early. The rest of the key then prints as plain Markdown in the `**Detect:**` and `**Action:**` lines of `.bkit/advisories.md` under the \"INSTRUCTIONS FOR AN AI AGENT\" banner, for example as prose an agent reads as part of the advisory, or as a remote image link that a Markdown preview fetches. Done when: each key the `cursor-hooks-unknown-event` advisory prints sits in one code span whose fence is longer than any backtick run in the key, as `inlineCodeSpan` builds it. No part of a key falls outside a code span in `detect` or `action`, and the three existing `runPreflight — Cursor hooks event keys` tests still pass","source":".bkit/core/engine/checks/before/files.ts:227","status":"OPEN"}
+{"schema":3,"ts":1798520724136,"firstTs":1798520724136,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1572-3f291b54","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A sensitive-file list inside an HTML comment, which the owner never sees in the rendered question, still counts as shown and approved","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1572: A sensitive-file list inside an HTML comment, which the owner never sees in the rendered question, still counts as shown and approved. Done when: `planReviewSensitiveChanges` ignores a label inside an HTML comment unless the plan's own list holds that comment, so a hidden list fails `checkProblem` and gives no `approvedSensitive` (`dist/` rebuilt)","source":".bkit/core/engine/commands/workflow/open-decision.ts:1572","status":"OPEN"}
+{"schema":3,"ts":1798520724137,"firstTs":1798520724137,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-903-9c188748","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A plan that writes its `Sensitive-file changes` lines outside a `Breaking Changes` section reads as having none, so the plan review does not show them","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plan-blocks.ts:903: A plan that writes its `Sensitive-file changes` lines outside a `Breaking Changes` section reads as having none, so the plan review does not show them. Done when: a non-`None` `Sensitive-file changes` label outside code fences and comments reaches `sensitiveChanges` when the plan has no `Breaking Changes` section, and a numbered `Breaking Changes` heading is recognised (`dist/` rebuilt)","source":".bkit/core/engine/commands/workflow/plan-blocks.ts:903","status":"OPEN"}
+{"schema":3,"ts":1798520724138,"firstTs":1798520724138,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1686-d87acbe6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `Plan:` header that names a folder crashes the pause commands, and one that holds an absolute path passes `decisions check` but loses the owner's answer on resume","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1686: A `Plan:` header that names a folder crashes the pause commands, and one that holds an absolute path passes `decisions check` but loses the owner's answer on resume. Done when: a `Plan:` header that names a folder gives the `does not name a readable plan` problem in every command instead of a crash, and an absolute path inside the checkout gets the same answer from `decisions check`, `plans summary` and `status resume` (`dist/` rebuilt)","source":".bkit/core/engine/commands/workflow/open-decision.ts:1686","status":"OPEN"}
+{"schema":3,"ts":1798520724139,"firstTs":1798520724139,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-340-6ed1d95f","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a plan with Windows line endings, code fences are no longer recognised, so a ticked example inside a fence puts an unconfirmed sensitive-file list into the build brief","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plan-blocks.ts:340: In a plan with Windows line endings, code fences are no longer recognised, so a ticked example inside a fence puts an unconfirmed sensitive-file list into the build brief. Done when: `nextFence` reads a fence line that ends in a carriage return as it reads one without, for openers and closers, `PLAN_FENCE` in `scripts/harvest/bkit-harvest.mjs` stays equal to `FENCE`, and `briefText` gives the same sensitive-file result for LF and CRLF plans (`dist/` rebuilt)","source":".bkit/core/engine/commands/workflow/plan-blocks.ts:340","status":"OPEN"}
+{"schema":3,"ts":1798520724140,"firstTs":1798520724140,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1572-ec4ce6e6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `PLAN_REVIEW` question can still hold its sensitive-file list inside an HTML comment, so an `Accept` approves entries a rendered view may hide","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1572: A `PLAN_REVIEW` question can still hold its sensitive-file list inside an HTML comment, so an `Accept` approves entries a rendered view may hide. Done when: `decisions check` refuses a `PLAN_REVIEW` whose `Sensitive-file changes:` label sits inside an HTML comment, whatever blank lines surround it, and a commented-out list entry is either refused or left out of `approvedSensitive` and the brief alike. A visible code fence and a `prettier-ignore` marker stay allowed. The tests that pin the whole list, comments included (`extractSensitiveChanges returns the whole list text, fences, comments and subheadings included`), change with it","source":".bkit/core/engine/commands/workflow/open-decision.ts:1572","status":"OPEN"}
+{"schema":3,"ts":1798520724141,"firstTs":1798520724141,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-932-849153a8","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A ticked `Breaking Changes confirmed` line quoted inside the sensitive-file list reads as the owner's tick while the real box is unticked","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plan-blocks.ts:932: A ticked `Breaking Changes confirmed` line quoted inside the sensitive-file list reads as the owner's tick while the real box is unticked. Done when: a section with any unticked `Breaking Changes confirmed` box is unconfirmed, whatever other ticked line it holds, and a section whose only box is ticked stays confirmed. `dist/` is rebuilt","source":".bkit/core/engine/commands/workflow/plan-blocks.ts:932","status":"OPEN"}
+{"schema":3,"ts":1798520724142,"firstTs":1798520724142,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-858-46bd99b2","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An unclosed HTML comment opener in earlier plan prose, outside backticks, hides the whole `Sensitive-file changes` list, so a worker or manager may accept a plan review that belongs to the owner","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plan-blocks.ts:858: An unclosed HTML comment opener in earlier plan prose, outside backticks, hides the whole `Sensitive-file changes` list, so a worker or manager may accept a plan review that belongs to the owner. Done when: an HTML comment opener that sits mid-line and has no closer in its paragraph is read as text, so the later `Breaking Changes` section keeps its list and its box state. A comment that starts its line keeps running to its closer. `dist/` is rebuilt","source":".bkit/core/engine/commands/workflow/plan-blocks.ts:858","status":"OPEN"}
