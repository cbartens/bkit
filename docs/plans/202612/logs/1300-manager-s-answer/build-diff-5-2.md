diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index fba2b404c..765cfe83f 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -74,7 +74,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
-       - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+       - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
@@ -235,7 +235,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```
 
    - `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null.
 
 3. Read the runtime:
    ```bash
@@ -360,7 +360,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
    **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-debug-abort-handover.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
-   Context: Build phase. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
+   Context: Build phase. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Owner Stop: quote `PAUSE_HANDOVER_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 49e68a097..7c54b9265 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -75,7 +75,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
-       - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+       - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
@@ -236,7 +236,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```
 
    - `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null.
 
 3. Read the runtime:
    ```bash
@@ -361,7 +361,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
    **Subagent:** Invoke `@bkit-debug-abort-handover` using `spawn_agent` tool (`fork_turns: "none"`):
-   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
+   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_HANDOVER_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index acc8fcfc4..49fe54808 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -174,8 +174,8 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
+| `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines. |
+| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 0587b119c..8b89537d9 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -174,8 +174,8 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
+| `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines. |
+| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d822fbba2..6c45c9d12 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1091,7 +1091,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
 - Any unclassified point fails closed to Group `4`.
 - At run start the manager writes its host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`. The `Who may answer` block prints that host's owner command form, or both forms labelled by host when the file is missing or names another host.
-- The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
+- The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block in `show`; `handoverShow` holds the same block without the command lines and their absolute paths, and a handover quotes only that. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
 - Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 - Host-level execution modes, stray ask rules, worker mode inheritance and environment settings that keep managed runs smooth on every host live in `.bkit/providers.md` § Smooth managed runs.
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index ba2a8ed6b..f30536f65 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -721,7 +721,9 @@ describe("resume facts", () => {
     expect(step2.slice(hold)).toContain(
       "`decisions counts` (ordinary) or `decisions check` (resume)",
     );
-    expect(step2.slice(hold)).toMatch(/`show` as `PAUSE_SHOW`, empty when null/);
+    expect(step2.slice(hold)).toMatch(
+      /`show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null/,
+    );
     const ask = pause.slice(pause.indexOf("\n4. Ask the owner"), pause.indexOf("\n5. "));
     expect(ask).toMatch(/word for word[^\n]*`PAUSE_SHOW`/);
     expect(ask).not.toMatch(/after repair|decisions counts/);
@@ -1698,6 +1700,18 @@ describe("build", () => {
     expect(rule).toMatch(/manager/);
   });
 
+  it("Decision Pause step 7 quotes the handover show, never PAUSE_SHOW", () => {
+    const pause = section(build, /Decision Pause/);
+    const at = pause.indexOf("7. **If** `PAUSE_ASK`");
+    expect(at).toBeGreaterThanOrEqual(0);
+    const step7 = String(pause.slice(at).split(/\n\d+\. /)[0]);
+    const context = String(step7.split("\n").find((l) => l.includes("Owner Stop:")));
+    expect(context).toContain("Owner Stop:");
+    expect(context).toContain("PAUSE_HANDOVER_SHOW");
+    expect(context).not.toMatch(/PAUSE_SHOW/);
+    expect(build).toMatch(/`handoverShow`[^\n]*`PAUSE_HANDOVER_SHOW`/);
+  });
+
   it("Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check", () => {
     const pause = section(build, /Decision Pause/);
     const step5 = pause.slice(
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 0a6df7889..f0ba814ae 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -533,6 +533,33 @@ describe("bkit decisions apply --by=worker", () => {
     expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
   });
 
+  it("apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner", async () => {
+    const { root, logs } = checkout();
+    const out = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      out,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "",
+        "**Q1 — Plan review:** the plan is ready to build. Accept it?",
+        "A) Accept — the plan is built",
+        "B) Stop — the run ends here",
+        "Recommended: A) Accept — step 5: the plan is ready to build",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    bareCountsRow(logs, out);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await apply(root, out);
+    expect(r.code).toBe(2);
+    expect(r.err).toContain("build.plan");
+    expect(r.err).toContain("asks the owner");
+    expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
+  });
+
   it.each(["headless", "rerun"])(
     "apply refuses a retired --by value and names owner, manager and worker",
     async (by) => {
@@ -7564,6 +7591,36 @@ describe("bkit decisions apply --by=manager", () => {
     expect(String(answerRows(file)[0]!.answer)).toMatch(/^Fix now/);
   });
 
+  it("apply --by=manager refuses a question the owner already answered", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [[3, "MEDIUM"]]);
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
+    );
+    const owner = await run(
+      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=B"],
+      root,
+    );
+    expect(owner.code, owner.err).toBe(0);
+    const before = answerRows(file);
+    expect(before).toHaveLength(1);
+    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
+    expect(r.code).toBe(7);
+    expect(said(r)).toContain("Q1");
+    expect(said(r)).toMatch(/owner already answered/);
+    expect(answerRows(file)).toEqual(before);
+    const answers = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(String(answers.json.items[0].answer)).toMatch(/^Fix now/);
+    const again = await run(
+      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
+      root,
+    );
+    expect(again.code, again.err).toBe(0);
+  });
+
   it("apply --by=manager writes no row when one answer in the call is owner only", async () => {
     const { root, logs } = checkout();
     bind(root);
@@ -7719,7 +7776,12 @@ describe("bkit decisions counts in a bound managed run", () => {
       fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
       fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
       bindManagedRun(root, "7-x", host);
-      const { out, show } = await counted(root, logs);
+      const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+      seedStatus(logs);
+      const r = await run(["decisions", "counts", `--decision=${out}`], root);
+      expect(r.code, r.err).toBe(0);
+      const show = r.json.show as string[];
+      const handover = r.json.handoverShow as string[];
       const text = show.join("\n");
       const manager = show.find((l) => l.includes("--by=manager"));
       expect(manager).toBeDefined();
@@ -7734,9 +7796,32 @@ describe("bkit decisions counts in a bound managed run", () => {
       expect(around(show, CODEX_FORM)).toMatch(/codex/i);
       expect(around(show, other as string)).toMatch(/claude/i);
       expect(text).not.toContain("--by=headless");
+      expect(Array.isArray(handover)).toBe(true);
+      const handoverText = handover.join("\n");
+      expect(handoverText).not.toContain("--by=manager");
+      expect(handoverText).not.toContain("--by=owner");
+      expect(handoverText).toContain("Who may answer:");
     },
   );
 
+  it("counts handover show holds no absolute checkout path in a bound managed run", async () => {
+    const { root, logs } = checkout();
+    fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
+    fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
+    bindManagedRun(root);
+    const { out } = await counted(root, logs);
+    const r = await run(["decisions", "counts", `--decision=${out}`], root);
+    expect(r.code, r.err).toBe(0);
+    const handover = r.json.handoverShow as string[];
+    expect(Array.isArray(handover)).toBe(true);
+    const text = handover.join("\n");
+    for (const abs of [root, fs.realpathSync(root), out, path.join(root, "node_modules/.bin/bkit")])
+      expect(text).not.toContain(abs);
+    expect(text).toContain("Who may answer:");
+    expect(text).toMatch(/Q1: manager may answer [^\n]*Fix now/);
+    expect(text).toMatch(/Only the owner may answer [^\n]*Accept/);
+  });
+
   it.each([
     { host: "codex", codex: true, other: false },
     { host: "claude", codex: false, other: true },
@@ -7762,4 +7847,34 @@ describe("bkit decisions counts in a bound managed run", () => {
     expect(show.join("\n")).toContain("Who may answer:");
     expect(checked.json.show).toEqual(show);
   });
+
+  it("check prints the same handover show on resume", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const { out } = await counted(root, logs);
+    const again = await run(["decisions", "counts", `--decision=${out}`], root);
+    expect(again.code, again.err).toBe(0);
+    const checked = await run(["decisions", "check", `--file=${out}`], root);
+    expect(checked.code, checked.err).toBe(0);
+    expect(Array.isArray(again.json.handoverShow)).toBe(true);
+    expect((again.json.handoverShow as string[]).length).toBeGreaterThan(0);
+    expect(checked.json.handoverShow).toEqual(again.json.handoverShow);
+  });
+
+  it("counts and check write no absolute checkout path to the decision file or the status log in a bound managed run", async () => {
+    const { root, logs } = checkout();
+    fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
+    fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
+    bindManagedRun(root);
+    const { out } = await counted(root, logs);
+    const checked = await run(["decisions", "check", `--file=${out}`], root);
+    expect(checked.code, checked.err).toBe(0);
+    const written = [
+      fs.readFileSync(out, "utf-8"),
+      fs.readFileSync(path.join(logs, "status.jsonl"), "utf-8"),
+    ];
+    expect(written[1]).toContain("decision-counts");
+    for (const text of written)
+      for (const abs of [root, fs.realpathSync(root)]) expect(text).not.toContain(abs);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 98e8da269..c590fb5bf 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -301,12 +301,13 @@ const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"
  * question the options each side may answer, then the manager command and the owner command in the
  * form the run's `host` file names, or both forms labelled by host when it names none.
  */
-function whoMayAnswerLines(file: string): string[] {
+function whoMayAnswerParts(file: string): { questions: string[]; commands: string[] } {
+  const none = { questions: [], commands: [] };
   const dir = path.dirname(file);
   const run = managedRunFor(dir, path.basename(dir));
-  if (run === null) return [];
+  if (run === null) return none;
   const items = pauseOf(file).items.filter((i) => i.decision === null);
-  if (items.length === 0) return [];
+  if (items.length === 0) return none;
   const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
   const readAt = (rel: string) => readIf(path.resolve(top, rel));
   const lines = ["Who may answer:"];
@@ -331,6 +332,7 @@ function whoMayAnswerLines(file: string): string[] {
         }`,
       );
   }
+  const questions = lines;
   const bkit = resolveBkitBinary(top);
   let host = "";
   try {
@@ -341,20 +343,20 @@ function whoMayAnswerLines(file: string): string[] {
   const known = OWNER_FORM_HOSTS.includes(host);
   const codexForm = `npx bkit decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
   const otherForm = `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
-  lines.push(
+  const commands = [
     "",
     "Manager command:",
     `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"`,
-  );
-  if (known) lines.push("Owner command:", host === "codex" ? codexForm : otherForm);
+  ];
+  if (known) commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
   else
-    lines.push(
+    commands.push(
       "Owner command, Codex:",
       codexForm,
       "Owner command, Claude, Cursor, OpenCode and Antigravity:",
       otherForm,
     );
-  return lines;
+  return { questions, commands };
 }
 
 function pauseDisplay(file: string) {
@@ -369,7 +371,11 @@ function pauseDisplay(file: string) {
   );
   const show: string[] = [];
   const loop = counts?.loop;
-  if (loop === undefined) return { ...rerun, show: whoMayAnswerLines(file) };
+  if (loop === undefined) {
+    const parts = whoMayAnswerParts(file);
+    const lines = parts.questions.length === 0 ? [] : [...parts.questions, ...parts.commands];
+    return { ...rerun, show: lines, handoverShow: parts.questions };
+  }
   const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
   if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
     show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
@@ -408,9 +414,14 @@ function pauseDisplay(file: string) {
         gateFirst: rerun.rerunFrom === "verify" || rerun.rerunFrom === "holistic",
       }),
     );
-  const who = whoMayAnswerLines(file);
-  if (who.length > 0) show.push(...(show.at(-1) === "" ? [] : [""]), ...who);
-  return { ...rerun, show };
+  const parts = whoMayAnswerParts(file);
+  const handoverShow = [...show];
+  if (parts.questions.length > 0) {
+    const gap = show.at(-1) === "" ? [] : [""];
+    show.push(...gap, ...parts.questions, ...parts.commands);
+    handoverShow.push(...gap, ...parts.questions);
+  }
+  return { ...rerun, show, handoverShow };
 }
 
 // ---------------------------------------------------------------------------
@@ -487,6 +498,31 @@ const answerRow = (
   extra: Record<string, unknown> = {},
 ) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
 
+/** The ask point a decision file's header names, else null: `Question` picks it, `From` picks a gap pause's. */
+function headerAskPoint(file: string): AskPoint | null {
+  const header = decisionFileHeader(readIf, file);
+  switch (header.Question) {
+    case "PLAN_REVIEW":
+      return "build.plan";
+    case "CHALLENGE":
+      return "build.challenge";
+    case "TESTS_LOOP":
+      return "build.tests";
+    case "VERIFY_GAPS":
+      return header.From === "holistic" ? "build.holistic" : "build.verify";
+    default:
+      return null;
+  }
+}
+
+/** Whether the latest `decision-answer` row of question `q` is a `why: rerun` row. */
+function ownerRerunRow(file: string, q: number): boolean {
+  const row = decisionRows(readIf, file)
+    .filter((r): r is DecisionAnswerRow => r.type === "decision-answer" && r.q === q)
+    .at(-1);
+  return row?.why === "rerun";
+}
+
 /** `route --rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
 function answerRerun(file: string, cwd: string): void {
   const name = path.basename(file);
@@ -966,7 +1002,7 @@ export const decisionsCommand: CommandSpec = {
   verbs: {
     check: {
       summary:
-        "Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question.",
+        "Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines.",
       use: "workflow",
       flags: [{ name: "file", type: "string", required: true, help: "the decision file" }],
       output: {
@@ -976,6 +1012,8 @@ export const decisionsCommand: CommandSpec = {
         gateRerun: "whether the checked pause qualifies for a red gate re-run",
         rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
         show: "the recorded loop display lines with the current retry effect; empty without a loop",
+        handoverShow:
+          "the same lines without the manager and owner command lines and their absolute paths; the handover quotes this, never show",
       },
       exitCodes: {
         [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
@@ -992,7 +1030,7 @@ export const decisionsCommand: CommandSpec = {
           problem,
           ...(problem === null
             ? pauseDisplay(file)
-            : { gateRerun: false, rerunFrom: null, show: [] }),
+            : { gateRerun: false, rerunFrom: null, show: [], handoverShow: [] }),
         });
         if (problem !== null) ctx.log(`${path.basename(file)}: ${problem}`);
         return problem === null ? EXIT.OK : EXIT_BAD_DECISION;
@@ -1000,7 +1038,7 @@ export const decisionsCommand: CommandSpec = {
     },
     counts: {
       summary:
-        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
+        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule.",
       use: "workflow",
       flags: [
         {
@@ -1034,6 +1072,8 @@ export const decisionsCommand: CommandSpec = {
         gateRerun: "whether the open pause only asks to retry a red gate, using the resume rule",
         rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
         show: "the attempt, progress, base-check and loop question lines the owner is shown",
+        handoverShow:
+          "show without the manager and owner command lines and their absolute paths; a handover quotes this, never show",
       },
       exitCodes: {
         [EXIT_NO_STATUS]:
@@ -1469,12 +1509,14 @@ export const decisionsCommand: CommandSpec = {
           const statusFile = path.join(path.dirname(file), "status.jsonl");
           if (!fs.existsSync(statusFile))
             throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
-          const asks = (frozenAskSetting(statusFile, "build", point) ?? askSetting(ctx.cwd, point))
-            .ask;
-          if (asks && !headlessRun(ctx.cwd))
+          const askOf = (p: AskPoint) =>
+            (frozenAskSetting(statusFile, "build", p) ?? askSetting(ctx.cwd, p)).ask;
+          const headerPoint = headerAskPoint(file);
+          const asking = [point, ...(headerPoint === null ? [] : [headerPoint])].find(askOf);
+          if (asking !== undefined && !headlessRun(ctx.cwd))
             throw new CommandError(
               EXIT.USAGE,
-              `${point} asks the owner in an attended run, so a worker cannot answer it; ask the owner`,
+              `${asking} asks the owner in an attended run, so a worker cannot answer it; ask the owner`,
             );
           const refused = pauseProblem(readIf, file);
           if (refused !== null) {
@@ -1664,6 +1706,17 @@ export const decisionsCommand: CommandSpec = {
               ctx.log(`only the owner may answer: ${lines.join("; ")}`);
               return EXIT_OWNER_ONLY;
             }
+            const ownerHeld = [...picked.keys()].filter((q) => {
+              const it = pause.items.find((i) => i.n === q)!;
+              return it.by === "owner" && it.decision !== null && !ownerRerunRow(file, q);
+            });
+            if (ownerHeld.length > 0) {
+              ctx.emit({ status: statusNow(), refused: ownerHeld.map((q) => ({ q })) });
+              ctx.log(
+                `only the owner may change an owner answer: ${ownerHeld.map((q) => `Q${q}`).join(", ")} (the owner already answered; he can change it with --by=owner)`,
+              );
+              return EXIT_OWNER_ONLY;
+            }
             const runtime = classifyAt(ctx.cwd);
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 3362095cf..f88afd68a 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -70,7 +70,7 @@ description: "Build Feature — Autonomous implementation"
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
-       - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+       - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
@@ -251,7 +251,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```
 
    - `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null.
 
 3. Read the runtime:
    ```bash
@@ -376,7 +376,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
    **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
-   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
+   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_HANDOVER_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7c6fa7eb6..2992ab3f3 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -415,3 +415,5 @@
 {"schema":3,"ts":1798203319290,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798203319290}
 {"schema":3,"ts":1798211695879,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":6,"lastConfirmed":1798211695879}
 {"schema":3,"ts":1798211750998,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":5,"lastConfirmed":1798211750998}
+{"schema":3,"ts":1798270724507,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798270724507}
+{"schema":3,"ts":1798276047265,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":18,"lastConfirmed":1798276047265}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 1dcf0cc3d..14e188629 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11134,7 +11134,7 @@ Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `tre
 NEVER go on to Step 11 sub-step 6: the pause routes.
 **If** `gateRerun` = true → the **Gate rerun** steps below.
 **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
-**Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+**Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
 **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
 **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
 **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
@@ -11448,7 +11448,7 @@ Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.veri
 **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
 Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
 Run step 6's `steps finish --step=build-decision` block, then its jump.
-Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null.
 **If** the owner says stop, **or** answers `Stop` → step 7.
 Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
 Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.bkit/version b/.bkit/version
index 6477aa040..179452b37 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "8549d00631dbe1422c67b44fce3e8176fae0a29d1b77534ea2def24c0919dec8",
+    ".claude/commands/bkit-build.md": "143224ae69c4ec50e2a049e3f3de13f8722106a05a62415191e52db3d0ac1baf",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "cf4632140312c309308c76cde5e43e16ce316c2f5428226fe3feaeef09c50a3b",
+    ".cursor/commands/bkit-build.md": "d30eb5b9e5b5516b69f6ac7414e5020d0edd819656e942ab8870cdbf0d5a8ad2",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "e90748ec30161ddada91ca7da46fbb4ab1b55618eeb13b00739b2dc4681437d4",
+    ".opencode/commands/bkit-build.md": "41c067b53f6985053c419c9a326d5cb9d35979bf01ea70aa7645ce1283c0e062",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "5c0f02c6c5a3aef3ff5fff148ba4ecbafde2697f0c1c05a51696530815a9e48e",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "4e345b89cdf6b051c5677ad140c0db025fc64057b4ee91f3c8dda98b0a243512",
+    ".bkit/workflows.md": "d71f13971624b4a9dd7818bcf8f9af659c2bc2f3cc23070717d1f8cd33fd69b5",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "f3a85c2cf790b7a6b58c5fafeae4b0c1d35892869c14dd6f7f59261e2d114a8e",
+    ".bkit/cli.md": "6a1986f52a26281b8276ce73238c39bafb2a777bbe6827575be00b3cb3e1ce0f",
     ".claude/agents/bkit-build-plan-tests.md": "bb725e61850c5d0b4b8d79170574aa8f2af1abddedc8be515e7ddd2d12c91c4c",
     ".cursor/agents/bkit-build-plan-tests.md": "0946b57538a11362c8d412da0dd63c95d7c1ea006e47e94b8949914041e0a498",
     ".opencode/agents/bkit-build-plan-tests.md": "b5ba23e8880deaca6231e25446824465194125f8a04ce9b5358a6fbcb25802fe",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 00ed64a82..f6fa55f5d 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1091,7 +1091,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
 - Any unclassified point fails closed to Group `4`.
 - At run start the manager writes its host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`. The `Who may answer` block prints that host's owner command form, or both forms labelled by host when the file is missing or names another host.
-- The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
+- The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block in `show`; `handoverShow` holds the same block without the command lines and their absolute paths, and a handover quotes only that. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
 - Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 - Host-level execution modes, stray ask rules, worker mode inheritance and environment settings that keep managed runs smooth on every host live in `.bkit/providers.md` § Smooth managed runs.
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index c657a8eed..fc031cb5c 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -71,7 +71,7 @@ description: "Build Feature — Autonomous implementation"
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
-       - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+       - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
@@ -232,7 +232,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```
 
    - `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null.
 
 3. Read the runtime:
    ```bash
@@ -357,7 +357,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
    **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
-   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
+   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_HANDOVER_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 62419ff58..c2f9766a8 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -70,7 +70,7 @@ Build Feature — Autonomous implementation
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
-       - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+       - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
@@ -231,7 +231,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```
 
    - `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null.
 
 3. Read the runtime:
    ```bash
@@ -356,7 +356,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
    **Subagent:** Invoke `/bkit-debug-abort-handover` using `Task` tool:
-   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
+   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_HANDOVER_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 3695bb237..dece5b942 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -74,7 +74,7 @@ $ARGUMENTS
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
-       - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+       - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
@@ -235,7 +235,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```
 
    - `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null.
 
 3. Read the runtime:
    ```bash
@@ -360,7 +360,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
    **Subagent:** Invoke `/bkit-debug-abort-handover` using `subagent` tool:
-   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
+   Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_HANDOVER_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 1692fcd37..a14f86d14 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -189,14 +189,15 @@ const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"
  * question the options each side may answer, then the manager command and the owner command in the
  * form the run's `host` file names, or both forms labelled by host when it names none.
  */
-function whoMayAnswerLines(file) {
+function whoMayAnswerParts(file) {
+    const none = { questions: [], commands: [] };
     const dir = path.dirname(file);
     const run = managedRunFor(dir, path.basename(dir));
     if (run === null)
-        return [];
+        return none;
     const items = pauseOf(file).items.filter((i) => i.decision === null);
     if (items.length === 0)
-        return [];
+        return none;
     const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
     const readAt = (rel) => readIf(path.resolve(top, rel));
     const lines = ["Who may answer:"];
@@ -219,6 +220,7 @@ function whoMayAnswerLines(file) {
         else
             lines.push(`Q${it.n}: manager may answer ${manager.join(", ")}.${owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`}`);
     }
+    const questions = lines;
     const bkit = resolveBkitBinary(top);
     let host = "";
     try {
@@ -230,12 +232,16 @@ function whoMayAnswerLines(file) {
     const known = OWNER_FORM_HOSTS.includes(host);
     const codexForm = `npx bkit decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
     const otherForm = `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
-    lines.push("", "Manager command:", `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"`);
+    const commands = [
+        "",
+        "Manager command:",
+        `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"`,
+    ];
     if (known)
-        lines.push("Owner command:", host === "codex" ? codexForm : otherForm);
+        commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
     else
-        lines.push("Owner command, Codex:", codexForm, "Owner command, Claude, Cursor, OpenCode and Antigravity:", otherForm);
-    return lines;
+        commands.push("Owner command, Codex:", codexForm, "Owner command, Claude, Cursor, OpenCode and Antigravity:", otherForm);
+    return { questions, commands };
 }
 function pauseDisplay(file) {
     const counts = decisionRows(readIf, file)
@@ -245,8 +251,11 @@ function pauseDisplay(file) {
     const rerun = gateRerun({ gate: header.Gate ?? null, status: pauseStatus(readIf, file), from: header.From ?? "" }, readIf, file);
     const show = [];
     const loop = counts?.loop;
-    if (loop === undefined)
-        return { ...rerun, show: whoMayAnswerLines(file) };
+    if (loop === undefined) {
+        const parts = whoMayAnswerParts(file);
+        const lines = parts.questions.length === 0 ? [] : [...parts.questions, ...parts.commands];
+        return { ...rerun, show: lines, handoverShow: parts.questions };
+    }
     const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
     if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
         show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
@@ -274,10 +283,14 @@ function pauseDisplay(file) {
             recommended: loop.recommended,
             gateFirst: rerun.rerunFrom === "verify" || rerun.rerunFrom === "holistic",
         }));
-    const who = whoMayAnswerLines(file);
-    if (who.length > 0)
-        show.push(...(show.at(-1) === "" ? [] : [""]), ...who);
-    return { ...rerun, show };
+    const parts = whoMayAnswerParts(file);
+    const handoverShow = [...show];
+    if (parts.questions.length > 0) {
+        const gap = show.at(-1) === "" ? [] : [""];
+        show.push(...gap, ...parts.questions, ...parts.commands);
+        handoverShow.push(...gap, ...parts.questions);
+    }
+    return { ...rerun, show, handoverShow };
 }
 // ---------------------------------------------------------------------------
 // apply
@@ -342,6 +355,29 @@ function earlierUsedUpPause(decision, title, decisionText) {
 }
 /** One `decision-answer` row for question `q` of the decision file. */
 const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
+/** The ask point a decision file's header names, else null: `Question` picks it, `From` picks a gap pause's. */
+function headerAskPoint(file) {
+    const header = decisionFileHeader(readIf, file);
+    switch (header.Question) {
+        case "PLAN_REVIEW":
+            return "build.plan";
+        case "CHALLENGE":
+            return "build.challenge";
+        case "TESTS_LOOP":
+            return "build.tests";
+        case "VERIFY_GAPS":
+            return header.From === "holistic" ? "build.holistic" : "build.verify";
+        default:
+            return null;
+    }
+}
+/** Whether the latest `decision-answer` row of question `q` is a `why: rerun` row. */
+function ownerRerunRow(file, q) {
+    const row = decisionRows(readIf, file)
+        .filter((r) => r.type === "decision-answer" && r.q === q)
+        .at(-1);
+    return row?.why === "rerun";
+}
 /** `route --rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
 function answerRerun(file, cwd) {
     const name = path.basename(file);
@@ -714,7 +750,7 @@ export const decisionsCommand = {
     summary: "Build decision files: check the orchestrator's questions, write the engine's counts, apply recommendations, list assumed items.",
     verbs: {
         check: {
-            summary: "Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question.",
+            summary: "Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines.",
             use: "workflow",
             flags: [{ name: "file", type: "string", required: true, help: "the decision file" }],
             output: {
@@ -724,6 +760,7 @@ export const decisionsCommand = {
                 gateRerun: "whether the checked pause qualifies for a red gate re-run",
                 rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
                 show: "the recorded loop display lines with the current retry effect; empty without a loop",
+                handoverShow: "the same lines without the manager and owner command lines and their absolute paths; the handover quotes this, never show",
             },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
@@ -739,7 +776,7 @@ export const decisionsCommand = {
                     problem,
                     ...(problem === null
                         ? pauseDisplay(file)
-                        : { gateRerun: false, rerunFrom: null, show: [] }),
+                        : { gateRerun: false, rerunFrom: null, show: [], handoverShow: [] }),
                 });
                 if (problem !== null)
                     ctx.log(`${path.basename(file)}: ${problem}`);
@@ -747,7 +784,7 @@ export const decisionsCommand = {
             },
         },
         counts: {
-            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
+            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule.",
             use: "workflow",
             flags: [
                 {
@@ -781,6 +818,7 @@ export const decisionsCommand = {
                 gateRerun: "whether the open pause only asks to retry a red gate, using the resume rule",
                 rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
                 show: "the attempt, progress, base-check and loop question lines the owner is shown",
+                handoverShow: "show without the manager and owner command lines and their absolute paths; a handover quotes this, never show",
             },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
@@ -1173,10 +1211,11 @@ export const decisionsCommand = {
                     const statusFile = path.join(path.dirname(file), "status.jsonl");
                     if (!fs.existsSync(statusFile))
                         throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
-                    const asks = (frozenAskSetting(statusFile, "build", point) ?? askSetting(ctx.cwd, point))
-                        .ask;
-                    if (asks && !headlessRun(ctx.cwd))
-                        throw new CommandError(EXIT.USAGE, `${point} asks the owner in an attended run, so a worker cannot answer it; ask the owner`);
+                    const askOf = (p) => (frozenAskSetting(statusFile, "build", p) ?? askSetting(ctx.cwd, p)).ask;
+                    const headerPoint = headerAskPoint(file);
+                    const asking = [point, ...(headerPoint === null ? [] : [headerPoint])].find(askOf);
+                    if (asking !== undefined && !headlessRun(ctx.cwd))
+                        throw new CommandError(EXIT.USAGE, `${asking} asks the owner in an attended run, so a worker cannot answer it; ask the owner`);
                     const refused = pauseProblem(readIf, file);
                     if (refused !== null) {
                         ctx.emit({
@@ -1325,6 +1364,15 @@ export const decisionsCommand = {
                             ctx.log(`only the owner may answer: ${lines.join("; ")}`);
                             return EXIT_OWNER_ONLY;
                         }
+                        const ownerHeld = [...picked.keys()].filter((q) => {
+                            const it = pause.items.find((i) => i.n === q);
+                            return it.by === "owner" && it.decision !== null && !ownerRerunRow(file, q);
+                        });
+                        if (ownerHeld.length > 0) {
+                            ctx.emit({ status: statusNow(), refused: ownerHeld.map((q) => ({ q })) });
+                            ctx.log(`only the owner may change an owner answer: ${ownerHeld.map((q) => `Q${q}`).join(", ")} (the owner already answered; he can change it with --by=owner)`);
+                            return EXIT_OWNER_ONLY;
+                        }
                         const runtime = classifyAt(ctx.cwd);
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
