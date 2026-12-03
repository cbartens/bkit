diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index e24b71bb9..47a824b06 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -127,7 +127,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 32e68f454..d2c5ae311 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -128,7 +128,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index ba3c5a872..ea964b843 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1045,7 +1045,7 @@ Every point where a run can ask the owner has two settings under `package.json`
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit goes to the Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** loop questions take the recommendation; `Fix now` is applied; `Accept` is recorded as assumed. Hard blockers are still asked in a session and go to the Failure Path headless.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index c04928191..d697c4aba 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -214,6 +214,14 @@ describe("every ask point records the choice it takes without asking", () => {
     expect(readAt).toBeLessThan(recordAt);
   });
 
+  it("bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path", () => {
+    const body = loopQuestion();
+    const held = body.filter((l) => /Hold .*as `LOOP_ARTIFACT`/.test(l));
+    expect(held, "one line holds LOOP_ARTIFACT").toHaveLength(1);
+    expect(held[0]).toContain("docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md");
+    expect(held[0]).toContain("docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md");
+  });
+
   it("bkit-design.md records its assumed grill answers only when nobody was asked", () => {
     const all = lines("bkit-design.md");
     const bulletAt = all.findIndex((l) => /^\s*- \*\*If\*\* nobody was asked →/.test(l));
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index bcce4c94e..34c3e284e 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -2788,6 +2788,33 @@ describe("buildSummary", () => {
     expect(s.verdict).toBe("PASS");
   });
 
+  it("lists a headless Fix now once after its fix task is recorded", () => {
+    const fix = buildRow(2, {
+      answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "a secret reaches the log",
+    });
+    // `decisions apply --fix-task` alone appends the recorded row again: a fresh `at`, plus the task.
+    const withTask = { ...fix, at: "2026-11-30T02:05:00Z", fixTask: 7 };
+    const md = buildSummary(input({ rows: [fix, withTask] })).markdown;
+    const lines = sectionOf(md)
+      .split("\n")
+      .filter((l) => l.startsWith("- build.challenge"));
+    expect(lines).toHaveLength(1);
+    const other = buildRow(3, {
+      chose: "B) Fix now",
+      assumed: false,
+      question: "Task 9 [src/z.ts:1]",
+    });
+    const two = buildSummary(input({ rows: [fix, withTask, other] })).markdown;
+    expect(
+      sectionOf(two)
+        .split("\n")
+        .filter((l) => l.startsWith("- build.challenge")),
+    ).toHaveLength(2);
+  });
+
   it("makes a design CONCERNS for assumed grill answers", () => {
     const s = buildSummary(input({ workflow: "design", rows: [grillRow()] }));
     expect(s.verdict).toBe("CONCERNS");
@@ -2982,6 +3009,22 @@ describe("buildSummary", () => {
       expect(s.verdict).toBe("PASS");
     });
 
+    it("ship reports state unknown, not confirmed, for an assumed accept no answer row settles", () => {
+      // The decision file has its counts row but no answer row after it, so the fold leaves Q1 undecided.
+      const read = files([counts]);
+      expect(decisionItems(read, DEC).find((i) => i.n === 1)?.decision).toBeNull();
+      const section = sectionOf(
+        buildSummary(shipInput({ featureRows: [buildRow(1)], decisionFiles: [DEC], read }))
+          .markdown,
+      );
+      const line = section
+        .split("\n")
+        .filter((l) => l.includes("Task 3 [src/a.ts:10]"))
+        .join("\n");
+      expect(line).not.toContain("Confirmed by you at ship.");
+      expect(line).toContain("state unknown (");
+    });
+
     it("ship renders state unknown for a rolled-up build row whose decision file is gone", () => {
       const gone = `${LOG}/build-decision-9-9.md`;
       const s = buildSummary(
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 62390b68f..a86a58e86 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -512,7 +512,14 @@ function choiceRowsOf(rows: Row[]): Row[] {
   return rows.filter((r) => {
     if (r.type !== "decision-answer" || typeof r.point !== "string") return false;
     if (typeof r.question !== "string" || typeof r.chose !== "string") return false;
-    const key = JSON.stringify(r);
+    const key = JSON.stringify([
+      r.workflow,
+      r.point,
+      r.artifact ?? r.file,
+      r.q,
+      r.question,
+      r.chose,
+    ]);
     if (seen.has(key)) return false;
     seen.add(key);
     return true;
@@ -529,7 +536,10 @@ function stateAtShip(row: Row, read: (rel: string) => string | null): string {
     return item.deferred
       ? "Rejected by you at ship, written as a needs-decision deferral."
       : "Rejected by you at ship.";
-  if (!item.assumed) return "Confirmed by you at ship.";
+  if (item.decision === null)
+    return `state unknown (no answer settles Q${String(row.q)} in ${file})`;
+  if (!item.assumed && item.by === "owner") return "Confirmed by you at ship.";
+  if (!item.assumed) return `state unknown (Q${String(row.q)} in ${file} has no owner answer)`;
   return item.deferred
     ? "Not confirmed at ship, written as a needs-decision deferral."
     : "Not confirmed at ship.";
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 35de2d2a6..a022e0a76 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -116,7 +116,7 @@ _No tracker connected, skip step._
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index ff922fa9a..f9bb2fd40 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -143,7 +143,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
diff --git a/.bkit/version b/.bkit/version
index 83e5e6c19..f2f0d104a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -13,7 +13,7 @@
     ".opencode/opencode.json": "f74743e1e44b58779f14d757b68a4a06f2a127302770ac79d0e0feff1ada7e64",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "ade556b29f162d0583e74861e2e442b9d0264ad09aa7737c9441fbc7fe7804f7",
-    ".claude/commands/bkit-debug.md": "2e7e08861d17d479158d380476ffa6d75e6ff0669c6158688bb4ace5d88f0035",
+    ".claude/commands/bkit-debug.md": "862f6ed4e8daa155acb94eaa195e31592f553ea1aca37a1838d0e9e138067c74",
     ".claude/commands/bkit-design.md": "7c5365e4eb6c9b06031d471c12394152d3270d6ff218a4ad447dee1fbe32981c",
     ".claude/commands/bkit-plan.md": "c1f0095deb19c41f0773509f9b1bf96ed1504aaefa9c0a1a611ef5ebe24084e8",
     ".claude/commands/bkit-ship.md": "5cc9d37b5cf9fd4e9426d5430c24d6c5c0b0c8b1b445caf58a11cfef6a42eced",
@@ -45,7 +45,7 @@
     ".claude/agents/bkit-utility-update-documentation.md": "311dbd843ada616bffe5201f1ee5f0cb033144fa0b73808a7589669c81cc285a",
     ".cursor/commands/bkit-auto.md": "9ee408fbb4d44896a6370186b3a60e9d1c30e77813b5a32797727160b1ad1157",
     ".cursor/commands/bkit-build.md": "cefca56e1a7739d3865df5ddc06fc425df5fff1ad75460145083fb6c3e3e964a",
-    ".cursor/commands/bkit-debug.md": "46ec13ffb79cac9803171515308a6d3d74509a10093f0f3443c923270a5d19a7",
+    ".cursor/commands/bkit-debug.md": "5aa03e9662cef7849c2205747f08034b8a08f1d4bb9baa25387b2258be1f7458",
     ".cursor/commands/bkit-design.md": "f13109a8f49eee2fb50989677add0135750565e37fc29f6432e226cbdc647d8f",
     ".cursor/commands/bkit-plan.md": "26fb8bf2ec1dc17c1589a86c9235c55365a409263ddd387933e81e433d6f7150",
     ".cursor/commands/bkit-ship.md": "e418495df1b3f9cb9f3ad63ef9a250e88fd05b475f1abe3ad24d31a9f28f6ffd",
@@ -103,7 +103,7 @@
     ".opencode/agents/bkit-utility-update-documentation.md": "9d0fe4878d39572a7db563857d7479504a2099ffced47ee4e7b959b83bfdce80",
     ".opencode/commands/bkit-auto.md": "84e7dfc0a5ea241f6892b06a9aa3b2055b86446d3324a8a423081148cb544f0e",
     ".opencode/commands/bkit-build.md": "e64b00241eec78fc8639d062898b98715705ede9db7e212a103f4b2d436bad24",
-    ".opencode/commands/bkit-debug.md": "66330c64f38221077a8f9c1328697c9605f4e0381ceaaa770501c5d3f56bfce3",
+    ".opencode/commands/bkit-debug.md": "fbbb2f278b6056b21c0721fc0b818d759221349d15603f340559b7932fa5c258",
     ".opencode/commands/bkit-design.md": "bc58ffb7edae60ebebe3370dda9c0d6216b7c17150cbbd35adeb323b0cb81444",
     ".opencode/commands/bkit-plan.md": "62beeb67ef4351bcc690b65bc5fc48b6930bffc1aedefc522f1a92fb3eca1ad0",
     ".opencode/commands/bkit-ship.md": "3a8d5a692b4d83f0be24c51fbb8147d0a40154efb4622c1f673e12ea18369f33",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "dae932b9ab41a35fb8e638cf813ac80212947f32bcd7fc3b3702c94d1f9f757c",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "e8101d0a97298b4af159736ae6e78ca33846c0f6951bd712e163302446b2bddf",
-    ".bkit/workflows.md": "28edc191533317f4ae0d125b8f063f08b386973d449b661771fcc4c7a60f1d81",
+    ".bkit/workflows.md": "bbc4cfb852dda5427fa12be5ea7a9a1fa5b9afdd398bb76d9f35c961ac6c9ff7",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "fbb73972bc3bc51a9306f34cf09e7564570724e20a0be206730d3df9e2a31254",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 4644dda05..7f6243348 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1045,7 +1045,7 @@ Every point where a run can ask the owner has two settings under `package.json`
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit goes to the Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** loop questions take the recommendation; `Fix now` is applied; `Accept` is recorded as assumed. Hard blockers are still asked in a session and go to the Failure Path headless.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index fb779ac7e..6316a6dbb 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -124,7 +124,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 22fb2a550..8423456f0 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -123,7 +123,7 @@ Debug Feature — Autonomous diagnosis and remediation
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index d9a1a8cf6..9a0485d00 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -127,7 +127,7 @@ $ARGUMENTS
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
 
-   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
 
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index aaf294cbb..f1ad0d4e1 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -404,7 +404,14 @@ function choiceRowsOf(rows) {
             return false;
         if (typeof r.question !== "string" || typeof r.chose !== "string")
             return false;
-        const key = JSON.stringify(r);
+        const key = JSON.stringify([
+            r.workflow,
+            r.point,
+            r.artifact ?? r.file,
+            r.q,
+            r.question,
+            r.chose,
+        ]);
         if (seen.has(key))
             return false;
         seen.add(key);
@@ -423,8 +430,12 @@ function stateAtShip(row, read) {
         return item.deferred
             ? "Rejected by you at ship, written as a needs-decision deferral."
             : "Rejected by you at ship.";
-    if (!item.assumed)
+    if (item.decision === null)
+        return `state unknown (no answer settles Q${String(row.q)} in ${file})`;
+    if (!item.assumed && item.by === "owner")
         return "Confirmed by you at ship.";
+    if (!item.assumed)
+        return `state unknown (Q${String(row.q)} in ${file} has no owner answer)`;
     return item.deferred
         ? "Not confirmed at ship, written as a needs-decision deferral."
         : "Not confirmed at ship.";
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index d1f0e7b47..4d9b97469 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -550,3 +550,7 @@
 {"schema":3,"ts":1796199348408,"firstTs":1796199348408,"updates":1,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-scripts-harvest-bkit-harvest-mjs-433","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["947-compaction-agents-skip"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Quadratic ReDoS in `RULES_INPUT_REDIR` and `withoutOutRedir` lets an untrusted shell command in a harvested transcript stall `bkit-harvest.mjs`","description":"LOW build challenge finding at scripts/harvest/bkit-harvest.mjs:433: Quadratic ReDoS in `RULES_INPUT_REDIR` and `withoutOutRedir` lets an untrusted shell command in a harvested transcript stall `bkit-harvest.mjs`. Done when: `RULES_INPUT_REDIR` and the output-redirection stripping regex in `shellSegmentReadsRulesMd` (`scripts/harvest/bkit-harvest.mjs:433-454`) exclude `<` and `>` from the negated path character class (`[^\\s\"';|&<>]*`) and guard `>>?` with `(?<!>)` so untrusted shell commands containing repeated `<a/` or `>a/` runs before `.agents/rules.md` evaluate in linear time without O(n^2) backtracking (aligning with `docs/security.md` § Trust boundaries and § Shell-Edit Inspection bounded inspection of untrusted shell text), and `scripts/harvest/bkit-harvest.test.mjs` passes.","source":"scripts/harvest/bkit-harvest.mjs:433","status":"OPEN"}
 {"schema":3,"ts":1796199348409,"firstTs":1796199348409,"updates":1,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-bkit-core-engine-ledgers-telemetry-ts-1931","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["947-compaction-agents-skip"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`validate()` skips `compactionBoundsProblem` on object-map `chat.usage.byRun` entries and sub-blocks, letting malformed `byRun` compaction fields bypass ledger write validation","description":"LOW build challenge finding at .bkit/core/engine/ledgers/telemetry.ts:1931: `validate()` skips `compactionBoundsProblem` on object-map `chat.usage.byRun` entries and sub-blocks, letting malformed `byRun` compaction fields bypass ledger write validation. Done when: `validate()` in `.bkit/core/engine/ledgers/telemetry.ts` validates `chat.usage.byRun` against its documented object-map shape (`{<run key>: {main, agents}} | null` in `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, plus array fallback if kept), rejecting non-object/non-null `byRun` values and running `compactionBoundsProblem` on every `byRun` entry and its `main` and `agents` sub-blocks (matching `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts` and `docs/security.md` § Input validation), `dist/` is rebuilt, and `.bkit/core/engine/ledgers/telemetry.test.ts` passes.","source":".bkit/core/engine/ledgers/telemetry.ts:1931","status":"OPEN"}
 {"schema":3,"ts":1796204605931,"firstTs":1796199348409,"updates":2,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-bkit-core-engine-ledgers-telemetry-ts-1931","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["947-compaction-agents-skip","947"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`validate()` in `telemetry.ts` now validates object-map and array `chat.usage.byRun` entries and sub-blocks with `compactionBoundsProblem` (Task 14)","description":"Fixed in Group 4 Task 14 (.bkit/core/engine/ledgers/telemetry.ts:1932-1954) and covered in .bkit/core/engine/ledgers/telemetry.test.ts.","source":".bkit/core/engine/ledgers/telemetry.ts:1931","status":"CLOSED"}
+{"schema":3,"ts":1796299698519,"firstTs":1796299698519,"updates":1,"kind":"deferral","key":"902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-556","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["902-show-every-choice"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A headless build item with no recommendation reason renders `taken as A) Fix now —  (headless, GITHUB_ACTION).`, with a dangling dash and an empty reason","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/summary.ts:556: A headless build item with no recommendation reason renders `taken as A) Fix now —  (headless, GITHUB_ACTION).`, with a dangling dash and an empty reason. Done when: `choiceLine` appends ` — {reason}` only when the reason is a non-empty string after trimming. `decisions.ts:831` passes `it.reason`, which `open-decision.ts:136` sets to \"\" for an item with no reason text, and `str(\"\")` returns \"\", not undefined.","source":".bkit/core/engine/commands/workflow/summary.ts:556","status":"OPEN"}
+{"schema":3,"ts":1796299698520,"firstTs":1796299698520,"updates":1,"kind":"deferral","key":"902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-322","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["902-show-every-choice"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A headless design agent that writes `design-grill-{RUN}.md` once, after it decides `DRAFT_REVIEW`, runs the grill record first against a missing file, and the record's exit 2 stops the unattended design","description":"LOW build challenge finding at .bkit/core/workflows/bkit-design.md:322: A headless design agent that writes `design-grill-{RUN}.md` once, after it decides `DRAFT_REVIEW`, runs the grill record first against a missing file, and the record's exit 2 stops the unattended design. Done when: the `decisions record --from-grill` fence comes after the last instruction that writes `design-grill-{RUN}.md` (`bkit-design.md:325-329`: `DRAFT_REVIEW` and the first line under Draft Acceptance Scenario) and still runs only when nobody was asked. `readText` at `decisions.ts:75` exits 2 when the grill file is missing.","source":".bkit/core/workflows/bkit-design.md:322","status":"OPEN"}
+{"schema":3,"ts":1796299698521,"firstTs":1796299698521,"updates":1,"kind":"deferral","key":"902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2272","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["902-show-every-choice"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A feature designed twice (first headless, then with the owner) still shows the owner, at ship, the first run's `the design assumes … Needs your confirmation` lines, though the newer design settled or dropped them","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:2272: A feature designed twice (first headless, then with the owner) still shows the owner, at ship, the first run's `the design assumes … Needs your confirmation` lines, though the newer design settled or dropped them. Done when: the owner decides whether a newer design run supersedes an older run's grill assumptions in ship's roll-up. No agent can settle it: `.bkit/core/.bkit/workflows.md:1048` and the plan say ship lists the rows of every earlier design run. Design rows get no state check at ship (`stateAtShip` covers `build.*` only), and `featureRows` keeps every design row with `e.at < started.at`. If the owner picks supersede, `featureRows` keeps design rows only from the newest design run's `workflow-started` onward.","source":".bkit/core/engine/commands/workflow/workflows.ts:2272","status":"OPEN"}
+{"schema":3,"ts":1796299698522,"firstTs":1796299698522,"updates":1,"kind":"deferral","key":"902-show-every-choice-challenge-low-bkit-core-workflows-bkit-debug-md-158","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["902-show-every-choice"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A test round scope holding shell syntax (a `\"`, `$(...)` or backtick in a `bkit:gate:*` script name or a status row's `scope`) reaches the shell when a headless debug run records its Loop Question choice, because the agent pastes engine prose into `--reason=\"{LOOP_TREND_LINE}\"`","description":"LOW build challenge finding at .bkit/core/workflows/bkit-debug.md:158: A test round scope holding shell syntax (a `\"`, `$(...)` or backtick in a `bkit:gate:*` script name or a status row's `scope`) reaches the shell when a headless debug run records its Loop Question choice, because the agent pastes engine prose into `--reason=\"{LOOP_TREND_LINE}\"`. Done when: The Loop Question record line passes `decisions record` no engine prose inside a double-quoted shell argument: its reason is built only from fixed-charset values (`{LOOP_TREND}`, `{LOOP_COUNTS}`, as the plan's sub-step 3 line specifies), or it reaches the engine without passing through the shell, and the `.claude`, `.cursor`, `.opencode` and `.codex` mirrors match the source.","source":".bkit/core/workflows/bkit-debug.md:158","status":"OPEN"}
