diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 688560e67..7f45859bf 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -739,13 +739,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
    **If** `GROUP` is a `Challenge round R findings` group → set `{CHALLENGE_FLAGS}` = `--tier=normal` plus `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`; **Else** → clear `CHALLENGE_TREND` and leave `{CHALLENGE_FLAGS}` empty.
-2. Record the group's start commit, once per group:
+2. Record the group's start commit once; show the `progressLine`:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
    **If** `parentSha` = null → record the start:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
+   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none || exit 1
    ```
 3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index 690d035c4..68752c9db 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -645,7 +645,7 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 ## Reports and finish
 
 1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
-2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
+2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines (read just before each update, as in **Output format** item 3), open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
 3. At wave end:
    - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
    - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
@@ -666,7 +666,13 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 
 1. **Open for you:** One line per open question or owner action: `Q7 — {title} → {comment link}`, plus what it holds up.
 2. **Landed:** Each issue and commit, marked `unpushed` until `origin/dev` contains it.
-3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines (`no progress line` if missing, never rebuilt). The note names any raised effort:
+3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines. Just before the report, read each line from the main checkout, where `{STATUS}` is `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` in that worker's own worktree:
+
+   ```bash
+   bkit status progress --file={STATUS} | grep -o 'Progress: .*'
+   ```
+
+   Copy the printed line word for word and never rebuild it. **If** the command prints nothing → the worker's last reported line, or `no progress line`. The note names any raised effort:
 
    ```markdown
    - `{worker}` ({issue link and title}, `/bkit-{workflow}`)
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 0ca7c864b..58b305707 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -738,13 +738,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
    **If** `GROUP` is a `Challenge round R findings` group → set `{CHALLENGE_FLAGS}` = `--tier=normal` plus `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`; **Else** → clear `CHALLENGE_TREND` and leave `{CHALLENGE_FLAGS}` empty.
-2. Record the group's start commit, once per group:
+2. Record the group's start commit once; show the `progressLine`:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
    **If** `parentSha` = null → record the start:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
+   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none || exit 1
    ```
 3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 1f488dd4b..8614aa9d0 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -649,7 +649,7 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 ## Reports and finish
 
 1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
-2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
+2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines (read just before each update, as in **Output format** item 3), open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
 3. At wave end:
    - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
    - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
@@ -670,7 +670,13 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 
 1. **Open for you:** One line per open question or owner action: `Q7 — {title} → {comment link}`, plus what it holds up.
 2. **Landed:** Each issue and commit, marked `unpushed` until `origin/dev` contains it.
-3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines (`no progress line` if missing, never rebuilt). The note names any raised effort:
+3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines. Just before the report, read each line from the main checkout, where `{STATUS}` is `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` in that worker's own worktree:
+
+   ```bash
+   bkit status progress --file={STATUS} | grep -o 'Progress: .*'
+   ```
+
+   Copy the printed line word for word and never rebuild it. **If** the command prints nothing → the worker's last reported line, or `no progress line`. The note names any raised effort:
 
    ```markdown
    - `{worker}` ({issue link and title}, `/bkit-{workflow}`)
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 8573a0b69..351652b10 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -40,7 +40,7 @@ and holds its `bkit` key as `{BKIT}` (plus `repoRoot` as `{REPO_ROOT}`, `outboxR
 
 **Step endings:** a step that writes a `step-done` row ends in one `bkit steps finish` call: it reads each `--agent`'s verdict header from the `--artifact` in the same position (worst verdict wins, `Failures` summed, the prompt's declared header fields required), derives the attempt (`--attempt=next`, `--attempt-of=<step>:<next|current|count>`; `<attempt>` in a path or message becomes it), runs the gate's mechanical checks before writing, writes the row, commits (`--message`, `<done>` = the log's first `DONE` line), and prints the step's tracker `comment` (`--number` / `--title`); `--post` posts it first and prints `tracker`. Exit 5 / 6 print `reask` = `{agent, artifact}` to repair the refused report. For design reviewers, plan reviewers, the plan scope checker and build challengers, safe missing or empty reports, remaining placeholders and absent or empty output-template sections also return exit 6 before any completion write. Unsafe paths and unrelated artifact errors retain exit 7. A gate whose step ends in `steps finish` relies on that call's checks; a gate with no finish (Step 1, closes, Step 3 / 9 of ship) runs `bkit steps gate`.
 
-**Progress output:** Successful numbered completions expose `progressLine` in the ordinary text object and `--json` object. The string is derived from the selected run, current plan groups and saved retry allowance; it adds no status fields. Completion writers expose it only after their write and commit succeed. `steps gate --progress-number=N` renders an explicitly numbered gate completion after its existing validation, using a status file or the held Step 1 feature/month lock context. A gate without that flag emits no line. The workflow narration, formulas and duplicate handling live in `.bkit/workflows.md` § Progress Lines.
+**Progress output:** Successful numbered completions expose `progressLine` in the ordinary text object and `--json` object. The string is derived from the selected run, current plan groups and saved retry allowance; it adds no status fields. Completion writers expose it only after their write and commit succeed. `steps gate --progress-number=N` renders an explicitly numbered gate completion after its existing validation, using a status file or the held Step 1 feature/month lock context. A gate without that flag emits no line. `status progress --file={STATUS}` prints the line of the newest finished step in a run log and writes nothing, so a manager can read a worker's run. The workflow narration, formulas and duplicate handling live in `.bkit/workflows.md` § Progress Lines.
 
 **`{OUTBOX}`** = `{OUTBOX_ROOT}/{FID}` = `<main checkout>/.git/bkit-outbox/{FID}/` (git common dir): temporary command inputs and outputs — re-read issue files from `bkit issues fetch --outbox`, related-issue hits, close artifact and telemetry lines, ship's pre-merge snapshot and close worktree, the `.worktree-owned` marker. The Failure Path's error text is `{LOG_DIR}/{workflow}-error.md`, written with the file tool and passed to `bkit workflows fail --error-file`; it sits in the run's log folder and the abort commit carries it.
 
@@ -384,6 +384,7 @@ Read and annotate a workflow's status.jsonl.
 | `route` | workflow | `--file` **`--workflow`** `--step` `--group` `--require` `--expect` `--prompt-file` `--fid` `--month` | Routing state: last verdict / failures of a step, debug and push mode; with --step, repeatTests (the tests failing again across attempts); with --prompt-file, debug's start decisions. |
 | `invocation` | workflow | `--workflow` `--step` `--file` `--group` `--attempt` `--agent` `--host` `--configured-model` `--observed-model` `--standalone` `--name` | Issue an engine-bound invocation: a run's step (and agent), or a runless audit or utility call. |
 | `resume` | by hand | **`--file`** **`--workflow`** | The step a stopped run continues at: after its last DONE step, setup steps and retired rows aside; gateRerun and rerunFrom say whether an open red-gate pause re-runs its gate first, and which. |
+| `progress` | by hand | **`--file`** | The progressLine of the newest finished step in the latest run, setup steps only when no other step is done; prints nothing without one, and writes nothing. |
 | `meta` | workflow | **`--file`** **`--workflow`** `--debug-mode` `--push-mode` `--debug-attempt` `--opened-pr` `--ci-selection-file` | Append a workflow-meta row (run-level routing state). |
 | `row` | workflow | **`--file`** **`--workflow`** **`--type`** `--field` | Append a typed audit row the fold does not model (ship's gate refusals, CI probes, merge CI); checks directed-* rows and refuses reserved prefixes (directed-, owner- except owner-pause / owner-answer, manager-, manage-). |
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index f5c2a6d18..b475e76c1 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -40,7 +40,7 @@ and holds its `bkit` key as `{BKIT}` (plus `repoRoot` as `{REPO_ROOT}`, `outboxR
 
 **Step endings:** a step that writes a `step-done` row ends in one `bkit steps finish` call: it reads each `--agent`'s verdict header from the `--artifact` in the same position (worst verdict wins, `Failures` summed, the prompt's declared header fields required), derives the attempt (`--attempt=next`, `--attempt-of=<step>:<next|current|count>`; `<attempt>` in a path or message becomes it), runs the gate's mechanical checks before writing, writes the row, commits (`--message`, `<done>` = the log's first `DONE` line), and prints the step's tracker `comment` (`--number` / `--title`); `--post` posts it first and prints `tracker`. Exit 5 / 6 print `reask` = `{agent, artifact}` to repair the refused report. For design reviewers, plan reviewers, the plan scope checker and build challengers, safe missing or empty reports, remaining placeholders and absent or empty output-template sections also return exit 6 before any completion write. Unsafe paths and unrelated artifact errors retain exit 7. A gate whose step ends in `steps finish` relies on that call's checks; a gate with no finish (Step 1, closes, Step 3 / 9 of ship) runs `bkit steps gate`.
 
-**Progress output:** Successful numbered completions expose `progressLine` in the ordinary text object and `--json` object. The string is derived from the selected run, current plan groups and saved retry allowance; it adds no status fields. Completion writers expose it only after their write and commit succeed. `steps gate --progress-number=N` renders an explicitly numbered gate completion after its existing validation, using a status file or the held Step 1 feature/month lock context. A gate without that flag emits no line. The workflow narration, formulas and duplicate handling live in `.bkit/workflows.md` § Progress Lines.
+**Progress output:** Successful numbered completions expose `progressLine` in the ordinary text object and `--json` object. The string is derived from the selected run, current plan groups and saved retry allowance; it adds no status fields. Completion writers expose it only after their write and commit succeed. `steps gate --progress-number=N` renders an explicitly numbered gate completion after its existing validation, using a status file or the held Step 1 feature/month lock context. A gate without that flag emits no line. `status progress --file={STATUS}` prints the line of the newest finished step in a run log and writes nothing, so a manager can read a worker's run. The workflow narration, formulas and duplicate handling live in `.bkit/workflows.md` § Progress Lines.
 
 **`{OUTBOX}`** = `{OUTBOX_ROOT}/{FID}` = `<main checkout>/.git/bkit-outbox/{FID}/` (git common dir): temporary command inputs and outputs — re-read issue files from `bkit issues fetch --outbox`, related-issue hits, close artifact and telemetry lines, ship's pre-merge snapshot and close worktree, the `.worktree-owned` marker. The Failure Path's error text is `{LOG_DIR}/{workflow}-error.md`, written with the file tool and passed to `bkit workflows fail --error-file`; it sits in the run's log folder and the abort commit carries it.
 
@@ -384,6 +384,7 @@ Read and annotate a workflow's status.jsonl.
 | `route` | workflow | `--file` **`--workflow`** `--step` `--group` `--require` `--expect` `--prompt-file` `--fid` `--month` | Routing state: last verdict / failures of a step, debug and push mode; with --step, repeatTests (the tests failing again across attempts); with --prompt-file, debug's start decisions. |
 | `invocation` | workflow | `--workflow` `--step` `--file` `--group` `--attempt` `--agent` `--host` `--configured-model` `--observed-model` `--standalone` `--name` | Issue an engine-bound invocation: a run's step (and agent), or a runless audit or utility call. |
 | `resume` | by hand | **`--file`** **`--workflow`** | The step a stopped run continues at: after its last DONE step, setup steps and retired rows aside; gateRerun and rerunFrom say whether an open red-gate pause re-runs its gate first, and which. |
+| `progress` | by hand | **`--file`** | The progressLine of the newest finished step in the latest run, setup steps only when no other step is done; prints nothing without one, and writes nothing. |
 | `meta` | workflow | **`--file`** **`--workflow`** `--debug-mode` `--push-mode` `--debug-attempt` `--opened-pr` `--ci-selection-file` | Append a workflow-meta row (run-level routing state). |
 | `row` | workflow | **`--file`** **`--workflow`** **`--type`** `--field` | Append a typed audit row the fold does not model (ship's gate refusals, CI probes, merge CI); checks directed-* rows and refuses reserved prefixes (directed-, owner- except owner-pause / owner-answer, manager-, manage-). |
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c1b7775c4..8572ac5f3 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -762,6 +762,10 @@ The percentage uses nearest-integer rounding, and the ten-cell bar uses nearest-
 
 `steps finish`, `steps done`, recorded `context finalise`, recorded `runs dispatch` and a close that records its step expose eligible completion lines. Invalid input, a refused completion write or commit, decision and owner-pause rows, and unnumbered bookkeeping expose none. Progress is derived output and is never stored in status rows. A resume selects the same run and saved counter context.
 
+A task group's start is a completion too: `/bkit-build` Step 7 records `build-group-start` and shows its line, whose percentage counts Step 7 as done.
+
+`bkit status progress --file={STATUS}` prints the line of the newest finished step of the latest run in that log. A setup step, which a resume runs again, counts only when no other step is done. The command works the line out from that step's row and the rows before it, the current plan's groups and the saved retry allowance. It writes nothing, and prints nothing when no step is done.
+
 `steps gate --progress-number` explicitly renders a gate-only completion after validation, without appending a completion row. The five Step 1 gates use their feature, month and held lock; ship's Base Check and Re-validate gates use their status file and numbers 3 and 9. Their existing step validation remains in force. Gates without the flag remain read-only validation and print no progress line; ordinary command journaling still applies.
 
 ### Gates
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 0ee52baf2..ed4a94af7 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -6094,3 +6094,29 @@ describe("accepted conditions at Plan Convert", () => {
     ).toHaveLength(1);
   });
 });
+
+it("build shows the progress line of a task group's start", () => {
+  const step7 = stepBody(workflow("build"), /Step 7 —/);
+  const start = commandLines(step7, "steps done").filter((line) =>
+    line.includes("--step=build-group-start"),
+  );
+  expect(start).toHaveLength(1);
+  expect(start[0]).not.toMatch(/>\s*\/dev\/null/);
+  expect(step7).toMatch(/Record the group's start commit[^\n]*show[^\n]*`progressLine`/);
+});
+
+it("manage prompts read each worker's newest progress line", () => {
+  const managePrompts = [
+    ".claude/commands/manage.md",
+    ".cursor/commands/manage.md",
+    ".opencode/commands/manage.md",
+    ".agents/plugins/bkit/skills/manage/SKILL.md",
+    ".agents/skills/manage/SKILL.md",
+  ];
+  for (const rel of managePrompts) {
+    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+    expect(text, `${rel}: missing the progress read`).toContain(
+      "status progress --file={STATUS} | grep -o 'Progress: .*'",
+    );
+  }
+});
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index b948ebdc3..786409867 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -1119,8 +1119,9 @@ export async function runCommand(
     // An invocation-bound call writes its engine-call row into the issuing run's own status
     // log (never another worktree's); a runless call has no run to write to.
     // `status invocation` records itself as the run's `invocation` event, so it adds no second row.
+    // `status progress` leaves the run log it reads unchanged, so it adds none.
     const bound = ctx.invocation;
-    const selfRecorded = cmd.noun === "status" && verb === "invocation";
+    const selfRecorded = cmd.noun === "status" && (verb === "invocation" || verb === "progress");
     if (bound === undefined && !selfRecorded) guarded(() => journal.call(entered));
     else if (bound?.scope === "run" && bound.statusPath !== null) {
       const own = { ...entered, flags: { ...entered.flags, file: bound.statusPath } };
diff --git a/.bkit/core/engine/commands/workflow/progress.integration.test.ts b/.bkit/core/engine/commands/workflow/progress.integration.test.ts
index 54d1c8655..f32b2d446 100644
--- a/.bkit/core/engine/commands/workflow/progress.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/progress.integration.test.ts
@@ -789,3 +789,55 @@ describe("workflow progress command wiring", () => {
     expect(rowsOf(refused).some((row) => row.type === "engine-call")).toBe(true);
   });
 });
+
+describe("status progress reads a run log", () => {
+  it("status progress prints the step's own line from another checkout and writes nothing", async () => {
+    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+    vi.stubEnv("GIT_EXEC_PATH", "");
+    const main = repo();
+    git(main, "branch", "-m", "dev");
+    write(main, ".gitignore", ".worktrees/\n");
+    git(main, "add", "-A");
+    git(main, "commit", "-qm", "fixture");
+    const worktree = path.join(main, ".worktrees", FID);
+    git(main, "worktree", "add", "-q", worktree, "-b", `feat/${FID}`);
+    plan(worktree, [1, 2]);
+    const step = await run(
+      worktree,
+      doneArgs("build", "build-plan-verify", "--group=2", "--attempt=1"),
+    );
+    expect(step.code, step.err).toBe(0);
+    expect(step.json.progressLine).toBe(
+      "Progress: ██████░░░░ 58% · Step 8/16 Plan Verify · Group 2 of 2",
+    );
+    const file = path.join(worktree, STATUS);
+    const state = () => ({
+      log: fs.readFileSync(file, "utf8"),
+      main: git(main, "status", "--porcelain", "--untracked-files=all"),
+      worktree: git(worktree, "status", "--porcelain", "--untracked-files=all"),
+      mainLog: fs.readFileSync(path.join(main, STATUS), "utf8"),
+    });
+    const before = state();
+
+    const read = await run(main, ["status", "progress", `--file=${file}`]);
+
+    expect(read.code, read.err).toBe(0);
+    expect(read.json).toEqual({ progressLine: step.json.progressLine });
+    expect(state()).toEqual(before);
+  });
+
+  it("status progress exits 2 with the reason when the plan is broken", async () => {
+    const cwd = repo();
+    write(cwd, PLAN, "<!-- bkit:group 1 start -->\n<!-- bkit:task 1 start -->\n");
+    fs.appendFileSync(
+      path.join(cwd, STATUS),
+      jsonl([completed(cwd, "build", "build-plan-verify", { attempt: 1, group: 1 })]),
+    );
+
+    const read = await run(cwd, ["status", "progress", `--file=${STATUS}`]);
+
+    expect(read.err).toMatch(/invalid progress plan/);
+    expect(read.code).toBe(2);
+    expect(read.json?.progressLine).toBeUndefined();
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 84b2353b3..3f9c4d475 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -4004,3 +4004,18 @@ describe("bkit status route without strategy labels", () => {
     expect(nonDoneRouted.json.verdict).toBe("PASS");
   });
 });
+
+describe("bkit status progress", () => {
+  it("status progress prints nothing without a finished step", async () => {
+    const startedOnly = log([started("build", "2026-10-01T00:00:00Z")]);
+    const absent = path.join(tmp(), "status.jsonl");
+
+    for (const file of [startedOnly, absent]) {
+      const result = await run(["status", "progress", `--file=${file}`], path.dirname(file));
+
+      expect(result.code, result.err).toBe(0);
+      expect(result.json).toBeUndefined();
+    }
+    expect(fs.existsSync(absent)).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index 766156b00..bb6b7dff5 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -1277,6 +1277,20 @@ export const statusCommand: CommandSpec = {
         return EXIT.OK;
       },
     },
+    progress: {
+      summary:
+        "The progressLine of the newest finished step in the latest run, setup steps only when no other step is done; prints nothing without one, and writes nothing.",
+      use: "by-hand",
+      flags: [{ ...FILE_FLAG, help: "path to status.jsonl; a missing file prints nothing" }],
+      output: { progressLine: "the progress line of that step" },
+      exitCodes: { [EXIT_NO_STATUS]: "status.jsonl unreadable or not valid NDJSON" },
+      run: async (ctx) => {
+        const { latestProgress } = await import("./steps.js");
+        const progressLine = latestProgress(statusFile(ctx));
+        if (progressLine !== null) ctx.emit({ progressLine });
+        return EXIT.OK;
+      },
+    },
     meta: {
       summary: "Append a workflow-meta row (run-level routing state).",
       use: "workflow",
diff --git a/.bkit/core/engine/commands/workflow/step-table.test.ts b/.bkit/core/engine/commands/workflow/step-table.test.ts
index 16ea1cc83..d61f2b53d 100644
--- a/.bkit/core/engine/commands/workflow/step-table.test.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.test.ts
@@ -900,3 +900,28 @@ describe("Decision Pause routing table", () => {
     });
   });
 });
+
+describe("bkit status progress", () => {
+  it("status progress prints the line from before the stop, not the repeated setup steps", async () => {
+    const restarted = { parentSha: "b".repeat(40) };
+    const file = log([
+      ...setUp("build"),
+      done("build", "build-plan-verify", { group: 1, verdict: "PASS" }),
+      done("build", "build-start-workflow", restarted),
+      done("build", "build-worktree-setup", restarted),
+    ]);
+    const out: string[] = [];
+    const err: string[] = [];
+
+    const code = await runCommand(["status", "progress", `--file=${file}`, "--json"], COMMANDS, {
+      classicVerbs: new Set(["status"]),
+      cwd: path.dirname(file),
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+
+    expect(code, err.join("")).toBe(0);
+    expect(JSON.parse(out.join(""))).toEqual({
+      progressLine: "Progress: █████░░░░░ 50% · Step 8/16 Plan Verify · Group 1 of 1",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 67bc7a688..959b847b0 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -20,6 +20,7 @@ import {
   allRunsDoneSteps,
   appendLine,
   ciRoundMatches,
+  lastRun,
   runNumber,
   runOrStepField,
   statusTimestamp,
@@ -64,6 +65,7 @@ import {
 import {
   activeRunRows,
   assignFindingIds,
+  checkoutRoot,
   countedItems,
   findingGoal,
   matchRoundFindings,
@@ -836,8 +838,16 @@ function progressPoint(workflow: string, step: string, soak: boolean): AskPoint
   return undefined;
 }
 
-/** Prepare output before a completion mutates the log; progress is never persisted. */
-function stepProgress(cwd: string, r: StepRow, number?: number): string | undefined {
+/**
+ * The progress line of `r`; progress is never persisted. `before` is the run's rows ahead of
+ * a step already in the log, and stands in for the run's rows when counting attempts.
+ */
+function stepProgress(
+  cwd: string,
+  r: StepRow,
+  number?: number,
+  before?: Step[],
+): string | undefined {
   if (r.status === "FAILED" || !isResumable(r.workflow)) return undefined;
   const entry = WORKFLOW_STEPS[r.workflow].find((s) =>
     number === undefined ? s.step === r.step : s.number === number,
@@ -849,8 +859,11 @@ function stepProgress(cwd: string, r: StepRow, number?: number): string | undefi
   }
   if (fs.existsSync(r.file) && !readTextFile(r.file).ok)
     throw new CommandError(EXIT_NO_STATUS, `${r.file} is unreadable`);
-  const runs = fs.existsSync(r.file) ? readRuns(r.file) : [];
-  const run = runs.filter((item) => item.workflow === r.workflow).at(-1);
+  const logged = fs.existsSync(r.file) ? readRuns(r.file) : [];
+  const latest = lastRun(logged, r.workflow);
+  const runs =
+    before === undefined || latest === undefined ? logged : [{ ...latest, steps: before }];
+  const run = lastRun(runs, r.workflow);
   const abs = path.resolve(cwd, r.file);
   const canonical = /^(.*)\/docs\/plans\/([0-9]{6})\/logs\/([^/]+)\/status\.jsonl$/.exec(
     abs.split(path.sep).join("/"),
@@ -909,6 +922,40 @@ function stepProgress(cwd: string, r: StepRow, number?: number): string | undefi
   }).progressLine;
 }
 
+/**
+ * The progress line of the newest finished step of the latest run in `file`, or null without one.
+ * A setup step's line stands only when no other step is done, because a resume runs setup again.
+ */
+export function latestProgress(file: string): string | null {
+  if (!fs.existsSync(file)) return null;
+  const run = readRuns(file)
+    .filter((item) => isResumable(item.workflow))
+    .at(-1);
+  if (run === undefined || !isResumable(run.workflow)) return null;
+  const table = WORKFLOW_STEPS[run.workflow];
+  const done = run.steps.filter((s) => s.status === "DONE" && table.some((t) => t.step === s.step));
+  const row =
+    done.filter((s) => table.find((t) => t.step === s.step)?.setup !== true).at(-1) ?? done.at(-1);
+  if (row === undefined) return null;
+  // The plan is read from the checkout that holds the log, wherever the caller stands.
+  const line = stepProgress(
+    checkoutRoot(path.dirname(file)),
+    {
+      file,
+      workflow: run.workflow,
+      step: row.step,
+      attempt: row.attempt,
+      group: row.group,
+      artifacts: row.artifacts,
+      extras: { ...row },
+      commit: "none",
+    },
+    undefined,
+    run.steps.slice(0, run.steps.indexOf(row)),
+  );
+  return line ?? null;
+}
+
 export interface StepRow {
   file: string;
   workflow: string;
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 5c9346335..de0a25087 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -685,13 +685,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
    **If** `GROUP` is a `Challenge round R findings` group → set `{CHALLENGE_FLAGS}` = `--tier=normal` plus `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`; **Else** → clear `CHALLENGE_TREND` and leave `{CHALLENGE_FLAGS}` empty.
-2. Record the group's start commit, once per group:
+2. Record the group's start commit once; show the `progressLine`:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
    **If** `parentSha` = null → record the start:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
+   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none || exit 1
    ```
 3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index bfd0eaef7..6fa7e9817 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -778,13 +778,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
    **If** `GROUP` is a `Challenge round R findings` group → set `{CHALLENGE_FLAGS}` = `--tier=normal` plus `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`; **Else** → clear `CHALLENGE_TREND` and leave `{CHALLENGE_FLAGS}` empty.
-2. Record the group's start commit, once per group:
+2. Record the group's start commit once; show the `progressLine`:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
    **If** `parentSha` = null → record the start:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
+   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none || exit 1
    ```
 3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7a90d8f8c..7a17f52fe 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -2,3 +2,5 @@
 {"schema":3,"ts":1798802248796,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":2,"lastConfirmed":1798802248796}
 {"schema":3,"ts":1798802349596,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":3,"lastConfirmed":1798802349596}
 {"schema":3,"ts":1798803178623,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":4,"lastConfirmed":1798803178623}
+{"schema":3,"ts":1798803349553,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":5,"lastConfirmed":1798803349553}
+{"schema":3,"ts":1798805484808,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":6,"lastConfirmed":1798805484808}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 279371cdd..b0da342ac 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11446,7 +11446,7 @@ Installed skills listed: `build-install-skills.md`
 Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
-Record the group's start commit, once per group:
+Record the group's start commit once; show the `progressLine`:
 **If** `parentSha` = null → record the start:
 **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → `WRITE_RESUMED` = `GROUP`, then re-run from step 3; its brief leaves out the tests the log records `WROTE`.
diff --git a/.bkit/version b/.bkit/version
index 2cd284c17..ecc99ead4 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
     ".opencode/opencode.json": "2410e8470f7ee77be151c4b7c38394363a0f18abbf892b6abe8a7adb9bb34458",
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
-    ".claude/commands/bkit-build.md": "2c0c2f87d98149c6b1c536ddf7296cafd7002ec161281debfb7569d4741f16c2",
+    ".claude/commands/bkit-build.md": "050fa966b76984c24091ab8e313132ef94050f46074f0a34f60f1547d924202e",
     ".claude/commands/bkit-debug.md": "5ab4d3c96353af908be8ba412222a7c3e0066d53a091ac347673f06b6860c5d5",
     ".claude/commands/bkit-design.md": "cf5826c9cac7572ce169d1914858aafd29346c98476bc774ee1890c3bd312bc1",
     ".claude/commands/bkit-plan.md": "557bcee04383f5f7b8c48b7a19fcd691c3fbb5a4910a47a42f862e2133a83b4f",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
-    ".cursor/commands/bkit-build.md": "48184d64a0a156d6ef31256d93d83b2dec7e31348127858867ca60e9a2da4d73",
+    ".cursor/commands/bkit-build.md": "d31f3510efc6732caca98e24ae706a7989eba4d101a62829c31400cf0de7dcb6",
     ".cursor/commands/bkit-debug.md": "2b5dfcc32b49b7308a28943dd2f4099ea5d657ae0b4f574f9ee1f6946c0a2ea2",
     ".cursor/commands/bkit-design.md": "d0031d571917f77cd0b697b99afa8f586d3a1ac4bebd61936f8f2ae607832ff0",
     ".cursor/commands/bkit-plan.md": "668c9b229f986865bdd12bf0dc80349763737c2d14dd538d16643ff5bef9fdf3",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
     ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
-    ".opencode/commands/bkit-build.md": "0bc743986552e5316f408aac196c493faae8db93d719b5d49bec70d06adbe087",
+    ".opencode/commands/bkit-build.md": "02082ca47c8b354116775d72d9b321f549af6288efcfa10e1389705719f7b559",
     ".opencode/commands/bkit-debug.md": "25ac62d35d19d096af9cdddf113886f33e64003fc0fe7bd625748fe92f0d0567",
     ".opencode/commands/bkit-design.md": "d1606475cb51917b5b3b0b834c48cbf3891018d1268e44a6bd515d5c142e1acd",
     ".opencode/commands/bkit-plan.md": "34d71f10c9f4e65e61ee53c344fe6ebcedf87eaba9db7cfa1af823a49c6d176c",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "33d5626d54cbce6f0597f2ed44049876960fe90fce48a8369714bbc7d8a78573",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "1358902a80f4292fae7006ad6e1e93d0bac78bba0a640b73ebbc17403a9bcd66",
+    ".bkit/workflows.md": "618f87db8d733a86dd9d2078056da25b09ca0b8cb49fac1aefd33b0474251e5e",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "76a634bc92f4f2370df8b0ddbc08d39c2fbc5b41450c306e5b0428023aa47c9a",
+    ".bkit/cli.md": "10679f18632b5cb6d982e1985ccfae6143898c897a5a74385cc5a73d13839e60",
     ".claude/agents/bkit-build-plan-tests.md": "86a909cf3f26cd8284fb8b66ea43f4321dbba31bcea387ec5ede007abec335c0",
     ".cursor/agents/bkit-build-plan-tests.md": "2a4fe0424acd0532e4162d2ec5be96d598ed0f88b5772c7f65c250be37ad0d08",
     ".opencode/agents/bkit-build-plan-tests.md": "23f35bf12b346df47eb91627a329f31c47b067f8553d608d6adf0cb5a640e50c",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 68b7fbbae..354c8ea85 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -762,6 +762,10 @@ The percentage uses nearest-integer rounding, and the ten-cell bar uses nearest-
 
 `steps finish`, `steps done`, recorded `context finalise`, recorded `runs dispatch` and a close that records its step expose eligible completion lines. Invalid input, a refused completion write or commit, decision and owner-pause rows, and unnumbered bookkeeping expose none. Progress is derived output and is never stored in status rows. A resume selects the same run and saved counter context.
 
+A task group's start is a completion too: `/bkit-build` Step 7 records `build-group-start` and shows its line, whose percentage counts Step 7 as done.
+
+`bkit status progress --file={STATUS}` prints the line of the newest finished step of the latest run in that log. A setup step, which a resume runs again, counts only when no other step is done. The command works the line out from that step's row and the rows before it, the current plan's groups and the saved retry allowance. It writes nothing, and prints nothing when no step is done.
+
 `steps gate --progress-number` explicitly renders a gate-only completion after validation, without appending a completion row. The five Step 1 gates use their feature, month and held lock; ship's Base Check and Re-validate gates use their status file and numbers 3 and 9. Their existing step validation remains in force. Gates without the flag remain read-only validation and print no progress line; ordinary command journaling still applies.
 
 ### Gates
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 8a961d996..7c2f0ce82 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -734,13 +734,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
    **If** `GROUP` is a `Challenge round R findings` group → set `{CHALLENGE_FLAGS}` = `--tier=normal` plus `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`; **Else** → clear `CHALLENGE_TREND` and leave `{CHALLENGE_FLAGS}` empty.
-2. Record the group's start commit, once per group:
+2. Record the group's start commit once; show the `progressLine`:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
    **If** `parentSha` = null → record the start:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
+   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none || exit 1
    ```
 3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index af352570d..393156681 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -659,7 +659,7 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 ## Reports and finish
 
 1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
-2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
+2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines (read just before each update, as in **Output format** item 3), open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
 3. At wave end:
    - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
    - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
@@ -680,7 +680,13 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 
 1. **Open for you:** One line per open question or owner action: `Q7 — {title} → {comment link}`, plus what it holds up.
 2. **Landed:** Each issue and commit, marked `unpushed` until `origin/dev` contains it.
-3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines (`no progress line` if missing, never rebuilt). The note names any raised effort:
+3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines. Just before the report, read each line from the main checkout, where `{STATUS}` is `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` in that worker's own worktree:
+
+   ```bash
+   bkit status progress --file={STATUS} | grep -o 'Progress: .*'
+   ```
+
+   Copy the printed line word for word and never rebuild it. **If** the command prints nothing → the worker's last reported line, or `no progress line`. The note names any raised effort:
 
    ```markdown
    - `{worker}` ({issue link and title}, `/bkit-{workflow}`)
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 2679f9672..942d2d23b 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -733,13 +733,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
    **If** `GROUP` is a `Challenge round R findings` group → set `{CHALLENGE_FLAGS}` = `--tier=normal` plus `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`; **Else** → clear `CHALLENGE_TREND` and leave `{CHALLENGE_FLAGS}` empty.
-2. Record the group's start commit, once per group:
+2. Record the group's start commit once; show the `progressLine`:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
    **If** `parentSha` = null → record the start:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
+   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none || exit 1
    ```
 3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index 34e07b970..128b80eb0 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -637,7 +637,7 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 ## Reports and finish
 
 1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
-2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
+2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines (read just before each update, as in **Output format** item 3), open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
 3. At wave end:
    - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
    - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
@@ -658,7 +658,13 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 
 1. **Open for you:** One line per open question or owner action: `Q7 — {title} → {comment link}`, plus what it holds up.
 2. **Landed:** Each issue and commit, marked `unpushed` until `origin/dev` contains it.
-3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines (`no progress line` if missing, never rebuilt). The note names any raised effort:
+3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines. Just before the report, read each line from the main checkout, where `{STATUS}` is `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` in that worker's own worktree:
+
+   ```bash
+   bkit status progress --file={STATUS} | grep -o 'Progress: .*'
+   ```
+
+   Copy the printed line word for word and never rebuild it. **If** the command prints nothing → the worker's last reported line, or `no progress line`. The note names any raised effort:
 
    ```markdown
    - `{worker}` ({issue link and title}, `/bkit-{workflow}`)
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index be79600f9..f14cf6c9a 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -737,13 +737,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
    **If** `GROUP` is a `Challenge round R findings` group → set `{CHALLENGE_FLAGS}` = `--tier=normal` plus `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`; **Else** → clear `CHALLENGE_TREND` and leave `{CHALLENGE_FLAGS}` empty.
-2. Record the group's start commit, once per group:
+2. Record the group's start commit once; show the `progressLine`:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
    **If** `parentSha` = null → record the start:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
+   "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none || exit 1
    ```
 3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index a04135005..f582e7a50 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -633,7 +633,7 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 ## Reports and finish
 
 1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
-2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
+2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines (read just before each update, as in **Output format** item 3), open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
 3. At wave end:
    - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
    - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
@@ -654,7 +654,13 @@ Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host to
 
 1. **Open for you:** One line per open question or owner action: `Q7 — {title} → {comment link}`, plus what it holds up.
 2. **Landed:** Each issue and commit, marked `unpushed` until `origin/dev` contains it.
-3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines (`no progress line` if missing, never rebuilt). The note names any raised effort:
+3. **Workers:** One entry per worker with its verbatim `Progress:` line between blank lines. Just before the report, read each line from the main checkout, where `{STATUS}` is `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` in that worker's own worktree:
+
+   ```bash
+   bkit status progress --file={STATUS} | grep -o 'Progress: .*'
+   ```
+
+   Copy the printed line word for word and never rebuild it. **If** the command prints nothing → the worker's last reported line, or `no progress line`. The note names any raised effort:
 
    ```markdown
    - `{worker}` ({issue link and title}, `/bkit-{workflow}`)
diff --git a/CHANGELOG.md b/CHANGELOG.md
index f688e405c..79f835cba 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -10,6 +10,10 @@ Any release can hold a breaking change, marked `BREAKING` in its entry. What the
 
 ## [Unreleased]
 
+### Added
+
+- **`bkit status progress --file={STATUS}` prints a run's newest progress line.** It reads the run log and writes nothing, so the manager can read each worker's line just before it reports. A build also shows the line when a task group starts.
+
 ### Fixed
 
 - **The next run gets the failed run's handover.** When the newest finished run of a feature failed, `bkit workflows input` adds that run's handover to the input file, so `/bkit-debug` starts with what was already tried. A rerun's input file holds it too. An out-of-date handover is left out.
diff --git a/DETAILS.md b/DETAILS.md
index fe3cf2e1a..07e949244 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3188 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3189 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -363,7 +363,7 @@ flowchart LR
     nscripts_gate["gate<br/>100 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|715| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|717| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|616| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|260| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index d4bcbfea2..58cfd3e1a 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -887,8 +887,9 @@ export async function runCommand(argv, commands, options) {
         // An invocation-bound call writes its engine-call row into the issuing run's own status
         // log (never another worktree's); a runless call has no run to write to.
         // `status invocation` records itself as the run's `invocation` event, so it adds no second row.
+        // `status progress` leaves the run log it reads unchanged, so it adds none.
         const bound = ctx.invocation;
-        const selfRecorded = cmd.noun === "status" && verb === "invocation";
+        const selfRecorded = cmd.noun === "status" && (verb === "invocation" || verb === "progress");
         if (bound === undefined && !selfRecorded)
             guarded(() => journal.call(entered));
         else if (bound?.scope === "run" && bound.statusPath !== null) {
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 86636702b..3b3bafdf4 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -996,6 +996,20 @@ export const statusCommand = {
                 return EXIT.OK;
             },
         },
+        progress: {
+            summary: "The progressLine of the newest finished step in the latest run, setup steps only when no other step is done; prints nothing without one, and writes nothing.",
+            use: "by-hand",
+            flags: [{ ...FILE_FLAG, help: "path to status.jsonl; a missing file prints nothing" }],
+            output: { progressLine: "the progress line of that step" },
+            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl unreadable or not valid NDJSON" },
+            run: async (ctx) => {
+                const { latestProgress } = await import("./steps.js");
+                const progressLine = latestProgress(statusFile(ctx));
+                if (progressLine !== null)
+                    ctx.emit({ progressLine });
+                return EXIT.OK;
+            },
+        },
         meta: {
             summary: "Append a workflow-meta row (run-level routing state).",
             use: "workflow",
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index be678f854..a966de215 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -12,7 +12,7 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { actionKey, activeDoneSteps, allRunsDoneSteps, appendLine, ciRoundMatches, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
+import { actionKey, activeDoneSteps, allRunsDoneSteps, appendLine, ciRoundMatches, lastRun, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
 import { clampLogPath, readRecords } from "../../ledgers/clamp-log.js";
 import { appendFrictionRow, frictionRow, journalEnabled } from "../../ledgers/journal.js";
 import { resolveRepoSlug } from "../../ledgers/telemetry.js";
@@ -27,7 +27,7 @@ import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { hostChat, planFiles, runStatusRows } from "./run-facts.js";
 import { finalizeCompactionAdvice, prepareCompactionAdvice, } from "./compaction-advice.js";
 import { decisionHeader, openTakeoverGroups, readRunPlan, skipProblem, sourceChangedSinceVerify, } from "./open-decision.js";
-import { activeRunRows, assignFindingIds, countedItems, findingGoal, matchRoundFindings, mergeFindings, mergeSectionFindings, orderReportPaths, parseFindings, parseSectionFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
+import { activeRunRows, assignFindingIds, checkoutRoot, countedItems, findingGoal, matchRoundFindings, mergeFindings, mergeSectionFindings, orderReportPaths, parseFindings, parseSectionFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { scrubSecrets } from "./scrub-secrets.js";
 import { buildComment } from "./issues.js";
@@ -645,8 +645,11 @@ function progressPoint(workflow, step, soak) {
         return "ship.merge";
     return undefined;
 }
-/** Prepare output before a completion mutates the log; progress is never persisted. */
-function stepProgress(cwd, r, number) {
+/**
+ * The progress line of `r`; progress is never persisted. `before` is the run's rows ahead of
+ * a step already in the log, and stands in for the run's rows when counting attempts.
+ */
+function stepProgress(cwd, r, number, before) {
     if (r.status === "FAILED" || !isResumable(r.workflow))
         return undefined;
     const entry = WORKFLOW_STEPS[r.workflow].find((s) => number === undefined ? s.step === r.step : s.number === number);
@@ -657,8 +660,10 @@ function stepProgress(cwd, r, number) {
     }
     if (fs.existsSync(r.file) && !readTextFile(r.file).ok)
         throw new CommandError(EXIT_NO_STATUS, `${r.file} is unreadable`);
-    const runs = fs.existsSync(r.file) ? readRuns(r.file) : [];
-    const run = runs.filter((item) => item.workflow === r.workflow).at(-1);
+    const logged = fs.existsSync(r.file) ? readRuns(r.file) : [];
+    const latest = lastRun(logged, r.workflow);
+    const runs = before === undefined || latest === undefined ? logged : [{ ...latest, steps: before }];
+    const run = lastRun(runs, r.workflow);
     const abs = path.resolve(cwd, r.file);
     const canonical = /^(.*)\/docs\/plans\/([0-9]{6})\/logs\/([^/]+)\/status\.jsonl$/.exec(abs.split(path.sep).join("/"));
     let groups = [];
@@ -708,6 +713,36 @@ function stepProgress(cwd, r, number) {
         max: point === undefined ? undefined : savedPointLimit(r.file, r.workflow, point, r.group, false),
     }).progressLine;
 }
+/**
+ * The progress line of the newest finished step of the latest run in `file`, or null without one.
+ * A setup step's line stands only when no other step is done, because a resume runs setup again.
+ */
+export function latestProgress(file) {
+    if (!fs.existsSync(file))
+        return null;
+    const run = readRuns(file)
+        .filter((item) => isResumable(item.workflow))
+        .at(-1);
+    if (run === undefined || !isResumable(run.workflow))
+        return null;
+    const table = WORKFLOW_STEPS[run.workflow];
+    const done = run.steps.filter((s) => s.status === "DONE" && table.some((t) => t.step === s.step));
+    const row = done.filter((s) => table.find((t) => t.step === s.step)?.setup !== true).at(-1) ?? done.at(-1);
+    if (row === undefined)
+        return null;
+    // The plan is read from the checkout that holds the log, wherever the caller stands.
+    const line = stepProgress(checkoutRoot(path.dirname(file)), {
+        file,
+        workflow: run.workflow,
+        step: row.step,
+        attempt: row.attempt,
+        group: row.group,
+        artifacts: row.artifacts,
+        extras: { ...row },
+        commit: "none",
+    }, undefined, run.steps.slice(0, run.steps.indexOf(row)));
+    return line ?? null;
+}
 /** Exit code: a debug run on a shared branch has no shared-checkout record, so nothing was written or committed. */
 export const EXIT_NO_RECORD = 14;
 /**
diff --git a/docs/capabilities.md b/docs/capabilities.md
index abdc460f0..a0cfe0d6e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3188 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3189 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -140,7 +140,7 @@ flowchart LR
     nscripts_gate["gate<br/>100 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|715| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|717| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|616| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|260| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
@@ -322,7 +322,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>45 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>120 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>121 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>44 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>39 symbols · 1 files"]
@@ -397,10 +397,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|42| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_counters -->|41| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|37| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|37| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_context -->|36| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_branches -->|33| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_decisions -->|33| n_bkit_core_engine_commands_lib
@@ -409,9 +409,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_steps -->|30| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_plans -->|29| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_open_decision -->|27| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_summary -->|27| n_bkit_core_engine_commands_workflow_open_decision
@@ -439,6 +439,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_counters -->|20| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_steps -->|20| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_shared_chats -->|20| n_bkit_core_engine_shared_json
@@ -450,7 +451,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_open_decision -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
@@ -595,6 +595,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_tasks -->|8| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_test_proof -->|8| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
@@ -639,7 +640,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_package_roots
-  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
@@ -1058,7 +1058,7 @@ flowchart LR
   linkStyle 225 stroke:#59636eb3,stroke-width:3px
   linkStyle 226 stroke:#59636eb3,stroke-width:3px
   linkStyle 227 stroke:#59636eb3,stroke-width:3px
-  linkStyle 228 stroke:#59636e80,stroke-width:2px
+  linkStyle 228 stroke:#59636eb3,stroke-width:3px
   linkStyle 229 stroke:#59636e80,stroke-width:2px
   linkStyle 230 stroke:#59636e80,stroke-width:2px
   linkStyle 231 stroke:#59636e80,stroke-width:2px
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index dcaeeb51d..2fe14e27d 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -676,3 +676,5 @@
 {"schema":3,"ts":1798790251979,"firstTs":1795074817793,"updates":4,"kind":"failure","key":"machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/audits/templates/machine-lock.integration.test.ts","vitest.timeout-budget.ts","1012","1052-helper-timers-build","59c3e1e52444d0b92d294814fff7f3ce0772b1b8","tracker-test-comment-budget-flaky-under-machine-load","#1328 — Diagnose the unsettled test and tooling failures, keeping their output","https://github.com/cbartens/bkit/issues/1328"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"Flaky: the machine-lock tests for the lock-order refusal fail their 2000 ms limit on a busy machine","description":"Seen again in the pre-push run of `dev` on 2027-01-01 at a load of 40 to 77 on 10 cores: 'a child of a stack-lock holder asking for the tests lock is refused, naming the lock order' failed after 2636 ms against a limit of 2000 ms. The run was cut off before it printed the error text. With the unchanged CI limits at a load near 50, all four lock-order tests failed on time alone (4214 to 5997 ms), and the explicit 2 s wait took 7656 ms against its limit of 4000 ms.","rootCause":"The tests put a fixed wall-clock limit on a spawned shell script, and a busy machine alone makes bash, perl and git start slowly enough to pass it.","remediation":"The four refusal limits and the limit on the freed slot are now localLimit(2000), and the limit on the explicit 2 s wait is localLimit(4000): 12 s and 24 s off CI, unchanged under CI. The freed-slot test waits up to 60 s for the lock, so a slot freed 20 s late fails on the limit (20184 ms, seen with a changed copy of the script)."}
 {"schema":3,"ts":1798790251982,"firstTs":1798790251982,"updates":1,"kind":"failure","key":".bkit/core/engine/commands/install/upgrade.integration.test.ts branded script migration is idempotent and dry-run writes nothing","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/commands/install/upgrade.integration.test.ts",".bkit/core/.bkit/providers.md","625f1ea62"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The upgrade integration test for the branded script migration failed once in a pre-push run, probably because a payload file changed while it ran","description":"Failed after 15646 ms in the pre-push run of `dev` on 2027-01-01, at a load of 40 to 77 on 10 cores. The run was cut off before it printed the error text, so the failing assertion is unknown. The test passes alone.","rootCause":"Likely, not proven and not reproduced: the test runs install, upgrade and check from the live `.bkit/core/` of the checkout, and another chat saved `.bkit/core/.bkit/providers.md` at 17:16:24, about when the test ran. A payload file that changes between the upgrade and the check makes the check report a pending write, where the test expects none. The machine load is not ruled out.","remediation":"Keep the error text when it next fails. If the cause is confirmed, let the install and upgrade tests run from a copy of the payload taken when the test file starts, so an edit in the checkout cannot reach them."}
 {"schema":3,"ts":1798795353701,"firstTs":1798584159624,"updates":2,"kind":"failure","key":"decisions-route-rerun-in-cloud-records-manager-answer-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1318",".bkit/core/engine/commands/workflow/decisions.ts","https://github.com/cbartens/bkit/issues/1293","https://github.com/cbartens/bkit/issues/1425","https://github.com/cbartens/bkit/issues/1391"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"`bkit decisions route --rerun` always writes \"the owner resumed the run\", also when the manager directed the re-run; in a cloud clone without an `active` file the record names the owner too.","description":"`answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts` writes `by: manager` when `managedRunFor` finds the run's `active` file, and a test covers that. The answer text says \"the owner resumed the run\" in every case. In the cloud build of #1318 the clone held no `active` file, so the `decision-answer` row of `build-decision-1-2.md` holds `by: owner`, although the manager directed the re-run. #1391 makes the file a standing rule for cloud builds.","remediation":"Let the answer text name whoever the record names (#1425). Done when: a re-run directed by the manager in a clone that holds the `active` file writes `by: manager`, and its text does not name the owner."}
+{"schema":3,"ts":1798805207729,"firstTs":1798805207729,"updates":1,"kind":"failure","key":"tracker-jira-redaction-test-imports-pruned-spike-file","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/tracker.integration.test.ts","docs/plans/202611/logs/826-append-routine-workflow/spike/tracker-contract.ts","af5c56c24"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"`redacts malformed Jira authorization from live probe diagnostics` imports a spike file that the run-file prune on this branch deleted.","description":"The test in `tracker.integration.test.ts` runs `docs/plans/202611/logs/826-append-routine-workflow/spike/tracker-contract.ts`. Commit `af5c56c24` deletes that folder, so the test fails with `ERR_MODULE_NOT_FOUND`. `origin/dev` at `2157fc749` still holds the file.","remediation":"Restore the spike file, or move it next to the test and point the test at it, before the prune lands on `dev`."}
+{"schema":3,"ts":1798805207731,"firstTs":1798805207731,"updates":1,"kind":"failure","key":"launch-env-cat-file-cause-test-reports-epipe-under-load","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/launch.integration.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"`loadBkitEnv ignores .bkit/.env and says why when git cannot look up its content in the repo` failed once with `spawnSync git EPIPE` and passed on a rerun of its file.","description":"The test expects `Cause: git cat-file exit status 128`. In one run of the affected set the message was `Cause: spawnSync git EPIPE`; the file alone then passed.","remediation":"Accept either cause, or make the git stand-in read its input before it exits."}
diff --git a/docs/observability.md b/docs/observability.md
index 6f0954231..46a5bd215 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -175,7 +175,7 @@ Compliance grader stderr. Canonical grep patterns:
 - `[bkit-telemetry] host records not read: the state dir is not private to this user` — `bkit workflows start` or the close found the session-start hooks' state dir failing the hooks' own check (a symbolic link, another user's, or writable by others); no hook record names the host, so the parent-process walk decides it.
 - `[bkit-telemetry] host record {name} not read: {message}` — the hooks' reader refused one record file in that dir (a file swapped mid-read, no permission); that record is skipped and the others are still read.
 - `[bkit-telemetry] journal looks dead at close: no engine-call rows for this run; the completeness verdict cannot be trusted` — `bkit workflows close` found no `engine-call` row for the run; one line per close on stderr, stdout and the exit code unchanged.
-- `[bkit-telemetry] journal write failed: {message}` — the engine-call / friction journal at command dispatch could not write a row; logged once per command run, the command's exit code is unchanged. An invocation-bound call (`--invocation`) writes its `engine-call` row to the issuing run's own `status.jsonl`, never another worktree's, so `bkit completeness check` counts it; `bkit status invocation` records itself as the run's `invocation` event instead, and a runless audit or utility invocation writes no row.
+- `[bkit-telemetry] journal write failed: {message}` — the engine-call / friction journal at command dispatch could not write a row; logged once per command run, the command's exit code is unchanged. An invocation-bound call (`--invocation`) writes its `engine-call` row to the issuing run's own `status.jsonl`, never another worktree's, so `bkit completeness check` counts it; `bkit status invocation` records itself as the run's `invocation` event instead, and a runless audit or utility invocation writes no row. `bkit status progress` writes no `engine-call` row, so the run log it reads stays unchanged.
 
 The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. A command with neither `--file` nor `--fid` takes its run from the `feat/{FID}` branch. On any other branch it takes the run under a live workflow lock (unless another worktree has its `feat/{FID}` branch checked out), then the run the checkout changed, then the only `IN_PROGRESS` run in the checkout; several matches journal nothing. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.
 
diff --git a/docs/testing.md b/docs/testing.md
index 124132ba0..87787714d 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -914,11 +914,11 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 <!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
-| `.bkit/core/engine/commands/workflow/step-table.test.ts` | Unit | Exact progress strings across all five workflow tables, build groups and sparse markers, changing group totals, loop backtracking, retry suffixes, ten-cell width and final-only 100%; `status resume` after a `route=continue` decision row (Build Challenge after a holistic round, Plan Execute after a group verify); a holistic verify row of any verdict with no gate row after it, and a `build-holistic-gate` row, resuming at Plan Verify Holistic, a done holistic fix row resuming at Plan Execute (no group), with `retry` to the holistic fix round and `continue` to Build Challenge; a `design-summary` FAIL row resuming at Summary, and a PASS or CONCERNS one at Suggest Plans. `DECISION_ROUTES` and `resolveDecisionTarget` send `holistic`, `holistic continue` and `holistic resume` to Plan Execute while a takeover task is unticked. |
+| `.bkit/core/engine/commands/workflow/step-table.test.ts` | Unit | Exact progress strings across all five workflow tables, build groups and sparse markers, changing group totals, loop backtracking, retry suffixes, ten-cell width and final-only 100%; `status resume` after a `route=continue` decision row (Build Challenge after a holistic round, Plan Execute after a group verify); a holistic verify row of any verdict with no gate row after it, and a `build-holistic-gate` row, resuming at Plan Verify Holistic, a done holistic fix row resuming at Plan Execute (no group), with `retry` to the holistic fix round and `continue` to Build Challenge; a `design-summary` FAIL row resuming at Summary, and a PASS or CONCERNS one at Suggest Plans. `DECISION_ROUTES` and `resolveDecisionTarget` send `holistic`, `holistic continue` and `holistic resume` to Plan Execute while a takeover task is unticked. `status progress` prints the line from before a stop, not the repeated setup steps. |
 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | Unit | Shared finding parser for build challenge task blocks and plan/design `CRITICAL`/`OPTIONAL` section items, first-line and own-line `Confidence`/`Evidence`/`Location`/`Prior`, stronger-confidence deterministic merge, severity-pair matching, stable id assignment, active-run status derivation, `finding-check` binding, `build-tests-red` join, stale-evidence caller widening, check budget and floored `reviewVerdict`. |
 | `.bkit/core/engine/commands/workflow/review.test.ts` | Unit | `bkit review open` and `bkit review check` flag validation, secret scrubbing, replay/conflict/budget refusal, build-challenge round-2 scope artifact generation, plan/design snapshot open-list and rejected/unsettled rendering without code diffs, and unresolved-base fallback. |
 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | Integration | End-to-end `bkit review open`, `bkit review check` and `bkit steps finish` CLI invocations for build challenge, plan review and design review against real temporary git checkouts, status logs and plan/design files. |
-| `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | Integration | Fresh plan reads, saved-run isolation and frozen allowances, cross-run soak attempts/grants, specialized completion producers, numeric gates preserving validation and command journaling, invalid inputs and refused commits without false completion. |
+| `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | Integration | Fresh plan reads, saved-run isolation and frozen allowances, cross-run soak attempts/grants, specialized completion producers, numeric gates preserving validation and command journaling, invalid inputs and refused commits without false completion; `status progress` from another checkout prints the step's own line and writes nothing, and exits 2 on a broken plan. |
 | `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable; an Antigravity skill over the loader limit opens with a read-in-full line, and a shorter one does not. Skill mappings, column-zero `SKILL — read:` examples, open-task read scopes, multi-agent `**Subagent:**` lines and exit-11 re-ask lines (normal and `-raised` twins) survive all five hosts. |
 | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | Unit | Verifies base model pins and `### Raised subagent pins` in `.bkit/core/.bkit/prompts.md`, strict raised-pin parsing (zero hidden defaults), same-model effort step-up parity, and raised twin rendering across all five hosts (paired with `render/models.test.ts`, `install/modules/claude.test.ts`, `install/modules/index.integration.test.ts` and `commands/install/check.integration.test.ts`). |
 | `.bkit/core/engine/commands/workflow/loops.test.ts` | Unit | `bkit loops next` fix-round counting (`used > limit.max`) across `verify`, `holistic` and `tests`, `pauseAttempt` alignment, and `build.tests` `ask`-gated `stuck`/`worse` routing (`fix` when `ask: false`, `pause` when `ask: true`), paired with `counters.test.ts`, `steps.test.ts`, `decisions.test.ts` and `audits/workflows/workflow-shape.test.ts` for fix-loop tier raising and trend recording across `/bkit-build` and `/bkit-debug`. |
@@ -987,7 +987,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/workflow/context.test.ts` | Unit | Untrusted-content fence: identical at every workflow write site, no second fence from shipped fetch blocks, `Context:` names untrusted `Read:` paths. |
 | `.bkit/core/engine/commands/conventions.test.ts` | Unit | `bkit <noun> <verb>` conventions over `commands/registry.ts`: kebab nouns / verbs / flags, camelCase output keys, own exit codes in 3-79, every exit code a source can return (its `EXIT_*` constants and exit-code maps) listed in some verb's `--help` table, every exported command present in `COMMANDS`, every source in `commands/{workflow,ci,setup}/` tested and writing only via `ctx.log` / `ctx.emit`, every `shared/*.ts` tested; checker negative controls (including a help check that fails). |
 | `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month; an unflagged call resolves by the `feat/{FID}` branch, then a live workflow lock, skipping a run whose branch another worktree holds, then the checkout's changed logs); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
-| `commands/workflow/status.test.ts` | Unit | `bkit status path / route / meta / resume` (debug's resume prints Step 3's test round as `counters derive` and `status route` read it, exit 4 past Step 3 with none): location per workflow kind, active-run verdict / failures, the step's last `parentSha` and `source` per group, `repeatTests` from repeated failing tests on the fix step's test step (omitting removed strategy fields, legacy `strategy` rows readable), run-level mode over step mode, `--require` failures, `route --expect=field=value` (exit 4 when it differs or is missing), meta append + validation; the fold skips a row it does not model, a line that is not JSON exits 3; `route --workflow=build` publish: the `publish=true\|false` token over `publish.local`, `local` read on LOCAL, `false` coerced to `true` on any other runtime, an unknown token value falling through to config, and `publishSource` (`token` / `local` / `remote` / `coerced`); `route --step` prints no `cleanBase` field; The engine-only row types `decision-counts` and `decision-answer` are refused by `status row`; `status resume` `gateRerun` true (with `rerunFrom` the `From` header, `holistic` included) only for the active run's `OPEN` `Gate: FAIL` pause whose loop question is its only undecided question (the pause may be laid out in two files), false when another question is undecided, the pause is closed or no run is active; a verify, holistic, tests or fix-step pause written before `decisions counts` ran resumes exactly as a run with no file does (Step 8, 10 or 12, or Step 8 after `build-plan-gaps-remediate` and Step 7 after `build-plan-gaps-remediate-holistic`), with `counters derive --step=build-decision --position=next` still on the same decision number. `status resume` routes a red-holistic gate rerun and a recorded `continue` / `holistic` decision to Step 7 while a takeover task is unticked, restarts full verification when its commit is missing (`verificationRecovery`), and ignores a saved `Source changed: false`. |
+| `commands/workflow/status.test.ts` | Unit | `bkit status path / route / meta / resume` (debug's resume prints Step 3's test round as `counters derive` and `status route` read it, exit 4 past Step 3 with none): location per workflow kind, active-run verdict / failures, the step's last `parentSha` and `source` per group, `repeatTests` from repeated failing tests on the fix step's test step (omitting removed strategy fields, legacy `strategy` rows readable), run-level mode over step mode, `--require` failures, `route --expect=field=value` (exit 4 when it differs or is missing), meta append + validation; the fold skips a row it does not model, a line that is not JSON exits 3; `route --workflow=build` publish: the `publish=true\|false` token over `publish.local`, `local` read on LOCAL, `false` coerced to `true` on any other runtime, an unknown token value falling through to config, and `publishSource` (`token` / `local` / `remote` / `coerced`); `route --step` prints no `cleanBase` field; The engine-only row types `decision-counts` and `decision-answer` are refused by `status row`; `status resume` `gateRerun` true (with `rerunFrom` the `From` header, `holistic` included) only for the active run's `OPEN` `Gate: FAIL` pause whose loop question is its only undecided question (the pause may be laid out in two files), false when another question is undecided, the pause is closed or no run is active; a verify, holistic, tests or fix-step pause written before `decisions counts` ran resumes exactly as a run with no file does (Step 8, 10 or 12, or Step 8 after `build-plan-gaps-remediate` and Step 7 after `build-plan-gaps-remediate-holistic`), with `counters derive --step=build-decision --position=next` still on the same decision number. `status resume` routes a red-holistic gate rerun and a recorded `continue` / `holistic` decision to Step 7 while a takeover task is unticked, restarts full verification when its commit is missing (`verificationRecovery`), and ignores a saved `Source changed: false`. `status progress` prints nothing, and creates no file, without a finished step. |
 | `commands/workflow/counters.test.ts` | Unit | `bkit counters derive / run / route / max`: the three positions, `current` refusing 0, active-run scoping, group isolation (empty `--group` rejected), `--all-runs`, de-dupe, metacharacter step names, run numbering incl. resume + interleave (a resumed build after an interleaved debug run keeps its run and budget), fail-closed value / max (max 0: value 0 continues, value 1 routes to `exceeded`), `--point` (limit and `ask`, `max --point`), `route --of=<step>:<pos>` deriving the value (group scoped, `current` with no own row → exit 4), `route --of=<step>,<step>:count` summing several steps (off `:count`, repeated or empty entry → exit 2), `--of` plus `--rows` summed; holistic fix rounds counted within the run with no reset after a clean check (`build.holistic`, falling back to the current `package.json` setting when the run's frozen limits lack it); `--since-clean` refused on `route` and `grant` as an unknown flag (exit 2); `routeShipMergeAttempt` counts the `ship.merge` arrivals as `route` does (frozen limit, grants, pending attempts, headless `ask`). |
 | `commands/workflow/steps.test.ts` | Unit (boundary: real temp git repo + failing pre-commit hook) | `bkit steps done / verdict / gate`: `parentSha` captured before the commit, `--attempt=next`, `--attempt=0` written, `--commit=none`, extra fields, artifact / verdict / failures validation (`--strategy` rejected), a complexity `verdict` from the agent's own set, a PR URL in `artifacts`, `timeout_s` kept, commit failure exit (8: row rolled back and the index restored byte-for-byte — a pre-staged status.jsonl, a partly staged file, a caller-staged path a bracketed new path glob-matches, a status.jsonl the hook removed; 82: another writer's row appended during the commit stays), header parse + PENDING / missing / invalid exits, allowed values from the prompt's `Verdict:` line, gate pass + each failing check, gate failing a row missing its `attempt` / `scope` (a `build-holistic-gate` row without `scope` refused; fix and diagnose rows need no `strategy`), `ROW_FIELDS` held to every workflow `steps done` / `steps finish` call. `bkit steps finish`: header read, each declared count rule checked against the report body (a wrong count or missing verdict is refused and handed back to its writer), attempt derived and `<attempt>` filled, row + commit + comment; PENDING (5) / missing declared field (6) re-ask with nothing written; a row missing a gate field refused before writing; worst verdict + summed failures across agents, a `true \| false` field true when any agent sets it; `--count-field`; `<done>` + fallback; `--docs-only` (9). `bkit steps stub` (`--strip-header`, missing source 4). Gate `--placeholder` without a status file, `--fid` shape, `--attempt-of`, `--ref` reading the file as committed on a ref (3 when the ref lacks it). `steps finish` locks a recorded red test only while a `TEST FIRST` line in the run's plan (beside its status file, `runPlanPath`) still names it; a name the plan dropped locks nothing. `steps finish --step=build-decision --field=route=continue` refuses (exit 1, no row) a decision file `decisions skip` would refuse. A build code step's `steps finish` runs the repo's `bkit:generate` before the commit: declared (a stale-output hook lets the commit through), undeclared and empty (nothing runs, the hook still exits 8), not a code step, failing, killed, past its time limit or leaving `package.json` malformed or deleted (finish exits 1 with `generate: failed` and a friction row, and writes no step row or commit, whatever the verdict), a generated `bkit.workflows` key (exit 13 outside bkit's own repo; in it an added key rides the commit and the row, an edited or removed one and the step's own edit exit 13; a working key the agent's own `bkit:generate` run or a refused finish left rides when `bkit:generate` reproduces it from HEAD's values, else exit 13 with `package.json` as the step wrote it, also after a failed generate; outside it `package.json` is never rewritten), a failed generate's friction row is its own row, not folded into the step's exit-11 row, an unrelated hook refusal (still 8), `--commit=none` (nothing runs). `steps finish --step=build-decision` refuses `route=continue` when a code file was committed after the verify step's commit despite `Source changed: false`, while an uncommitted edit does not count. `--attempt-of=build-decision:next` takes the number `counters derive` gives: past every superseded pause and every number a `build-decision` row of the active run already used, so a third pause never reuses a settled pause's number. |
 | `commands/workflow/runtime.test.ts` | Unit (fake `gh` on `PATH`) | `bkit runtime detect / row / assert` — see § Runtime detection. |
@@ -1031,7 +1031,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts`, `decision-order.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktrees.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); decision-step check (`isDecisionStep` true for whole numbers from 1 to `LAST_DECISION_STEP` only, false for a fraction, `NaN` and a value that is not a number); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
-| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; the `VERIFY_GAPS` list titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, build fix loops using `loops next` and preformatted `repeatLine`, with debug retaining `status route` and `repeatTests`, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / no `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, the `localDev.line` shown in design / plan / debug final messages and after every pushing handover, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 6 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to shared Step 9 with the engine-resolved `Holistic gate` command, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. Build skill mapping/read logs, Separate Gate 6 installation and group mapping checks, holistic skill input and two ship summary calls. |
+| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; the `VERIFY_GAPS` list titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, build fix loops using `loops next` and preformatted `repeatLine`, with debug retaining `status route` and `repeatTests`, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / no `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, the `localDev.line` shown in design / plan / debug final messages and after every pushing handover, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 6 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to shared Step 9 with the engine-resolved `Holistic gate` command, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. Build skill mapping/read logs, Separate Gate 6 installation and group mapping checks, holistic skill input and two ship summary calls. Build shows the group start line, and the five `manage` prompts read each worker's newest line. |
 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | Unit (markdown-invariant) | Local gates in workflows and prompts: a build close push retry that repeats no `workflows close`, no toolchain command inlined, every call site dispatching through a gate install seeds, workflows running gates only through `bkit tests run`, every `tests run`, `bkit tests changed` and `branches push` site (a Context command included) re-run on exit 81, the deepest declared gate tried first; only the migration scan names `origin/dev`; Step 8's group gate and the engine-resolved remediate `Group gate` command testing from the resolved group start and `--since-pass-of` the group gate and its fix run, the fix command writing `build-group-gate-{GROUP}-fix` rows; Step 10's holistic gate on every round from `--since-pass-of=build-holistic-gate,build-holistic-gate-fix` with `--changed-since=feature-base`, the `Holistic gate` command writing `build-holistic-gate-fix` rows, the holistic verifier running no tests and taking no `Test base`, the holistic remediate prompt running the `Holistic gate` command until exit 0 and again on exit 81; the soak prompt running the changed-files gate. |
 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` | Unit (real `bash` / `zsh`) | Every fenced shell block in `.bkit/core/workflows/*.md`, placeholders replaced, parses under `bash -n` and `zsh -n` (zsh half skipped when zsh is absent). |
 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | Unit (markdown-invariant) | Build, debug and ship switch the language server to the worktree only after `worktrees serena-check` and otherwise search the worktree as text; every close, handover, stop and Failure Path after a switch points it back at `{REPO_ROOT}`; no workflow quotes the registered project names when activation fails. |
