diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index 0b11be8b0..9baf7e652 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -95,14 +95,14 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
    "{BKIT}" runs context --phase="{PHASE}" --arg="{ARG}"
    ```
    Hold `phase` as `PHASE`, `mode` as `MODE`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `issueId` as `ISSUE_ID`, `fid` as `FID`, `prNumber` as `PR_NUMBER`, `branch` as `BRANCH`, `headSha` as `HEAD_SHA`, `prUrl` as `PR_URL`, `runId` as `RUN_ID`, `ref` as `REF` (`null` → empty).
-4. Comment. `MODE` = BRIEF drops `--tree`, `--pr-number`, `--pr-url`, `--run-id`. `MODE` = CI_DEV drops `--pr-number`, `--pr-url`, `--run-id`:
+4. Comment. Drop `--tree`, `--pr-number`, `--pr-url` for `MODE` = `BRIEF`, `--pr-number`, `--pr-url` for `CI_DEV`, and `--run-id` when empty:
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=auto --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Phase={PHASE} --owner-repo={OWNER_REPO} --tree={BRANCH} --pr-number={PR_NUMBER} --pr-url={PR_URL} --run-id={RUN_ID} --session-dir="{SESSION_DIR}"
    ```
 
 ### 🔒 Gate 1 — Start Workflow
 
-`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for each of `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `RUN_ID`, `FID` when `MODE` = CI, and for each of `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
+`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `FID` (and `RUN_ID` when held) when `MODE` = CI, and for `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
 
 ```bash
 "{BKIT}" steps gate --workflow=auto --step=auto-start-workflow --placeholder=PHASE={PHASE} --placeholder=MODE={MODE} --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=OWNER={OWNER} --placeholder=REPO={REPO} {MODE_PLACEHOLDERS}
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index a6368c624..80ad514dd 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -97,14 +97,14 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
    "{BKIT}" runs context --phase="{PHASE}" --arg="{ARG}"
    ```
    Hold `phase` as `PHASE`, `mode` as `MODE`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `issueId` as `ISSUE_ID`, `fid` as `FID`, `prNumber` as `PR_NUMBER`, `branch` as `BRANCH`, `headSha` as `HEAD_SHA`, `prUrl` as `PR_URL`, `runId` as `RUN_ID`, `ref` as `REF` (`null` → empty).
-4. Comment. `MODE` = BRIEF drops `--tree`, `--pr-number`, `--pr-url`, `--run-id`. `MODE` = CI_DEV drops `--pr-number`, `--pr-url`, `--run-id`:
+4. Comment. Drop `--tree`, `--pr-number`, `--pr-url` for `MODE` = `BRIEF`, `--pr-number`, `--pr-url` for `CI_DEV`, and `--run-id` when empty:
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=auto --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Phase={PHASE} --owner-repo={OWNER_REPO} --tree={BRANCH} --pr-number={PR_NUMBER} --pr-url={PR_URL} --run-id={RUN_ID} --session-dir="{SESSION_DIR}"
    ```
 
 ### 🔒 Gate 1 — Start Workflow
 
-`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for each of `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `RUN_ID`, `FID` when `MODE` = CI, and for each of `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
+`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `FID` (and `RUN_ID` when held) when `MODE` = CI, and for `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
 
 ```bash
 "{BKIT}" steps gate --workflow=auto --step=auto-start-workflow --placeholder=PHASE={PHASE} --placeholder=MODE={MODE} --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=OWNER={OWNER} --placeholder=REPO={REPO} {MODE_PLACEHOLDERS}
diff --git a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
index 168ee1275..4ffef93f9 100644
--- a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
@@ -68,6 +68,9 @@ const hasBash = spawnSync("bash", ["--version"]).status === 0;
 const GH_STUB = `#!/usr/bin/env bash
 [ -n "\${STUB_GH_LOG:-}" ] && printf '%s\\n' "$*" >> "$STUB_GH_LOG"
 case "$*" in
+  "run list "*"--json databaseId,headSha,status,conclusion"*)
+    printf '%s' "\${STUB_RUN_LIST_JSON:-[]}"
+    ;;
   "run list "*"--workflow bkit-ci.yml"*)
     printf '%s' "\${STUB_LATEST_CI_SHA:-}"
     ;;
@@ -77,6 +80,9 @@ case "$*" in
   "pr list "*"--base dev --state open"*)
     printf '%s' "\${STUB_PR_NUMBER:-}"
     ;;
+  "pr view "*"--json headRefName,headRefOid,state,url,body"*)
+    printf '%s' "\${STUB_PR_VIEW_JSON:-}"
+    ;;
   "pr view "*"--json body"*)
     printf '%s' "\${STUB_PR_BODY:-}"
     ;;
@@ -1593,6 +1599,7 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
   function runBkitCli(
     cwd: string,
     args: string[],
+    extraEnv: Record<string, string> = {},
   ): { status: number | null; stdout: string; stderr: string } {
     const res = spawnSync(path.join(fixture.workspaceDir, "node_modules/.bin/bkit"), args, {
       cwd,
@@ -1603,6 +1610,7 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
         GITHUB_REPOSITORY: "owner/repo",
         GH_TOKEN: "dummy",
         STUB_ISSUE_LABELS: "bkit:auto\nbkit:question",
+        ...extraEnv,
       },
     });
     return { status: res.status, stdout: res.stdout ?? "", stderr: res.stderr ?? "" };
@@ -1675,6 +1683,12 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
           },
         },
         { type: "owner-pause", workflow: "build", at: isoAt(staleBase, 3), reason: "decision" },
+        {
+          type: "question-handover",
+          workflow: "build",
+          at: isoAt(staleBase, 3),
+          handover: HANDOVER_REL,
+        },
         {
           type: "decision-answer",
           workflow: "build",
@@ -1749,6 +1763,12 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
           },
         },
         { type: "owner-pause", workflow: "build", at: isoAt(baseMs, 4), reason: "decision" },
+        {
+          type: "question-handover",
+          workflow: "build",
+          at: isoAt(baseMs, 4),
+          handover: HANDOVER_REL,
+        },
       );
     } else {
       fs.rmSync(path.join(prHeadDir, DECISION_REL), { force: true });
@@ -2250,4 +2270,100 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
     expect(result.outputs.phase).toBe("debug");
     expect(result.outputs.arg).toBe(PR_NUMBER);
   });
+
+  it("answered debug wait dispatched on green CI succeeds through runs context without exit 8", () => {
+    const baseMs = Date.parse("2026-07-01T00:00:00Z");
+    const debugHandoverRel = `${REL}/debug-handover.md`;
+    const { headSha } = setupWaitingBuild({
+      baseMs,
+      released: false,
+      extraFiles: {
+        [debugHandoverRel]: `# Handover\n\n**Q1 — Debug loop:** ${WAIT_QUESTION}\n\nStopped headless; run stays IN_PROGRESS.\n`,
+      },
+      extraRows: [
+        { type: "workflow-done", workflow: "build", at: isoAt(baseMs, 3) },
+        { type: "workflow-started", workflow: "debug", at: isoAt(baseMs, 4) },
+        {
+          type: "step-done",
+          workflow: "debug",
+          at: isoAt(baseMs, 5),
+          step: "debug-start-workflow",
+          status: "DONE",
+          artifacts: [],
+        },
+        { type: "owner-pause", workflow: "debug", at: isoAt(baseMs, 6), reason: "loop" },
+        {
+          type: "question-handover",
+          workflow: "debug",
+          at: isoAt(baseMs, 7),
+          handover: debugHandoverRel,
+        },
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          at: isoAt(baseMs, 8),
+          by: "owner",
+          answer: "Try again",
+        },
+      ],
+    });
+
+    const gateResult = runWaitingCtx("success", headSha);
+    expect(gateResult.status, gateResult.stderr).toBe(0);
+    expect(gateResult.outputs.skip).toBe("false");
+    expect(gateResult.outputs.phase).toBe("debug");
+    expect(gateResult.outputs.arg).toBe(PR_NUMBER);
+
+    const prViewJson = JSON.stringify({
+      headRefName: BRANCH,
+      headRefOid: headSha,
+      state: "OPEN",
+      url: `https://github.com/owner/repo/pull/${PR_NUMBER}`,
+      body: `<!-- bkit:issue=#${ISSUE} bkit:fid=${FID} -->`,
+    });
+    const greenRunsJson = JSON.stringify([
+      {
+        databaseId: 5001,
+        headSha,
+        status: "completed",
+        conclusion: "success",
+      },
+    ]);
+
+    const autoCtx = runBkitCli(
+      fixture.workspaceDir,
+      [
+        "runs",
+        "context",
+        `--phase=${gateResult.outputs.phase}`,
+        `--arg=${gateResult.outputs.arg}`,
+        "--json",
+      ],
+      {
+        STUB_PR_VIEW_JSON: prViewJson,
+        STUB_RUN_LIST_JSON: greenRunsJson,
+      },
+    );
+    expect(autoCtx.status, autoCtx.stderr).toBe(0);
+    const parsedAuto = JSON.parse(autoCtx.stdout) as {
+      phase: string;
+      mode: string;
+      prNumber: string;
+      branch: string;
+      headSha: string;
+      fid: string;
+      issueId: string;
+      ref: string;
+    };
+    expect(parsedAuto).toMatchObject({
+      phase: "debug",
+      mode: "CI_PR",
+      prNumber: PR_NUMBER,
+      branch: BRANCH,
+      headSha,
+      fid: FID,
+      issueId: ISSUE,
+      ref: `#${ISSUE}`,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/runs.ts b/.bkit/core/engine/commands/workflow/runs.ts
index dfb72b0ca..055fdda9e 100644
--- a/.bkit/core/engine/commands/workflow/runs.ts
+++ b/.bkit/core/engine/commands/workflow/runs.ts
@@ -91,6 +91,7 @@ import { restateOutcome } from "./run-facts.js";
 import { extraField, readRuns, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
 import { attempt, issueRef, readLabels, trackerTarget } from "./tracker.js";
+import { hasAnsweredWaitingPause } from "./workflows.js";
 
 // ---------------------------------------------------------------------------
 // gh
@@ -3070,18 +3071,23 @@ async function runContext(ctx: RunContext): Promise<number> {
           (r.status === "completed" && FAILED_CONCLUSIONS.includes(text(r.conclusion)))),
     );
   out.runId = run?.databaseId === undefined ? null : String(run.databaseId);
-  if (out.runId === null) {
+  // The PR-body marker first, the feat/{FID} branch as the fallback.
+  const markerTracker = tracker;
+  const viaMarker = fromMarker(str(ctx.flags.marker) ?? text(pr.body), markerTracker);
+  const viaBranch = viaMarker ? null : fromBranch(branch, markerTracker);
+  const parsed = viaMarker ?? (viaBranch?.ok ? viaBranch.parsed : null);
+  const resumedDebugWait =
+    out.runId === null &&
+    wantsFailed &&
+    parsed !== null &&
+    hasAnsweredWaitingPause(ctx.cwd, parsed.fid, "debug", branch);
+  if (out.runId === null && !resumedDebugWait) {
     ctx.log(
       `no ${wantsFailed ? "failed " : ""}CI run of ${testWorkflow.declared ? testWorkflow.ciWorkflow : "any workflow"} at ${headSha} on ${branch}`,
     );
     ctx.emit(out);
     return EXIT_NO_RUN_ID;
   }
-  // The PR-body marker first, the feat/{FID} branch as the fallback.
-  const markerTracker = tracker;
-  const viaMarker = fromMarker(str(ctx.flags.marker) ?? text(pr.body), markerTracker);
-  const viaBranch = viaMarker ? null : fromBranch(branch, markerTracker);
-  const parsed = viaMarker ?? (viaBranch?.ok ? viaBranch.parsed : null);
   if (!parsed) {
     ctx.log(
       viaBranch && !viaBranch.ok ? viaBranch.why : "no FID in the PR-body marker or the branch",
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 019a80db3..176835cba 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -1070,6 +1070,89 @@ describe("waiting question handovers", () => {
     expect(questionCase.tracker.labels).toContain("bkit:question");
     expect(questionCase.tracker.comments).toHaveLength(1);
   });
+
+  it("waiting detects a post-merge dev debug question handover after handover --post --push --question hands back", async () => {
+    const linearFid = "eng-4-export-csv";
+    const linearRel = `docs/plans/${M}/logs/${linearFid}`;
+    const cwd = repo();
+    const remote = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-dev-qpush-remote-")),
+    );
+    dirs.push(remote);
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf8")) as Record<
+      string,
+      unknown
+    >;
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({ ...pkg, bkit: { tracker: { default: "linear" } } }),
+    );
+    write(cwd, ".gitignore", "tmp/\n");
+    git(cwd, "add", "package.json", ".gitignore");
+    git(cwd, "commit", "-qm", "linear tracker");
+    git(cwd, "push", "-q", "origin", "dev");
+
+    const started = await run(cwd, [
+      "workflows",
+      "start",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+    ]);
+    expect(started.code, started.err).toBe(0);
+    write(
+      cwd,
+      `${linearRel}/debug-handover.md`,
+      `# Handover\n\n**Q1 — Locate CI run:** Which CI run should debug inspect?\n\nStopped headless; run stays IN_PROGRESS. /bkit-debug ${linearFid} resumes at Step 2.\n`,
+    );
+    const tracker = waitingTracker(["customer", "bkit:debug"]);
+
+    const handover = await run(cwd, [
+      "workflows",
+      "handover",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+      "--issue=ENG-4",
+      "--post",
+      "--push",
+      "--open-pr=none",
+      "--question",
+    ]);
+    expect(handover.code, handover.err).toBe(0);
+    expect(handover.json).toMatchObject({ pushed: true, ref: "dev", route: "stop" });
+    expect(tracker.labels).toEqual(["customer", "bkit:debug", "bkit:question"]);
+
+    const summary = path.join(cwd, "tmp", "waiting-summary.md");
+    const waiting = await run(cwd, [
+      "workflows",
+      "waiting",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+      "--issue=ENG-4",
+      `--summary-file=${summary}`,
+    ]);
+    expect(waiting.code, waiting.err).toBe(1);
+    expect(waiting.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: linearFid,
+    });
+    expect(String(waiting.json.question)).toContain("Which CI run should debug inspect?");
+    expect(fs.existsSync(summary)).toBe(true);
+    const summaryText = fs.readFileSync(summary, "utf8");
+    expect(summaryText).toContain("### Waiting on open question");
+    expect(summaryText).toContain("Which CI run should debug inspect?");
+
+    const landedStatus = git(remote, "show", `dev:${linearRel}/status.jsonl`);
+    expect(landedStatus).toContain('"workflow-started"');
+    expect(landedStatus).not.toContain('"workflow-failed"');
+  });
 });
 
 const WAIT_QUESTION = "Try another verification round?";
@@ -1142,12 +1225,20 @@ function seedWaiting(cwd: string, workflow = "build", secondItem = false) {
           }),
     });
   }
-  records.push({
-    type: "owner-pause",
-    workflow,
-    at: waitAt(3),
-    reason: workflow === "build" ? "decision" : workflow === "ship" ? "merge" : "loop",
-  });
+  records.push(
+    {
+      type: "owner-pause",
+      workflow,
+      at: waitAt(3),
+      reason: workflow === "build" ? "decision" : workflow === "ship" ? "merge" : "loop",
+    },
+    {
+      type: "question-handover",
+      workflow,
+      at: waitAt(3),
+      handover: `${REL}/${workflow}-handover.md`,
+    },
+  );
   write(cwd, `${REL}/status.jsonl`, jsonl(records));
   write(
     cwd,
@@ -2300,6 +2391,332 @@ describe("unattended workflow waiting", () => {
       delete process.env.TEST_BKIT_API_TOKEN;
     }
   });
+
+  it("waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2", async () => {
+    const blockerQuestion = "Allow editing `.github/workflows/ci.yml`?";
+    const seedLoopPlusBlocker = (cwd: string, workerQ1Answer: string, extraRows: object[] = []) => {
+      write(
+        cwd,
+        WAIT_DECISION,
+        [
+          "Question: CHALLENGE_FINDINGS",
+          "From: challenge",
+          "Pause step: 8",
+          "",
+          `**Q2 — Unnamed sensitive file:** ${blockerQuestion}`,
+          "A) Fix now — allow this edit",
+          "B) Stop — wait here",
+          "Recommended: none — owner decision required",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      const records: object[] = [
+        { type: "workflow-started", workflow: "build", at: waitAt(0), decisionLayout: "rows" },
+        {
+          type: "step-done",
+          workflow: "build",
+          at: waitAt(1),
+          step: "build-start-workflow",
+          status: "DONE",
+          artifacts: [],
+          parentSha: git(cwd, "rev-parse", "HEAD"),
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: waitAt(2),
+          file: WAIT_DECISION,
+          gate: "FAIL",
+          sourceChanged: false,
+          loop: {
+            title: "Challenge",
+            question: WAIT_QUESTION,
+            options: ["Try again", "Decide"],
+            recommended: "Decide",
+            reason: "the limit is used up",
+            step: 3,
+            attempt: "2",
+            max: "2",
+          },
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: waitAt(3),
+          file: WAIT_DECISION,
+          q: 1,
+          answer: workerQ1Answer,
+          by: "worker",
+          assumed: false,
+          runtime: "HEADLESS",
+          step: 3,
+        },
+        { type: "owner-pause", workflow: "build", at: waitAt(4), reason: "decision" },
+        {
+          type: "question-handover",
+          workflow: "build",
+          at: waitAt(5),
+          handover: `${REL}/build-handover.md`,
+        },
+        ...extraRows,
+      ];
+      write(cwd, `${REL}/status.jsonl`, jsonl(records));
+      write(
+        cwd,
+        `${REL}/build-handover.md`,
+        `# Handover\n\n**Q2 — Unnamed sensitive file:** ${blockerQuestion}\n\nStopped headless; run stays IN_PROGRESS.\n`,
+      );
+    };
+
+    const ownerQ2Answer = decisionWaitAnswer({
+      q: 2,
+      answer: "Fix now",
+      by: "owner",
+      assumed: false,
+      at: waitAt(6),
+    });
+
+    // Before owner answers Q2: only Q2 is reported as open (Q1 Decide was already applied by worker).
+    const openCwd = repo();
+    seedLoopPlusBlocker(openCwd, "Decide — recommended; applied without asking (HEADLESS)");
+    const openRes = await inspectWaiting(openCwd, "build", "--check-answered");
+    expect(openRes.code, openRes.err).toBe(0);
+    expect(openRes.json).toMatchObject({ waiting: true, answered: false, workflow: "build" });
+    expect(String(openRes.json.question)).toContain(blockerQuestion);
+    expect(String(openRes.json.question)).not.toContain(WAIT_QUESTION);
+
+    // Once owner answers Q2: loop+hard-blocker pause settles as answered.
+    const answeredCwd = repo();
+    seedLoopPlusBlocker(answeredCwd, "Decide — recommended; applied without asking (HEADLESS)", [
+      ownerQ2Answer,
+    ]);
+    const answeredRes = await inspectWaiting(answeredCwd, "build", "--check-answered");
+    expect(answeredRes.code, answeredRes.err).toBe(0);
+    expect(answeredRes.json).toMatchObject({
+      waiting: false,
+      answered: true,
+      workflow: "build",
+      fid: FID,
+    });
+
+    // Worker Try again on Q1 is still rejected even when the owner answered Q2.
+    const tryAgainCwd = repo();
+    seedLoopPlusBlocker(tryAgainCwd, "Try again", [ownerQ2Answer]);
+    const tryAgainRes = await inspectWaiting(tryAgainCwd, "build", "--check-answered");
+    expect(tryAgainRes.code, tryAgainRes.err).toBe(0);
+    expect(tryAgainRes.json).toMatchObject({ waiting: true, answered: false });
+  });
+
+  it("waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak", async () => {
+    const cwd = repo();
+    const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
+    const marker = path.join(common, "bkit-outbox", "manage", "waiting-soak-sensitive", "active");
+    fs.mkdirSync(path.dirname(marker), { recursive: true });
+    fs.writeFileSync(marker, `${FID}\n`);
+
+    const handoverRel = `${REL}/debug-handover.md`;
+    write(
+      cwd,
+      handoverRel,
+      "# Handover\n\n**Q1 — Sensitive file:** Allow editing `.github/workflows/ci.yml` during soak?\n\nStopped headless; run stays IN_PROGRESS.\n",
+    );
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "debug", at: waitAt(0) },
+        {
+          type: "step-done",
+          workflow: "debug",
+          at: waitAt(1),
+          step: "debug-start-workflow",
+          status: "DONE",
+          artifacts: [],
+          parentSha: git(cwd, "rev-parse", "HEAD"),
+        },
+        {
+          type: "decision-answer",
+          workflow: "debug",
+          at: waitAt(2),
+          point: "debug.fix",
+          chose: "Switch to soak",
+          by: "worker",
+          assumed: false,
+        },
+        { type: "workflow-meta", workflow: "debug", at: waitAt(3), debugMode: "SOAK" },
+        {
+          type: "owner-pause",
+          workflow: "debug",
+          at: waitAt(4),
+          reason: "sensitive-file",
+        },
+        {
+          type: "question-handover",
+          workflow: "debug",
+          at: waitAt(5),
+          handover: handoverRel,
+        },
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          at: waitAt(6),
+          by: "manager",
+          assumed: true,
+          step: 3,
+          answer: "Allow edit",
+        },
+      ]),
+    );
+
+    const mgrRes = await inspectWaiting(cwd, "debug", "--check-answered");
+    expect(mgrRes.code, mgrRes.err).toBe(0);
+    expect(mgrRes.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: FID,
+    });
+
+    // An owner answer on the same sensitive-file pause does settle it.
+    fs.appendFileSync(
+      statusOf(cwd),
+      jsonl([
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          at: waitAt(7),
+          by: "owner",
+          assumed: false,
+          answer: "Allow edit",
+        },
+      ]),
+    );
+    const ownerRes = await inspectWaiting(cwd, "debug", "--check-answered");
+    expect(ownerRes.code, ownerRes.err).toBe(0);
+    expect(ownerRes.json).toMatchObject({
+      waiting: false,
+      answered: true,
+      workflow: "debug",
+      fid: FID,
+    });
+  });
+
+  it("waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover", async () => {
+    const cwd = repo();
+    const pause1Decision = `${REL}/build-decision-1-1.md`;
+    const pause2Decision = `${REL}/build-decision-1-2.md`;
+    const handoverRel = `${REL}/build-handover.md`;
+    const head = git(cwd, "rev-parse", "HEAD");
+    write(
+      cwd,
+      pause1Decision,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Pause step: 7",
+        "",
+        "**Q1 — Pause 1:** Allow retry?",
+        "A) Try again — run another round",
+        "B) Stop — wait here",
+        "Recommended: B) Stop — step 3: cap reached",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    write(
+      cwd,
+      pause2Decision,
+      [
+        "Question: CHALLENGE_FINDINGS",
+        "From: challenge",
+        "Pause step: 8",
+        "",
+        "**Q1 — Pause 2:** Fix the finding?",
+        "A) Fix now — apply the fix",
+        "B) Stop — wait here",
+        "Recommended: A) Fix now — step 3: bounded fix",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    // Stale Pause 1 handover still on disk.
+    write(
+      cwd,
+      handoverRel,
+      "# Handover\n\n**Q1 — Pause 1:** Allow retry?\n\nStopped headless; run stays IN_PROGRESS.\n",
+    );
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "build", at: waitAt(0), decisionLayout: "rows" },
+        {
+          type: "step-done",
+          workflow: "build",
+          at: waitAt(1),
+          step: "build-start-workflow",
+          status: "DONE",
+          artifacts: [],
+          parentSha: head,
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: waitAt(2),
+          file: pause1Decision,
+          gate: "FAIL",
+          sourceChanged: false,
+        },
+        { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
+        { type: "question-handover", workflow: "build", at: waitAt(4), handover: handoverRel },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: waitAt(5),
+          file: pause1Decision,
+          q: 1,
+          answer: "Try again",
+          by: "owner",
+          assumed: false,
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          at: waitAt(6),
+          step: "build-decision",
+          status: "DONE",
+          artifacts: [pause1Decision],
+          parentSha: head,
+        },
+        // Live session hits Pause 2: writes Step 4 owner-pause and receives owner's reply,
+        // without releasing the lock or writing a Pause 2 question-handover.
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: waitAt(7),
+          file: pause2Decision,
+          gate: "FAIL",
+          sourceChanged: false,
+        },
+        { type: "owner-pause", workflow: "build", at: waitAt(8), reason: "decision" },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: waitAt(9),
+          file: pause2Decision,
+          q: 1,
+          answer: "Fix now",
+          by: "owner",
+          assumed: false,
+        },
+      ]),
+    );
+
+    const liveRes = await inspectWaiting(cwd, "build", "--check-answered");
+    expect(liveRes.code, liveRes.err).toBe(0);
+    expect(liveRes.json).toMatchObject({ waiting: false, answered: false });
+  });
 });
 
 describe("bkit workflows handover", () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index da14aac0f..857687967 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -183,6 +183,7 @@ import {
   readRuns,
   readStatusEvents,
   readStatusRows,
+  readStatusRowsAt,
   str,
 } from "./status.js";
 import {
@@ -1741,27 +1742,35 @@ function waitingPause(
   fid: string,
   workflow: string,
   events: StatusEvent[],
+  opts?: { ref?: string; allRows?: StatusRow[] },
 ): WaitingPause | null {
   const runs = fold(events);
   const run = lastRun(runs, workflow);
   if (run?.status !== "IN_PROGRESS") return null;
-  const allRows = readStatusRows(file);
+  const allRows = opts?.allRows ?? readStatusRows(file);
   const rows = activeRunStatusRows(allRows, workflow, { includeWorkflowless: false });
   const boundManaged = managedRunFor(tree, fid) !== null;
   const read = (rel: string): string | null => {
+    if (opts?.ref !== undefined) {
+      const shown = runGit(tree, ["show", `${opts.ref}:${rel.split(path.sep).join("/")}`]);
+      return shown.ok ? shown.stdout : null;
+    }
     const abs = path.resolve(tree, rel);
     return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
   };
   const currentRun = runNumber(runs, workflow);
-  const decision = openDecision(
-    path.dirname(file),
-    tree,
-    workflow,
-    currentRun,
-    run.steps
-      .filter((step) => step.step === `${workflow}-decision`)
-      .flatMap((step) => step.artifacts),
-  );
+  const decision =
+    opts?.ref !== undefined
+      ? null
+      : openDecision(
+          path.dirname(file),
+          tree,
+          workflow,
+          currentRun,
+          run.steps
+            .filter((step) => step.step === `${workflow}-decision`)
+            .flatMap((step) => step.artifacts),
+        );
   const handoverRel = path.join(path.dirname(path.relative(tree, file)), `${workflow}-handover.md`);
   const handoverText = read(handoverRel);
   const handover = handoverText === null ? null : handoverRel;
@@ -1791,11 +1800,13 @@ function waitingPause(
       if (row.by === "owner") return row.assumed !== true || row.rejected === true;
       if (row.by === "worker") {
         if (row.deferred || row.rejected) return false;
-        if (loop !== undefined && item.n === 1) return false;
         if (item.recommended === null) return false;
         const answer = optionAnswer(String(row.answer), item.options);
         if (/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(answer)) return false;
         const choice = answer.split(" — ")[0]?.trim() ?? "";
+        if (loop !== undefined && item.n === 1) {
+          return choice === "Decide" && item.recommended === "Decide";
+        }
         return (
           choice === item.recommended || (item.recommended === "Accept" && /^Accept\b/.test(choice))
         );
@@ -1828,17 +1839,21 @@ function waitingPause(
       activeAll,
       (row) => row.workflow === workflow && row.type === "step-done",
     );
+    const lastDecisionCounts = findLastIndex(
+      activeAll,
+      (row) => row.workflow === workflow && row.type === "decision-counts" && sameFile(row),
+    );
+    const markerFloor = Math.max(lastStepDone, lastDecisionCounts);
     const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
     const hasPauseMarker =
       findLastIndex(
         activeAll,
         (row) =>
-          (row.workflow === workflow &&
-            (row.type === "owner-pause" || row.type === "question-handover")) ||
+          (row.workflow === workflow && row.type === "question-handover") ||
           (row.type === "engine-action" &&
             typeof row.key === "string" &&
             row.key.startsWith(actionPrefix)),
-      ) > lastStepDone;
+      ) > markerFloor;
     if (answered && (handover === null || !hasPauseMarker)) return null;
     const loopQuestion = typeof loop?.question === "string" ? loop.question.trim() : "";
     const openParts: string[] = [];
@@ -1880,6 +1895,12 @@ function waitingPause(
     activeAll,
     (row) => row.workflow === workflow && row.type === "owner-pause",
   );
+  const isWorkerStopDecision = (row: StatusRow): boolean =>
+    row.workflow === workflow &&
+    row.type === "decision-answer" &&
+    row.by === "worker" &&
+    /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""));
+  const workerStopIndex = findLastIndex(activeAll, isWorkerStopDecision);
   const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
   const headlessPauseIndex = findLastIndex(
     activeAll,
@@ -1888,42 +1909,47 @@ function waitingPause(
       (row.type === "engine-action" &&
         typeof row.key === "string" &&
         row.key.startsWith(actionPrefix)) ||
-      (row.workflow === workflow &&
-        row.type === "decision-answer" &&
-        row.by === "worker" &&
-        /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""))),
+      isWorkerStopDecision(row),
   );
   const latestPause = Math.max(ownerPauseIndex, headlessPauseIndex);
   const pauseIndex = latestPause > lastStepDone ? latestPause : -1;
   if (pauseIndex < 0) return null;
   const pause = activeAll[pauseIndex]!;
+  const effectiveOwnerPause =
+    ownerPauseIndex > lastStepDone && ownerPauseIndex > workerStopIndex
+      ? activeAll[ownerPauseIndex]!
+      : undefined;
   const headlessDecision =
-    pause.type === "owner-pause"
-      ? undefined
-      : activeAll
-          .slice(lastStepDone + 1)
-          .filter(
-            (row) =>
-              row.workflow === workflow &&
-              row.type === "decision-answer" &&
-              typeof row.point === "string",
-          )
-          .at(-1);
+    workerStopIndex > lastStepDone && workerStopIndex > ownerPauseIndex
+      ? activeAll[workerStopIndex]!
+      : undefined;
   const point =
-    typeof pause.point === "string"
-      ? pause.point
-      : typeof headlessDecision?.point === "string"
-        ? headlessDecision.point
-        : workflow === "ship" && (pause.reason === "merge" || pause.type !== "owner-pause")
+    effectiveOwnerPause !== undefined
+      ? typeof effectiveOwnerPause.point === "string"
+        ? effectiveOwnerPause.point
+        : workflow === "ship" && effectiveOwnerPause.reason === "merge"
           ? "ship.merge"
-          : workflow === "debug" && (pause.reason === "loop" || pause.type !== "owner-pause")
+          : workflow === "debug" && effectiveOwnerPause.reason === "loop"
             ? rows.some((row) => row.type === "workflow-meta" && row.debugMode === "SOAK")
               ? "debug.soak"
               : "debug.fix"
-            : null;
+            : null
+      : typeof pause.point === "string"
+        ? pause.point
+        : typeof headlessDecision?.point === "string"
+          ? headlessDecision.point
+          : workflow === "ship"
+            ? "ship.merge"
+            : workflow === "debug"
+              ? rows.some((row) => row.type === "workflow-meta" && row.debugMode === "SOAK")
+                ? "debug.soak"
+                : "debug.fix"
+              : null;
   const managerEligible =
-    pause.type === "owner-pause"
-      ? pause.reason === "loop" || pause.reason === "merge" || pause.reason === "foreign-path"
+    effectiveOwnerPause !== undefined
+      ? effectiveOwnerPause.reason === "loop" ||
+        effectiveOwnerPause.reason === "merge" ||
+        effectiveOwnerPause.reason === "foreign-path"
       : typeof headlessDecision?.point === "string" &&
         (headlessDecision.point === "ship.merge" ||
           headlessDecision.point === "debug.fix" ||
@@ -1933,8 +1959,10 @@ function waitingPause(
     if (row.type !== "owner-answer") return false;
     if (row.why === "rerun") return false;
     if (row.point !== undefined && row.point !== point) return false;
-    for (const key of ["file", "q", "question"])
-      if (row[key] !== undefined && row[key] !== pause[key]) return false;
+    for (const key of ["file", "q", "question"]) {
+      const expected = pause[key] ?? effectiveOwnerPause?.[key];
+      if (row[key] !== undefined && row[key] !== expected) return false;
+    }
     if (row.by === undefined || row.by === "owner") return row.assumed !== true;
     return (
       row.by === "manager" &&
@@ -1966,6 +1994,87 @@ function waitingPause(
   };
 }
 
+function aheadOriginDev(root: string): string | null {
+  if (git(root, ["rev-parse", "--verify", "origin/dev"]) === null) return null;
+  if (runGit(root, ["merge-base", "--is-ancestor", "origin/dev", "HEAD"]).ok) return null;
+  return "origin/dev";
+}
+
+function refStatusFiles(root: string, ref: string): string[] {
+  const listed = runGit(root, ["ls-tree", "-r", "--name-only", ref, "--", "docs/plans"]);
+  if (!listed.ok) return [];
+  return listed.stdout
+    .split("\n")
+    .map((line) => line.trim())
+    .filter((line) => /^docs\/plans\/[0-9]{6}\/logs\/[^/]+\/status\.jsonl$/.test(line));
+}
+
+function monthBucketsFromRef(root: string, ref: string, fid: string): string[] {
+  const suffix = `/logs/${fid}/status.jsonl`;
+  const months = refStatusFiles(root, ref)
+    .filter((rel) => rel.endsWith(suffix))
+    .map((rel) => rel.slice("docs/plans/".length, "docs/plans/".length + 6));
+  return [...new Set(months)].sort().reverse();
+}
+
+function loggedFromRef(root: string, ref: string, issue: string): string[] {
+  const target = issue.toLowerCase();
+  const fids = new Set<string>();
+  for (const rel of refStatusFiles(root, ref)) {
+    const match = /^docs\/plans\/[0-9]{6}\/logs\/([^/]+)\/status\.jsonl$/.exec(rel);
+    if (!match) continue;
+    const candidate = match[1]!;
+    if (issueIdOf(candidate, "any")?.toLowerCase() === target) fids.add(candidate);
+  }
+  return [...fids];
+}
+
+/** True when `workflow` for `fid` holds an answered waiting pause in its worktree, checkout, or branch ref. */
+export function hasAnsweredWaitingPause(
+  cwd: string,
+  fid: string,
+  workflow: string,
+  branch?: string,
+): boolean {
+  const root = repoRoot(cwd);
+  const checkout = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+  const trees = [...new Set([resolveFeatureWorktree(root, fid), checkout, root])];
+  const bucketTree =
+    trees.find((candidate) =>
+      monthBuckets(candidate, fid).some((m) =>
+        fs.existsSync(path.join(candidate, statusRelPath(m, fid))),
+      ),
+    ) ??
+    trees.find((candidate) => monthBuckets(candidate, fid).length > 0) ??
+    root;
+  if (monthBuckets(bucketTree, fid).length > 0) {
+    const rel = statusRelPath(resolveMonth(bucketTree, fid, undefined), fid);
+    const tree = trees.find((candidate) => fs.existsSync(path.join(candidate, rel)));
+    if (tree !== undefined) {
+      const file = path.join(tree, rel);
+      const events = readStatusEvents(file);
+      const pause = waitingPause(tree, file, fid, workflow, events);
+      if (pause?.answered === true) return true;
+    }
+  }
+  const ref =
+    branch !== undefined && git(root, ["rev-parse", "--verify", `origin/${branch}`]) !== null
+      ? `origin/${branch}`
+      : null;
+  if (ref === null) return false;
+  const refMonths = monthBucketsFromRef(root, ref, fid);
+  if (refMonths.length === 0) return false;
+  const rel = statusRelPath(refMonths[0]!, fid);
+  if (!runGit(root, ["cat-file", "-e", `${ref}:${rel}`]).ok) return false;
+  const file = path.join(root, rel);
+  const allRows = readStatusRowsAt(file, ref);
+  const pause = waitingPause(root, file, fid, workflow, allRows as StatusEvent[], {
+    ref,
+    allRows,
+  });
+  return pause?.answered === true;
+}
+
 function waitingVerb(ctx: RunContext): number {
   const nonEmpty = (value: Parameters<typeof str>[0]): string | undefined => {
     const text = str(value)?.trim();
@@ -1973,6 +2082,7 @@ function waitingVerb(ctx: RunContext): number {
   };
   const root = repoRoot(ctx.cwd);
   const checkout = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+  const upstreamDev = aheadOriginDev(root);
   const hint = workflowName(nonEmpty(ctx.flags.workflow) ?? nonEmpty(ctx.flags.phase) ?? "build");
   const tracker = readIssueTracker(root);
   const bareIssueRe = /^#?([0-9]+)$|^([A-Z][A-Z0-9]*-[0-9]+)$/;
@@ -2004,7 +2114,12 @@ function waitingVerb(ctx: RunContext): number {
   const searchTrees = [...new Set([...explicitWorktree, checkout, root, ...linkedWorktrees])];
   let fid = rawFid && !fidIsBareIssue ? rawFid : namedFid(arg, searchTrees);
   if (!fid && issue) {
-    const candidates = [...new Set(searchTrees.flatMap((tree) => logged(tree, issue!)))];
+    const diskCandidates = searchTrees.flatMap((tree) => logged(tree, issue!));
+    const refCandidates =
+      diskCandidates.length === 0 && upstreamDev !== null
+        ? loggedFromRef(root, upstreamDev, issue)
+        : [];
+    const candidates = [...new Set([...diskCandidates, ...refCandidates])];
     if (candidates.length === 1) fid = candidates[0]!;
     else if (candidates.length === 0 && ctx.flags.checkAnswered !== true) {
       ctx.emit({
@@ -2038,36 +2153,73 @@ function waitingVerb(ctx: RunContext): number {
         ) ??
         trees.find((candidate) => monthBuckets(candidate, fid).length > 0) ??
         root);
-  const month = resolveMonth(bucketTree, fid, explicitMonth);
+  const refMonths =
+    explicitMonth === undefined && upstreamDev !== null
+      ? monthBucketsFromRef(root, upstreamDev, fid)
+      : [];
+  const month =
+    explicitMonth !== undefined
+      ? explicitMonth
+      : monthBuckets(bucketTree, fid).length > 0
+        ? resolveMonth(bucketTree, fid, undefined)
+        : (refMonths[0] ?? resolveMonth(bucketTree, fid, undefined));
   const rel = statusRelPath(month, fid);
   const tree = trees.find((tree) => fs.existsSync(path.join(tree, rel)));
-  if (tree === undefined) {
-    if (ctx.flags.checkAnswered !== true) {
-      ctx.emit({
-        waiting: false,
-        answered: false,
-        workflow: hint,
-        fid,
-        issue: issue ?? null,
-        question: null,
-        handover: null,
-      });
-      return EXIT.OK;
+  const readRefPauses = (ref: string): WaitingPause[] | null => {
+    if (!runGit(root, ["cat-file", "-e", `${ref}:${rel}`]).ok) return null;
+    const file = path.join(root, rel);
+    const allRows = readStatusRowsAt(file, ref);
+    const events = allRows as StatusEvent[];
+    const names = [...new Set([hint, ...fold(events).map((run) => run.workflow)])];
+    return names
+      .map((workflow) => waitingPause(root, file, fid, workflow, events, { ref, allRows }))
+      .filter((pause): pause is WaitingPause => pause !== null);
+  };
+  let pauses: WaitingPause[];
+  let scrubTree = tree ?? root;
+  if (tree !== undefined) {
+    const file = path.join(tree, rel);
+    const events = readStatusEvents(file);
+    const names = [...new Set([hint, ...fold(events).map((run) => run.workflow)])];
+    pauses = names
+      .map((workflow) => waitingPause(tree, file, fid, workflow, events))
+      .filter((pause): pause is WaitingPause => pause !== null);
+    if (pauses.length === 0 && upstreamDev !== null) {
+      const branch = git(tree, ["branch", "--show-current"]) ?? "";
+      if (branch === "" || isSharedBranch(branch)) {
+        const refPauses = readRefPauses(upstreamDev);
+        if (refPauses !== null && refPauses.length > 0) {
+          pauses = refPauses;
+          scrubTree = root;
+        }
+      }
     }
-    throw new CommandError(EXIT_NO_STATUS, `${rel} does not exist`);
+  } else {
+    const refPauses = upstreamDev === null ? null : readRefPauses(upstreamDev);
+    if (refPauses === null) {
+      if (ctx.flags.checkAnswered !== true) {
+        ctx.emit({
+          waiting: false,
+          answered: false,
+          workflow: hint,
+          fid,
+          issue: issue ?? null,
+          question: null,
+          handover: null,
+        });
+        return EXIT.OK;
+      }
+      throw new CommandError(EXIT_NO_STATUS, `${rel} does not exist`);
+    }
+    pauses = refPauses;
+    scrubTree = root;
   }
-  const file = path.join(tree, rel);
-  const events = readStatusEvents(file);
-  const names = [...new Set([hint, ...fold(events).map((run) => run.workflow)])];
-  const pauses = names
-    .map((workflow) => waitingPause(tree, file, fid, workflow, events))
-    .filter((pause): pause is WaitingPause => pause !== null);
   const current = pauses.length === 1 ? pauses[0]! : null;
   const waiting = pauses.length > 1 || (current !== null && !current.answered);
   const rawQuestion =
     current?.question ??
     (pauses.length > 1 ? pauses.map((pause) => pause.question).join("\n\n") : null);
-  const question = rawQuestion === null ? null : scrubSecrets(redact(rawQuestion), tree);
+  const question = rawQuestion === null ? null : scrubSecrets(redact(rawQuestion), scrubTree);
   ctx.emit({
     waiting,
     answered: current?.answered ?? false,
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index 106832b43..38dfa6e51 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -127,7 +127,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    No tracker is wired: set `ISSUE_ID=""`, and skip sub-step 4.
    <!-- bkit:tracker false end -->
 4. <!-- bkit:tracker true start -->
-   Comment. `MODE` = BRIEF drops `--tree`, `--pr-number`, `--pr-url`, `--run-id`. `MODE` = CI_DEV drops `--pr-number`, `--pr-url`, `--run-id`:
+   Comment. Drop `--tree`, `--pr-number`, `--pr-url` for `MODE` = `BRIEF`, `--pr-number`, `--pr-url` for `CI_DEV`, and `--run-id` when empty:
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=auto --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Phase={PHASE} --owner-repo={OWNER_REPO} --tree={BRANCH} --pr-number={PR_NUMBER} --pr-url={PR_URL} --run-id={RUN_ID} --session-dir="{SESSION_DIR}"
    ```
@@ -135,7 +135,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 
 ### 🔒 Gate 1 — Start Workflow
 
-`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for each of `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `RUN_ID`, `FID` when `MODE` = CI, and for each of `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
+`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `FID` (and `RUN_ID` when held) when `MODE` = CI, and for `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
 
 ```bash
 "{BKIT}" steps gate --workflow=auto --step=auto-start-workflow --placeholder=PHASE={PHASE} --placeholder=MODE={MODE} --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=OWNER={OWNER} --placeholder=REPO={REPO} {MODE_PLACEHOLDERS}
diff --git a/.bkit/version b/.bkit/version
index cd12d1e02..0f7677f19 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,7 +11,7 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "baf921f941075ea328691d867f161b9c557ea44fa1d6727ad540c94a7ad3c62f",
-    ".claude/commands/bkit-auto.md": "2be5405db73cf94488925a838b825c0f34a6ba0b84e481ac286f14fa3e7123ff",
+    ".claude/commands/bkit-auto.md": "9889e57b73a6c56f703fc7e7388a5f3080e5e1bd38c337440b88c860351eb759",
     ".claude/commands/bkit-build.md": "aebf9fdfb042592606bd95fcdc145bcaf801139c7f8bb848f63df0843d7ac2e0",
     ".claude/commands/bkit-debug.md": "dc63445b8b2522827f120589cc15008ad35d3b84637c7926aac16dd70912371a",
     ".claude/commands/bkit-design.md": "77c9e2b8c3565252135445076e93dbf01156b60af9e1d348699cd0a726d83a5b",
@@ -43,7 +43,7 @@
     ".claude/agents/bkit-ship-update-docs.md": "010d0f57f1a2777a58d79cbd8c3ac401aa7853c5cffa8c349b33b2e72062993e",
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
-    ".cursor/commands/bkit-auto.md": "643a63a359d297faa1d2f0865907be8cb5e0bffd36d595c8100a7f458ca837dc",
+    ".cursor/commands/bkit-auto.md": "46c386d69ff29a581192e98aac7ff03eed496a364e131d81d0bf79f5a3680a25",
     ".cursor/commands/bkit-build.md": "82a0789f8633805d8f9536fa5c27e9f74b26dbe6ba2d9ead99db59e88b2a8a47",
     ".cursor/commands/bkit-debug.md": "1182a174c1a10f958a852a30a4f00616b4efd96528a68d5c331c25fe10991691",
     ".cursor/commands/bkit-design.md": "92f9726807543d0622b6638ef60d0c36277b41760d1910e16a316bc5dac784b6",
@@ -101,7 +101,7 @@
     ".opencode/agents/bkit-ship-update-docs.md": "70073412c32361400b1a0f0016fcbb7c68fc83929c9914eaa370f53e25ae794d",
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
-    ".opencode/commands/bkit-auto.md": "42022a47aaa89856f5180de65bd6c1d9579a915677c20b750911ddf01832eda2",
+    ".opencode/commands/bkit-auto.md": "f025cb5f4bdea11f129a3675498e01fba4141872346874081a62dac03ebe799d",
     ".opencode/commands/bkit-build.md": "b31b4f133804e0501c0fdde55d3038077ad084335a10a9e806f12b729b5ffa87",
     ".opencode/commands/bkit-debug.md": "5df4606b29c9295f4267299e478f9d9247e581faab63612d312054014a32e757",
     ".opencode/commands/bkit-design.md": "0c2d8f113a4894d9e28527c3ac842e9a3e341cb6ec6716bc4412b239f43ad097",
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index 3ef837804..3dfa3a8ae 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -94,14 +94,14 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    "{BKIT}" runs context --phase="{PHASE}" --arg="{ARG}"
    ```
    Hold `phase` as `PHASE`, `mode` as `MODE`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `issueId` as `ISSUE_ID`, `fid` as `FID`, `prNumber` as `PR_NUMBER`, `branch` as `BRANCH`, `headSha` as `HEAD_SHA`, `prUrl` as `PR_URL`, `runId` as `RUN_ID`, `ref` as `REF` (`null` → empty).
-4. Comment. `MODE` = BRIEF drops `--tree`, `--pr-number`, `--pr-url`, `--run-id`. `MODE` = CI_DEV drops `--pr-number`, `--pr-url`, `--run-id`:
+4. Comment. Drop `--tree`, `--pr-number`, `--pr-url` for `MODE` = `BRIEF`, `--pr-number`, `--pr-url` for `CI_DEV`, and `--run-id` when empty:
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=auto --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Phase={PHASE} --owner-repo={OWNER_REPO} --tree={BRANCH} --pr-number={PR_NUMBER} --pr-url={PR_URL} --run-id={RUN_ID} --session-dir="{SESSION_DIR}"
    ```
 
 ### 🔒 Gate 1 — Start Workflow
 
-`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for each of `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `RUN_ID`, `FID` when `MODE` = CI, and for each of `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
+`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `FID` (and `RUN_ID` when held) when `MODE` = CI, and for `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
 
 ```bash
 "{BKIT}" steps gate --workflow=auto --step=auto-start-workflow --placeholder=PHASE={PHASE} --placeholder=MODE={MODE} --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=OWNER={OWNER} --placeholder=REPO={REPO} {MODE_PLACEHOLDERS}
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index 39fa93395..5d696a0d5 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -93,14 +93,14 @@ Auto — Phase-routed dispatch of any bkit phase
    "{BKIT}" runs context --phase="{PHASE}" --arg="{ARG}"
    ```
    Hold `phase` as `PHASE`, `mode` as `MODE`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `issueId` as `ISSUE_ID`, `fid` as `FID`, `prNumber` as `PR_NUMBER`, `branch` as `BRANCH`, `headSha` as `HEAD_SHA`, `prUrl` as `PR_URL`, `runId` as `RUN_ID`, `ref` as `REF` (`null` → empty).
-4. Comment. `MODE` = BRIEF drops `--tree`, `--pr-number`, `--pr-url`, `--run-id`. `MODE` = CI_DEV drops `--pr-number`, `--pr-url`, `--run-id`:
+4. Comment. Drop `--tree`, `--pr-number`, `--pr-url` for `MODE` = `BRIEF`, `--pr-number`, `--pr-url` for `CI_DEV`, and `--run-id` when empty:
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=auto --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Phase={PHASE} --owner-repo={OWNER_REPO} --tree={BRANCH} --pr-number={PR_NUMBER} --pr-url={PR_URL} --run-id={RUN_ID} --session-dir="{SESSION_DIR}"
    ```
 
 ### 🔒 Gate 1 — Start Workflow
 
-`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for each of `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `RUN_ID`, `FID` when `MODE` = CI, and for each of `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
+`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `FID` (and `RUN_ID` when held) when `MODE` = CI, and for `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
 
 ```bash
 "{BKIT}" steps gate --workflow=auto --step=auto-start-workflow --placeholder=PHASE={PHASE} --placeholder=MODE={MODE} --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=OWNER={OWNER} --placeholder=REPO={REPO} {MODE_PLACEHOLDERS}
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index a305425c1..af82d92fe 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -97,14 +97,14 @@ $ARGUMENTS
    "{BKIT}" runs context --phase="{PHASE}" --arg="{ARG}"
    ```
    Hold `phase` as `PHASE`, `mode` as `MODE`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `issueId` as `ISSUE_ID`, `fid` as `FID`, `prNumber` as `PR_NUMBER`, `branch` as `BRANCH`, `headSha` as `HEAD_SHA`, `prUrl` as `PR_URL`, `runId` as `RUN_ID`, `ref` as `REF` (`null` → empty).
-4. Comment. `MODE` = BRIEF drops `--tree`, `--pr-number`, `--pr-url`, `--run-id`. `MODE` = CI_DEV drops `--pr-number`, `--pr-url`, `--run-id`:
+4. Comment. Drop `--tree`, `--pr-number`, `--pr-url` for `MODE` = `BRIEF`, `--pr-number`, `--pr-url` for `CI_DEV`, and `--run-id` when empty:
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=auto --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Phase={PHASE} --owner-repo={OWNER_REPO} --tree={BRANCH} --pr-number={PR_NUMBER} --pr-url={PR_URL} --run-id={RUN_ID} --session-dir="{SESSION_DIR}"
    ```
 
 ### 🔒 Gate 1 — Start Workflow
 
-`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for each of `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `RUN_ID`, `FID` when `MODE` = CI, and for each of `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
+`{MODE_PLACEHOLDERS}` = `--placeholder=ISSUE_ID={ISSUE_ID}` when the tracker is wired. Add `--placeholder=` for `PR_NUMBER`, `PR_URL`, `BRANCH`, `HEAD_SHA`, `FID` (and `RUN_ID` when held) when `MODE` = CI, and for `FID`, `BRANCH`, `HEAD_SHA` when `MODE` = CI_DEV:
 
 ```bash
 "{BKIT}" steps gate --workflow=auto --step=auto-start-workflow --placeholder=PHASE={PHASE} --placeholder=MODE={MODE} --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=OWNER={OWNER} --placeholder=REPO={REPO} {MODE_PLACEHOLDERS}
diff --git a/DETAILS.md b/DETAILS.md
index 4d6ee8137..ec7be210c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2779 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2787 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,8 +357,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|651| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|540| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|169| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/runs.js b/dist/commands/workflow/runs.js
index 8cd3af16e..8f6267a93 100644
--- a/dist/commands/workflow/runs.js
+++ b/dist/commands/workflow/runs.js
@@ -36,6 +36,7 @@ import { restateOutcome } from "./run-facts.js";
 import { extraField, readRuns, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
 import { attempt, issueRef, readLabels, trackerTarget } from "./tracker.js";
+import { hasAnsweredWaitingPause } from "./workflows.js";
 const GH_MISSING = "gh is not on PATH — use the mapped GitHub MCP tool instead";
 /** Not JSON reads as undefined: every caller treats that as an API error, distinct from an empty answer. */
 function jsonOrUndefined(raw) {
@@ -2417,16 +2418,20 @@ async function runContext(ctx) {
         (!wantsFailed ||
             (r.status === "completed" && FAILED_CONCLUSIONS.includes(text(r.conclusion)))));
     out.runId = run?.databaseId === undefined ? null : String(run.databaseId);
-    if (out.runId === null) {
-        ctx.log(`no ${wantsFailed ? "failed " : ""}CI run of ${testWorkflow.declared ? testWorkflow.ciWorkflow : "any workflow"} at ${headSha} on ${branch}`);
-        ctx.emit(out);
-        return EXIT_NO_RUN_ID;
-    }
     // The PR-body marker first, the feat/{FID} branch as the fallback.
     const markerTracker = tracker;
     const viaMarker = fromMarker(str(ctx.flags.marker) ?? text(pr.body), markerTracker);
     const viaBranch = viaMarker ? null : fromBranch(branch, markerTracker);
     const parsed = viaMarker ?? (viaBranch?.ok ? viaBranch.parsed : null);
+    const resumedDebugWait = out.runId === null &&
+        wantsFailed &&
+        parsed !== null &&
+        hasAnsweredWaitingPause(ctx.cwd, parsed.fid, "debug", branch);
+    if (out.runId === null && !resumedDebugWait) {
+        ctx.log(`no ${wantsFailed ? "failed " : ""}CI run of ${testWorkflow.declared ? testWorkflow.ciWorkflow : "any workflow"} at ${headSha} on ${branch}`);
+        ctx.emit(out);
+        return EXIT_NO_RUN_ID;
+    }
     if (!parsed) {
         ctx.log(viaBranch && !viaBranch.ok ? viaBranch.why : "no FID in the PR-body marker or the branch");
         ctx.emit(out);
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 478b3c104..2655015ee 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -49,7 +49,7 @@ import { DECISION_LAYOUT, decisionItems, hasOwnerPlanReview, openDecision, optio
 import { highestVersion } from "./plan-versions.js";
 import { mergePr, probePr } from "./prs.js";
 import { FEATURE_STATUS } from "./roadmap.js";
-import { EXIT_NO_STATUS, WORKFLOW_FLAG, positiveInt, readRuns, readStatusEvents, readStatusRows, str, } from "./status.js";
+import { EXIT_NO_STATUS, WORKFLOW_FLAG, positiveInt, readRuns, readStatusEvents, readStatusRows, readStatusRowsAt, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, attempt, commentFileOf, postForVerb, commentDiagnostic, sessionPublication, issueRef, readLabels, redact, runActionKey, skipOf, trackerTarget, writeLabels, } from "./tracker.js";
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
@@ -1343,22 +1343,28 @@ function findLastIndex(items, predicate) {
     return -1;
 }
 /** Project one current run's pause without writing or changing its answer authority. */
-function waitingPause(tree, file, fid, workflow, events) {
+function waitingPause(tree, file, fid, workflow, events, opts) {
     const runs = fold(events);
     const run = lastRun(runs, workflow);
     if (run?.status !== "IN_PROGRESS")
         return null;
-    const allRows = readStatusRows(file);
+    const allRows = opts?.allRows ?? readStatusRows(file);
     const rows = activeRunStatusRows(allRows, workflow, { includeWorkflowless: false });
     const boundManaged = managedRunFor(tree, fid) !== null;
     const read = (rel) => {
+        if (opts?.ref !== undefined) {
+            const shown = runGit(tree, ["show", `${opts.ref}:${rel.split(path.sep).join("/")}`]);
+            return shown.ok ? shown.stdout : null;
+        }
         const abs = path.resolve(tree, rel);
         return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
     };
     const currentRun = runNumber(runs, workflow);
-    const decision = openDecision(path.dirname(file), tree, workflow, currentRun, run.steps
-        .filter((step) => step.step === `${workflow}-decision`)
-        .flatMap((step) => step.artifacts));
+    const decision = opts?.ref !== undefined
+        ? null
+        : openDecision(path.dirname(file), tree, workflow, currentRun, run.steps
+            .filter((step) => step.step === `${workflow}-decision`)
+            .flatMap((step) => step.artifacts));
     const handoverRel = path.join(path.dirname(path.relative(tree, file)), `${workflow}-handover.md`);
     const handoverText = read(handoverRel);
     const handover = handoverText === null ? null : handoverRel;
@@ -1387,14 +1393,15 @@ function waitingPause(tree, file, fid, workflow, events) {
             if (row.by === "worker") {
                 if (row.deferred || row.rejected)
                     return false;
-                if (loop !== undefined && item.n === 1)
-                    return false;
                 if (item.recommended === null)
                     return false;
                 const answer = optionAnswer(String(row.answer), item.options);
                 if (/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(answer))
                     return false;
                 const choice = answer.split(" — ")[0]?.trim() ?? "";
+                if (loop !== undefined && item.n === 1) {
+                    return choice === "Decide" && item.recommended === "Decide";
+                }
                 return (choice === item.recommended || (item.recommended === "Accept" && /^Accept\b/.test(choice)));
             }
             if (row.by !== "manager" || !boundManaged)
@@ -1419,12 +1426,13 @@ function waitingPause(tree, file, fid, workflow, events) {
             (loopSettled || answeredItems.every(isContinuation));
         const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
         const lastStepDone = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "step-done");
+        const lastDecisionCounts = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "decision-counts" && sameFile(row));
+        const markerFloor = Math.max(lastStepDone, lastDecisionCounts);
         const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
-        const hasPauseMarker = findLastIndex(activeAll, (row) => (row.workflow === workflow &&
-            (row.type === "owner-pause" || row.type === "question-handover")) ||
+        const hasPauseMarker = findLastIndex(activeAll, (row) => (row.workflow === workflow && row.type === "question-handover") ||
             (row.type === "engine-action" &&
                 typeof row.key === "string" &&
-                row.key.startsWith(actionPrefix))) > lastStepDone;
+                row.key.startsWith(actionPrefix))) > markerFloor;
         if (answered && (handover === null || !hasPauseMarker))
             return null;
         const loopQuestion = typeof loop?.question === "string" ? loop.question.trim() : "";
@@ -1466,41 +1474,53 @@ function waitingPause(tree, file, fid, workflow, events) {
     const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
     const lastStepDone = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "step-done");
     const ownerPauseIndex = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "owner-pause");
+    const isWorkerStopDecision = (row) => row.workflow === workflow &&
+        row.type === "decision-answer" &&
+        row.by === "worker" &&
+        /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""));
+    const workerStopIndex = findLastIndex(activeAll, isWorkerStopDecision);
     const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
     const headlessPauseIndex = findLastIndex(activeAll, (row) => (row.workflow === workflow && row.type === "question-handover") ||
         (row.type === "engine-action" &&
             typeof row.key === "string" &&
             row.key.startsWith(actionPrefix)) ||
-        (row.workflow === workflow &&
-            row.type === "decision-answer" &&
-            row.by === "worker" &&
-            /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""))));
+        isWorkerStopDecision(row));
     const latestPause = Math.max(ownerPauseIndex, headlessPauseIndex);
     const pauseIndex = latestPause > lastStepDone ? latestPause : -1;
     if (pauseIndex < 0)
         return null;
     const pause = activeAll[pauseIndex];
-    const headlessDecision = pause.type === "owner-pause"
-        ? undefined
-        : activeAll
-            .slice(lastStepDone + 1)
-            .filter((row) => row.workflow === workflow &&
-            row.type === "decision-answer" &&
-            typeof row.point === "string")
-            .at(-1);
-    const point = typeof pause.point === "string"
-        ? pause.point
-        : typeof headlessDecision?.point === "string"
-            ? headlessDecision.point
-            : workflow === "ship" && (pause.reason === "merge" || pause.type !== "owner-pause")
+    const effectiveOwnerPause = ownerPauseIndex > lastStepDone && ownerPauseIndex > workerStopIndex
+        ? activeAll[ownerPauseIndex]
+        : undefined;
+    const headlessDecision = workerStopIndex > lastStepDone && workerStopIndex > ownerPauseIndex
+        ? activeAll[workerStopIndex]
+        : undefined;
+    const point = effectiveOwnerPause !== undefined
+        ? typeof effectiveOwnerPause.point === "string"
+            ? effectiveOwnerPause.point
+            : workflow === "ship" && effectiveOwnerPause.reason === "merge"
                 ? "ship.merge"
-                : workflow === "debug" && (pause.reason === "loop" || pause.type !== "owner-pause")
+                : workflow === "debug" && effectiveOwnerPause.reason === "loop"
                     ? rows.some((row) => row.type === "workflow-meta" && row.debugMode === "SOAK")
                         ? "debug.soak"
                         : "debug.fix"
-                    : null;
-    const managerEligible = pause.type === "owner-pause"
-        ? pause.reason === "loop" || pause.reason === "merge" || pause.reason === "foreign-path"
+                    : null
+        : typeof pause.point === "string"
+            ? pause.point
+            : typeof headlessDecision?.point === "string"
+                ? headlessDecision.point
+                : workflow === "ship"
+                    ? "ship.merge"
+                    : workflow === "debug"
+                        ? rows.some((row) => row.type === "workflow-meta" && row.debugMode === "SOAK")
+                            ? "debug.soak"
+                            : "debug.fix"
+                        : null;
+    const managerEligible = effectiveOwnerPause !== undefined
+        ? effectiveOwnerPause.reason === "loop" ||
+            effectiveOwnerPause.reason === "merge" ||
+            effectiveOwnerPause.reason === "foreign-path"
         : typeof headlessDecision?.point === "string" &&
             (headlessDecision.point === "ship.merge" ||
                 headlessDecision.point === "debug.fix" ||
@@ -1513,9 +1533,11 @@ function waitingPause(tree, file, fid, workflow, events) {
             return false;
         if (row.point !== undefined && row.point !== point)
             return false;
-        for (const key of ["file", "q", "question"])
-            if (row[key] !== undefined && row[key] !== pause[key])
+        for (const key of ["file", "q", "question"]) {
+            const expected = pause[key] ?? effectiveOwnerPause?.[key];
+            if (row[key] !== undefined && row[key] !== expected)
                 return false;
+        }
         if (row.by === undefined || row.by === "owner")
             return row.assumed !== true;
         return (row.by === "manager" &&
@@ -1540,6 +1562,80 @@ function waitingPause(tree, file, fid, workflow, events) {
         handover,
     };
 }
+function aheadOriginDev(root) {
+    if (git(root, ["rev-parse", "--verify", "origin/dev"]) === null)
+        return null;
+    if (runGit(root, ["merge-base", "--is-ancestor", "origin/dev", "HEAD"]).ok)
+        return null;
+    return "origin/dev";
+}
+function refStatusFiles(root, ref) {
+    const listed = runGit(root, ["ls-tree", "-r", "--name-only", ref, "--", "docs/plans"]);
+    if (!listed.ok)
+        return [];
+    return listed.stdout
+        .split("\n")
+        .map((line) => line.trim())
+        .filter((line) => /^docs\/plans\/[0-9]{6}\/logs\/[^/]+\/status\.jsonl$/.test(line));
+}
+function monthBucketsFromRef(root, ref, fid) {
+    const suffix = `/logs/${fid}/status.jsonl`;
+    const months = refStatusFiles(root, ref)
+        .filter((rel) => rel.endsWith(suffix))
+        .map((rel) => rel.slice("docs/plans/".length, "docs/plans/".length + 6));
+    return [...new Set(months)].sort().reverse();
+}
+function loggedFromRef(root, ref, issue) {
+    const target = issue.toLowerCase();
+    const fids = new Set();
+    for (const rel of refStatusFiles(root, ref)) {
+        const match = /^docs\/plans\/[0-9]{6}\/logs\/([^/]+)\/status\.jsonl$/.exec(rel);
+        if (!match)
+            continue;
+        const candidate = match[1];
+        if (issueIdOf(candidate, "any")?.toLowerCase() === target)
+            fids.add(candidate);
+    }
+    return [...fids];
+}
+/** True when `workflow` for `fid` holds an answered waiting pause in its worktree, checkout, or branch ref. */
+export function hasAnsweredWaitingPause(cwd, fid, workflow, branch) {
+    const root = repoRoot(cwd);
+    const checkout = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+    const trees = [...new Set([resolveFeatureWorktree(root, fid), checkout, root])];
+    const bucketTree = trees.find((candidate) => monthBuckets(candidate, fid).some((m) => fs.existsSync(path.join(candidate, statusRelPath(m, fid))))) ??
+        trees.find((candidate) => monthBuckets(candidate, fid).length > 0) ??
+        root;
+    if (monthBuckets(bucketTree, fid).length > 0) {
+        const rel = statusRelPath(resolveMonth(bucketTree, fid, undefined), fid);
+        const tree = trees.find((candidate) => fs.existsSync(path.join(candidate, rel)));
+        if (tree !== undefined) {
+            const file = path.join(tree, rel);
+            const events = readStatusEvents(file);
+            const pause = waitingPause(tree, file, fid, workflow, events);
+            if (pause?.answered === true)
+                return true;
+        }
+    }
+    const ref = branch !== undefined && git(root, ["rev-parse", "--verify", `origin/${branch}`]) !== null
+        ? `origin/${branch}`
+        : null;
+    if (ref === null)
+        return false;
+    const refMonths = monthBucketsFromRef(root, ref, fid);
+    if (refMonths.length === 0)
+        return false;
+    const rel = statusRelPath(refMonths[0], fid);
+    if (!runGit(root, ["cat-file", "-e", `${ref}:${rel}`]).ok)
+        return false;
+    const file = path.join(root, rel);
+    const allRows = readStatusRowsAt(file, ref);
+    const pause = waitingPause(root, file, fid, workflow, allRows, {
+        ref,
+        allRows,
+    });
+    return pause?.answered === true;
+}
 function waitingVerb(ctx) {
     const nonEmpty = (value) => {
         const text = str(value)?.trim();
@@ -1547,6 +1643,7 @@ function waitingVerb(ctx) {
     };
     const root = repoRoot(ctx.cwd);
     const checkout = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+    const upstreamDev = aheadOriginDev(root);
     const hint = workflowName(nonEmpty(ctx.flags.workflow) ?? nonEmpty(ctx.flags.phase) ?? "build");
     const tracker = readIssueTracker(root);
     const bareIssueRe = /^#?([0-9]+)$|^([A-Z][A-Z0-9]*-[0-9]+)$/;
@@ -1578,7 +1675,11 @@ function waitingVerb(ctx) {
     const searchTrees = [...new Set([...explicitWorktree, checkout, root, ...linkedWorktrees])];
     let fid = rawFid && !fidIsBareIssue ? rawFid : namedFid(arg, searchTrees);
     if (!fid && issue) {
-        const candidates = [...new Set(searchTrees.flatMap((tree) => logged(tree, issue)))];
+        const diskCandidates = searchTrees.flatMap((tree) => logged(tree, issue));
+        const refCandidates = diskCandidates.length === 0 && upstreamDev !== null
+            ? loggedFromRef(root, upstreamDev, issue)
+            : [];
+        const candidates = [...new Set([...diskCandidates, ...refCandidates])];
         if (candidates.length === 1)
             fid = candidates[0];
         else if (candidates.length === 0 && ctx.flags.checkAnswered !== true) {
@@ -1610,35 +1711,72 @@ function waitingVerb(ctx) {
         : (trees.find((candidate) => monthBuckets(candidate, fid).some((m) => fs.existsSync(path.join(candidate, statusRelPath(m, fid))))) ??
             trees.find((candidate) => monthBuckets(candidate, fid).length > 0) ??
             root);
-    const month = resolveMonth(bucketTree, fid, explicitMonth);
+    const refMonths = explicitMonth === undefined && upstreamDev !== null
+        ? monthBucketsFromRef(root, upstreamDev, fid)
+        : [];
+    const month = explicitMonth !== undefined
+        ? explicitMonth
+        : monthBuckets(bucketTree, fid).length > 0
+            ? resolveMonth(bucketTree, fid, undefined)
+            : (refMonths[0] ?? resolveMonth(bucketTree, fid, undefined));
     const rel = statusRelPath(month, fid);
     const tree = trees.find((tree) => fs.existsSync(path.join(tree, rel)));
-    if (tree === undefined) {
-        if (ctx.flags.checkAnswered !== true) {
-            ctx.emit({
-                waiting: false,
-                answered: false,
-                workflow: hint,
-                fid,
-                issue: issue ?? null,
-                question: null,
-                handover: null,
-            });
-            return EXIT.OK;
+    const readRefPauses = (ref) => {
+        if (!runGit(root, ["cat-file", "-e", `${ref}:${rel}`]).ok)
+            return null;
+        const file = path.join(root, rel);
+        const allRows = readStatusRowsAt(file, ref);
+        const events = allRows;
+        const names = [...new Set([hint, ...fold(events).map((run) => run.workflow)])];
+        return names
+            .map((workflow) => waitingPause(root, file, fid, workflow, events, { ref, allRows }))
+            .filter((pause) => pause !== null);
+    };
+    let pauses;
+    let scrubTree = tree ?? root;
+    if (tree !== undefined) {
+        const file = path.join(tree, rel);
+        const events = readStatusEvents(file);
+        const names = [...new Set([hint, ...fold(events).map((run) => run.workflow)])];
+        pauses = names
+            .map((workflow) => waitingPause(tree, file, fid, workflow, events))
+            .filter((pause) => pause !== null);
+        if (pauses.length === 0 && upstreamDev !== null) {
+            const branch = git(tree, ["branch", "--show-current"]) ?? "";
+            if (branch === "" || isSharedBranch(branch)) {
+                const refPauses = readRefPauses(upstreamDev);
+                if (refPauses !== null && refPauses.length > 0) {
+                    pauses = refPauses;
+                    scrubTree = root;
+                }
+            }
         }
-        throw new CommandError(EXIT_NO_STATUS, `${rel} does not exist`);
     }
-    const file = path.join(tree, rel);
-    const events = readStatusEvents(file);
-    const names = [...new Set([hint, ...fold(events).map((run) => run.workflow)])];
-    const pauses = names
-        .map((workflow) => waitingPause(tree, file, fid, workflow, events))
-        .filter((pause) => pause !== null);
+    else {
+        const refPauses = upstreamDev === null ? null : readRefPauses(upstreamDev);
+        if (refPauses === null) {
+            if (ctx.flags.checkAnswered !== true) {
+                ctx.emit({
+                    waiting: false,
+                    answered: false,
+                    workflow: hint,
+                    fid,
+                    issue: issue ?? null,
+                    question: null,
+                    handover: null,
+                });
+                return EXIT.OK;
+            }
+            throw new CommandError(EXIT_NO_STATUS, `${rel} does not exist`);
+        }
+        pauses = refPauses;
+        scrubTree = root;
+    }
     const current = pauses.length === 1 ? pauses[0] : null;
     const waiting = pauses.length > 1 || (current !== null && !current.answered);
     const rawQuestion = current?.question ??
         (pauses.length > 1 ? pauses.map((pause) => pause.question).join("\n\n") : null);
-    const question = rawQuestion === null ? null : scrubSecrets(redact(rawQuestion), tree);
+    const question = rawQuestion === null ? null : scrubSecrets(redact(rawQuestion), scrubTree);
     ctx.emit({
         waiting,
         answered: current?.answered ?? false,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 76db78bf3..6e3192d9f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2779 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2787 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,8 +135,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|651| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|540| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|169| n_bkit_core_engine_shared
@@ -290,7 +290,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_issues["issues<br/>50 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_issues["issues<br/>51 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_junit["junit<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
@@ -318,7 +318,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>125 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>132 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>93 symbols · 1 files"]
       end
     end
@@ -362,7 +362,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|92| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|101| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|60| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
@@ -371,19 +371,19 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|51| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_workflows -->|45| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tests_base -->|39| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|38| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|36| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_checks_tips_catalogue -->|30| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
@@ -391,12 +391,12 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|28| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_decisions -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_summary -->|26| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_run_facts -->|24| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
@@ -411,6 +411,7 @@ flowchart LR
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_counters -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
+  n_bkit_core_engine_commands_workflow_workflows -->|21| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -423,7 +424,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
+  n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
@@ -457,6 +458,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|14| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_status -->|14| n_bkit_core_engine_commands_workflow_review_findings
+  n_bkit_core_engine_commands_workflow_workflows -->|14| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
@@ -510,6 +512,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_install_modules_antigravity -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_claude -->|10| n_bkit_core_engine_install_modules_core
@@ -536,7 +539,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
-  n_bkit_core_engine_commands_workflow_workflows -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_codex -->|9| n_bkit_core_engine_shared_package_roots
@@ -598,7 +600,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
-  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
@@ -641,7 +642,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
-  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_fids
+  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_ci_ci
   n_bkit_core_engine_install_cloud_env -->|6| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_cloud_env -->|6| n_bkit_core_engine_install_placeholders
@@ -874,8 +875,8 @@ flowchart LR
   linkStyle 95 stroke:#59636e,stroke-width:6px
   linkStyle 96 stroke:#59636e,stroke-width:6px
   linkStyle 97 stroke:#59636e,stroke-width:6px
-  linkStyle 98 stroke:#59636eb3,stroke-width:3px
-  linkStyle 99 stroke:#59636eb3,stroke-width:3px
+  linkStyle 98 stroke:#59636e,stroke-width:6px
+  linkStyle 99 stroke:#59636e,stroke-width:6px
   linkStyle 100 stroke:#59636eb3,stroke-width:3px
   linkStyle 101 stroke:#59636eb3,stroke-width:3px
   linkStyle 102 stroke:#59636eb3,stroke-width:3px
@@ -972,8 +973,8 @@ flowchart LR
   linkStyle 193 stroke:#59636eb3,stroke-width:3px
   linkStyle 194 stroke:#59636eb3,stroke-width:3px
   linkStyle 195 stroke:#59636eb3,stroke-width:3px
-  linkStyle 196 stroke:#59636e80,stroke-width:2px
-  linkStyle 197 stroke:#59636e80,stroke-width:2px
+  linkStyle 196 stroke:#59636eb3,stroke-width:3px
+  linkStyle 197 stroke:#59636eb3,stroke-width:3px
   linkStyle 198 stroke:#59636e80,stroke-width:2px
   linkStyle 199 stroke:#59636e80,stroke-width:2px
   linkStyle 200 stroke:#59636e80,stroke-width:2px
@@ -1068,6 +1069,7 @@ flowchart LR
   linkStyle 289 stroke:#59636e80,stroke-width:2px
   linkStyle 290 stroke:#59636e80,stroke-width:2px
   linkStyle 291 stroke:#59636e80,stroke-width:2px
+  linkStyle 292 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
