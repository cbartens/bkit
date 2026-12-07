diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
index 24f08413b..bc31f5d87 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
@@ -61,16 +61,16 @@ tools:
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it.
      - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
    - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution, and missing schema validation.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
    - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
    - The rest of the OWASP Top 10.
-   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
+   - Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -88,7 +88,7 @@ tools:
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -107,11 +107,11 @@ Failures: <count of CRITICAL task blocks under ## Findings Log>
 
 # Build Challenge
 
-Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.
+Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
+[**If** `Verdict` != `PASS` → one task block per finding, each with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash heredoc `>>`.]
 
 <!-- bkit:task {N} start -->
 
@@ -124,4 +124,4 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} end -->
 ```
 
-> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Do not apply fixes.
+> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Fix nothing.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 83229744b..01c2ec3f0 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -199,8 +199,8 @@ An unconfigured host keeps its wait mechanism.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1064,8 +1064,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
-   - **If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-   - **Else** → read the round from status.jsonl with the `status resume` block below:
+   - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+   - **Else** → read the round with the `status resume` block below:
      ```bash
      "{BKIT}" status resume --workflow=build --file="{STATUS}"
      ```
@@ -1109,7 +1109,7 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   Each out-of-goal finding becomes an `out-of-goal` deferral row. Route:
    - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 5df3ed572..d04c20b73 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -200,8 +200,8 @@ An unconfigured host keeps its wait mechanism.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1065,8 +1065,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
-   - **If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-   - **Else** → read the round from status.jsonl with the `status resume` block below:
+   - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+   - **Else** → read the round with the `status resume` block below:
      ```bash
      "{BKIT}" status resume --workflow=build --file="{STATUS}"
      ```
@@ -1110,7 +1110,7 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   Each out-of-goal finding becomes an `out-of-goal` deferral row. Route:
    - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
diff --git a/.bkit/authoring.md b/.bkit/authoring.md
index 98517279a..5b4a0691f 100644
--- a/.bkit/authoring.md
+++ b/.bkit/authoring.md
@@ -146,7 +146,7 @@ This section applies to `.bkit/core/prompts/*.md`, `.bkit/core/workflows/*.md`,
     ```
   - Example (`bkit-build-challenge-2.md` § Process, step 7): several varied cases per class, so the model learns where the line between the classes runs instead of copying one case.
     ```markdown
-    - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+    - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
     - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`.
     ```
 
diff --git a/.bkit/core/.bkit/authoring.md b/.bkit/core/.bkit/authoring.md
index 2313a72ee..fad22c3ab 100644
--- a/.bkit/core/.bkit/authoring.md
+++ b/.bkit/core/.bkit/authoring.md
@@ -146,7 +146,7 @@ This section applies to `.bkit/core/prompts/*.md`, `.bkit/core/workflows/*.md`,
     ```
   - Example (`bkit-build-challenge-2.md` § Process, step 7): several varied cases per class, so the model learns where the line between the classes runs instead of copying one case.
     ```markdown
-    - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+    - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
     - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`.
     ```
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index ba975d609..751335ad8 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3442,6 +3442,31 @@ describe("challenge reviewer prompts", () => {
     const step6 = /^6\. Explore each security vector[\s\S]*?(?=^7\. )/m.exec(text)?.[0];
     expect(step6).toContain("The rest of the OWASP Top 10.");
   });
+
+  it("the security challenge prompt still checks missing schema validation", () => {
+    const text = prompt("bkit-build-challenge-2");
+    const step6 = /^6\. Explore each security vector[\s\S]*?(?=^7\. )/m.exec(text)?.[0];
+    expect(step6, "Process step 6 exists").toBeDefined();
+    const line = step6!.split("\n").find((l) => l.includes("Input validation:"));
+    expect(line, "step 6 has an Input validation line").toBeDefined();
+    expect(line).toContain("missing schema validation");
+  });
+});
+
+describe("challenge trend pause recommendation", () => {
+  it("a challenge trend pause recommends Fix now for every CRITICAL or HIGH task", () => {
+    const text = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", "workflows", "bkit-build.md"),
+      "utf-8",
+    );
+    const start = text.indexOf("`PAUSE_QUESTION` = `CHALLENGE`");
+    expect(start, "the CHALLENGE items block exists").toBeGreaterThanOrEqual(0);
+    const end = text.indexOf("`PAUSE_QUESTION` = `TESTS_LOOP`", start);
+    const block = text.slice(start, end);
+    expect(block).toMatch(/`CRITICAL`/);
+    expect(block).toMatch(/`HIGH`/);
+    expect(block).toMatch(/Recommended: B\) Fix now/);
+  });
 });
 
 describe("plan conversion goal sections", () => {
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index dc673cb00..094fbbe1f 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -1181,7 +1181,10 @@ describe("challenge finding goal mark", () => {
   const highs = (n: number, prefix = "src/a.ts") =>
     Array.from({ length: n }, (_, k) => ({ sev: "HIGH" as const, loc: `${prefix}:${k + 1}` }));
   /** The run's `status.jsonl`: its start row, an owner allowance when asked, then one `build-challenge` `step-done` row per round. */
-  const trendStatus = (rounds: Array<{ round: number; findings?: unknown }>, allowance = false) => {
+  const trendStatus = (
+    rounds: Array<{ round: number; findings?: unknown; artifacts?: string[] }>,
+    allowance = false,
+  ) => {
     const rows: Record<string, unknown>[] = [
       { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
       ...(allowance
@@ -1204,6 +1207,7 @@ describe("challenge finding goal mark", () => {
         round: r.round,
         verdict: "CONCERNS",
         failures: 0,
+        ...(r.artifacts === undefined ? {} : { artifacts: r.artifacts }),
         ...(r.findings === undefined ? {} : { challengeFindings: r.findings }),
       })),
     ];
@@ -1337,6 +1341,18 @@ describe("challenge finding goal mark", () => {
     expect(second.json.appended).toBe(0);
   });
 
+  it("round 2 with a reviewer round 1 did not run reads trend unknown", async () => {
+    write(PLAN, plan(2));
+    // Round 1 ran only the security reviewer; round 2 runs both, so the counts are not comparable.
+    trendStatus([{ round: 1, findings: snaps(1), artifacts: [R2] }]);
+    write(R1, report({ sev: "HIGH", loc: "src/x.ts:1" }));
+    write(R2, report({ sev: "HIGH", loc: "src/y.ts:1" }));
+    const r = await merge(...args([R1, R2], 2));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "fix", trend: "unknown" });
+    expect(r.json.route).not.toBe("pause");
+  });
+
   it("a round-2 overflow merge prints trend and inGoalCounts", async () => {
     write(PLAN, plan(11));
     trendStatus([{ round: 1, findings: snaps(15) }]);
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index ec8d5105c..b3dbbfe78 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -517,6 +517,7 @@ function roundTrend(
   roundN: number,
   now: number,
   accepted: ReadonlySet<string>,
+  reportPaths: string[],
   log: (m: string) => void,
 ): { trend: LoopTrend; inGoalCounts?: string } {
   if (roundN < 2) return { trend: "first-round" };
@@ -534,6 +535,16 @@ function roundTrend(
   );
   const lowest = Math.min(...earlier.map((r) => Number(r.round)));
   const first = earlier.filter((r) => Number(r.round) === lowest).at(-1);
+  const names = (paths: unknown[]): string =>
+    paths
+      .filter((p): p is string => typeof p === "string")
+      .map((p) => path.basename(p))
+      .sort()
+      .join(",");
+  if (Array.isArray(first?.artifacts) && names(first.artifacts) !== names(reportPaths)) {
+    log("challenge trend unknown: the first round ran a different reviewer set");
+    return { trend: "unknown" };
+  }
   const snapshot = snapshotFindings(first?.challengeFindings);
   if (snapshot === undefined) {
     log("challenge trend unknown: no readable first-round challengeFindings snapshot");
@@ -818,6 +829,7 @@ export const challengeCommand: CommandSpec = {
           roundN,
           tasks.length,
           acceptedAt,
+          ctx.flags.report as string[],
           ctx.log,
         );
         const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index efeec4dbd..d4284beb9 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -188,8 +188,8 @@ An unconfigured host keeps its wait mechanism.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1018,8 +1018,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
-   - **If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-   - **Else** → read the round from status.jsonl with the `status resume` block below:
+   - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+   - **Else** → read the round with the `status resume` block below:
      ```bash
      "{BKIT}" status resume --workflow=build --file="{STATUS}"
      ```
@@ -1063,7 +1063,7 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   Each out-of-goal finding becomes an `out-of-goal` deferral row. Route:
    - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
diff --git a/.bkit/core/prompts/bkit-build-challenge-2.md b/.bkit/core/prompts/bkit-build-challenge-2.md
index a15970721..c8d65d9c6 100644
--- a/.bkit/core/prompts/bkit-build-challenge-2.md
+++ b/.bkit/core/prompts/bkit-build-challenge-2.md
@@ -63,16 +63,16 @@ autoCompactWindow: 300000
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it.
      - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
    - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution, and missing schema validation.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
    - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
    - The rest of the OWASP Top 10.
-   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
+   - Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -90,7 +90,7 @@ autoCompactWindow: 300000
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -109,11 +109,11 @@ Failures: <count of CRITICAL task blocks under ## Findings Log>
 
 # Build Challenge
 
-Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.
+Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
+[**If** `Verdict` != `PASS` → one task block per finding, each with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash heredoc `>>`.]
 
 <!-- bkit:task {N} start -->
 
@@ -126,4 +126,4 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} end -->
 ```
 
-> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Do not apply fixes.
+> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Fix nothing.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 66635a5ee..841f0957f 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -215,8 +215,8 @@ An unconfigured host keeps its wait mechanism.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1103,8 +1103,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
-   - **If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-   - **Else** → read the round from status.jsonl with the `status resume` block below:
+   - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+   - **Else** → read the round with the `status resume` block below:
      ```bash
      "{BKIT}" status resume --workflow=build --file="{STATUS}"
      ```
@@ -1148,7 +1148,7 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   Each out-of-goal finding becomes an `out-of-goal` deferral row. Route:
    - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 9a73cc2dc..2c0f1191c 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -49,3 +49,4 @@
 {"schema":3,"ts":1796539999916,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":14,"lastConfirmed":1796539999916}
 {"schema":3,"ts":1796540636568,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` \"edit tiers › a write outside the repo is refused once, then runs with no checklist\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e05b4c2fcc990ab6a22971522c0afbce0ff6ddb9"},"recurrenceCount":1}
 {"schema":3,"ts":1796601785688,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":15,"lastConfirmed":1796601785688}
+{"schema":3,"ts":1796603856181,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":6,"lastConfirmed":1796603856181}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index bb472cb67..0996c34c2 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10589,8 +10589,8 @@ Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`,
 A group-gate failure is never an item: the loop question carries it.
 **If** `PAUSE_QUESTION` = `CHALLENGE`:
 **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-**If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-**Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+**If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+**Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
 Title each item with its task number, if any, then its `Location` in brackets.
 **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
 **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -10817,8 +10817,8 @@ Test files changed since the latest passing holistic gate or fix run, falling ba
 Subagent invoked (`@bkit-build-plan-verify`, holistic, no inline work)
 Set the challenge round — first match wins:
 **If** `CHALLENGE_DONE` = true → Step 12.
-**If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-**Else** → read the round from status.jsonl with the `status resume` block below:
+**If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+**Else** → read the round with the `status resume` block below:
 Set `CHALLENGE_ROUND` = `challengeRound`.
 **If** `challengeDone` = true → Step 12.
 Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
@@ -11509,18 +11509,18 @@ Limit the findings to the content the diff shows.
 Explore each security vector below on every modified surface, as an attacker would:
 Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
 [data-access] Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
+Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution, and missing schema validation.
 [secrets; secrets-in-output] Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
 [pii] Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
-Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it.
 Skip every other file.
-Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
+Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts.
 `severity` (`CRITICAL|HIGH|MEDIUM|LOW`).
 `class` (`mechanical|architectural`).
 `fixable` (`true|false`).
 `location` (`file:line`).
 Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
-`class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+`class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
 The rest of the OWASP Top 10.
 [review-docs-first] Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 ```
diff --git a/.bkit/version b/.bkit/version
index 662a27fe6..d90288ee7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,13 +12,13 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "36b04c316e470b4f78e0860096bc402dba0c8d0a087857c8afb15f257135fa1d",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
-    ".claude/commands/bkit-build.md": "e31f24a66590bd6893fe109ed0c915d353528fa77acf7e65aef7f94b2aeed286",
+    ".claude/commands/bkit-build.md": "63f3e60e33fa4f592b47612dfed576f2d67fcb52d3c3b88b615c997876045fd9",
     ".claude/commands/bkit-debug.md": "862f6ed4e8daa155acb94eaa195e31592f553ea1aca37a1838d0e9e138067c74",
     ".claude/commands/bkit-design.md": "7c5365e4eb6c9b06031d471c12394152d3270d6ff218a4ad447dee1fbe32981c",
     ".claude/commands/bkit-plan.md": "c1f0095deb19c41f0773509f9b1bf96ed1504aaefa9c0a1a611ef5ebe24084e8",
     ".claude/commands/bkit-ship.md": "5cc9d37b5cf9fd4e9426d5430c24d6c5c0b0c8b1b445caf58a11cfef6a42eced",
     ".claude/agents/bkit-build-challenge-1.md": "2a183c2ccd7d818ab9605d8a313154544d5258bec6ed23dcc6755981258f2489",
-    ".claude/agents/bkit-build-challenge-2.md": "65f4fc3e5f1d97825898d672d0f77d476736f79e1ecb00995fa46ac2bfd79ffa",
+    ".claude/agents/bkit-build-challenge-2.md": "d4690dff07ff6850b9d2b23ccfbb9cca48c4c863fd32d32f0abcfdadaad38615",
     ".claude/agents/bkit-build-install-skills.md": "7fc63321fdf4fd6d08db0dd02f9be301b3fd33bcfc960c7c1a85b71a751f1366",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "ec665e5a0ff27a8e634a863121611fae8b31213bddd9e9c9b594d310dcc4f9a3",
     ".claude/agents/bkit-build-plan-verify.md": "bddc10dbea017f8362c189302f3682bffbb241ce694503deb2f17c3c40ce2994",
@@ -44,13 +44,13 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
     ".claude/agents/bkit-utility-update-documentation.md": "9d8b914f24f251aa4b6ae3be4a187740efa4083437d8d1ba7df8060975dfa800",
     ".cursor/commands/bkit-auto.md": "9ee408fbb4d44896a6370186b3a60e9d1c30e77813b5a32797727160b1ad1157",
-    ".cursor/commands/bkit-build.md": "33c501c07e46b0ed4d784cf8c50ad4c482e56e353d5179ac0cb0e68cfbb220ea",
+    ".cursor/commands/bkit-build.md": "fcc1f538d1224908000b4d3335b9a55f70a2d6e81e8cc8de7174e0ca9c4e61e6",
     ".cursor/commands/bkit-debug.md": "5aa03e9662cef7849c2205747f08034b8a08f1d4bb9baa25387b2258be1f7458",
     ".cursor/commands/bkit-design.md": "f13109a8f49eee2fb50989677add0135750565e37fc29f6432e226cbdc647d8f",
     ".cursor/commands/bkit-plan.md": "26fb8bf2ec1dc17c1589a86c9235c55365a409263ddd387933e81e433d6f7150",
     ".cursor/commands/bkit-ship.md": "e418495df1b3f9cb9f3ad63ef9a250e88fd05b475f1abe3ad24d31a9f28f6ffd",
     ".cursor/agents/bkit-build-challenge-1.md": "3f5246b9cbd2f76ae8e7b254701f5eebf5e262b032abbc4d7d8935570f35bc09",
-    ".cursor/agents/bkit-build-challenge-2.md": "7bd75706c4ffe2388370d4819ebae8772f24ed369fbd4a369a5d852eeac521fe",
+    ".cursor/agents/bkit-build-challenge-2.md": "cada77b3f5beb2f4d786ca1df1962fac6c7ec0913ae418b87f94bd92a0bd9942",
     ".cursor/agents/bkit-build-install-skills.md": "aa0fc4513a62b357075de9085436493d679e8e9eb3e5fb7f0660751b2ec7f249",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "01f9a868391dc3b7f5ee8271617a0f9b7e044a67ac16d60a3147c8e15c5863fc",
     ".cursor/agents/bkit-build-plan-verify.md": "4b5ff5d32535ba3b51ee275dd55fb4b3fe3efd761c53af0098f163cfd58f6999",
@@ -76,7 +76,7 @@
     ".cursor/agents/bkit-utility-compress-markdown.md": "c7ea3d8e82a2619fa0330430f48e865a15a9c7e5b0b8e9503546627e9e822dcb",
     ".cursor/agents/bkit-utility-update-documentation.md": "2e33ad7e822022ff8d688b8e41eb47e91646d552f8b99b0172aeb05328e74129",
     ".opencode/agents/bkit-build-challenge-1.md": "517388a664e7b0269336f0382827da0b918db933d576cc3300630f125c657e08",
-    ".opencode/agents/bkit-build-challenge-2.md": "4eb7b65a42c712051b4590aad0b0876c5e6db3085b1323a0731455a8b084b416",
+    ".opencode/agents/bkit-build-challenge-2.md": "52191b7651c67d81ea75e1c119f37a9cdea9f9a7116d8f1b3ed6c8326d69c590",
     ".opencode/agents/bkit-build-install-skills.md": "e9af5101bd7b7259f851f6d6c03a31d43e968a21365b08f5d4d542a9adb556aa",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "272d02202a871563926c569d395d005e2131e117165030f1a18bab87b8af228d",
     ".opencode/agents/bkit-build-plan-verify.md": "5fedf4c18217bba1bbc65226d65b13d2d4f1e050edbe470d29b08921fe677ffb",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
     ".opencode/agents/bkit-utility-update-documentation.md": "c4576bb99cc30798bf98aaa7de6b30f47e246146b8a4dd0beb6935b8b73bca62",
     ".opencode/commands/bkit-auto.md": "84e7dfc0a5ea241f6892b06a9aa3b2055b86446d3324a8a423081148cb544f0e",
-    ".opencode/commands/bkit-build.md": "994519b88adbc9baa8d8aee6c47c0b933728acc434e04441b500b0b681cfd287",
+    ".opencode/commands/bkit-build.md": "1ae8855074eefcb58734bcc25425fe2972b747f71b729b772bb646c33ffd8ce6",
     ".opencode/commands/bkit-debug.md": "fbbb2f278b6056b21c0721fc0b818d759221349d15603f340559b7932fa5c258",
     ".opencode/commands/bkit-design.md": "bc58ffb7edae60ebebe3370dda9c0d6216b7c17150cbbd35adeb323b0cb81444",
     ".opencode/commands/bkit-plan.md": "62beeb67ef4351bcc690b65bc5fc48b6930bffc1aedefc522f1a92fb3eca1ad0",
@@ -115,7 +115,7 @@
     ".opencode/agents/bkit-build-plan-current.md": "81ccb8c804d6fb8ba03a8a3c6f1e4f31dd668f26d8ec6cf516e3bad96d63e819",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
     ".codex/agents/bkit-build-challenge-1.toml": "c3c7012b4565783216ec9fb751a62924064d6550b82a498796090ad619617a15",
-    ".codex/agents/bkit-build-challenge-2.toml": "7d823724104fbb76cda27755f63d0ab2a1c062a691eb6663fe2489cc116c0f1a",
+    ".codex/agents/bkit-build-challenge-2.toml": "2b359a703ecbaba3f2fc29a336eaf37b10d2882beaba8974694b670cd1de75cd",
     ".codex/agents/bkit-build-install-skills.toml": "f95720d0a6161932dce2f07db969d411831597804a4e51089bd5072331e797ee",
     ".codex/agents/bkit-build-plan-current.toml": "cd203fc815214cb700d306d7d0b7c223aa5a5cf5d4bef97d0c6a7f78c1b7c24a",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "b17a73afa6b5df1aa3dbe08c9aae25f4ef758ead093eb85be51435565d9b7557",
@@ -247,7 +247,7 @@
     ".cursor/agents/bkit-build-plan-convert.md": "0029e6b6bd1535f311a46362b2c67534726d61b5010ce8abad68387cb1a86dde",
     ".opencode/agents/bkit-build-plan-convert.md": "8f4b4dcf65291a884200f139c227ad84828ec794fafe2bbb7a5e38b14bb98a8e",
     ".codex/agents/bkit-build-plan-convert.toml": "133cbd79aa47622a019ca86fd60950d71dbc1fffb2e029a6f0ac1dbdaf0158ca",
-    ".bkit/authoring.md": "207e66267346a9b62a2c8bc1384eee1e8a7e2600e0bfae8dcf38e69d0f3285d1",
+    ".bkit/authoring.md": "4e99cd71b00ede03004629d1f9813e60c44f6c6e36a1e97dff0e98e632c43898",
     ".codex/hooks/bkit-rules.cjs": "e02d4bfcb45c432d598c67c5ce4a97dd2377cca9c678e40f7f100d4c9bc98ff2",
     ".opencode/plugin/bkit-rules.js": "d0571568e3846aeb933ae75ce8cc899815adf76d04d96dad2d880223e887cb58",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
diff --git a/.claude/agents/bkit-build-challenge-2.md b/.claude/agents/bkit-build-challenge-2.md
index b1705165d..2b66bd937 100644
--- a/.claude/agents/bkit-build-challenge-2.md
+++ b/.claude/agents/bkit-build-challenge-2.md
@@ -64,16 +64,16 @@ autoCompactWindow: 300000
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it.
      - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
    - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution, and missing schema validation.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
    - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
    - The rest of the OWASP Top 10.
-   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
+   - Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -91,7 +91,7 @@ autoCompactWindow: 300000
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -110,11 +110,11 @@ Failures: <count of CRITICAL task blocks under ## Findings Log>
 
 # Build Challenge
 
-Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.
+Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
+[**If** `Verdict` != `PASS` → one task block per finding, each with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash heredoc `>>`.]
 
 <!-- bkit:task {N} start -->
 
@@ -127,4 +127,4 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} end -->
 ```
 
-> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Do not apply fixes.
+> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Fix nothing.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 7eed621cf..c9e5b7671 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -196,8 +196,8 @@ An unconfigured host keeps its wait mechanism.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1061,8 +1061,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
-   - **If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-   - **Else** → read the round from status.jsonl with the `status resume` block below:
+   - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+   - **Else** → read the round with the `status resume` block below:
      ```bash
      "{BKIT}" status resume --workflow=build --file="{STATUS}"
      ```
@@ -1106,7 +1106,7 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   Each out-of-goal finding becomes an `out-of-goal` deferral row. Route:
    - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
diff --git a/.codex/agents/bkit-build-challenge-2.toml b/.codex/agents/bkit-build-challenge-2.toml
index 2b230a6a5..2a3030cd2 100644
--- a/.codex/agents/bkit-build-challenge-2.toml
+++ b/.codex/agents/bkit-build-challenge-2.toml
@@ -51,16 +51,16 @@ developer_instructions = """
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it.
      - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
    - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution, and missing schema validation.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
    - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
    - The rest of the OWASP Top 10.
-   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
+   - Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -78,7 +78,7 @@ developer_instructions = """
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -97,11 +97,11 @@ Failures: <count of CRITICAL task blocks under ## Findings Log>
 
 # Build Challenge
 
-Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.
+Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
+[**If** `Verdict` != `PASS` → one task block per finding, each with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash heredoc `>>`.]
 
 <!-- bkit:task {N} start -->
 
@@ -114,5 +114,5 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} end -->
 ```
 
-> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Do not apply fixes.
+> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Fix nothing.
 """
diff --git a/.cursor/agents/bkit-build-challenge-2.md b/.cursor/agents/bkit-build-challenge-2.md
index 27c4373b6..126a9e3b5 100644
--- a/.cursor/agents/bkit-build-challenge-2.md
+++ b/.cursor/agents/bkit-build-challenge-2.md
@@ -61,16 +61,16 @@ tools:
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it.
      - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
    - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution, and missing schema validation.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
    - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
    - The rest of the OWASP Top 10.
-   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
+   - Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -88,7 +88,7 @@ tools:
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -107,11 +107,11 @@ Failures: <count of CRITICAL task blocks under ## Findings Log>
 
 # Build Challenge
 
-Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.
+Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
+[**If** `Verdict` != `PASS` → one task block per finding, each with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash heredoc `>>`.]
 
 <!-- bkit:task {N} start -->
 
@@ -124,4 +124,4 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} end -->
 ```
 
-> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Do not apply fixes.
+> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Fix nothing.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index e634cbfdd..145848df5 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -195,8 +195,8 @@ An unconfigured host keeps its wait mechanism.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1060,8 +1060,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
-   - **If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-   - **Else** → read the round from status.jsonl with the `status resume` block below:
+   - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+   - **Else** → read the round with the `status resume` block below:
      ```bash
      "{BKIT}" status resume --workflow=build --file="{STATUS}"
      ```
@@ -1105,7 +1105,7 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   Each out-of-goal finding becomes an `out-of-goal` deferral row. Route:
    - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
diff --git a/.opencode/agents/bkit-build-challenge-2.md b/.opencode/agents/bkit-build-challenge-2.md
index d208c3d85..9a7734e38 100644
--- a/.opencode/agents/bkit-build-challenge-2.md
+++ b/.opencode/agents/bkit-build-challenge-2.md
@@ -62,16 +62,16 @@ tools:
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it.
      - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
    - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution, and missing schema validation.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
    - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
    - The rest of the OWASP Top 10.
-   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
+   - Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -89,7 +89,7 @@ tools:
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -108,11 +108,11 @@ Failures: <count of CRITICAL task blocks under ## Findings Log>
 
 # Build Challenge
 
-Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.
+Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
+[**If** `Verdict` != `PASS` → one task block per finding, each with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash heredoc `>>`.]
 
 <!-- bkit:task {N} start -->
 
@@ -125,4 +125,4 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} end -->
 ```
 
-> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Do not apply fixes.
+> ⛔ **STOP** once the diff is challenged, every finding is logged and `Verdict` is set. Fix nothing.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index c95d2cd73..8a3fddfaa 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -199,8 +199,8 @@ An unconfigured host keeps its wait mechanism.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
-     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1064,8 +1064,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
-   - **If** `CHALLENGE_ROUND` is held → keep it, skip the `status resume` block below, and read the round limit.
-   - **Else** → read the round from status.jsonl with the `status resume` block below:
+   - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
+   - **Else** → read the round with the `status resume` block below:
      ```bash
      "{BKIT}" status resume --workflow=build --file="{STATUS}"
      ```
@@ -1109,7 +1109,7 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   Each out-of-goal finding becomes an `out-of-goal` deferral row. Route:
    - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 4c31a48b2..1b7d38345 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -400,7 +400,7 @@ const inGoalCount = (findings, accepted) => findings.filter((f) => f.goal === "i
  * The trend of the in-goal counts between the run's first recorded round (before `round`)
  * and this merge: `first-round` at round 1, `unknown` when the first round left no snapshot.
  */
-function roundTrend(statusFile, roundN, now, accepted, log) {
+function roundTrend(statusFile, roundN, now, accepted, reportPaths, log) {
     if (roundN < 2)
         return { trend: "first-round" };
     const start = activeRunStart(statusFile, "build");
@@ -414,6 +414,15 @@ function roundTrend(statusFile, roundN, now, accepted, log) {
         r.round < roundN);
     const lowest = Math.min(...earlier.map((r) => Number(r.round)));
     const first = earlier.filter((r) => Number(r.round) === lowest).at(-1);
+    const names = (paths) => paths
+        .filter((p) => typeof p === "string")
+        .map((p) => path.basename(p))
+        .sort()
+        .join(",");
+    if (Array.isArray(first?.artifacts) && names(first.artifacts) !== names(reportPaths)) {
+        log("challenge trend unknown: the first round ran a different reviewer set");
+        return { trend: "unknown" };
+    }
     const snapshot = snapshotFindings(first?.challengeFindings);
     if (snapshot === undefined) {
         log("challenge trend unknown: no readable first-round challengeFindings snapshot");
@@ -641,7 +650,7 @@ export const challengeCommand = {
                     .sort((a, b) => rank(a.severity) - rank(b.severity));
                 const tasks = notLow.filter((f) => findingGoal(f) === "in");
                 const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
-                const { trend, inGoalCounts } = roundTrend(path.join(logDir, "status.jsonl"), roundN, tasks.length, acceptedAt, ctx.log);
+                const { trend, inGoalCounts } = roundTrend(path.join(logDir, "status.jsonl"), roundN, tasks.length, acceptedAt, ctx.flags.report, ctx.log);
                 const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
                 const planAbs = abs(planArg);
                 if (!fs.existsSync(planAbs))
