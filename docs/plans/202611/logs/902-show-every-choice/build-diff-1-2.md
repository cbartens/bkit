diff --git a/.bkit/cli.md b/.bkit/cli.md
index 3e8db0864..ebc2dc4e8 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -175,7 +175,8 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `apply` | workflow | **`--file`** **`--by`** `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 7beb0bcf9..240a79551 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -175,7 +175,8 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `apply` | workflow | **`--file`** **`--by`** `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 3255ca70d..b5a1f1e68 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -558,7 +558,10 @@ describe("bkit decisions apply --by=headless", () => {
         .replace("From: challenge", "From: summary\nPause step: 15"),
     );
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
-    const applied = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const applied = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(applied.code, applied.err).toBe(0);
     const before = fs.readFileSync(out, "utf-8");
     expect(openDecision(logs, root, "build", 1)).toMatchObject({
@@ -582,7 +585,10 @@ describe("bkit decisions apply --by=headless", () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, ITEMS);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({
       status: "ASSUMED",
@@ -605,7 +611,10 @@ describe("bkit decisions apply --by=headless", () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, [ITEMS[0], BLOCKER]);
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
     expect(r.json).toMatchObject({ status: "OPEN", applied: [1], hardBlockers: [2] });
     expect(r.err).toContain("hard blockers need the owner: Q2");
@@ -626,7 +635,10 @@ describe("bkit decisions apply --by=headless", () => {
     const checked = await run(["decisions", "check", `--file=${out}`], root);
     expect(checked.code).toBe(0);
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
     expect(r.json).toMatchObject({ applied: [1], hardBlockers: [2] });
     expect(statusRows(out).some((x) => x.q === 2)).toBe(false);
@@ -650,7 +662,10 @@ describe("bkit decisions apply --by=headless", () => {
     );
     bareCountsRow(logs, out);
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
     expect(r.json).toMatchObject({ status: "OPEN", applied: [], hardBlockers: [1] });
     expect(fs.readFileSync(out, "utf-8")).not.toContain("Decision:");
@@ -671,7 +686,10 @@ describe("bkit decisions apply --by=headless", () => {
     fs.mkdirSync(logs, { recursive: true });
     const { out } = await composeCounted(wt, logs, [ITEMS[0]]);
     delete process.env.BKIT_RUNTIME;
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], wt);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      wt,
+    );
     expect(r.code).toBe(0);
     expect(JSON.stringify(statusRows(out))).toContain("(ask:false, CLOUD_CURSOR, ");
   });
@@ -969,7 +987,10 @@ describe("bkit decisions apply --by=owner and pending", () => {
       { ...ITEMS[0], title: "Task 6 [src/d.ts:4]" },
     ]);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
-    await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     return { root, out };
   }
   const pending = (root: string, ...extra: string[]) =>
@@ -2268,7 +2289,10 @@ describe("bkit decisions apply --by=headless", () => {
     seedStatus(logs);
     const before = fs.readFileSync(out, "utf-8");
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(0);
     expect(fs.readFileSync(out, "utf-8")).toBe(before);
     expect(fs.existsSync(engineOf(out))).toBe(false);
@@ -2363,7 +2387,10 @@ describe("bkit decisions apply --by=owner and pending", () => {
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1);
     seedStatus(logs);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
-    await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     return { root, logs, out };
   };
   const owner = (root: string, out: string, ...extra: string[]) =>
@@ -2417,9 +2444,14 @@ describe("bkit decisions apply --by=owner and pending", () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, ITEMS);
     process.env.BKIT_RUNTIME = "LOCAL";
-    expect((await run(["decisions", "apply", "--by=headless", `--file=${out}`], root)).code).toBe(
-      0,
-    );
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          root,
+        )
+      ).code,
+    ).toBe(0);
     const headless = answerRows(out).find((x) => x.q === 2)!;
     expect(headless).toMatchObject({ by: "headless" });
     const r = await owner(root, out, "--fix-task=Q2=31");
@@ -2438,9 +2470,14 @@ describe("bkit decisions apply --by=owner and pending", () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, ITEMS);
     process.env.BKIT_RUNTIME = "LOCAL";
-    expect((await run(["decisions", "apply", "--by=headless", `--file=${out}`], root)).code).toBe(
-      0,
-    );
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          root,
+        )
+      ).code,
+    ).toBe(0);
     const headless = answerRows(out).find((x) => x.q === 2)!;
     expect(headless.runtime).toBe("LOCAL");
     expect((await owner(root, out, "--fix-task=Q2=31")).code).toBe(0);
@@ -2512,7 +2549,10 @@ describe("bkit decisions apply --by=headless", () => {
     fs.writeFileSync(out, ["Question: CHALLENGE", "From: verify", "Group: 1", ""].join("\n"));
     bareCountsRow(logs, out);
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(6);
     expect(JSON.stringify(r.json)).not.toMatch(/"applied":\[[0-9]/);
     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("build-decision-1-1.md");
@@ -2533,7 +2573,10 @@ describe("bkit decisions apply --by=headless", () => {
       reason: "another round is unlikely to help",
     });
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(6);
     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("Q2 \u2013");
     expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
@@ -2720,7 +2763,10 @@ describe("a pause file and its decision-counts row", () => {
       expect(read.json.status).toBe("OPEN");
       expect(read.json.items[0]).toMatchObject({ q: 1, answer: null, by: null });
       process.env.BKIT_RUNTIME = "LOCAL";
-      const applied = await run(["decisions", "apply", "--by=headless", `--file=${file}`], root);
+      const applied = await run(
+        ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+        root,
+      );
       expect(applied.code).toBe(EXIT_BAD_DECISION);
       expect(answers(file)).toEqual([]);
     },
@@ -2747,11 +2793,17 @@ describe("a pause file and its decision-counts row", () => {
       expect(before.code).toBe(EXIT_BAD_DECISION);
       expect(String(before.json.problem)).toContain("decision-counts");
       process.env.BKIT_RUNTIME = "LOCAL";
-      const early = await run(["decisions", "apply", "--by=headless", `--file=${file}`], root);
+      const early = await run(
+        ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+        root,
+      );
       expect(early.code).toBe(EXIT_BAD_DECISION);
       expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
       expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
-      const applied = await run(["decisions", "apply", "--by=headless", `--file=${file}`], root);
+      const applied = await run(
+        ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+        root,
+      );
       expect(applied.code).toBe(EXIT_HARD_BLOCKERS);
       expect(answers(file)).toEqual([]);
     },
@@ -2812,7 +2864,10 @@ describe("a pause file and its decision-counts row", () => {
     expect(checked.code).toBe(EXIT_BAD_DECISION);
     expect(String(checked.json.problem)).toContain('"Ask the owner"');
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${file}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(EXIT_BAD_DECISION);
     expect(r.json.problem).toBe(checked.json.problem);
     return answers(file);
@@ -2851,7 +2906,10 @@ describe("a pause file and its decision-counts row", () => {
     const checked = await run(["decisions", "check", `--file=${file}`], root);
     expect(checked.code).toBe(EXIT_BAD_DECISION);
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${file}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(EXIT_BAD_DECISION);
     expect(r.json.problem).toBe(checked.json.problem);
     expect(answers(file)).toEqual([]);
@@ -2876,7 +2934,10 @@ describe("a pause file and its decision-counts row", () => {
       recommended: "Accept",
     });
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${file}`], root);
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      root,
+    );
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ applied: [1], hardBlockers: [] });
   });
@@ -3116,3 +3177,365 @@ describe("a pause file and its decision-counts row", () => {
     expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
   });
 });
+
+/** The `decision-answer` rows of a status file, in order. */
+function answerRows(status: string) {
+  return fs
+    .readFileSync(status, "utf-8")
+    .split("\n")
+    .filter(Boolean)
+    .map((l) => JSON.parse(l) as Record<string, unknown>)
+    .filter((r) => r.type === "decision-answer");
+}
+
+const RECORD_FLAGS = [
+  "--workflow=design",
+  "--point=design.grill",
+  "--question=Which format?",
+  "--chose=A) CSV",
+  "--reason=the owner's tools read CSV",
+];
+const NOT_A_CLI_REFUSAL = /unknown (flag|verb|command)|no such verb/i;
+
+describe("bkit decisions record", () => {
+  it("writes one auto-decision row with why and runtime from the runtime classification", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(["decisions", "record", `--file=${status}`, ...RECORD_FLAGS], root);
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(status);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      workflow: "design",
+      point: "design.grill",
+      question: "Which format?",
+      chose: "A) CSV",
+      reason: "the owner's tools read CSV",
+      why: "ask:false",
+      runtime: "LOCAL",
+    });
+  });
+
+  it("sets why to headless under GITHUB_ACTION", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const r = await run(["decisions", "record", `--file=${status}`, ...RECORD_FLAGS], root);
+    expect(r.code, r.err).toBe(0);
+    expect(answerRows(status)[0]).toMatchObject({ why: "headless", runtime: "GITHUB_ACTION" });
+  });
+
+  it("refuses a point of another workflow or an unknown point", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const other = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        ...RECORD_FLAGS.filter((f) => !/^--(workflow|point)=/.test(f)),
+        "--workflow=debug",
+        "--point=build.verify",
+      ],
+      root,
+    );
+    expect(other.code).toBe(2);
+    const otherText = `${JSON.stringify(other.json)}${other.err}`;
+    expect(otherText).toContain("build.verify");
+    expect(otherText).not.toMatch(NOT_A_CLI_REFUSAL);
+    const unknown = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        ...RECORD_FLAGS.filter((f) => !/^--point=/.test(f)),
+        "--point=design.nonsense",
+      ],
+      root,
+    );
+    expect(unknown.code).toBe(2);
+    expect(`${JSON.stringify(unknown.json)}${unknown.err}`).toContain("unknown point");
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+  });
+
+  it("refuses an empty or multi-line field and writes nothing", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const multi = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        ...RECORD_FLAGS.filter((f) => !f.startsWith("--reason=")),
+        "--reason=first line\nsecond line",
+      ],
+      root,
+    );
+    expect(multi.code).toBe(2);
+    expect(`${JSON.stringify(multi.json)}${multi.err}`).toContain("line break");
+    const empty = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        ...RECORD_FLAGS.filter((f) => !f.startsWith("--chose=")),
+        "--chose=",
+      ],
+      root,
+    );
+    expect(empty.code).toBe(2);
+    expect(`${JSON.stringify(empty.json)}${empty.err}`).toContain("--chose");
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+  });
+
+  it("exits 3 and writes nothing when the status file is missing", async () => {
+    const { root, logs } = checkout();
+    const status = path.join(logs, "status.jsonl");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(["decisions", "record", `--file=${status}`, ...RECORD_FLAGS], root);
+    expect(r.code).toBe(3);
+    expect(fs.existsSync(status)).toBe(false);
+  });
+
+  it("refuses an absolute or out-of-repo --artifact and writes nothing", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    for (const artifact of ["/tmp/x.md", "../outside.md"]) {
+      const r = await run(
+        ["decisions", "record", `--file=${status}`, ...RECORD_FLAGS, `--artifact=${artifact}`],
+        root,
+      );
+      expect(r.code).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).toContain("--artifact");
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(fs.readFileSync(status, "utf-8")).toBe(before);
+    }
+  });
+});
+
+/** A grill file whose `### Assumed, not confirmed` section holds `lines`. */
+function grillFile(logs: string, lines: string[], heading = "### Assumed, not confirmed") {
+  const file = path.join(logs, "design-grill-1.md");
+  fs.writeFileSync(
+    file,
+    ["# Grill", "", "### Confirmed", "- Q1 Scope: yes", "", heading, ...lines, ""].join("\n"),
+  );
+  return file;
+}
+
+const GRILL_BASE = ["--workflow=design", "--point=design.grill"];
+
+describe("bkit decisions record --from-grill", () => {
+  it("writes one row per assumed grill answer, each needing confirmation", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, ["- Q2 Retention: 30 days", "- Q3 Format: CSV"]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(status);
+    expect(rows).toHaveLength(2);
+    expect(rows[0]).toMatchObject({ point: "design.grill", chose: "30 days", assumed: true });
+    expect(rows[1]).toMatchObject({ chose: "CSV", assumed: true });
+    expect(String(rows[0]!.artifact)).toContain("design-grill-1.md");
+  });
+
+  it("writes nothing and exits 0 for None.", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, ["None."]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(answerRows(status)).toEqual([]);
+  });
+
+  it("refuses a grill file with no Assumed, not confirmed heading", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, ["- Q2 Retention: 30 days"], "### Something else");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+      root,
+    );
+    expect(r.code).toBe(2);
+    const text = `${JSON.stringify(r.json)}${r.err}`;
+    expect(text).toContain("Assumed, not confirmed");
+    expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+    expect(answerRows(status)).toEqual([]);
+  });
+
+  it("refuses a malformed assumed line and writes no row at all", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, ["- Q2 Retention: 30 days", "- Q3 no colon here"]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+      root,
+    );
+    expect(r.code).toBe(2);
+    const text = `${JSON.stringify(r.json)}${r.err}`;
+    expect(text).toContain("- Q3 no colon here");
+    expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+    expect(answerRows(status)).toEqual([]);
+  });
+
+  it("refuses a point other than design.grill, or --question/--chose/--reason beside it", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, ["- Q2 Retention: 30 days"]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const wrongPoint = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=build",
+        "--point=build.verify",
+        `--from-grill=${grill}`,
+      ],
+      root,
+    );
+    expect(wrongPoint.code).toBe(2);
+    expect(`${JSON.stringify(wrongPoint.json)}${wrongPoint.err}`).toContain("design.grill");
+    for (const flag of ["--question=Q", "--chose=A", "--reason=because"]) {
+      const r = await run(
+        ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`, flag],
+        root,
+      );
+      expect(r.code).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).toContain(flag.split("=")[0]!);
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+    }
+    expect(answerRows(status)).toEqual([]);
+  });
+
+  it("splits each assumed line at the first colon, so the answer keeps its own", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, ["- Q3 Format: CSV: one file per day"]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(answerRows(status)[0]).toMatchObject({ chose: "CSV: one file per day" });
+  });
+});
+
+describe("bkit decisions apply --by=headless", () => {
+  it("writes one auto-decision row per item it settles", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, ITEMS);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(path.join(logs, "status.jsonl"));
+    expect(rows).toHaveLength(2);
+    expect(rows[0]).toMatchObject({ q: 1, point: "build.verify", assumed: true });
+    expect(String(rows[0]!.answer)).toMatch(/^Accept/);
+    expect(rows[1]).toMatchObject({ q: 2, point: "build.verify" });
+    expect(String(rows[1]!.answer)).toMatch(/^Fix now/);
+  });
+
+  it("writes the loop answer alone on Try again", async () => {
+    const { root, logs } = checkout();
+    const out = orchestratorPause(logs, ["Gap 1"], 2, false);
+    countsRow(logs, out, {
+      title: "Verify",
+      question: "another fix round?",
+      options: ["Try again", "Decide"],
+      recommended: "Try again",
+      reason: "the last round made progress",
+    });
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(path.join(logs, "status.jsonl"));
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({ q: 1, point: "build.verify" });
+    expect(String(rows[0]!.answer)).toMatch(/^Try again/);
+  });
+
+  it("writes no row for a hard blocker", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!, BLOCKER]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
+    expect(r.code).toBe(EXIT_HARD_BLOCKERS);
+    const rows = answerRows(path.join(logs, "status.jsonl"));
+    expect(rows.map((x) => x.q)).toEqual([1]);
+    expect(rows[0]).toMatchObject({ point: "build.verify" });
+  });
+
+  it("refuses a missing --point and writes nothing", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, ITEMS);
+    const status = path.join(logs, "status.jsonl");
+    const statusBefore = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    expect(r.code).toBe(2);
+    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("--point");
+    expect(fs.readFileSync(status, "utf-8")).toBe(statusBefore);
+  });
+
+  it("refuses a point outside build", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, ITEMS);
+    const status = path.join(logs, "status.jsonl");
+    const statusBefore = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=debug.fix"],
+      root,
+    );
+    expect(r.code).toBe(2);
+    const text = `${JSON.stringify(r.json)}${r.err}`;
+    expect(text).toContain("build.");
+    expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+    expect(fs.readFileSync(status, "utf-8")).toBe(statusBefore);
+  });
+
+  it("exits 3 and leaves the decision file unchanged without a status file", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, ITEMS);
+    fs.rmSync(path.join(logs, "status.jsonl"));
+    const before = fs.readFileSync(out, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
+    expect(r.code).toBe(3);
+    expect(fs.readFileSync(out, "utf-8")).toBe(before);
+    expect(fs.existsSync(path.join(logs, "status.jsonl"))).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 9918a5598..fa5b541dd 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -41,7 +41,7 @@ import {
 } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, type CommandSpec } from "../lib.js";
-import { loopProgress } from "./counters.js";
+import { askPoint, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
 import {
@@ -249,26 +249,27 @@ function pauseOf(file: string) {
   return { text: readText(file), items: decisionItems(readIf, file) };
 }
 
+/** Appends `rows` to `status` in one write; exit 3 leaves a missing or malformed log alone. */
+function appendStatusRows(status: string, rows: Array<Record<string, unknown>>): void {
+  if (!fs.existsSync(status)) throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
+  appendLocked(status, (current) => {
+    const parsed = parseStatusLines(current, status);
+    if ("line" in parsed)
+      throw new CommandError(EXIT_NO_STATUS, `${status} line ${parsed.line} is ${parsed.problem}`);
+    return rows.map((r) => appendLine(r as never)).join("");
+  });
+}
+
 /** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
 function appendRow(
   file: string,
   cwd: string,
   row: { type: string } & Record<string, unknown>,
 ): void {
-  const status = path.join(path.dirname(file), "status.jsonl");
-  if (!fs.existsSync(status)) throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
   const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
-  appendLocked(status, (current) => {
-    const parsed = parseStatusLines(current, status);
-    if ("line" in parsed)
-      throw new CommandError(EXIT_NO_STATUS, `${status} line ${parsed.line} is ${parsed.problem}`);
-    return appendLine({
-      workflow: "build",
-      at: statusTimestamp(),
-      file: path.relative(top, file),
-      ...row,
-    });
-  });
+  appendStatusRows(path.join(path.dirname(file), "status.jsonl"), [
+    { workflow: "build", at: statusTimestamp(), file: path.relative(top, file), ...row },
+  ]);
 }
 
 /** One `decision-answer` row for question `q` of the decision file. */
@@ -384,6 +385,38 @@ function decisionFiles(logDir: string): string[] {
     : [];
 }
 
+/** A `record` flag value: one non-empty line, else a usage error naming the flag. */
+function lineFlag(name: string, value: unknown): string {
+  const v = typeof value === "string" ? value : "";
+  if (v.trim() === "") throw new CommandError(EXIT.USAGE, `--${name} is empty`);
+  if (/[\r\n]/.test(v))
+    throw new CommandError(EXIT.USAGE, `--${name} holds a line break; give one line`);
+  return v.trim();
+}
+
+/** The `### Assumed, not confirmed` answers of a grill file as `[n, title, answer]`; usage errors name the line. */
+function assumedGrillLines(file: string, text: string): Array<[number, string, string]> {
+  const lines = text.split("\n");
+  const at = lines.findIndex((l) => /^###\s+Assumed, not confirmed\s*$/.test(l));
+  if (at < 0)
+    throw new CommandError(EXIT.USAGE, `${file} has no "### Assumed, not confirmed" heading`);
+  const body: string[] = [];
+  for (const l of lines.slice(at + 1)) {
+    if (/^#{1,6}\s/.test(l)) break;
+    if (l.trim() !== "") body.push(l.trim());
+  }
+  if (body.length === 1 && body[0] === "None.") return [];
+  return body.map((l) => {
+    const m = /^- Q([1-9][0-9]*) (.+?): (.+)$/.exec(l);
+    if (m === null)
+      throw new CommandError(
+        EXIT.USAGE,
+        `${file}: "${l}" is not "- Q{n} {title}: {answer}" under "Assumed, not confirmed"`,
+      );
+    return [Number(m[1]), m[2]!, m[3]!];
+  });
+}
+
 const root = (cwd: string, flag: unknown) =>
   path.resolve(
     cwd,
@@ -592,6 +625,107 @@ export const decisionsCommand: CommandSpec = {
         return EXIT.OK;
       },
     },
+    record: {
+      summary:
+        "Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file.",
+      use: "workflow",
+      flags: [
+        { name: "file", type: "string", required: true, help: "the run's status.jsonl" },
+        { name: "workflow", type: "string", help: "the workflow that took the choice" },
+        { name: "point", type: "string", help: "the ask point, e.g. design.grill" },
+        { name: "question", type: "string", help: "the question the choice answers, one line" },
+        { name: "chose", type: "string", help: "what was chosen, one line" },
+        { name: "reason", type: "string", help: "why it was recommended, one line" },
+        {
+          name: "artifact",
+          type: "string",
+          help: "repo-relative path of the file holding the detail",
+        },
+        {
+          name: "from-grill",
+          type: "string",
+          help: "a design grill file: one row per `### Assumed, not confirmed` line; needs --point=design.grill and no --question, --chose or --reason",
+        },
+      ],
+      output: { recorded: "the number of rows appended" },
+      exitCodes: {
+        [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
+      },
+      run: (ctx) => {
+        const f = ctx.flags;
+        const status = path.resolve(ctx.cwd, String(f.file));
+        const fromGrill = f.fromGrill as string | undefined;
+        if (typeof f.point !== "string" || f.point === "")
+          throw new CommandError(EXIT.USAGE, "--point is required");
+        const point = askPoint(f.point);
+        if (fromGrill !== undefined) {
+          if (point !== "design.grill")
+            throw new CommandError(
+              EXIT.USAGE,
+              `--from-grill needs --point=design.grill, not ${point}`,
+            );
+          for (const flag of ["question", "chose", "reason"])
+            if (f[flag] !== undefined)
+              throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-grill`);
+        }
+        const workflow = typeof f.workflow === "string" ? f.workflow : "";
+        if (workflow !== point.split(".")[0])
+          throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
+        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+        const relArtifact = (value: string): string => {
+          const rel = path.relative(top, path.resolve(top, value));
+          if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
+            throw new CommandError(
+              EXIT.USAGE,
+              `--artifact ${value} must be a path inside the repo, relative to its top`,
+            );
+          return rel;
+        };
+        const runtime = classifyAt(ctx.cwd);
+        const base = {
+          type: "decision-answer",
+          workflow,
+          at: statusTimestamp(),
+          point,
+          why: runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
+          runtime,
+        };
+        let rows: Array<Record<string, unknown>>;
+        if (fromGrill !== undefined) {
+          const grill = path.resolve(ctx.cwd, fromGrill);
+          const artifact = relArtifact(
+            path.relative(
+              fs.realpathSync(top),
+              fs.existsSync(grill) ? fs.realpathSync(grill) : grill,
+            ),
+          );
+          rows = assumedGrillLines(artifact, readText(grill)).map(([n, title, answer]) => ({
+            ...base,
+            question: `Q${n} ${title}`,
+            chose: answer,
+            reason: "the grill took its recommendation without asking the owner",
+            artifact,
+            assumed: true,
+          }));
+        } else {
+          const row: Record<string, unknown> = {
+            ...base,
+            question: lineFlag("question", f.question),
+            chose: lineFlag("chose", f.chose),
+            reason: lineFlag("reason", f.reason),
+            assumed: false,
+          };
+          if (f.artifact !== undefined)
+            row.artifact = relArtifact(lineFlag("artifact", f.artifact));
+          rows = [row];
+        }
+        if (!fs.existsSync(status))
+          throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
+        if (rows.length > 0) appendStatusRows(status, rows);
+        ctx.emit({ recorded: rows.length });
+        return EXIT.OK;
+      },
+    },
     apply: {
       summary:
         "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again.",
@@ -599,6 +733,11 @@ export const decisionsCommand: CommandSpec = {
       flags: [
         { name: "file", type: "string", required: true, help: "the decision file" },
         { name: "by", type: "string", required: true, help: "headless | owner | rerun" },
+        {
+          name: "point",
+          type: "string",
+          help: "--by=headless: the build ask point the pause belongs to, e.g. build.verify (required)",
+        },
         { name: "q", type: "string", help: "--by=owner --confirm / --reject: the question number" },
         { name: "confirm", type: "boolean", help: "--by=owner: confirm the assumed Accept" },
         { name: "reject", type: "boolean", help: "--by=owner: reject the assumed Accept" },
@@ -631,6 +770,7 @@ export const decisionsCommand: CommandSpec = {
         hardBlockers: "--by=headless: question numbers with no recommendation, left for the owner",
         loop: "--by=headless: the loop answer (Try again | Decide | Stop), or null",
         fixNow: "--by=headless: question numbers settled as Fix now",
+        recorded: "--by=headless: the number of decision-answer rows appended",
         decisionKey: "--by=owner --confirm: key of the decision row written",
         problem:
           "why nothing was applied: the `decisions check` problem (no decision-counts row, no readable question, or a broken item rule); --by=owner and --by=rerun pass an old file, read as written",
@@ -650,6 +790,14 @@ export const decisionsCommand: CommandSpec = {
         const by = String(ctx.flags.by);
         const statusNow = () => pauseStatus(readIf, file);
         if (by === "headless") {
+          if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
+            throw new CommandError(EXIT.USAGE, "--by=headless needs --point (a build.* point)");
+          const point = askPoint(ctx.flags.point);
+          if (!point.startsWith("build."))
+            throw new CommandError(EXIT.USAGE, `--point must be a build. point, not ${point}`);
+          const statusFile = path.join(path.dirname(file), "status.jsonl");
+          if (!fs.existsSync(statusFile))
+            throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
           const refused = checkProblem(readIf, file);
           if (refused !== null) {
             ctx.emit({
@@ -670,7 +818,19 @@ export const decisionsCommand: CommandSpec = {
             runtime,
             runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
           );
-          for (const row of r.rows) appendRow(file, ctx.cwd, row);
+          const why = runtime === "GITHUB_ACTION" ? "headless" : "ask:false";
+          for (const row of r.rows) {
+            const it = pause.items.find((i) => i.n === row.q)!;
+            const at = it.recommended === null ? -1 : it.options.indexOf(it.recommended);
+            appendRow(file, ctx.cwd, {
+              ...row,
+              point,
+              why,
+              question: it.title,
+              chose: at < 0 ? row.answer.split(" — ")[0]! : `${letterAt(at)}) ${it.recommended}`,
+              reason: it.reason,
+            });
+          }
           const after = decisionItems(readIf, file);
           ctx.emit({
             status: statusNow(),
@@ -678,6 +838,7 @@ export const decisionsCommand: CommandSpec = {
             hardBlockers: r.hardBlockers,
             loop: r.loop,
             fixNow: after.filter((i) => i.decision?.startsWith("Fix now")).map((i) => i.n),
+            recorded: r.rows.length,
           });
           if (r.hardBlockers.length > 0)
             ctx.log(`hard blockers need the owner: Q${r.hardBlockers.join(", Q")}`);
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 68fe5478b..011670533 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -2041,7 +2041,13 @@ describe("a takeover of an earlier task's planned test", () => {
     expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
     expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
     expect(
-      bkit("decisions", "apply", "--by=headless", "--file=logs/build-decision-1-1.md").status,
+      bkit(
+        "decisions",
+        "apply",
+        "--by=headless",
+        "--point=build.verify",
+        "--file=logs/build-decision-1-1.md",
+      ).status,
     ).toBe(0);
     expect(
       bkit(
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 3457a35ea..3841e29a4 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -297,6 +297,17 @@ describe("runStatusRows / stepsBlock / ciList", () => {
     ]);
     expect(ciEntry({})).toEqual({ status: null, reason: null, attempts: null });
   });
+
+  it("stepsBlock skips auto-decision rows in step minutes", () => {
+    const at = (m: number) => new Date(T0 + m * 60_000).toISOString();
+    // One record per choice is a `decision-answer` row; it marks a moment, so it never splits a step.
+    const rows = [
+      { type: "workflow-started", workflow: "design", at: at(0) },
+      { type: "decision-answer", workflow: "design", at: at(4), point: "design.grill" },
+      { type: "step-done", workflow: "design", step: "design-x", at: at(10) },
+    ];
+    expect(stepsBlock(rows as never).byStep["design-x"]).toEqual({ n: 1, totalMinutes: 10 });
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index e56a24030..c83a1402b 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -377,6 +377,7 @@ export const MARK_ROWS: ReadonlySet<string> = new Set([
   "correction-rejected",
   "correction-candidate",
   "correction-succeeded",
+  "decision-answer",
 ]);
 
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 473ff4215..8aafa5bfb 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -1554,6 +1554,23 @@ describe("bkit status row", () => {
     }
   });
 
+  it("refuses --type=auto-decision and names bkit decisions record", async () => {
+    const file = log([started("design", "2026-10-01T00:00:00Z")]);
+    const before = fs.readFileSync(file, "utf-8");
+    // The choice record is the engine-only `decision-answer` row, written by `decisions record`.
+    const r = await run([
+      "status",
+      "row",
+      `--file=${file}`,
+      "--workflow=design",
+      "--type=decision-answer",
+      "--field=point=design.grill",
+    ]);
+    expect(r.code).toBe(2);
+    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("decisions record");
+    expect(fs.readFileSync(file, "utf-8")).toBe(before);
+  });
+
   it.each([
     [["--type=step-done"], 2],
     [["--type=Ship_Gate"], 2],
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index 116332759..a1434066e 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -1024,7 +1024,7 @@ export const statusCommand: CommandSpec = {
         if (ENGINE_ROW_TYPES.has(type))
           throw new CommandError(
             EXIT.USAGE,
-            `--type ${type} is written by the engine; use \`${type === "decision-counts" ? "decisions counts" : "decisions apply"}\``,
+            `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : "`decisions apply` or `decisions record`"}`,
           );
         const fields = Object.fromEntries(
           ((ctx.flags.field as string[] | undefined) ?? []).map(extraField),
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 8657974fe..ceebcbe28 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -518,7 +518,7 @@ export function fold(events: StatusEvent[]): WorkflowRun[] {
 // rows it skips (runtime-resolved, transport-fallback, close-transport, ...).
 export type StatusRow = { type: string } & Record<string, unknown>;
 
-/** Row types only the engine appends: `decisions counts` and `decisions apply`; `status row` refuses them. */
+/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES: ReadonlySet<string> = new Set([
   "decision-counts",
   "decision-answer",
@@ -559,7 +559,7 @@ export type DecisionCountsRow = {
   baseCheck?: Record<string, unknown>;
 } & Record<string, unknown>;
 
-/** One answer to one question of a decision file, appended by `decisions apply`. */
+/** One answer to one question of a decision file, appended by `decisions apply`. `decisions record` appends `DecisionRecordRow` under the same type. */
 export type DecisionAnswerRow = {
   type: "decision-answer";
   workflow: string;
@@ -577,6 +577,21 @@ export type DecisionAnswerRow = {
   runtime?: string;
 } & Record<string, unknown>;
 
+/** One choice made without asking the owner, appended by `decisions record`; it has no decision file, `q`, `answer` or `by`. */
+export type DecisionRecordRow = {
+  type: "decision-answer";
+  workflow: string;
+  at: string;
+  point: string;
+  question: string;
+  chose: string;
+  reason: string;
+  why: string;
+  runtime: string;
+  artifact?: string;
+  assumed?: boolean;
+} & Record<string, unknown>;
+
 /**
  * Parse NDJSON status text in file order. A line that is not a JSON object comes back as
  * `{ line, problem }` (1-based among the non-blank lines), never as "no rows". Imports nothing
diff --git a/.bkit/version b/.bkit/version
index aef45634f..b9d9109e8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "e02d4bfcb45c432d598c67c5ce4a97dd2377cca9c678e40f7f100d4c9bc98ff2",
     ".opencode/plugin/bkit-rules.js": "d0571568e3846aeb933ae75ce8cc899815adf76d04d96dad2d880223e887cb58",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "ad3b96956189e12719384094fd076cf1b5911983a538f8e262220ed65a591fc1",
+    ".bkit/cli.md": "eea53ce7b48368d7c3295dc6df7528693db7fbd5019185ab02447df8a2b2af62",
     ".claude/agents/bkit-build-plan-tests.md": "5b38b3b61416499594b27d163c2b2b3e67304642907c1608bcc63b7191b4ea00",
     ".cursor/agents/bkit-build-plan-tests.md": "da8e00392da5385b20c2b232fce44b3f140cb4c6c9f3c18c26af245afb32b055",
     ".opencode/agents/bkit-build-plan-tests.md": "5f57fe96fe300bc6a04f94324f5f1d44233bbb0bfc6c18d95baba867b02f99a2",
diff --git a/DETAILS.md b/DETAILS.md
index 73bbde2f6..48c078a68 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2182 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2185 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>412 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>252 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 9990ea6ef..c1703c0a7 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -32,7 +32,7 @@ import * as path from "node:path";
 import { appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
-import { loopProgress } from "./counters.js";
+import { askPoint, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
 import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopItemOf, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, undecidedBesidesLoop, } from "./open-decision.js";
@@ -173,24 +173,24 @@ function pauseDisplay(file) {
 function pauseOf(file) {
     return { text: readText(file), items: decisionItems(readIf, file) };
 }
-/** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
-function appendRow(file, cwd, row) {
-    const status = path.join(path.dirname(file), "status.jsonl");
+/** Appends `rows` to `status` in one write; exit 3 leaves a missing or malformed log alone. */
+function appendStatusRows(status, rows) {
     if (!fs.existsSync(status))
         throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
-    const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
     appendLocked(status, (current) => {
         const parsed = parseStatusLines(current, status);
         if ("line" in parsed)
             throw new CommandError(EXIT_NO_STATUS, `${status} line ${parsed.line} is ${parsed.problem}`);
-        return appendLine({
-            workflow: "build",
-            at: statusTimestamp(),
-            file: path.relative(top, file),
-            ...row,
-        });
+        return rows.map((r) => appendLine(r)).join("");
     });
 }
+/** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
+function appendRow(file, cwd, row) {
+    const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+    appendStatusRows(path.join(path.dirname(file), "status.jsonl"), [
+        { workflow: "build", at: statusTimestamp(), file: path.relative(top, file), ...row },
+    ]);
+}
 /** One `decision-answer` row for question `q` of the decision file. */
 const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
 /**
@@ -274,6 +274,37 @@ function decisionFiles(logDir) {
             .map((f) => path.join(logDir, f))
         : [];
 }
+/** A `record` flag value: one non-empty line, else a usage error naming the flag. */
+function lineFlag(name, value) {
+    const v = typeof value === "string" ? value : "";
+    if (v.trim() === "")
+        throw new CommandError(EXIT.USAGE, `--${name} is empty`);
+    if (/[\r\n]/.test(v))
+        throw new CommandError(EXIT.USAGE, `--${name} holds a line break; give one line`);
+    return v.trim();
+}
+/** The `### Assumed, not confirmed` answers of a grill file as `[n, title, answer]`; usage errors name the line. */
+function assumedGrillLines(file, text) {
+    const lines = text.split("\n");
+    const at = lines.findIndex((l) => /^###\s+Assumed, not confirmed\s*$/.test(l));
+    if (at < 0)
+        throw new CommandError(EXIT.USAGE, `${file} has no "### Assumed, not confirmed" heading`);
+    const body = [];
+    for (const l of lines.slice(at + 1)) {
+        if (/^#{1,6}\s/.test(l))
+            break;
+        if (l.trim() !== "")
+            body.push(l.trim());
+    }
+    if (body.length === 1 && body[0] === "None.")
+        return [];
+    return body.map((l) => {
+        const m = /^- Q([1-9][0-9]*) (.+?): (.+)$/.exec(l);
+        if (m === null)
+            throw new CommandError(EXIT.USAGE, `${file}: "${l}" is not "- Q{n} {title}: {answer}" under "Assumed, not confirmed"`);
+        return [Number(m[1]), m[2], m[3]];
+    });
+}
 const root = (cwd, flag) => path.resolve(cwd, str(flag) ?? git(cwd, ["rev-parse", "--show-toplevel"]) ?? ".");
 // ---------------------------------------------------------------------------
 // Command
@@ -462,12 +493,108 @@ export const decisionsCommand = {
                 return EXIT.OK;
             },
         },
+        record: {
+            summary: "Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file.",
+            use: "workflow",
+            flags: [
+                { name: "file", type: "string", required: true, help: "the run's status.jsonl" },
+                { name: "workflow", type: "string", help: "the workflow that took the choice" },
+                { name: "point", type: "string", help: "the ask point, e.g. design.grill" },
+                { name: "question", type: "string", help: "the question the choice answers, one line" },
+                { name: "chose", type: "string", help: "what was chosen, one line" },
+                { name: "reason", type: "string", help: "why it was recommended, one line" },
+                {
+                    name: "artifact",
+                    type: "string",
+                    help: "repo-relative path of the file holding the detail",
+                },
+                {
+                    name: "from-grill",
+                    type: "string",
+                    help: "a design grill file: one row per `### Assumed, not confirmed` line; needs --point=design.grill and no --question, --chose or --reason",
+                },
+            ],
+            output: { recorded: "the number of rows appended" },
+            exitCodes: {
+                [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
+            },
+            run: (ctx) => {
+                const f = ctx.flags;
+                const status = path.resolve(ctx.cwd, String(f.file));
+                const fromGrill = f.fromGrill;
+                if (typeof f.point !== "string" || f.point === "")
+                    throw new CommandError(EXIT.USAGE, "--point is required");
+                const point = askPoint(f.point);
+                if (fromGrill !== undefined) {
+                    if (point !== "design.grill")
+                        throw new CommandError(EXIT.USAGE, `--from-grill needs --point=design.grill, not ${point}`);
+                    for (const flag of ["question", "chose", "reason"])
+                        if (f[flag] !== undefined)
+                            throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-grill`);
+                }
+                const workflow = typeof f.workflow === "string" ? f.workflow : "";
+                if (workflow !== point.split(".")[0])
+                    throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
+                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                const relArtifact = (value) => {
+                    const rel = path.relative(top, path.resolve(top, value));
+                    if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
+                        throw new CommandError(EXIT.USAGE, `--artifact ${value} must be a path inside the repo, relative to its top`);
+                    return rel;
+                };
+                const runtime = classifyAt(ctx.cwd);
+                const base = {
+                    type: "decision-answer",
+                    workflow,
+                    at: statusTimestamp(),
+                    point,
+                    why: runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
+                    runtime,
+                };
+                let rows;
+                if (fromGrill !== undefined) {
+                    const grill = path.resolve(ctx.cwd, fromGrill);
+                    const artifact = relArtifact(path.relative(fs.realpathSync(top), fs.existsSync(grill) ? fs.realpathSync(grill) : grill));
+                    rows = assumedGrillLines(artifact, readText(grill)).map(([n, title, answer]) => ({
+                        ...base,
+                        question: `Q${n} ${title}`,
+                        chose: answer,
+                        reason: "the grill took its recommendation without asking the owner",
+                        artifact,
+                        assumed: true,
+                    }));
+                }
+                else {
+                    const row = {
+                        ...base,
+                        question: lineFlag("question", f.question),
+                        chose: lineFlag("chose", f.chose),
+                        reason: lineFlag("reason", f.reason),
+                        assumed: false,
+                    };
+                    if (f.artifact !== undefined)
+                        row.artifact = relArtifact(lineFlag("artifact", f.artifact));
+                    rows = [row];
+                }
+                if (!fs.existsSync(status))
+                    throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
+                if (rows.length > 0)
+                    appendStatusRows(status, rows);
+                ctx.emit({ recorded: rows.length });
+                return EXIT.OK;
+            },
+        },
         apply: {
             summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again.",
             use: "workflow",
             flags: [
                 { name: "file", type: "string", required: true, help: "the decision file" },
                 { name: "by", type: "string", required: true, help: "headless | owner | rerun" },
+                {
+                    name: "point",
+                    type: "string",
+                    help: "--by=headless: the build ask point the pause belongs to, e.g. build.verify (required)",
+                },
                 { name: "q", type: "string", help: "--by=owner --confirm / --reject: the question number" },
                 { name: "confirm", type: "boolean", help: "--by=owner: confirm the assumed Accept" },
                 { name: "reject", type: "boolean", help: "--by=owner: reject the assumed Accept" },
@@ -500,6 +627,7 @@ export const decisionsCommand = {
                 hardBlockers: "--by=headless: question numbers with no recommendation, left for the owner",
                 loop: "--by=headless: the loop answer (Try again | Decide | Stop), or null",
                 fixNow: "--by=headless: question numbers settled as Fix now",
+                recorded: "--by=headless: the number of decision-answer rows appended",
                 decisionKey: "--by=owner --confirm: key of the decision row written",
                 problem: "why nothing was applied: the `decisions check` problem (no decision-counts row, no readable question, or a broken item rule); --by=owner and --by=rerun pass an old file, read as written",
             },
@@ -515,6 +643,14 @@ export const decisionsCommand = {
                 const by = String(ctx.flags.by);
                 const statusNow = () => pauseStatus(readIf, file);
                 if (by === "headless") {
+                    if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
+                        throw new CommandError(EXIT.USAGE, "--by=headless needs --point (a build.* point)");
+                    const point = askPoint(ctx.flags.point);
+                    if (!point.startsWith("build."))
+                        throw new CommandError(EXIT.USAGE, `--point must be a build. point, not ${point}`);
+                    const statusFile = path.join(path.dirname(file), "status.jsonl");
+                    if (!fs.existsSync(statusFile))
+                        throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
                     const refused = checkProblem(readIf, file);
                     if (refused !== null) {
                         ctx.emit({
@@ -530,8 +666,19 @@ export const decisionsCommand = {
                     }
                     const runtime = classifyAt(ctx.cwd);
                     const r = applyRecommendations(pause.items, undecidedBesidesLoop(readIf, file).hasLoop, runtime, runtime === "GITHUB_ACTION" ? "headless" : "ask:false");
-                    for (const row of r.rows)
-                        appendRow(file, ctx.cwd, row);
+                    const why = runtime === "GITHUB_ACTION" ? "headless" : "ask:false";
+                    for (const row of r.rows) {
+                        const it = pause.items.find((i) => i.n === row.q);
+                        const at = it.recommended === null ? -1 : it.options.indexOf(it.recommended);
+                        appendRow(file, ctx.cwd, {
+                            ...row,
+                            point,
+                            why,
+                            question: it.title,
+                            chose: at < 0 ? row.answer.split(" — ")[0] : `${letterAt(at)}) ${it.recommended}`,
+                            reason: it.reason,
+                        });
+                    }
                     const after = decisionItems(readIf, file);
                     ctx.emit({
                         status: statusNow(),
@@ -539,6 +686,7 @@ export const decisionsCommand = {
                         hardBlockers: r.hardBlockers,
                         loop: r.loop,
                         fixNow: after.filter((i) => i.decision?.startsWith("Fix now")).map((i) => i.n),
+                        recorded: r.rows.length,
                     });
                     if (r.hardBlockers.length > 0)
                         ctx.log(`hard blockers need the owner: Q${r.hardBlockers.join(", Q")}`);
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 4944788b8..e3d5b59a6 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -301,6 +301,7 @@ export const MARK_ROWS = new Set([
     "correction-rejected",
     "correction-candidate",
     "correction-succeeded",
+    "decision-answer",
 ]);
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
 export function runChats(rows) {
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 9e96a1651..2d9428b42 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -845,7 +845,7 @@ export const statusCommand = {
                 if (FOLDED_TYPES.has(type))
                     throw new CommandError(EXIT.USAGE, `--type ${type} is folded; write it with its own verb`);
                 if (ENGINE_ROW_TYPES.has(type))
-                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use \`${type === "decision-counts" ? "decisions counts" : "decisions apply"}\``);
+                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : "`decisions apply` or `decisions record`"}`);
                 const fields = Object.fromEntries((ctx.flags.field ?? []).map(extraField));
                 const clash = ["type", "workflow", "at"].filter((k) => k in fields);
                 if (clash.length > 0)
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index 18c3390ce..34e67a3cf 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -383,7 +383,7 @@ export function fold(events) {
     }
     return runs;
 }
-/** Row types only the engine appends: `decisions counts` and `decisions apply`; `status row` refuses them. */
+/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES = new Set([
     "decision-counts",
     "decision-answer",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 2d7d561df..cead15931 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2182 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2185 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>412 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>252 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -279,7 +279,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>30 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>25 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>28 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>48 symbols · 1 files"]
@@ -437,6 +437,7 @@ flowchart LR
   n_bkit_core_engine_checks_before_index -->|13| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
@@ -456,7 +457,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
-  n_bkit_core_engine_commands_workflow_decisions -->|11| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 1ecd49ae5..98eada6c6 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -1625,6 +1625,7 @@ export const MARK_ROWS = new Set([
   "correction-rejected",
   "correction-candidate",
   "correction-succeeded",
+  "decision-answer",
 ]);
 
 /** A run row's key: `<fid fp>:<workflow>:<start>`. */
