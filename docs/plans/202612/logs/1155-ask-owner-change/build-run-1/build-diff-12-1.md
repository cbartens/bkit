diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index b49d3defc..ab3998b9f 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -209,7 +209,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -1196,7 +1196,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 2. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md` using `invoke_subagent` tool (`TypeName: "self"`, `Workspace: "inherit"`):
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. `Strategy`: `{STRATEGY}`. Invocation: `{INVOCATION}`. `Approved sensitive files`: plan `Sensitive-file changes` + owner `Fix now` entries (`build-decision-{RUN}-*.md`). Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
 3. Finish, then re-run Step 12:
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index e41710dd4..c5968ceaa 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -210,7 +210,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -1197,7 +1197,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. `Strategy`: `{STRATEGY}`. Invocation: `{INVOCATION}`. `Approved sensitive files`: plan `Sensitive-file changes` + owner `Fix now` entries (`build-decision-{RUN}-*.md`). Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
 3. Finish, then re-run Step 12:
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 32458f8d6..9a56dab16 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1031,7 +1031,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 
 Every point where a run can ask the owner has two settings under `package.json` `bkit.workflows.<workflow>.<point>`: `ask` (true: stop and ask; false: carry on with the recommendation) and a hard limit. Install fills missing keys with the defaults below and keeps a value already set; a bad value falls back to its default with the advisory `bkit-ask-settings-invalid` (`bkit check`).
 
-A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting: plan lists it under `Sensitive-file changes`, which the owner's `Breaking Changes confirmed` tick approves; build logs an unnamed one `BLOCKED` and asks at the Decision Pause with no recommendation (`TESTS_LOOP` writes one item per `BLOCKED` sensitive-file entry from `build-failure-remediate-{TEST_ATTEMPT}-log.md` and routes `Fix now` to Step 14), and its task, gap-fix and Step 14 subagents also read each older decision file holding an owner `Fix now` on such a question; debug asks `**Q1 — Sensitive file:**` before remediating, and before `steps finish` when a soak round logs an unresolved `Sensitive files: {file} not approved` block (`Approve` reruns that round; `Stop` or `runtimeHeadless` = true hands over resuming at Step 8 before any soak row is written). An approval covers only the changes the question named, and Step 8 clears it on entry. Only `Stop`, or `runtimeHeadless` = true, ends debug with a handover; any other reply gets the question again. Reproduce never edits a sensitive file and logs a block instead.
+A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting: plan lists it under `Sensitive-file changes`, which the owner's `Breaking Changes confirmed` tick approves; build logs an unnamed one `BLOCKED` and asks at the Decision Pause with no recommendation (`TESTS_LOOP` writes one item per `BLOCKED` sensitive-file entry from the latest `build-failure-remediate-*-log.md` and routes `Fix now` to Step 14), and its task, gap-fix and Step 14 subagents also read each older decision file holding an owner `Fix now` on such a question; debug asks `**Q1 — Sensitive file:**` before remediating, and before `steps finish` when a soak round logs an unresolved `Sensitive files: {file} not approved` block (`Approve` reruns that round; `Stop` or `runtimeHeadless` = true hands over resuming at Step 8 before any soak row is written). An approval covers only the changes the question named, and Step 8 clears it on entry. Only `Stop`, or `runtimeHeadless` = true, ends debug with a handover; any other reply gets the question again. Reproduce never edits a sensitive file and logs a block instead.
 
 <!-- prettier-ignore -->
 | Point | Default | Counts | Asks |
diff --git a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
index dfb7eac12..360f2efba 100644
--- a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
+++ b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
@@ -598,3 +598,46 @@ describe("the Sensitive files rule after challenge round 2, group 10", () => {
     }
   });
 });
+
+describe("the Sensitive files rule after holistic verification, group 12", () => {
+  it("TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments", () => {
+    const build = read("workflows/bkit-build.md");
+    const pause = section(build, /Decision Pause/);
+    const testsLoopLine = lineWith(
+      pause,
+      "**If** `PAUSE_QUESTION` = `TESTS_LOOP`",
+      "Decision Pause TESTS_LOOP",
+    );
+    expect(testsLoopLine, "TESTS_LOOP does not pin remediation log to TEST_ATTEMPT").not.toContain(
+      "build-failure-remediate-{TEST_ATTEMPT}-log.md",
+    );
+    expect(testsLoopLine, "TESTS_LOOP reads the latest build-failure-remediate-*-log.md").toMatch(
+      /latest[^.\n]*build-failure-remediate-\*-log\.md/i,
+    );
+
+    const step14 = section(build, /Step 14 — Failure Remediate/);
+    const step14Reads = invokeReadLines(step14, "bkit-debug-failure-remediate");
+    expect(step14Reads, "Step 14 invokes @bkit-debug-failure-remediate once").toHaveLength(1);
+    const step14Read = step14Reads[0]!;
+    expect(step14Read, "Step 14 does not pin diagnosis file to TEST_ATTEMPT").not.toContain(
+      "build-failure-diagnose-{TEST_ATTEMPT}.md",
+    );
+    expect(step14Read, "Step 14 reads the latest build-failure-diagnose-*.md").toMatch(
+      /(?:latest[^.\n]*build-failure-diagnose-\*\.md|build-failure-diagnose-\*\.md[^.\n]*latest)/i,
+    );
+
+    const workflowsDoc = read(".bkit/workflows.md");
+    const docLine = lineWith(
+      workflowsDoc,
+      "A change to a sensitive file",
+      ".bkit/workflows.md Ask points",
+    );
+    expect(
+      docLine,
+      ".bkit/workflows.md does not pin remediation log to TEST_ATTEMPT",
+    ).not.toContain("build-failure-remediate-{TEST_ATTEMPT}-log.md");
+    expect(docLine, ".bkit/workflows.md mirrors latest build-failure-remediate-*-log.md").toMatch(
+      /latest[^.\n]*build-failure-remediate-\*-log\.md/i,
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index 7db4c8fc4..8c239b9bf 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -2319,6 +2319,75 @@ describe("bkit context brief", () => {
     expect(singleBeforeWork).toContain("`.github/workflows/ci.yml`: add cache step");
   });
 
+  it("brief carries bulleted Sensitive-file changes from Breaking Changes", async () => {
+    const withBreaking = (name: string, sensitiveBlock: string) => {
+      const s = setup(name);
+      const section = [
+        "## 👤 ⚠️ Breaking Changes & Naming Review",
+        "",
+        "- **Schema / API / behaviour:** None.",
+        sensitiveBlock,
+        "",
+        "### 👤 ✅ Human Confirmation",
+        "",
+        "- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.",
+        "",
+        "## Agent Execution Runbook",
+      ].join("\n");
+      fs.writeFileSync(s.plan, read(s.plan).replace("## Agent Execution Runbook", section));
+      return s;
+    };
+
+    // Dash-bulleted single-line entry
+    const dashSingle = withBreaking(
+      "sensitive-dash-single",
+      "- **Sensitive-file changes:** `.github/workflows/ci.yml`: add cache step",
+    );
+    const rDashSingle = await run(
+      ["brief", `--plan=${dashSingle.plan}`, "--group=2", `--dir=${dashSingle.logs}`],
+      dashSingle.dir,
+    );
+    expect(rDashSingle.code).toBe(0);
+    const dashSingleBeforeWork = read(rDashSingle.json.artifact).split("## The work")[0]!;
+    expect(dashSingleBeforeWork).toContain("### Sensitive-file changes");
+    expect(dashSingleBeforeWork).toContain("`.github/workflows/ci.yml`: add cache step");
+    expect(dashSingleBeforeWork).not.toContain("Breaking Changes confirmed");
+
+    // Dash-bulleted nested list
+    const dashNested = withBreaking(
+      "sensitive-dash-nested",
+      [
+        "- **Sensitive-file changes:**",
+        "  - `.github/workflows/ci.yml`: add cache step",
+        "  - `.husky/pre-push`: run extra check",
+      ].join("\n"),
+    );
+    const rDashNested = await run(
+      ["brief", `--plan=${dashNested.plan}`, "--group=2", `--dir=${dashNested.logs}`],
+      dashNested.dir,
+    );
+    expect(rDashNested.code).toBe(0);
+    const dashNestedBeforeWork = read(rDashNested.json.artifact).split("## The work")[0]!;
+    expect(dashNestedBeforeWork).toContain("### Sensitive-file changes");
+    expect(dashNestedBeforeWork).toContain("`.github/workflows/ci.yml`: add cache step");
+    expect(dashNestedBeforeWork).toContain("`.husky/pre-push`: run extra check");
+    expect(dashNestedBeforeWork).not.toContain("Breaking Changes confirmed");
+
+    // Asterisk-bulleted single-line entry
+    const starSingle = withBreaking(
+      "sensitive-star-single",
+      "* **Sensitive-file changes:** `.github/workflows/ci.yml`: add cache step",
+    );
+    const rStarSingle = await run(
+      ["brief", `--plan=${starSingle.plan}`, "--group=2", `--dir=${starSingle.logs}`],
+      starSingle.dir,
+    );
+    expect(rStarSingle.code).toBe(0);
+    const starSingleBeforeWork = read(rStarSingle.json.artifact).split("## The work")[0]!;
+    expect(starSingleBeforeWork).toContain("### Sensitive-file changes");
+    expect(starSingleBeforeWork).toContain("`.github/workflows/ci.yml`: add cache step");
+  });
+
   it("brief refuses a group the plan does not have", async () => {
     const { dir, plan, logs } = setup("nogroup");
     const r = await run(["brief", `--plan=${plan}`, "--group=9", `--dir=${logs}`], dir);
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 32730d79d..735fd5871 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1087,7 +1087,7 @@ function loggedDone(dir: string): Set<number> {
 const INVENTORY_SECTION = "Reuse Inventory";
 const ARCHITECTURE_SECTION = "Architecture & Component Changes";
 const BREAKING_SECTION = "Breaking Changes & Naming Review";
-const SENSITIVE_LABEL = /^\*\*Sensitive-file changes:\*\*(.*)$/;
+const SENSITIVE_LABEL = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*(.*)$/;
 
 /**
  * The plan's `**Sensitive-file changes:**` entry from `Breaking Changes & Naming Review`,
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 7d6ad2593..c8a1342c6 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -197,7 +197,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -1149,7 +1149,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. `Strategy`: `{STRATEGY}`. Invocation: `{INVOCATION}`. `Approved sensitive files`: plan `Sensitive-file changes` + owner `Fix now` entries (`build-decision-{RUN}-*.md`). Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
 3. Finish, then re-run Step 12:
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 17bbf8d50..b1283470a 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -225,7 +225,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -1235,7 +1235,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. `Strategy`: `{STRATEGY}`. Invocation: `{INVOCATION}`. `Approved sensitive files`: plan `Sensitive-file changes` + owner `Fix now` entries (`build-decision-{RUN}-*.md`). Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
 3. Finish, then re-run Step 12:
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 26d1360f7..81343de6b 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10878,7 +10878,7 @@ A group-gate failure is never an item: the loop question carries it.
 Title each item with its task number, if any, then its `Location` in brackets.
 **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
 **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-**If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+**If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
 **If** `TESTS_LOOP` `Sensitive files` item → `--answer=Q{n}={letter}` only; Step 14 reads it.
 **If** `Sensitive files` gap on unticked `TASK {N}` (no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md`) → keep `TASK {N}` in place (apply owner direction), `--fix-task=Q{n}={N}`.
 **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
diff --git a/.bkit/version b/.bkit/version
index 6ba968c04..aca6160f5 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "151173c5b3b5c20be6c390c2fc51965e5130ffc6616fa48db55a5f6d7c29b31c",
+    ".claude/commands/bkit-build.md": "932d2c8d6c810f1656d31ab9f8cf5a801dc5ed7593ed0eb5ae43cce772861973",
     ".claude/commands/bkit-debug.md": "670b202ec3c31cd841a292b4fe8b2c351f6c9632ef562f31fdd48b9bac923b14",
     ".claude/commands/bkit-design.md": "9b9bb9f8169a58bc62799d09a1340b8d90a50685a223a98fc9767249f5348661",
     ".claude/commands/bkit-plan.md": "846e158ccea1904969356d263ad2f3b91e6d0f3f4bb58edff175bec4786742e5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "ad5178a2276719cf3c15c26d5c26d38eb947326bdcc1dd36e03230e852046d0b",
+    ".cursor/commands/bkit-build.md": "3838979c95c8b5010dad05c617939b4f1941031ff59b81b7c0ebfd8c0a2470f9",
     ".cursor/commands/bkit-debug.md": "67e75fda27085c6d9d45c0ba3c3cc9ebd8e2e1b20e42d18103cb4debade7bb03",
     ".cursor/commands/bkit-design.md": "7611f291ce4159fe5a99e0236583ce9b8866535cf4abe28b3fc92bceec2b1a92",
     ".cursor/commands/bkit-plan.md": "f20e68baf66df7aff2f229335531beddfb28ed480d9767a6f0796af5c2430f56",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "67b307266f6bf6780e323eeaaf52e7b7b41079a59ee0fff67773c1409547fc1a",
+    ".opencode/commands/bkit-build.md": "08ba7be2228f1280a666db8531ea611632f2d2b942faf94ca4f8f4a8fa1a42bd",
     ".opencode/commands/bkit-debug.md": "8f9cf8f9bf5e50e85b5cccd04b6017ecabbe6010e1d6599bffc2fdd6920809e4",
     ".opencode/commands/bkit-design.md": "531f67fde64efdfbbff73911d8a55a0d7dde4b907c60dab0beb2b18d994b643d",
     ".opencode/commands/bkit-plan.md": "6876dfdeac8cb188df20114853131c7689a0b196d91170527291790b54a8c6ff",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c2dd248c899bfec12f7ed92e521afa642d52cc46ce8b0fe2e427cb690d993db7",
     ".bkit/prompts.md": "498d16eb248a3c36665408fddc3b6a18b2f926f8082079cf2534e36af2c6350b",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "c84d1ba57fea1e418a89854570c5b14108ad432ee5da27194a3a0f92b640a12e",
+    ".bkit/workflows.md": "10377cbb8570bd34a31c53945648a2c209c8c35b6e9598c6353d628e65851646",
     ".bkit/README.md": "8c07b62f9bab1bf0e28e21ddb52f6930bfd212ffa396f6b9a3d77b7d7cbf585b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 733bdad5c..9b704670b 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1031,7 +1031,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 
 Every point where a run can ask the owner has two settings under `package.json` `bkit.workflows.<workflow>.<point>`: `ask` (true: stop and ask; false: carry on with the recommendation) and a hard limit. Install fills missing keys with the defaults below and keeps a value already set; a bad value falls back to its default with the advisory `bkit-ask-settings-invalid` (`bkit check`).
 
-A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting: plan lists it under `Sensitive-file changes`, which the owner's `Breaking Changes confirmed` tick approves; build logs an unnamed one `BLOCKED` and asks at the Decision Pause with no recommendation (`TESTS_LOOP` writes one item per `BLOCKED` sensitive-file entry from `build-failure-remediate-{TEST_ATTEMPT}-log.md` and routes `Fix now` to Step 14), and its task, gap-fix and Step 14 subagents also read each older decision file holding an owner `Fix now` on such a question; debug asks `**Q1 — Sensitive file:**` before remediating, and before `steps finish` when a soak round logs an unresolved `Sensitive files: {file} not approved` block (`Approve` reruns that round; `Stop` or `runtimeHeadless` = true hands over resuming at Step 8 before any soak row is written). An approval covers only the changes the question named, and Step 8 clears it on entry. Only `Stop`, or `runtimeHeadless` = true, ends debug with a handover; any other reply gets the question again. Reproduce never edits a sensitive file and logs a block instead.
+A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting: plan lists it under `Sensitive-file changes`, which the owner's `Breaking Changes confirmed` tick approves; build logs an unnamed one `BLOCKED` and asks at the Decision Pause with no recommendation (`TESTS_LOOP` writes one item per `BLOCKED` sensitive-file entry from the latest `build-failure-remediate-*-log.md` and routes `Fix now` to Step 14), and its task, gap-fix and Step 14 subagents also read each older decision file holding an owner `Fix now` on such a question; debug asks `**Q1 — Sensitive file:**` before remediating, and before `steps finish` when a soak round logs an unresolved `Sensitive files: {file} not approved` block (`Approve` reruns that round; `Stop` or `runtimeHeadless` = true hands over resuming at Step 8 before any soak row is written). An approval covers only the changes the question named, and Step 8 clears it on entry. Only `Stop`, or `runtimeHeadless` = true, ends debug with a handover; any other reply gets the question again. Reproduce never edits a sensitive file and logs a block instead.
 
 <!-- prettier-ignore -->
 | Point | Default | Counts | Asks |
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 5280a973f..df5dddce1 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -206,7 +206,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -1193,7 +1193,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. `Strategy`: `{STRATEGY}`. Invocation: `{INVOCATION}`. `Approved sensitive files`: plan `Sensitive-file changes` + owner `Fix now` entries (`build-decision-{RUN}-*.md`). Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
 3. Finish, then re-run Step 12:
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index a4a3dea40..de9c80e43 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -205,7 +205,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -1192,7 +1192,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 2. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `Task` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. `Strategy`: `{STRATEGY}`. Invocation: `{INVOCATION}`. `Approved sensitive files`: plan `Sensitive-file changes` + owner `Fix now` entries (`build-decision-{RUN}-*.md`). Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
 3. Finish, then re-run Step 12:
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index f1f6823d4..6622bda85 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -209,7 +209,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
-   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in `build-failure-remediate-{TEST_ATTEMPT}-log.md`; else no items (loop carries suite failures).
+   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → one `Sensitive files` item per `BLOCKED` sensitive-file line in latest `build-failure-remediate-*-log.md`; else no items (loop only).
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -1196,7 +1196,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 2. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `subagent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. `Strategy`: `{STRATEGY}`. Invocation: `{INVOCATION}`. `Approved sensitive files`: plan `Sensitive-file changes` + owner `Fix now` entries (`build-decision-{RUN}-*.md`). Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
 3. Finish, then re-run Step 12:
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index cef179ff2..004cd6e9f 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -881,7 +881,7 @@ function loggedDone(dir) {
 const INVENTORY_SECTION = "Reuse Inventory";
 const ARCHITECTURE_SECTION = "Architecture & Component Changes";
 const BREAKING_SECTION = "Breaking Changes & Naming Review";
-const SENSITIVE_LABEL = /^\*\*Sensitive-file changes:\*\*(.*)$/;
+const SENSITIVE_LABEL = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*(.*)$/;
 /**
  * The plan's `**Sensitive-file changes:**` entry from `Breaking Changes & Naming Review`,
  * stopping before any subheading (such as `Human Confirmation`) or horizontal rule.
