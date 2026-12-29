diff --git a/.bkit/cli.md b/.bkit/cli.md
index 486ab3e99..acc8fcfc4 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -177,7 +177,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
-| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index a881fa91c..0587b119c 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -177,7 +177,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
-| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index c462c7e48..c4d858445 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -12,7 +12,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
-import { ASK_POINTS } from "../../shared/settings";
+import { ASK_POINTS, MANAGER_ANSWER_POINTS, OWNER_ONLY_QUESTIONS } from "../../shared/settings";
 import { parseRuleEntries, ruleBullets } from "../../tools/instructions-sources";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
@@ -2507,3 +2507,40 @@ describe("managed-run ask-point authority", () => {
     }
   });
 });
+
+/** Every string a list or a name-to-point map holds. */
+const pointsOf = (v: unknown): string[] =>
+  typeof v === "string"
+    ? [v]
+    : Array.isArray(v)
+      ? v.flatMap(pointsOf)
+      : v !== null && typeof v === "object"
+        ? Object.values(v).flatMap(pointsOf)
+        : [];
+
+const askKey = (point: string): string => (point.startsWith("ask:") ? point : `ask:${point}`);
+
+describe("who-may-answer points", () => {
+  it("the engine's who-may-answer points match the authority table groups", () => {
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+    const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
+    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
+    const byPoint = new Map(rows.map((r) => [r.point, r]));
+
+    const managerPoints = pointsOf(MANAGER_ANSWER_POINTS);
+    expect(managerPoints.length).toBeGreaterThanOrEqual(4);
+    for (const point of managerPoints) {
+      const key = askKey(point);
+      expect(byPoint.get(key)?.group, `${key} must be a Group 2 row`).toBe("2");
+    }
+
+    const ownerPoints = pointsOf(OWNER_ONLY_QUESTIONS);
+    expect(ownerPoints.length).toBeGreaterThanOrEqual(4);
+    for (const point of ownerPoints) {
+      expect(byPoint.get(point)?.group, `${point} must be a Group 4 row`).toBe("4");
+    }
+    expect(Object.keys(OWNER_ONLY_QUESTIONS).sort()).toEqual(
+      ["CHANGED_TESTS", "CHECK_HARM", "PLAN_REVIEW", "UNPROVEN", "UNSETTLED"].sort(),
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 0aafec345..97796d440 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -12,6 +12,7 @@ import {
   decisionsCommand,
   EXIT_BAD_DECISION,
   EXIT_HARD_BLOCKERS,
+  EXIT_OWNER_ONLY,
 } from "./decisions";
 import { EXIT_ROW_REFUSED } from "./ledgers";
 import { decisionHeader, decisionItems, openDecision, parseDecisionItems } from "./open-decision";
@@ -2692,6 +2693,7 @@ describe("bkit decisions apply --by=worker", () => {
       3,
       EXIT_HARD_BLOCKERS,
       EXIT_BAD_DECISION,
+      EXIT_OWNER_ONLY,
       EXIT_ROW_REFUSED,
     ]);
     expect(apply.exitCodes?.[EXIT_BAD_DECISION]).toContain("decisions check");
@@ -5050,6 +5052,66 @@ describe("bkit decisions route", () => {
     expect(lines[0]).not.toContain('"by":"owner"');
   });
 
+  it("a manager Try again at a used-up verify loop grants one more fix round", async () => {
+    const decisionRel = "docs/plans/202610/logs/7-x/build-decision-1-1.md";
+    const pause = [
+      "Question: VERIFY_GAPS",
+      "From: verify",
+      "Group: 1",
+      "Verify attempt: 2",
+      "",
+      "**Q2 — Task 2 gap:** MEDIUM: gap remains. Accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: B) Fix now — step 1: fix required",
+      "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
+      "",
+    ].join("\n");
+    const f = fixture({
+      pause,
+      limits: { "build.verify": { ask: true, max: 2 } },
+      rows: (sha) => [
+        rowOf("build-plan-verify", 4, sha, { group: 1 }),
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: at(5),
+          file: decisionRel,
+          sourceChanged: false,
+          loop: {
+            title: "Verify",
+            question: "decide the items below instead of another round?",
+            options: ["Try again", "Decide"],
+            recommended: "Decide",
+            reason: "another round is unlikely to help",
+          },
+        },
+      ],
+    });
+    const run1 = path.join(f.root, ".git", "bkit-outbox", "manage", "1");
+    fs.mkdirSync(run1, { recursive: true });
+    fs.writeFileSync(path.join(run1, "active"), "7-x\n");
+
+    const applied = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${f.file}`,
+        "--answer=Q1=A",
+        "--step=2",
+        "--reason=the gap needs one more round",
+      ],
+      f.root,
+    );
+    expect(applied.code, applied.err).toBe(0);
+    const routed = await f.route();
+    expect(routed.code, routed.err).toBe(0);
+    expect(routed.json).toMatchObject({ granted: true });
+    expect(f.allowances()).toHaveLength(1);
+    expect(f.allowances()[0]).toMatchObject({ workflow: "build", point: "build.verify" });
+  });
+
   it("decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once", async () => {
     const cases: Array<{
       name: string;
@@ -6790,6 +6852,84 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
     });
     expect(readAllowances(status)).toHaveLength(0);
   });
+
+  it.each([
+    [
+      "UNSETTLED",
+      "summary",
+      unsettledItems.slice(0, 1),
+      "Try again — grant more challenge rounds",
+      "workflow:build.unsettled",
+    ],
+    [
+      "CHECK_HARM",
+      "challenge",
+      [
+        {
+          title: "C1-1 [src/a.ts:10]",
+          body: "Reproducing check may modify external state. Run it?",
+          options: [
+            "A) Run check — run the command",
+            "B) Skip check — leave unsettled",
+            "C) Stop — end the build here",
+          ],
+        },
+      ],
+      "Run check — run the command",
+      "workflow:build.check-harm",
+    ],
+  ])(
+    "apply --by=manager refuses an owner-only pause and route still waits for the owner",
+    async (question, from, items, answer, point) => {
+      const f = setupChallengePause({
+        question: question as "UNSETTLED" | "CHECK_HARM",
+        from: from as "summary" | "challenge",
+        items,
+        answers: [],
+      });
+      const run1 = path.join(f.root, ".git", "bkit-outbox", "manage", "1");
+      fs.mkdirSync(run1, { recursive: true });
+      fs.writeFileSync(path.join(run1, "active"), "7-x\n");
+      await countAndAnswer(f.root, f.status, f.file, []);
+
+      const applied = await run(
+        [
+          "decisions",
+          "apply",
+          "--by=manager",
+          `--file=${f.file}`,
+          "--answer=Q1=A",
+          "--step=1",
+          "--reason=nothing blocks it",
+        ],
+        f.root,
+      );
+      expect(applied.code).toBe(7);
+      const said = `${JSON.stringify(applied.json)}${applied.err}`;
+      expect(said).toContain(point);
+      expect(said).toContain("Q1");
+      expect(fs.readFileSync(f.status, "utf-8")).not.toContain('"by":"manager"');
+
+      // A manager row that reached the log anyway never continues the pause.
+      fs.appendFileSync(
+        f.status,
+        `${JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-10-01T00:06:00Z",
+          file: path.relative(f.root, f.file),
+          q: 1,
+          by: "manager",
+          why: "managed-run",
+          answer,
+        })}\n`,
+      );
+      const routed = await run(["decisions", "route", `--file=${f.file}`], f.root);
+      expect(routed.json?.step).not.toBe("build-challenge");
+      expect(routed.json?.granted).not.toBe(true);
+      expect(readAllowances(f.status)).toHaveLength(0);
+    },
+  );
 });
 
 describe("From: plan Decision Pause routing and deferral", () => {
@@ -7192,3 +7332,264 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(fs.readFileSync(status, "utf-8")).toBe(before);
   });
 });
+
+describe("bkit decisions apply --by=manager", () => {
+  const LOOP = {
+    title: "Verify",
+    question: "decide the items below instead of another round?",
+    options: ["Try again", "Decide"],
+    recommended: "Decide",
+    reason: "another round is unlikely to help",
+  };
+  const PLAN = "docs/plans/202610/7-x-plan.md";
+
+  /** A managed run's `active` marker beside the checkout's git dir, listing `fid`. */
+  const bind = (root: string, fid = "7-x") => {
+    const dir = path.join(root, ".git", "bkit-outbox", "manage", "1");
+    fs.mkdirSync(dir, { recursive: true });
+    fs.writeFileSync(path.join(dir, "active"), `${fid}\n`);
+  };
+
+  const gap = (n: number, title: string, rec: string, extra: string[] = []) => [
+    `**Q${n} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
+    "A) Accept — the item is recorded as accepted",
+    "B) Fix now — a fix task is added to the plan",
+    ...extra,
+    `Recommended: ${rec}`,
+    "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
+    "",
+  ];
+
+  /** A counted pause file with the given header lines and item lines; returns its path. */
+  const pauseFile = (logs: string, headers: string[], items: string[], loop = false) => {
+    const file = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(file, [...headers, "", ...items].join("\n"), "utf-8");
+    if (loop) countsRow(logs, file, LOOP);
+    else bareCountsRow(logs, file);
+    return file;
+  };
+
+  /** A plan with one challenge task per `[task, severity]`, all `Fixable: true`. */
+  const writePlan = (root: string, tasks: Array<[number, string]>) => {
+    fs.mkdirSync(path.join(root, "docs/plans/202610"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, PLAN),
+      [
+        "# Plan",
+        "",
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: findings",
+        ...tasks.flatMap(([n, sev]) => [
+          `<!-- bkit:task ${n} start -->`,
+          `- [ ] **TASK ${n}:** a finding`,
+          `  **Severity:** ${sev} · **Fixable:** true · **Location:** \`src/a.ts:10\` · **Round:** 1`,
+          "  - **DONE WHEN:** it is fixed",
+          `<!-- bkit:task ${n} end -->`,
+          "",
+        ]),
+        "<!-- bkit:group 1 end -->",
+        "",
+      ].join("\n"),
+    );
+  };
+
+  const manager = (root: string, file: string, ...extra: string[]) =>
+    run(["decisions", "apply", "--by=manager", `--file=${file}`, ...extra], root);
+  const answerRows = (file: string) => statusRows(file).filter((r) => r.type === "decision-answer");
+  const said = (r: { json: unknown; err: string }) => `${JSON.stringify(r.json)}${r.err}`;
+
+  const verifyPause = (logs: string) =>
+    pauseFile(
+      logs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1", "Verify attempt: 2"],
+      gap(2, "Task 2 gap", "B) Fix now — step 1: fix required"),
+      true,
+    );
+
+  it("apply --by=manager answers a verify loop question in a bound managed run", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = verifyPause(logs);
+    const before = fs.readFileSync(file, "utf-8");
+    const r = await manager(
+      root,
+      file,
+      "--answer=Q1=A",
+      "--step=2",
+      "--reason=another round is cheaper than a decision",
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(file);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      q: 1,
+      by: "manager",
+      why: "managed-run",
+      step: 2,
+      reason: "another round is cheaper than a decision",
+    });
+    expect(String(rows[0]!.answer)).toMatch(/^Try again/);
+    expect(String(rows[0]!.point)).toContain("build.verify");
+    expect(rows[0]!.goal).toBeUndefined();
+    expect(fs.readFileSync(file, "utf-8")).toBe(before);
+  });
+
+  it("apply --by=manager refuses when no active marker lists the FID", async () => {
+    const { root, logs } = checkout();
+    const file = verifyPause(logs);
+    const none = await manager(root, file, "--answer=Q1=A", "--step=2", "--reason=go");
+    expect(none.code).toBe(2);
+    expect(said(none)).toContain("no active managed run lists");
+    bind(root, "9-other");
+    const other = await manager(root, file, "--answer=Q1=A", "--step=2", "--reason=go");
+    expect(other.code).toBe(2);
+    expect(said(other)).toContain("no active managed run lists");
+    expect(answerRows(file)).toEqual([]);
+  });
+
+  it("apply --by=manager needs --step and --goal at step 6", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = verifyPause(logs);
+    const noStep = await manager(root, file, "--answer=Q1=A", "--reason=go");
+    expect(noStep.code).toBe(2);
+    expect(said(noStep)).toContain("--step");
+    const noGoal = await manager(root, file, "--answer=Q1=A", "--step=6", "--reason=go");
+    expect(noGoal.code).toBe(2);
+    expect(said(noGoal)).toContain("--goal");
+    expect(answerRows(file)).toEqual([]);
+    const ok = await manager(
+      root,
+      file,
+      "--answer=Q1=A",
+      "--step=6",
+      "--goal=Fewer tokens",
+      "--reason=go",
+    );
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(file)).toEqual([
+      expect.objectContaining({ q: 1, by: "manager", step: 6, goal: "Fewer tokens" }),
+    ]);
+  });
+
+  it("apply --by=manager records Accept as Accept (assumed)", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [[3, "MEDIUM"]]);
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
+    );
+    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(file);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({ q: 1, by: "manager", why: "managed-run", assumed: true });
+    expect(String(rows[0]!.answer)).toMatch(/^Accept \(assumed\)/);
+  });
+
+  it("apply --by=manager refuses a plan review and names ask:build.plan", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = pauseFile(
+      logs,
+      ["Question: PLAN_REVIEW", "From: plan"],
+      [
+        "**Q1 — Plan review:** the plan is ready to build. Accept it?",
+        "A) Accept — the plan is built",
+        "B) Stop — the run ends here",
+        "Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=ready");
+    expect(r.code).toBe(7);
+    expect(said(r)).toContain("ask:build.plan");
+    expect(said(r)).toContain("Q1");
+    expect(answerRows(file)).toEqual([]);
+  });
+
+  it("apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [[3, "MEDIUM"]]);
+    const planPath = path.join(root, PLAN);
+    fs.writeFileSync(
+      planPath,
+      [
+        "# Plan",
+        "",
+        "```markdown",
+        "<!-- bkit:task 3 start -->",
+        "- [ ] **TASK 3:** a finding",
+        "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10` · **Round:** 1",
+        "<!-- bkit:task 3 end -->",
+        "```",
+        "",
+        fs.readFileSync(planPath, "utf-8"),
+      ].join("\n"),
+    );
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
+    );
+    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
+    expect(r.code, r.err).toBe(0);
+    expect(answerRows(file)).toEqual([
+      expect.objectContaining({ q: 1, by: "manager", assumed: true }),
+    ]);
+  });
+
+  it("apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [[4, "HIGH"]]);
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      gap(1, "Task 4 [src/b.ts:2]", "B) Fix now — step 1: a secret reaches the log"),
+    );
+    const accept = await manager(root, file, "--answer=Q1=A", "--step=1", "--reason=fine");
+    expect(accept.code).toBe(7);
+    expect(said(accept)).toContain("workflow:build.hard-blocker-accept");
+    expect(answerRows(file)).toEqual([]);
+    const fix = await manager(root, file, "--answer=Q1=B", "--step=1", "--reason=a secret leaks");
+    expect(fix.code, fix.err).toBe(0);
+    expect(answerRows(file)).toEqual([
+      expect.objectContaining({ q: 1, by: "manager", why: "managed-run" }),
+    ]);
+    expect(String(answerRows(file)[0]!.answer)).toMatch(/^Fix now/);
+  });
+
+  it("apply --by=manager writes no row when one answer in the call is owner only", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [
+      [3, "MEDIUM"],
+      [4, "HIGH"],
+    ]);
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      [
+        ...gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
+        ...gap(2, "Task 4 [src/b.ts:2]", "B) Fix now — step 1: a secret reaches the log"),
+      ],
+    );
+    const r = await manager(
+      root,
+      file,
+      "--answer=Q1=A",
+      "--answer=Q2=A",
+      "--step=5",
+      "--reason=both are minor",
+    );
+    expect(r.code).toBe(7);
+    expect(said(r)).toContain("workflow:build.hard-blocker-accept");
+    expect(said(r)).toContain("Q2");
+    expect(answerRows(file)).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index dec5d4e3f..638e3f965 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -91,6 +91,7 @@ import {
   tickCarriedVerifyTasks,
   tickDecisionTasks,
   undecidedBesidesLoop,
+  whoMayAnswer,
   type DecisionItem,
 } from "./open-decision.js";
 import { classifyAt, headlessRun } from "./runtime.js";
@@ -112,6 +113,9 @@ import {
 /** Exit code: `apply --by=worker` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 
+/** Exit code: `apply --by=manager` was given an answer only the owner may give; nothing was written. */
+export const EXIT_OWNER_ONLY = 7;
+
 /** The option list as it is written: `A) {A} / B) {B}`. */
 const letteredOptions = (options: string[]): string =>
   options.map((o, i) => `${letterAt(i)}) ${o}`).join(" / ");
@@ -1307,14 +1311,14 @@ export const decisionsCommand: CommandSpec = {
     },
     apply: {
       summary:
-        "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
+        "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
       use: "workflow",
       flags: [
         { name: "file", type: "string", required: true, help: "the decision file" },
         {
           name: "by",
           type: "string",
-          help: "owner | worker; leave it off only for a lone --fix-task",
+          help: "owner | manager | worker; leave it off only for a lone --fix-task",
         },
         {
           name: "point",
@@ -1328,13 +1332,24 @@ export const decisionsCommand: CommandSpec = {
           name: "answer",
           type: "string",
           repeatable: true,
-          help: "--by=owner: one answer, Q{n}={option letter}, e.g. Q2=B; repeat for each question",
+          help: "--by=owner or --by=manager: one answer, Q{n}={option letter}, e.g. Q2=B; repeat for each question",
+        },
+        {
+          name: "step",
+          type: "string",
+          help: "--by=manager: the Decision order step (1-6) that decided",
+        },
+        { name: "goal", type: "string", help: "--by=manager at step 6: the goal that decided" },
+        {
+          name: "reason",
+          type: "string",
+          help: "--by=manager: why the manager chose it, one line",
         },
         {
           name: "fix-task",
           type: "string",
           repeatable: true,
-          help: "--by=owner with --answer: Q{n}={task number} for a question answered Fix now in the same call; alone, with no --by, for a Fix now already recorded, keeping who answered it",
+          help: "--by=owner or --by=manager with --answer: Q{n}={task number} for a question answered Fix now in the same call; alone, with no --by, for a Fix now already recorded, keeping who answered it",
         },
         {
           name: "reason-file",
@@ -1365,6 +1380,8 @@ export const decisionsCommand: CommandSpec = {
           "--by=worker: hard blockers remain (headless → Failure Path; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
         [EXIT_BAD_DECISION]:
           "nothing applied, as `problem` says: the file fails `decisions check`; no row written",
+        [EXIT_OWNER_ONLY]:
+          "--by=manager: an answer only the owner may give (or an unclassified pause); nothing written for any answer in the call",
         [EXIT_ROW_REFUSED]: "--by=owner --confirm: decisions.jsonl refused the decision row",
       },
       run: (ctx) => {
@@ -1372,6 +1389,10 @@ export const decisionsCommand: CommandSpec = {
         const pause = pauseOf(file);
         const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
         const statusNow = () => pauseStatus(readIf, file);
+        if (by !== "manager")
+          for (const name of ["step", "goal", "reason"])
+            if (ctx.flags[name] !== undefined)
+              throw new CommandError(EXIT.USAGE, `unknown flag --${name}`);
         if (by === "worker") {
           if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
             throw new CommandError(EXIT.USAGE, "--by=worker needs --point (a build.* point)");
@@ -1482,14 +1503,33 @@ export const decisionsCommand: CommandSpec = {
               EXIT.USAGE,
               "--by must be owner, manager or worker; leave it off only for a lone --fix-task",
             );
-        } else if (by !== "owner") {
+        } else if (by !== "owner" && by !== "manager") {
           throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker");
-        } else if (by === "owner" && loneFixTask) {
+        } else if (loneFixTask) {
           throw new CommandError(
             EXIT.USAGE,
             "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it",
           );
         }
+        const fid = path.basename(path.dirname(file));
+        let managerFlags: { step?: number; goal?: string; reason: string } | null = null;
+        if (by === "manager") {
+          if (managedRunFor(ctx.cwd, fid) === null)
+            throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
+          if (answers.length === 0)
+            throw new CommandError(EXIT.USAGE, "--by=manager needs --answer=Q{n}={letter}");
+          if (confirmation || reasonFile !== undefined)
+            throw new CommandError(
+              EXIT.USAGE,
+              "--by=manager takes --answer, not --confirm, --reject, --q or --reason-file",
+            );
+          if (ctx.flags.step === undefined)
+            throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
+          managerFlags = {
+            ...stepFlags(ctx.flags.step, ctx.flags.goal),
+            reason: lineFlag("reason", ctx.flags.reason),
+          };
+        }
         // The full check the fold applies, so a row is written exactly when it counts. An old
         // file passes.
         const refused = pauseProblem(readIf, file);
@@ -1538,6 +1578,53 @@ export const decisionsCommand: CommandSpec = {
               );
             tasks.set(q, task);
           }
+          if (managerFlags !== null) {
+            const { reason, ...why } = managerFlags;
+            const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+            const readAt = (rel: string) => readIf(path.resolve(top, rel));
+            const denied = [...picked].flatMap(([q, option]) => {
+              const who = whoMayAnswer(
+                readAt,
+                file,
+                pause.items.find((i) => i.n === q)!,
+                option,
+              );
+              return who.by === "owner" ? [{ q, option, point: who.point }] : [];
+            });
+            if (denied.length > 0) {
+              const lines = denied.map((d) => `Q${d.q} ${d.option}: owner only (${d.point})`);
+              ctx.emit({ status: statusNow(), refused: denied });
+              ctx.log(`only the owner may answer: ${lines.join("; ")}`);
+              return EXIT_OWNER_ONLY;
+            }
+            const runtime = classifyAt(ctx.cwd);
+            for (const [q, option] of picked) {
+              const it = pause.items.find((i) => i.n === q)!;
+              const accepted = option === "Accept";
+              answerRow(
+                file,
+                ctx.cwd,
+                q,
+                accepted
+                  ? `Accept (assumed) \u2014 ${reason} (manager, ${runtime}, ${today()})`
+                  : `${option} \u2014 ${reason} (manager, ${today()})`,
+                "manager",
+                {
+                  why: "managed-run",
+                  point: whoMayAnswer(readAt, file, it, option).point.replace(/^ask:/, ""),
+                  question: it.title,
+                  chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
+                  reason,
+                  ...why,
+                  runtime,
+                  ...(accepted ? { assumed: true } : {}),
+                  ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
+                },
+              );
+            }
+            ctx.emit({ status: statusNow(), decisionKey: null });
+            return EXIT.OK;
+          }
           for (const [q, option] of picked) {
             const prev = pause.items.find((i) => i.n === q);
             const rejectedAssumed =
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index f9fbb9327..f89795eb3 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -23,6 +23,7 @@ import {
   statusOf,
   suppressedPlanReviewFiles,
   undecidedBesidesLoop,
+  whoMayAnswer,
 } from "./open-decision.js";
 
 const tmpDirs: string[] = [];
@@ -1223,3 +1224,275 @@ describe("hasOwnerPlanReview", () => {
     expect(calls).not.toContain("");
   });
 });
+
+const WHO_PLAN = "docs/plans/202612/x-plan.md";
+
+/** A plan with one challenge task block per `[task, severity, fixable]`. */
+const whoPlan = (tasks: Array<[number, string, boolean]>) =>
+  [
+    "<!-- bkit:group 1 start -->",
+    "### TASK GROUP 1: findings",
+    ...tasks.map(([n, sev, fix]) =>
+      [
+        `<!-- bkit:task ${n} start -->`,
+        `- [ ] **TASK ${n}:** a finding`,
+        `  **Severity:** ${sev} · **Fixable:** ${fix} · **Location:** \`src/a.ts:10\` · **Round:** 1`,
+        "  - **DONE WHEN:** it is fixed",
+        `<!-- bkit:task ${n} end -->`,
+      ].join("\n"),
+    ),
+    "<!-- bkit:group 1 end -->",
+  ].join("\n");
+
+const whoItem = (n: number, title: string, rec: string, opts = ["Accept", "Fix now"]) =>
+  [
+    `**Q${n} — ${title}:** something to decide. Accept it?`,
+    ...opts.map((o, k) => `${String.fromCharCode(65 + k)}) ${o} — what it does`),
+    `Recommended: ${rec}`,
+    "Default if unanswered: the run waits for you",
+    "",
+  ].join("\n");
+
+/** A pause file under a tree: header, items, an optional loop `decision-counts` row, an optional plan. */
+function whoPause(o: {
+  question: string;
+  from: string;
+  items: string[];
+  loop?: boolean;
+  plan?: string;
+}) {
+  const dir = pauseDir(
+    [
+      `Question: ${o.question}`,
+      `From: ${o.from}`,
+      `Plan: ${WHO_PLAN}`,
+      "Group: 1",
+      "",
+      ...o.items,
+    ].join("\n"),
+  );
+  fs.writeFileSync(
+    path.join(dir.logDir, "status.jsonl"),
+    [startRow(true), ...(o.loop === true ? [countsRow()] : [])]
+      .map((r) => JSON.stringify(r))
+      .join("\n") + "\n",
+  );
+  if (o.plan !== undefined) {
+    fs.mkdirSync(path.join(dir.tree, path.dirname(WHO_PLAN)), { recursive: true });
+    fs.writeFileSync(path.join(dir.tree, WHO_PLAN), o.plan);
+  }
+  const items = decisionItems(dir.read, dir.rel);
+  const item = (n: number) => items.find((i) => i.n === n)!;
+  return { ...dir, item };
+}
+
+describe("whoMayAnswer", () => {
+  it("a verify loop question is the manager's for every option", () => {
+    for (const [question, from, point] of [
+      ["VERIFY_GAPS", "verify", "build.verify"],
+      ["VERIFY_GAPS", "holistic", "build.holistic"],
+      ["TESTS_LOOP", "tests", "build.tests"],
+    ] as const) {
+      const d = whoPause({
+        question,
+        from,
+        loop: true,
+        items: [whoItem(2, "Task 3", "B) Fix now — step 1: it is broken")],
+      });
+      const q1 = d.item(1);
+      expect(q1.options.length).toBeGreaterThan(0);
+      for (const option of q1.options) {
+        const who = whoMayAnswer(d.read, d.rel, q1, option);
+        expect(who.by, `${from} ${option}`).toBe("manager");
+        expect(who.point).toContain(point);
+      }
+    }
+  });
+
+  it("a verify gap is the manager's to fix and the owner's to accept", () => {
+    const d = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      loop: true,
+      items: [whoItem(2, "Task 3", "B) Fix now — step 1: it is broken")],
+    });
+    const q2 = d.item(2);
+    const fix = whoMayAnswer(d.read, d.rel, q2, "Fix now");
+    expect(fix.by).toBe("manager");
+    expect(fix.point).toContain("build.verify");
+    expect(whoMayAnswer(d.read, d.rel, q2, "Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+  });
+
+  it("a challenge Accept is the manager's for MEDIUM and the owner's for HIGH", () => {
+    const d = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: whoPlan([
+        [3, "MEDIUM", true],
+        [4, "HIGH", true],
+        [5, "LOW", true],
+        [6, "MEDIUM", false],
+      ]),
+      items: [
+        whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped"),
+        whoItem(3, "Task 4 [src/a.ts:10]", "B) Fix now — step 1: unsafe"),
+        whoItem(4, "Task 5 [src/a.ts:10]", "A) Accept — step 5: minor"),
+        whoItem(5, "Task 6 [src/a.ts:10]", "A) Accept — step 5: minor"),
+      ],
+    });
+    const accept = (n: number) => whoMayAnswer(d.read, d.rel, d.item(n), "Accept");
+    expect(accept(2).by).toBe("manager");
+    expect(accept(2).point).toContain("build.challenge");
+    expect(accept(3)).toEqual({ by: "owner", point: "workflow:build.hard-blocker-accept" });
+    expect(accept(4).by).toBe("manager");
+    expect(accept(5).by).toBe("owner");
+    const fix = whoMayAnswer(d.read, d.rel, d.item(3), "Fix now");
+    expect(fix.by).toBe("manager");
+    expect(fix.point).toContain("build.challenge");
+  });
+
+  it("whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example", () => {
+    const fenced = [
+      "# Plan",
+      "",
+      "An example block:",
+      "",
+      "```markdown",
+      "<!-- bkit:task 3 start -->",
+      "- [ ] **TASK 3:** a finding",
+      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10` · **Round:** 1",
+      "<!-- bkit:task 3 end -->",
+      "```",
+      "",
+      whoPlan([[3, "MEDIUM", true]]),
+      "",
+    ].join("\n");
+    const d = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: fenced,
+      items: [whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped")],
+    });
+    const accept = whoMayAnswer(d.read, d.rel, d.item(2), "Accept");
+    expect(accept.by).toBe("manager");
+    expect(accept.point).toContain("build.challenge");
+  });
+
+  it("a challenge finding with no readable severity is the owner's to accept", () => {
+    const items = [whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped")];
+    const missingPlan = whoPause({ question: "CHALLENGE", from: "verify", items });
+    expect(whoMayAnswer(missingPlan.read, missingPlan.rel, missingPlan.item(2), "Accept").by).toBe(
+      "owner",
+    );
+    const noTask = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: whoPlan([[9, "MEDIUM", true]]),
+      items,
+    });
+    expect(whoMayAnswer(noTask.read, noTask.rel, noTask.item(2), "Accept").by).toBe("owner");
+    const noSeverity = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: "<!-- bkit:task 3 start -->\n- [ ] **TASK 3:** a finding\n<!-- bkit:task 3 end -->\n",
+      items,
+    });
+    expect(whoMayAnswer(noSeverity.read, noSeverity.rel, noSeverity.item(2), "Accept").by).toBe(
+      "owner",
+    );
+  });
+
+  it("an item with no recommended option is the owner's for every option", () => {
+    const d = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [
+        whoItem(2, "Task 3", "none — only the owner may decide this", [
+          "Accept",
+          "Fix now",
+          "Stop",
+        ]),
+      ],
+    });
+    const q2 = d.item(2);
+    expect(q2.recommended).toBeNull();
+    for (const option of q2.options) {
+      expect(whoMayAnswer(d.read, d.rel, q2, option)).toEqual({
+        by: "owner",
+        point: "workflow:build.hard-blocker-accept",
+      });
+    }
+  });
+
+  it("a Sensitive files item is the owner's for every option", () => {
+    const d = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [
+        whoItem(2, "Task 3 — .github/workflows/ci.yml — Sensitive files", "B) Fix now — step 1: x"),
+      ],
+    });
+    const q2 = d.item(2);
+    for (const option of q2.options) {
+      expect(whoMayAnswer(d.read, d.rel, q2, option)).toEqual({
+        by: "owner",
+        point: "workflow:build.sensitive-file",
+      });
+    }
+  });
+
+  it("a plan review is the owner's and names ask:build.plan", () => {
+    const d = whoPause({
+      question: "PLAN_REVIEW",
+      from: "plan",
+      items: [
+        whoItem(1, "Plan review", "A) Accept — step 5: the plan is ready", ["Accept", "Stop"]),
+      ],
+    });
+    for (const option of ["Accept", "Stop"]) {
+      expect(whoMayAnswer(d.read, d.rel, d.item(1), option)).toEqual({
+        by: "owner",
+        point: "ask:build.plan",
+      });
+    }
+  });
+
+  it("an unknown pause question is the owner's and reads unclassified", () => {
+    const d = whoPause({
+      question: "SOMETHING_NEW",
+      from: "verify",
+      items: [whoItem(2, "Task 3", "B) Fix now — step 1: x")],
+    });
+    for (const option of d.item(2).options) {
+      expect(whoMayAnswer(d.read, d.rel, d.item(2), option)).toEqual({
+        by: "owner",
+        point: "unclassified",
+      });
+    }
+  });
+
+  it("each owner-only pause question names its table point", () => {
+    const cases: Array<[string, string, string[], string]> = [
+      ["CHECK_HARM", "verify", ["Run check", "Skip check", "Stop"], "workflow:build.check-harm"],
+      ["UNSETTLED", "verify", ["Try again", "Stop"], "workflow:build.unsettled"],
+      ["UNPROVEN", "tests", ["Accept", "Stop"], "workflow:build.test-exception"],
+      ["CHANGED_TESTS", "summary", ["Accept", "Stop"], "workflow:build.test-exception"],
+    ];
+    for (const [question, from, opts, point] of cases) {
+      const d = whoPause({
+        question,
+        from,
+        items: [whoItem(2, "Task 3", `A) ${opts[0]} — step 5: fine`, opts)],
+      });
+      for (const option of opts) {
+        expect(whoMayAnswer(d.read, d.rel, d.item(2), option), `${question} ${option}`).toEqual({
+          by: "owner",
+          point,
+        });
+      }
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 9a8b70043..6f24ac6e4 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -20,13 +20,14 @@ import {
   type StatusRow,
 } from "../../ledgers/status.js";
 import { CommandError, runGit } from "../lib.js";
-import { doneTasks, parsePlanBlocks } from "./plan-blocks.js";
+import { doneTasks, parsePlanBlocks, SEVERITY } from "./plan-blocks.js";
 import {
   activeRunRows,
   normalizeLocation,
   snapshotFindings,
   type SnapshotFinding,
 } from "./review-findings.js";
+import { MANAGER_ANSWER_POINTS, OWNER_ONLY_QUESTIONS } from "../../shared/settings.js";
 import { headlessRun } from "./runtime.js";
 
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
@@ -1189,6 +1190,53 @@ export const BARE_COUNT_QUESTIONS = [
   "PLAN_REVIEW",
 ];
 
+/** Who may record an answer to one option of a build pause, and the authority table row that says so. */
+export interface WhoMayAnswer {
+  by: "manager" | "owner";
+  point: string;
+}
+
+const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
+
+/**
+ * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: the
+ * loop question and every fix, stop or retry on a verify, holistic, tests or challenge pause go to
+ * the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an owner-only pause
+ * question, an unknown question and a challenge finding the manager may not accept go to the owner.
+ */
+export function whoMayAnswer(
+  read: ReadText,
+  rel: string,
+  item: DecisionItem,
+  option: string,
+): WhoMayAnswer {
+  const folded = foldDecision(read, rel);
+  const { Question: question = "", From: from = "", Plan: plan = "" } = folded.header;
+  const ownerOnly = (OWNER_ONLY_QUESTIONS as Record<string, string>)[question];
+  if (ownerOnly !== undefined) return { by: "owner", point: ownerOnly };
+  const entry = (MANAGER_ANSWER_POINTS as Record<string, string | Record<string, string>>)[
+    question
+  ];
+  const managerPoint = typeof entry === "string" ? entry : entry?.[from];
+  if (managerPoint === undefined) return { by: "owner", point: "unclassified" };
+  if (/\bSensitive files\b/i.test(item.title)) {
+    return { by: "owner", point: "workflow:build.sensitive-file" };
+  }
+  const manager: WhoMayAnswer = { by: "manager", point: `ask:${managerPoint}` };
+  const owner: WhoMayAnswer = { by: "owner", point: HARD_BLOCKER_POINT };
+  if (item.recommended === null) return owner;
+  if (loopItemOf(folded.items, folded.hasLoop)?.n === item.n) return manager;
+  if (bareName(option.trim()) !== "Accept") return manager;
+  if (question !== "CHALLENGE") return owner;
+  const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
+  const text = plan === "" ? null : read(plan);
+  if (task === null || text === null) return owner;
+  const block = parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
+  const severity = block === undefined ? undefined : SEVERITY.exec(block)?.[1];
+  const fixable = block !== undefined && /\*\*Fixable:\*\*\s*true\b/.test(block);
+  return (severity === "MEDIUM" || severity === "LOW") && fixable ? manager : owner;
+}
+
 /** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
 export const isPlanReviewHeader = (header: Record<string, string>): boolean =>
   header.From === "plan" && header.Question === "PLAN_REVIEW";
diff --git a/.bkit/core/engine/commands/workflow/plan-blocks.ts b/.bkit/core/engine/commands/workflow/plan-blocks.ts
index c7c6b8be8..ea50b348b 100644
--- a/.bkit/core/engine/commands/workflow/plan-blocks.ts
+++ b/.bkit/core/engine/commands/workflow/plan-blocks.ts
@@ -31,6 +31,9 @@ export const PLAN_FIELDS = [
 ] as const;
 export type PlanField = (typeof PLAN_FIELDS)[number];
 
+/** A challenge or review task's `**Severity:**` meta value. */
+export const SEVERITY = /\*\*Severity:\*\*\s*(CRITICAL|HIGH|MEDIUM|LOW)\b/;
+
 /** Why every plan reader (`tests`, `tasks`, `ledgers triage`) refuses a plan with no task blocks. */
 export const NO_MARKERS_REASON =
   "this plan has no task markers; run /bkit-build again to convert it";
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 6fb45da5d..99821e2a5 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -19,7 +19,7 @@ import {
   type DecisionItem,
   type RerunFrom,
 } from "./open-decision.js";
-import { parsePlanBlocks } from "./plan-blocks.js";
+import { parsePlanBlocks, SEVERITY } from "./plan-blocks.js";
 import type { UnfilledProjectDoc } from "../../checks/after/tools.js";
 import { SETTLE_POINTS } from "../../shared/settings.js";
 import { managerUnstickEpisodes, type StatusRow } from "../../ledgers/status.js";
@@ -147,7 +147,6 @@ const RESOLVED_BY_RERUN: Readonly<
 };
 
 const RUN_TESTS = new Set(["build-run-tests", "debug-run-tests"]);
-const SEVERITY = /\*\*Severity:\*\*\s*(CRITICAL|HIGH|MEDIUM|LOW)\b/;
 const TEST_EXCEPTION = "**TEST EXCEPTION:**";
 
 type Row = Record<string, unknown>;
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index 8ae4774a8..e30b3132a 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -98,6 +98,25 @@ export const ASK_POINTS = [
 ] as const;
 export type AskPoint = (typeof ASK_POINTS)[number];
 
+/**
+ * The build pause questions a manager may answer, by `From`, as the `ask:` points they sit under
+ * in the managed-run authority table (Group 2). A bare string holds for every `From`.
+ */
+export const MANAGER_ANSWER_POINTS = {
+  VERIFY_GAPS: { verify: "build.verify", holistic: "build.holistic" },
+  TESTS_LOOP: "build.tests",
+  CHALLENGE: "build.challenge",
+} as const;
+
+/** The build pause questions only the owner may answer, with the authority table row (Group 4) each sits under. */
+export const OWNER_ONLY_QUESTIONS = {
+  PLAN_REVIEW: "ask:build.plan",
+  CHECK_HARM: "workflow:build.check-harm",
+  UNSETTLED: "workflow:build.unsettled",
+  UNPROVEN: "workflow:build.test-exception",
+  CHANGED_TESTS: "workflow:build.test-exception",
+} as const;
+
 /** Points where an orchestrator settles open questions by `Decision order` before close. */
 export const SETTLE_POINTS = ["design.questions", "plan.questions"] as const;
 export type SettlePoint = (typeof SETTLE_POINTS)[number];
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 6c04eb6b9..82b788201 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -401,3 +401,4 @@
 {"schema":3,"ts":1798126268308,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798126268308}
 {"schema":3,"ts":1798169411491,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":17,"lastConfirmed":1798169411491}
 {"schema":3,"ts":1798171169766,"kind":"friction","key":"build-decision-route-field-hand-set/1300-manager-s-answer","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"Decision row route field set by hand instead of from decisions route record","description":"The orchestrator passed --field=route=gate-rerun to steps finish --step=build-decision for build-decision-1-3.md; decisions route printed record: verify. The status log is append-only, so the row stays with the wrong route value.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d8694b1bdd22c9b8bcf332c7418742f399469db6"}}
+{"schema":3,"ts":1798175357501,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798175357501}
diff --git a/.bkit/version b/.bkit/version
index 72eebd7ac..35520bd63 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "f4688e73c0ab336ab6362e27f91d8f0f7f47acdc1663eead37349b449ec340f7",
+    ".bkit/cli.md": "f3a85c2cf790b7a6b58c5fafeae4b0c1d35892869c14dd6f7f59261e2d114a8e",
     ".claude/agents/bkit-build-plan-tests.md": "2e16cd4ef44b3aafc53ac4dd2cf4ab77ea8318343ee8239dc196da1c930e0254",
     ".cursor/agents/bkit-build-plan-tests.md": "3794d3adb751f8b0a6629be5f4eef317980abc2ae8f51f8a81d54abaa9f6d2a2",
     ".opencode/agents/bkit-build-plan-tests.md": "d422864b27b85d938438aea5c25407391f62a017469f08fbaad6c843d5720034",
diff --git a/DETAILS.md b/DETAILS.md
index 4752ec901..6e0efb497 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,16 +349,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2768 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
+    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
+    n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>322 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index e6cb92204..efb0c3365 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -37,13 +37,15 @@ import { CommandError, EXIT, git, managedRunFor, } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
 import { readBkitConfig, SETTLE_POINTS, } from "../../shared/settings.js";
 /** Exit code: `apply --by=worker` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
+/** Exit code: `apply --by=manager` was given an answer only the owner may give; nothing was written. */
+export const EXIT_OWNER_ONLY = 7;
 /** The option list as it is written: `A) {A} / B) {B}`. */
 const letteredOptions = (options) => options.map((o, i) => `${letterAt(i)}) ${o}`).join(" / ");
 const today = () => new Date().toISOString().slice(0, 10);
@@ -1026,14 +1028,14 @@ export const decisionsCommand = {
             },
         },
         apply: {
-            summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
+            summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
             use: "workflow",
             flags: [
                 { name: "file", type: "string", required: true, help: "the decision file" },
                 {
                     name: "by",
                     type: "string",
-                    help: "owner | worker; leave it off only for a lone --fix-task",
+                    help: "owner | manager | worker; leave it off only for a lone --fix-task",
                 },
                 {
                     name: "point",
@@ -1047,13 +1049,24 @@ export const decisionsCommand = {
                     name: "answer",
                     type: "string",
                     repeatable: true,
-                    help: "--by=owner: one answer, Q{n}={option letter}, e.g. Q2=B; repeat for each question",
+                    help: "--by=owner or --by=manager: one answer, Q{n}={option letter}, e.g. Q2=B; repeat for each question",
+                },
+                {
+                    name: "step",
+                    type: "string",
+                    help: "--by=manager: the Decision order step (1-6) that decided",
+                },
+                { name: "goal", type: "string", help: "--by=manager at step 6: the goal that decided" },
+                {
+                    name: "reason",
+                    type: "string",
+                    help: "--by=manager: why the manager chose it, one line",
                 },
                 {
                     name: "fix-task",
                     type: "string",
                     repeatable: true,
-                    help: "--by=owner with --answer: Q{n}={task number} for a question answered Fix now in the same call; alone, with no --by, for a Fix now already recorded, keeping who answered it",
+                    help: "--by=owner or --by=manager with --answer: Q{n}={task number} for a question answered Fix now in the same call; alone, with no --by, for a Fix now already recorded, keeping who answered it",
                 },
                 {
                     name: "reason-file",
@@ -1080,6 +1093,7 @@ export const decisionsCommand = {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
                 [EXIT_HARD_BLOCKERS]: "--by=worker: hard blockers remain (headless → Failure Path; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
                 [EXIT_BAD_DECISION]: "nothing applied, as `problem` says: the file fails `decisions check`; no row written",
+                [EXIT_OWNER_ONLY]: "--by=manager: an answer only the owner may give (or an unclassified pause); nothing written for any answer in the call",
                 [EXIT_ROW_REFUSED]: "--by=owner --confirm: decisions.jsonl refused the decision row",
             },
             run: (ctx) => {
@@ -1087,6 +1101,10 @@ export const decisionsCommand = {
                 const pause = pauseOf(file);
                 const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
                 const statusNow = () => pauseStatus(readIf, file);
+                if (by !== "manager")
+                    for (const name of ["step", "goal", "reason"])
+                        if (ctx.flags[name] !== undefined)
+                            throw new CommandError(EXIT.USAGE, `unknown flag --${name}`);
                 if (by === "worker") {
                     if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
                         throw new CommandError(EXIT.USAGE, "--by=worker needs --point (a build.* point)");
@@ -1177,12 +1195,28 @@ export const decisionsCommand = {
                     if (!loneFixTask)
                         throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker; leave it off only for a lone --fix-task");
                 }
-                else if (by !== "owner") {
+                else if (by !== "owner" && by !== "manager") {
                     throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker");
                 }
-                else if (by === "owner" && loneFixTask) {
+                else if (loneFixTask) {
                     throw new CommandError(EXIT.USAGE, "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it");
                 }
+                const fid = path.basename(path.dirname(file));
+                let managerFlags = null;
+                if (by === "manager") {
+                    if (managedRunFor(ctx.cwd, fid) === null)
+                        throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
+                    if (answers.length === 0)
+                        throw new CommandError(EXIT.USAGE, "--by=manager needs --answer=Q{n}={letter}");
+                    if (confirmation || reasonFile !== undefined)
+                        throw new CommandError(EXIT.USAGE, "--by=manager takes --answer, not --confirm, --reject, --q or --reason-file");
+                    if (ctx.flags.step === undefined)
+                        throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
+                    managerFlags = {
+                        ...stepFlags(ctx.flags.step, ctx.flags.goal),
+                        reason: lineFlag("reason", ctx.flags.reason),
+                    };
+                }
                 // The full check the fold applies, so a row is written exactly when it counts. An old
                 // file passes.
                 const refused = pauseProblem(readIf, file);
@@ -1218,6 +1252,41 @@ export const decisionsCommand = {
                             throw new CommandError(EXIT.USAGE, `--fix-task=${f}: Q${q} is not answered Fix now in this call`);
                         tasks.set(q, task);
                     }
+                    if (managerFlags !== null) {
+                        const { reason, ...why } = managerFlags;
+                        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                        const readAt = (rel) => readIf(path.resolve(top, rel));
+                        const denied = [...picked].flatMap(([q, option]) => {
+                            const who = whoMayAnswer(readAt, file, pause.items.find((i) => i.n === q), option);
+                            return who.by === "owner" ? [{ q, option, point: who.point }] : [];
+                        });
+                        if (denied.length > 0) {
+                            const lines = denied.map((d) => `Q${d.q} ${d.option}: owner only (${d.point})`);
+                            ctx.emit({ status: statusNow(), refused: denied });
+                            ctx.log(`only the owner may answer: ${lines.join("; ")}`);
+                            return EXIT_OWNER_ONLY;
+                        }
+                        const runtime = classifyAt(ctx.cwd);
+                        for (const [q, option] of picked) {
+                            const it = pause.items.find((i) => i.n === q);
+                            const accepted = option === "Accept";
+                            answerRow(file, ctx.cwd, q, accepted
+                                ? `Accept (assumed) \u2014 ${reason} (manager, ${runtime}, ${today()})`
+                                : `${option} \u2014 ${reason} (manager, ${today()})`, "manager", {
+                                why: "managed-run",
+                                point: whoMayAnswer(readAt, file, it, option).point.replace(/^ask:/, ""),
+                                question: it.title,
+                                chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
+                                reason,
+                                ...why,
+                                runtime,
+                                ...(accepted ? { assumed: true } : {}),
+                                ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
+                            });
+                        }
+                        ctx.emit({ status: statusNow(), decisionKey: null });
+                        return EXIT.OK;
+                    }
                     for (const [q, option] of picked) {
                         const prev = pause.items.find((i) => i.n === q);
                         const rejectedAssumed = prev?.assumed === true && !/^(?:Accept|Fix now)(?:$|[ \t]+—)/.test(option);
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 239f7858e..6f239fc45 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -11,8 +11,9 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { fold, parseStatusLines, } from "../../ledgers/status.js";
 import { CommandError, runGit } from "../lib.js";
-import { doneTasks, parsePlanBlocks } from "./plan-blocks.js";
+import { doneTasks, parsePlanBlocks, SEVERITY } from "./plan-blocks.js";
 import { activeRunRows, normalizeLocation, snapshotFindings, } from "./review-findings.js";
+import { MANAGER_ANSWER_POINTS, OWNER_ONLY_QUESTIONS } from "../../shared/settings.js";
 import { headlessRun } from "./runtime.js";
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
@@ -1031,6 +1032,45 @@ export const BARE_COUNT_QUESTIONS = [
     "CHECK_HARM",
     "PLAN_REVIEW",
 ];
+const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
+/**
+ * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: the
+ * loop question and every fix, stop or retry on a verify, holistic, tests or challenge pause go to
+ * the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an owner-only pause
+ * question, an unknown question and a challenge finding the manager may not accept go to the owner.
+ */
+export function whoMayAnswer(read, rel, item, option) {
+    const folded = foldDecision(read, rel);
+    const { Question: question = "", From: from = "", Plan: plan = "" } = folded.header;
+    const ownerOnly = OWNER_ONLY_QUESTIONS[question];
+    if (ownerOnly !== undefined)
+        return { by: "owner", point: ownerOnly };
+    const entry = MANAGER_ANSWER_POINTS[question];
+    const managerPoint = typeof entry === "string" ? entry : entry?.[from];
+    if (managerPoint === undefined)
+        return { by: "owner", point: "unclassified" };
+    if (/\bSensitive files\b/i.test(item.title)) {
+        return { by: "owner", point: "workflow:build.sensitive-file" };
+    }
+    const manager = { by: "manager", point: `ask:${managerPoint}` };
+    const owner = { by: "owner", point: HARD_BLOCKER_POINT };
+    if (item.recommended === null)
+        return owner;
+    if (loopItemOf(folded.items, folded.hasLoop)?.n === item.n)
+        return manager;
+    if (bareName(option.trim()) !== "Accept")
+        return manager;
+    if (question !== "CHALLENGE")
+        return owner;
+    const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
+    const text = plan === "" ? null : read(plan);
+    if (task === null || text === null)
+        return owner;
+    const block = parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
+    const severity = block === undefined ? undefined : SEVERITY.exec(block)?.[1];
+    const fixable = block !== undefined && /\*\*Fixable:\*\*\s*true\b/.test(block);
+    return (severity === "MEDIUM" || severity === "LOW") && fixable ? manager : owner;
+}
 /** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
 export const isPlanReviewHeader = (header) => header.From === "plan" && header.Question === "PLAN_REVIEW";
 /** Drops malformed JSONL lines from `status.jsonl` text so read-only checks never throw. */
diff --git a/dist/commands/workflow/plan-blocks.js b/dist/commands/workflow/plan-blocks.js
index e243638a2..f8c56f7b2 100644
--- a/dist/commands/workflow/plan-blocks.js
+++ b/dist/commands/workflow/plan-blocks.js
@@ -27,6 +27,8 @@ export const PLAN_FIELDS = [
     "TEST FIRST",
     "TEST EXCEPTION",
 ];
+/** A challenge or review task's `**Severity:**` meta value. */
+export const SEVERITY = /\*\*Severity:\*\*\s*(CRITICAL|HIGH|MEDIUM|LOW)\b/;
 /** Why every plan reader (`tests`, `tasks`, `ledgers triage`) refuses a plan with no task blocks. */
 export const NO_MARKERS_REASON = "this plan has no task markers; run /bkit-build again to convert it";
 /** Heading title of an engine-appended test-takeover group. */
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 57b218c7d..fa559afea 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -5,7 +5,7 @@
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionHeader, decisionItems, decisionRows, gateRerunAtCounts, hasOwnerPlanReview, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
-import { parsePlanBlocks } from "./plan-blocks.js";
+import { parsePlanBlocks, SEVERITY } from "./plan-blocks.js";
 import { SETTLE_POINTS } from "../../shared/settings.js";
 import { managerUnstickEpisodes } from "../../ledgers/status.js";
 import { oneLine } from "../../shared/text.js";
@@ -107,7 +107,6 @@ const RESOLVED_BY_RERUN = {
     },
 };
 const RUN_TESTS = new Set(["build-run-tests", "debug-run-tests"]);
-const SEVERITY = /\*\*Severity:\*\*\s*(CRITICAL|HIGH|MEDIUM|LOW)\b/;
 const TEST_EXCEPTION = "**TEST EXCEPTION:**";
 const str = (v) => (typeof v === "string" ? v : undefined);
 const artifactsOf = (r) => Array.isArray(r.artifacts) ? r.artifacts.filter((a) => typeof a === "string") : [];
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 448388d29..e97576873 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -26,6 +26,23 @@ export const ASK_POINTS = [
     "debug.soak",
     "ship.merge",
 ];
+/**
+ * The build pause questions a manager may answer, by `From`, as the `ask:` points they sit under
+ * in the managed-run authority table (Group 2). A bare string holds for every `From`.
+ */
+export const MANAGER_ANSWER_POINTS = {
+    VERIFY_GAPS: { verify: "build.verify", holistic: "build.holistic" },
+    TESTS_LOOP: "build.tests",
+    CHALLENGE: "build.challenge",
+};
+/** The build pause questions only the owner may answer, with the authority table row (Group 4) each sits under. */
+export const OWNER_ONLY_QUESTIONS = {
+    PLAN_REVIEW: "ask:build.plan",
+    CHECK_HARM: "workflow:build.check-harm",
+    UNSETTLED: "workflow:build.unsettled",
+    UNPROVEN: "workflow:build.test-exception",
+    CHANGED_TESTS: "workflow:build.test-exception",
+};
 /** Points where an orchestrator settles open questions by `Decision order` before close. */
 export const SETTLE_POINTS = ["design.questions", "plan.questions"];
 /** Workflows that carry a `bkit.workflows.<workflow>.escalate` manager-unstick cap. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index db331ab62..d168984da 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -95,11 +95,11 @@ Not scanned; run the rollup with `--reachability`.

<!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
 | `.bkit/core/engine/shared/text.ts` | `Symbol` | 257 | 160 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 232 | 146 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 232 | 146 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 232 | 146 |
-| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 232 | 146 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 232 | 146 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 234 | 147 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 234 | 147 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 234 | 147 |
+| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 234 | 147 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 234 | 147 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -127,16 +127,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2768 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
+    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
+    n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>322 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>47 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -294,8 +294,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_junit["junit<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>83 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>53 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>85 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
@@ -328,7 +328,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_antigravity["antigravity<br/>7 symbols · 1 files"]
         n_bkit_core_engine_install_modules_claude["claude<br/>9 symbols · 1 files"]
         n_bkit_core_engine_install_modules_codex["codex<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_install_modules_core["core<br/>95 symbols · 1 files"]
+        n_bkit_core_engine_install_modules_core["core<br/>94 symbols · 1 files"]
         n_bkit_core_engine_install_modules_cursor["cursor<br/>3 symbols · 1 files"]
         n_bkit_core_engine_install_modules_opencode["opencode<br/>11 symbols · 1 files"]
       end
@@ -353,7 +353,7 @@ flowchart LR
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
-      n_bkit_core_engine_shared_settings["settings<br/>51 symbols · 1 files"]
+      n_bkit_core_engine_shared_settings["settings<br/>53 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_tools[".bkit/core/engine/tools"]
       n_bkit_core_engine_tools_instructions["instructions<br/>101 symbols · 1 files"]
@@ -369,8 +369,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_decisions -->|46| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_decisions -->|44| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tests_base -->|39| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
@@ -490,6 +490,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_compaction_advice -->|11| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|11| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_status -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
@@ -505,7 +506,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_open_decision -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 4741f890c..eb6a32e00 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -388,3 +388,4 @@
 {"schema":3,"ts":1798112621116,"firstTs":1798112621116,"updates":1,"kind":"failure","key":"gate-changed-test-leaks-outer-report-dir-into-nested-gate","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1143-guard-refuse-instead","scripts/gate/bkit-gate-changed.test.mjs"],"category":"testing","severity":"MEDIUM","status":"CLOSED","summary":"The nested gates in scripts/gate/bkit-gate-changed.test.mjs inherited the outer gate's BKIT_TEST_REPORT_DIR, so their expected format failure counted as a real failure of the outer gate","description":"The test 'format still fails a changed regular file prettier would rewrite' runs a nested gate on a deliberately unformatted probe. gate() spread the whole process.env, so the nested gate wrote its JUnit XML (format-*.xml) into the outer gate's report folder, and the outer gate read it as a real format failure.","rootCause":"gate() in scripts/gate/bkit-gate-changed.test.mjs merged process.env unfiltered, passing BKIT_TEST_REPORT_DIR through to nested gate runs.","remediation":"gate() now drops the inherited BKIT_TEST_REPORT_DIR and keeps one a caller passes in env. Verified: before the fix the nested format report landed in the outer folder; after it, none does and 18/18 pass."}
 {"schema":3,"ts":1798107756753,"firstTs":1798107756753,"updates":1,"kind":"failure","key":"worktrees-setup/pnpm-modules-purge-no-tty","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-unstick"},"references":["https://github.com/cbartens/bkit/issues/1143",".bkit/core/engine/shared/package-manager.ts"],"severity":"MEDIUM","summary":"Resume setup's dependency install aborts with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY after the resume rebase","description":"On 24 Dec 2026, resuming the #1143 build, `bkit worktrees setup --workflow=build --detect` rebased the worktree onto local dev and then exited 5 with 'dependency install failed (exit 1)': pnpm's ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY. pnpm wanted to purge node_modules after the rebase changed the lockfile, and an agent shell has no TTY to confirm. installCommand in .bkit/core/engine/shared/package-manager.ts passes no non-interactive setting. Workaround: re-run setup with npm_config_confirm_modules_purge=false in the environment.","status":"OPEN"}
 {"schema":3,"ts":1798108437740,"firstTs":1798107756753,"updates":2,"kind":"failure","key":"worktrees-setup/pnpm-modules-purge-no-tty","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-unstick"},"references":["https://github.com/cbartens/bkit/issues/1143"],"severity":"MEDIUM","summary":"Resume setup's dependency install aborts with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY after the resume rebase","description":"Same item as failure key worktree-pnpm-store-flips-between-hosts-purge-no-tty, recorded by the #1143 build with the root cause; that row is the one to triage.","rootCause":"The worktree's node_modules/.modules.yaml named the in-repo store .pnpm-store/v10 from a sandboxed install, while pnpm now resolves the home store, so pnpm wants to purge and aborts without a TTY. pnpm 10.34.9 ignores npm_config_confirm_modules_purge and honours only CI or --force.","status":"CLOSED"}
+{"schema":3,"ts":1798177848421,"firstTs":1798177848421,"updates":1,"kind":"failure","key":"shared-checkout-worktrees-integration-git-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-group-gate"},"references":[".bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts",".bkit/core/engine/commands/workflow/worktrees.integration.test.ts","docs/plans/202612/logs/1300-manager-s-answer/build-group-gate-2-1.md"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Seven git-driving integration tests time out under machine load and pass on rerun","description":"In the 1300-manager-s-answer group 2 gate, six tests in shared-checkout.integration.test.ts and one in worktrees.integration.test.ts failed with git spawnSync ETIMEDOUT while other builds loaded the machine. bkit tests base found all seven passing on base d9257a726, and the same gate passed on its third run with no code change."}
