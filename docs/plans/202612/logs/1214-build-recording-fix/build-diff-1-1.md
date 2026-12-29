diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index ecbbc1283..b72be2b7d 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -277,10 +277,15 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Fix now**:
      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
-       ```bash
-       "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
-       ```
+     - Before `tests plan-check`, record `{N}`, the task that carries the fix:
+       - **If** the owner answered `Fix now` in this call:
+         ```bash
+         "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+         ```
+       - **Else** (`decisions answers` already lists the item answered `Fix now`) → pass no `--by`; the answer keeps who gave it:
+         ```bash
+         "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
+         ```
      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 4b4e1a68a..fa1dbc52e 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -278,10 +278,15 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Fix now**:
      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
-       ```bash
-       "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
-       ```
+     - Before `tests plan-check`, record `{N}`, the task that carries the fix:
+       - **If** the owner answered `Fix now` in this call:
+         ```bash
+         "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+         ```
+       - **Else** (`decisions answers` already lists the item answered `Fix now`) → pass no `--by`; the answer keeps who gave it:
+         ```bash
+         "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
+         ```
      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index ab7040b83..71afac1d1 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -176,7 +176,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
-| `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 81ac68f83..caa562b2d 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -176,7 +176,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
-| `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index f4519e82c..8fa354efb 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -2533,6 +2533,9 @@ describe("bkit decisions apply --by=owner and pending", () => {
   };
   const owner = (root: string, out: string, ...extra: string[]) =>
     run(["decisions", "apply", "--by=owner", `--file=${out}`, ...extra], root);
+  /** The lone `--fix-task` form: no `--by`, the recorded answer keeps its own. */
+  const lone = (root: string, out: string, ...extra: string[]) =>
+    run(["decisions", "apply", `--file=${out}`, ...extra], root);
   const answerRows = (out: string) => statusRows(out).filter((x) => x.type === "decision-answer");
 
   it("--answer appends the loop answer as a Q1 row after the counts row", async () => {
@@ -2592,13 +2595,13 @@ describe("bkit decisions apply --by=owner and pending", () => {
     ).toBe(0);
     const headless = answerRows(out).find((x) => x.q === 2)!;
     expect(headless).toMatchObject({ by: "headless" });
-    const r = await owner(root, out, "--fix-task=Q2=31");
+    const r = await lone(root, out, "--fix-task=Q2=31");
     expect(r.code).toBe(0);
     const last = answerRows(out).at(-1)!;
     expect(last).toMatchObject({ q: 2, by: "headless", fixTask: 31, answer: headless.answer });
     expect(pauseItems(out).find((i) => i.n === 2)).toMatchObject({ by: "headless", fixTask: 31 });
     const before = answerRows(out).length;
-    const refused = await owner(root, out, "--fix-task=Q1=32");
+    const refused = await lone(root, out, "--fix-task=Q1=32");
     expect(refused.code).toBe(2);
     expect(refused.err).toContain("Q1");
     expect(answerRows(out)).toHaveLength(before);
@@ -2618,7 +2621,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
     ).toBe(0);
     const headless = answerRows(out).find((x) => x.q === 2)!;
     expect(headless.runtime).toBe("LOCAL");
-    expect((await owner(root, out, "--fix-task=Q2=31")).code).toBe(0);
+    expect((await lone(root, out, "--fix-task=Q2=31")).code).toBe(0);
     const last = answerRows(out).at(-1)!;
     const { at: _a, ...was } = headless;
     const { at: _b, fixTask, ...now } = last;
@@ -2626,6 +2629,57 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(now).toEqual(was);
   });
 
+  it("a lone --fix-task needs no --by and keeps the recorded answer's by", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, ITEMS);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+    const r = await lone(root, out, "--fix-task=Q2=31");
+    expect(r.code, r.err).toBe(0);
+    expect(r.err).not.toContain("missing required flag --by");
+    expect(answerRows(out).at(-1)).toMatchObject({ q: 2, by: "headless", fixTask: 31 });
+  });
+
+  it("a lone --fix-task with --by is refused, naming the lone form", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, ITEMS);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+    const before = answerRows(out).length;
+    const r = await owner(root, out, "--fix-task=Q2=31");
+    expect(r.code).toBe(2);
+    expect(`${r.err}${JSON.stringify(r.json)}`).toContain("--fix-task alone takes no --by");
+    expect(answerRows(out)).toHaveLength(before);
+  });
+
+  it("--answer with --fix-task still requires --by=owner", async () => {
+    const { root, logs } = checkout();
+    const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
+    seedStatus(logs);
+    const bare = await lone(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
+    expect(bare.code).toBe(2);
+    expect(`${bare.err}${JSON.stringify(bare.json)}`).toContain("--answer needs --by=owner");
+    expect(answerRows(out)).toEqual([]);
+    const r = await owner(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
+    expect(r.code).toBe(0);
+    expect(answerRows(out)).toHaveLength(1);
+    expect(answerRows(out)[0]).toMatchObject({ q: 2, by: "owner", fixTask: 31 });
+  });
+
   it("refuses an --answer that is not Q{n} and an option letter", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
@@ -3089,7 +3143,7 @@ describe("a pause file and its decision-counts row", () => {
 
   it.each([
     ["--by=owner --answer", (_root: string) => ["--by=owner", "--answer=Q1=B"]],
-    ["--by=owner --fix-task alone", (_root: string) => ["--by=owner", "--fix-task=Q1=3"]],
+    ["--fix-task alone", (_root: string) => ["--fix-task=Q1=3"]],
     [
       "--by=owner --confirm",
       (root: string) => ["--by=owner", "--confirm", "--q=1", `--reason-file=${reasonFile(root)}`],
@@ -3130,7 +3184,7 @@ describe("a pause file and its decision-counts row", () => {
 
   it.each([
     ["--by=owner --answer", (_root: string) => ["--by=owner", "--answer=Q2=A"]],
-    ["--by=owner --fix-task alone", (_root: string) => ["--by=owner", "--fix-task=Q2=3"]],
+    ["--fix-task alone", (_root: string) => ["--fix-task=Q2=3"]],
     [
       "--by=owner --confirm",
       (root: string) => ["--by=owner", "--confirm", "--q=2", `--reason-file=${reasonFile(root)}`],
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index a6ea40216..1d7a12682 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -969,11 +969,15 @@ export const decisionsCommand: CommandSpec = {
     },
     apply: {
       summary:
-        "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again.",
+        "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
       use: "workflow",
       flags: [
         { name: "file", type: "string", required: true, help: "the decision file" },
-        { name: "by", type: "string", required: true, help: "headless | owner | rerun" },
+        {
+          name: "by",
+          type: "string",
+          help: "headless | owner | rerun; leave it off only for a lone --fix-task",
+        },
         {
           name: "point",
           type: "string",
@@ -992,7 +996,7 @@ export const decisionsCommand: CommandSpec = {
           name: "fix-task",
           type: "string",
           repeatable: true,
-          help: "--by=owner: Q{n}={task number} for a question answered Fix now in the same call; alone, for a Fix now already recorded, keeping who answered it",
+          help: "--by=owner with --answer: Q{n}={task number} for a question answered Fix now in the same call; alone, with no --by, for a Fix now already recorded, keeping who answered it",
         },
         {
           name: "reason-file",
@@ -1028,7 +1032,7 @@ export const decisionsCommand: CommandSpec = {
       run: (ctx) => {
         const file = path.resolve(ctx.cwd, String(ctx.flags.file));
         const pause = pauseOf(file);
-        const by = String(ctx.flags.by);
+        const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
         const statusNow = () => pauseStatus(readIf, file);
         if (by === "headless") {
           if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
@@ -1102,8 +1106,28 @@ export const decisionsCommand: CommandSpec = {
             ctx.log(`hard blockers need the owner: Q${r.hardBlockers.join(", Q")}`);
           return r.hardBlockers.length > 0 ? EXIT_HARD_BLOCKERS : EXIT.OK;
         }
-        if (by !== "owner" && by !== "rerun")
+        const answers = (ctx.flags.answer as string[] | undefined) ?? [];
+        const fixTasks = (ctx.flags.fixTask as string[] | undefined) ?? [];
+        const reasonFile = str(ctx.flags.reasonFile);
+        const confirmation =
+          ctx.flags.confirm === true || ctx.flags.reject === true || ctx.flags.q !== undefined;
+        const loneFixTask =
+          fixTasks.length > 0 && answers.length === 0 && !confirmation && reasonFile === undefined;
+        if (by === undefined) {
+          if (answers.length > 0) throw new CommandError(EXIT.USAGE, "--answer needs --by=owner");
+          if (!loneFixTask)
+            throw new CommandError(
+              EXIT.USAGE,
+              "--by must be headless, owner or rerun; leave it off only for a lone --fix-task",
+            );
+        } else if (by !== "owner" && by !== "rerun") {
           throw new CommandError(EXIT.USAGE, "--by must be headless, owner or rerun");
+        } else if (by === "owner" && loneFixTask) {
+          throw new CommandError(
+            EXIT.USAGE,
+            "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it",
+          );
+        }
         // The full check the fold applies, so a row is written exactly when it counts. An old
         // file passes.
         const refused = pauseProblem(readIf, file);
@@ -1117,9 +1141,6 @@ export const decisionsCommand: CommandSpec = {
           ctx.emit({ status: statusNow() });
           return EXIT.OK;
         }
-        const answers = (ctx.flags.answer as string[] | undefined) ?? [];
-        const fixTasks = (ctx.flags.fixTask as string[] | undefined) ?? [];
-        const reasonFile = str(ctx.flags.reasonFile);
         if (answers.length > 0) {
           if (
             ctx.flags.confirm === true ||
@@ -1197,9 +1218,11 @@ export const decisionsCommand: CommandSpec = {
               );
             recorded.push({ it, task });
           }
-          const answers = decisionRows(readIf, file).filter((r) => r.type === "decision-answer");
+          const recordedAnswers = decisionRows(readIf, file).filter(
+            (r) => r.type === "decision-answer",
+          );
           for (const { it, task } of recorded) {
-            const last = answers.filter((r) => Number(r.q) === it.n).at(-1)!;
+            const last = recordedAnswers.filter((r) => Number(r.q) === it.n).at(-1)!;
             // A fresh `at`; every other field of the recorded answer is kept.
             const { at: _at, ...copy } = last;
             appendRow(file, ctx.cwd, { ...copy, type: "decision-answer", fixTask: task });
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 668d57782..7a84750ae 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -265,10 +265,15 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Fix now**:
      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
-       ```bash
-       "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
-       ```
+     - Before `tests plan-check`, record `{N}`, the task that carries the fix:
+       - **If** the owner answered `Fix now` in this call:
+         ```bash
+         "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+         ```
+       - **Else** (`decisions answers` already lists the item answered `Fix now`) → pass no `--by`; the answer keeps who gave it:
+         ```bash
+         "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
+         ```
      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index b9930261f..180fb672a 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -293,10 +293,15 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Fix now**:
      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
-       ```bash
-       "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
-       ```
+     - Before `tests plan-check`, record `{N}`, the task that carries the fix:
+       - **If** the owner answered `Fix now` in this call:
+         ```bash
+         "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+         ```
+       - **Else** (`decisions answers` already lists the item answered `Fix now`) → pass no `--by`; the answer keeps who gave it:
+         ```bash
+         "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
+         ```
      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 49bf194c1..13034ace8 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -125,3 +125,4 @@
 {"schema":3,"ts":1796791927596,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":1}
 {"schema":3,"ts":1797147596982,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":2,"lastConfirmed":1797147596982}
 {"schema":3,"ts":1797149868674,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":2,"lastConfirmed":1797149868674}
+{"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 04a02b025..636c96f48 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1285,7 +1285,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:488`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:493`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -10507,7 +10507,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (the `bkit.workflows.worktree.copy` entries and `.bkit/.env` excepted) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktree.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 ```
 
 ### tracker-writes-are-best-effort
diff --git a/.bkit/version b/.bkit/version
index 41c1aeda5..ad30044af 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "8429d7a9bbc5674b714fbea54bb12d13b727577fb72254279ae22a2387d302e5",
+    ".claude/commands/bkit-build.md": "f3533aa05dbdb730e5d4ebd1a24a300c8bacdaf064a64e0650498ace03ac17c9",
     ".claude/commands/bkit-debug.md": "9a864abed56a684078a89ad4384d68be0cabeef7291951d2474e3a33c48511e3",
     ".claude/commands/bkit-design.md": "9b9bb9f8169a58bc62799d09a1340b8d90a50685a223a98fc9767249f5348661",
     ".claude/commands/bkit-plan.md": "846e158ccea1904969356d263ad2f3b91e6d0f3f4bb58edff175bec4786742e5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "2bb0ab86d4c538b99078bafbb4429b2016b612dbef50c05331b2894e19c80660",
+    ".cursor/commands/bkit-build.md": "f808d92ed11506f99b13ac5c88e6b65a6f573ba53bd910a93cf3fd23bc7c9298",
     ".cursor/commands/bkit-debug.md": "23df843fce5a4744d2899f7687ba0dd102a06714e9b55415d8a9603fbf357f0c",
     ".cursor/commands/bkit-design.md": "7611f291ce4159fe5a99e0236583ce9b8866535cf4abe28b3fc92bceec2b1a92",
     ".cursor/commands/bkit-plan.md": "f20e68baf66df7aff2f229335531beddfb28ed480d9767a6f0796af5c2430f56",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "2a60d8fcfb620b21251ff1b1a4c294bc101dd8350e20e8186f7743f3c585f5df",
+    ".opencode/commands/bkit-build.md": "4b419c9d10d4e897f7060ce6bb965d2b20e2ed5f74a265fad29a4f2225af53fd",
     ".opencode/commands/bkit-debug.md": "794267f8d17b54bdcd94cda449334327347225e2bd28de67def9a79acde9f232",
     ".opencode/commands/bkit-design.md": "531f67fde64efdfbbff73911d8a55a0d7dde4b907c60dab0beb2b18d994b643d",
     ".opencode/commands/bkit-plan.md": "6876dfdeac8cb188df20114853131c7689a0b196d91170527291790b54a8c6ff",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "9aa59531235ae8ece1fa2bcde2927ea54eca7ebe86e0e312f4e4933a15cfbf4c",
+    ".bkit/cli.md": "6df826a54f1cb5099e2b55fe5e5a6ed4e531e899e37dccaa3472f3110f3a859f",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index d6e40eeaf..8a2e537f8 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -274,10 +274,15 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Fix now**:
      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
-       ```bash
-       "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
-       ```
+     - Before `tests plan-check`, record `{N}`, the task that carries the fix:
+       - **If** the owner answered `Fix now` in this call:
+         ```bash
+         "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+         ```
+       - **Else** (`decisions answers` already lists the item answered `Fix now`) → pass no `--by`; the answer keeps who gave it:
+         ```bash
+         "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
+         ```
      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 34ba4fad2..4e9380054 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -273,10 +273,15 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Fix now**:
      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
-       ```bash
-       "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
-       ```
+     - Before `tests plan-check`, record `{N}`, the task that carries the fix:
+       - **If** the owner answered `Fix now` in this call:
+         ```bash
+         "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+         ```
+       - **Else** (`decisions answers` already lists the item answered `Fix now`) → pass no `--by`; the answer keeps who gave it:
+         ```bash
+         "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
+         ```
      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index df3b542bc..eefe1d270 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -277,10 +277,15 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Fix now**:
      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
-       ```bash
-       "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
-       ```
+     - Before `tests plan-check`, record `{N}`, the task that carries the fix:
+       - **If** the owner answered `Fix now` in this call:
+         ```bash
+         "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+         ```
+       - **Else** (`decisions answers` already lists the item answered `Fix now`) → pass no `--by`; the answer keeps who gave it:
+         ```bash
+         "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
+         ```
      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 57787633a..fb6f681ac 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -763,11 +763,15 @@ export const decisionsCommand = {
             },
         },
         apply: {
-            summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again.",
+            summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
             use: "workflow",
             flags: [
                 { name: "file", type: "string", required: true, help: "the decision file" },
-                { name: "by", type: "string", required: true, help: "headless | owner | rerun" },
+                {
+                    name: "by",
+                    type: "string",
+                    help: "headless | owner | rerun; leave it off only for a lone --fix-task",
+                },
                 {
                     name: "point",
                     type: "string",
@@ -786,7 +790,7 @@ export const decisionsCommand = {
                     name: "fix-task",
                     type: "string",
                     repeatable: true,
-                    help: "--by=owner: Q{n}={task number} for a question answered Fix now in the same call; alone, for a Fix now already recorded, keeping who answered it",
+                    help: "--by=owner with --answer: Q{n}={task number} for a question answered Fix now in the same call; alone, with no --by, for a Fix now already recorded, keeping who answered it",
                 },
                 {
                     name: "reason-file",
@@ -818,7 +822,7 @@ export const decisionsCommand = {
             run: (ctx) => {
                 const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                 const pause = pauseOf(file);
-                const by = String(ctx.flags.by);
+                const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
                 const statusNow = () => pauseStatus(readIf, file);
                 if (by === "headless") {
                     if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
@@ -885,8 +889,23 @@ export const decisionsCommand = {
                         ctx.log(`hard blockers need the owner: Q${r.hardBlockers.join(", Q")}`);
                     return r.hardBlockers.length > 0 ? EXIT_HARD_BLOCKERS : EXIT.OK;
                 }
-                if (by !== "owner" && by !== "rerun")
+                const answers = ctx.flags.answer ?? [];
+                const fixTasks = ctx.flags.fixTask ?? [];
+                const reasonFile = str(ctx.flags.reasonFile);
+                const confirmation = ctx.flags.confirm === true || ctx.flags.reject === true || ctx.flags.q !== undefined;
+                const loneFixTask = fixTasks.length > 0 && answers.length === 0 && !confirmation && reasonFile === undefined;
+                if (by === undefined) {
+                    if (answers.length > 0)
+                        throw new CommandError(EXIT.USAGE, "--answer needs --by=owner");
+                    if (!loneFixTask)
+                        throw new CommandError(EXIT.USAGE, "--by must be headless, owner or rerun; leave it off only for a lone --fix-task");
+                }
+                else if (by !== "owner" && by !== "rerun") {
                     throw new CommandError(EXIT.USAGE, "--by must be headless, owner or rerun");
+                }
+                else if (by === "owner" && loneFixTask) {
+                    throw new CommandError(EXIT.USAGE, "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it");
+                }
                 // The full check the fold applies, so a row is written exactly when it counts. An old
                 // file passes.
                 const refused = pauseProblem(readIf, file);
@@ -900,9 +919,6 @@ export const decisionsCommand = {
                     ctx.emit({ status: statusNow() });
                     return EXIT.OK;
                 }
-                const answers = ctx.flags.answer ?? [];
-                const fixTasks = ctx.flags.fixTask ?? [];
-                const reasonFile = str(ctx.flags.reasonFile);
                 if (answers.length > 0) {
                     if (ctx.flags.confirm === true ||
                         ctx.flags.reject === true ||
@@ -952,9 +968,9 @@ export const decisionsCommand = {
                             throw new CommandError(EXIT.USAGE, `--fix-task=${f}: Q${q} has no recorded Fix now answer; pass --answer=Q${q}={letter} with it`);
                         recorded.push({ it, task });
                     }
-                    const answers = decisionRows(readIf, file).filter((r) => r.type === "decision-answer");
+                    const recordedAnswers = decisionRows(readIf, file).filter((r) => r.type === "decision-answer");
                     for (const { it, task } of recorded) {
-                        const last = answers.filter((r) => Number(r.q) === it.n).at(-1);
+                        const last = recordedAnswers.filter((r) => Number(r.q) === it.n).at(-1);
                         // A fresh `at`; every other field of the recorded answer is kept.
                         const { at: _at, ...copy } = last;
                         appendRow(file, ctx.cwd, { ...copy, type: "decision-answer", fixTask: task });
diff --git a/docs/testing.md b/docs/testing.md
index f45dce596..d1d13c98f 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -974,7 +974,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base` and `--diagnose`: local run at the base commit in a worktree, CI evidence at the base sha, pinned recursive nested-report order and numeric values, run mode and install setting; immutable `localEvidence` capture at completion, a complete capture read as recorded with no hash or resolved-path re-check and a capture file shorter than its manifest read as unknown, overlapping executed gates and raw-75 queue-only contenders sharing requested output paths, unambiguous report-replacement isolation, two distinct classes in one file run once, incomplete/legacy/tampered `failedTestsTruncated` unknown handling with preserved formal denominators, over-100-failure captures, same-journal same-log ambiguity and resume/retry boundary separation, producer-backed lock-wait and refusal preservation with runner-entry proof, and exact output provenance for passing-only XML, custom log suffixes, repeated `--out` receipts, `--artifact` tamper under `docs/plans/`, pre-existing source collisions, unsafe files and mid-run mutations. |
 | `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | Run-start slop bases stay fixed when local dev advances or merges; debug runs, empty overrides, missing or invalid parents, non-ancestors, no file and mutable refs retain their specified behavior. Closed and superseded runs supply no slop base; a newer active debug run supplies its own start only to a matching debug call. `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
-| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--fix-task` alone, `--confirm` or `--reject`; `--by=rerun`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, exit 2 with nothing written for a missing or unknown `From` or a verify pause with no `Group`, on the settled path and with `--rerun`, grants once, ticks once, `--rerun`, takeover and missing-commit recovery, including a pause counted with no `Source changed`); `decisions counts` derives `sourceChanged` from the code files committed since the verification's commit and rejects `--source-changed`; `decisions counts --loop=fix\|soak` prints the debug Loop Question with nothing written. |
+| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--confirm` or `--reject`; `--by=rerun`; `--fix-task` alone with no `--by`, and refused with `--by`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, exit 2 with nothing written for a missing or unknown `From` or a verify pause with no `Group`, on the settled path and with `--rerun`, grants once, ticks once, `--rerun`, takeover and missing-commit recovery, including a pause counted with no `Source changed`); `decisions counts` derives `sourceChanged` from the code files committed since the verification's commit and rejects `--source-changed`; `decisions counts --loop=fix\|soak` prints the debug Loop Question with nothing written. |
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact; `sourceChangedSinceVerify` counts only code files committed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`, finds that commit's rebased copy, and reads unknown when no commit holds the row; `settledPause`, `isPauseSettled`, `sourceChangedSinceVerify`, `skipProblem` and `gateRerunAtCounts` share one rule across missing `Source changed`, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide and verify Fix now tasks. |
 | `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate Loop names for `decisions counts --loop` (verify, holistic, tests, fix, soak) come from this table. |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
