diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 34afe9cd8..890805ea0 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -553,7 +553,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
    **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
 
-4. Write the input file — session prompt, issue text, plan (when present):
+4. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 35faae081..494b252cc 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -375,7 +375,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-3. Write the input file — session prompt, issue text, plan (when present):
+3. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index a7d45b7bb..94fc2b061 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -228,7 +228,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, then the issue text:
+4. Write the input file — session prompt, then the issue text, any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=design --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" || exit 1
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 613111252..2baac10b2 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -240,7 +240,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+4. Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index e49548513..3bca0c45f 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -260,7 +260,7 @@ Route:
   - Explain `reason` or unverified isolation.
   - Use text search within `searchRoot`.
 
-1. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=ship --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index aef6b91c0..1652776a8 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -552,7 +552,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
    **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
 
-4. Write the input file — session prompt, issue text, plan (when present):
+4. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index b6abc5244..6e24d1f63 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -374,7 +374,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-3. Write the input file — session prompt, issue text, plan (when present):
+3. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 703b624f5..7b46a0a3f 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -227,7 +227,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, then the issue text:
+4. Write the input file — session prompt, then the issue text, any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=design --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" || exit 1
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 4f7f76824..24d5c2925 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -239,7 +239,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+4. Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 15172441a..5eb278eec 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -260,7 +260,7 @@ Route:
   - Explain `reason` or unverified isolation.
   - Use text search within `searchRoot`.
 
-1. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=ship --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 106282be6..e9d8cb7e2 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -440,7 +440,7 @@ Start, fail, hand over, summarize and close a phase workflow run; promote and li
 | `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--escalate-declined` `--cause` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
 | `handover` | workflow | **`--workflow`** **`--fid`** `--month` `--question` `--no-comment` `--issue` `--label` `--push` `--flush` `--open-pr` `--ref` `--list-stray` `--worktree` `--owner-repo` `--post` | Keep a failed run's record: commit and push it on the feature branch, or land its logs and ledgers on dev (--push from dev / main, ship's --flush); print the handover comment. |
 | `close` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--pr-number` `--squash-sha` `--ref` `--owner-repo` `--outbox` `--record-step` `--message` `--label` `--verbose-ci-local` `--number` `--title` `--post` `--tree` `--ending` `--publish` `--flush` `--token` `--branch` `--session-dir` `--final-return` `--summary-file` `--summary` `--summary-missing` `--warning` `--line` `--suggest` | Grade compliance, workflow-done row, counter + outcome telemetry, report, artifact links; --flush lands ship's close on dev. |
-| `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
+| `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design, audit reports and any failed run's handover, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
 | `promote` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--resolve` | Design / plan close: the highest versioned draft becomes the canonical doc (anchor stamped, a changed canonical archived). |
 | `links` | workflow | **`--workflow`** **`--fid`** `--month` `--ref` `--owner-repo` `--outbox` `--number` `--title` `--post` | The feature's docs and this workflow's logs on a ref as markdown links; optionally the close comment. |
 | `summary` | workflow | **`--workflow`** **`--file`** `--plan` `--pr` `--publish` | The Summary step: write {workflow}-summary.md next to --file with the run's verdict, reasons and next command. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 53f6f7aaa..a36326d69 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -440,7 +440,7 @@ Start, fail, hand over, summarize and close a phase workflow run; promote and li
 | `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--escalate-declined` `--cause` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
 | `handover` | workflow | **`--workflow`** **`--fid`** `--month` `--question` `--no-comment` `--issue` `--label` `--push` `--flush` `--open-pr` `--ref` `--list-stray` `--worktree` `--owner-repo` `--post` | Keep a failed run's record: commit and push it on the feature branch, or land its logs and ledgers on dev (--push from dev / main, ship's --flush); print the handover comment. |
 | `close` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--pr-number` `--squash-sha` `--ref` `--owner-repo` `--outbox` `--record-step` `--message` `--label` `--verbose-ci-local` `--number` `--title` `--post` `--tree` `--ending` `--publish` `--flush` `--token` `--branch` `--session-dir` `--final-return` `--summary-file` `--summary` `--summary-missing` `--warning` `--line` `--suggest` | Grade compliance, workflow-done row, counter + outcome telemetry, report, artifact links; --flush lands ship's close on dev. |
-| `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
+| `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design, audit reports and any failed run's handover, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
 | `promote` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--resolve` | Design / plan close: the highest versioned draft becomes the canonical doc (anchor stamped, a changed canonical archived). |
 | `links` | workflow | **`--workflow`** **`--fid`** `--month` `--ref` `--owner-repo` `--outbox` `--number` `--title` `--post` | The feature's docs and this workflow's logs on a ref as markdown links; optionally the close comment. |
 | `summary` | workflow | **`--workflow`** **`--file`** `--plan` `--pr` `--publish` | The Summary step: write {workflow}-summary.md next to --file with the run's verdict, reasons and next command. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 0e74d345c..f689c38a1 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -660,6 +660,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
 - `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
+- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3dd40d2e3..9060ca898 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5101,6 +5101,204 @@ describe("bkit workflows input", () => {
     expect(text).toBe(PROMPT);
     expect(r.json).toMatchObject({ bytes: Buffer.byteLength(PROMPT) });
   });
+
+  const hour = (h: number) => `2026-07-01T${String(h).padStart(2, "0")}:00:00Z`;
+  const started = (workflow: string, h: number) => ({
+    type: "workflow-started",
+    workflow,
+    at: hour(h),
+  });
+  const failed = (workflow: string, h: number) => ({
+    type: "workflow-failed",
+    workflow,
+    at: hour(h),
+  });
+  const done = (workflow: string, h: number) => ({ type: "workflow-done", workflow, at: hour(h) });
+  const STATUS = `${REL}/status.jsonl`;
+  const handoverOf = (workflow: string) => `${REL}/${workflow}-handover.md`;
+  /** Markdown of its own, with trailing newlines the section drops. */
+  const HANDOVER =
+    "# Handover\n\n## What was tried\n\n- `pnpm build` failed: $& \\n stays as typed.\n\n" +
+    "## Do not roll back\n\n```sh\ngit log -1\n```";
+  const section = (workflow: string, date: string, body = HANDOVER) =>
+    `## Handover — ${handoverOf(workflow)} — ${date}\n\n${body}\n`;
+  const committed = (h: number) => `last committed ${new Date(hour(h)).toISOString()}`;
+  const UNCOMMITTED = "uncommitted changes, newer than any commit";
+  /** An uncommitted handover last written at hour `h`. */
+  const writtenAt = (cwd: string, workflow: string, h: number) => {
+    write(cwd, handoverOf(workflow), `${HANDOVER}\n\n`);
+    const at = new Date(hour(h));
+    fs.utimesSync(path.join(cwd, handoverOf(workflow)), at, at);
+  };
+  const committedHandover = (cwd: string, workflow: string, h: number) => {
+    write(cwd, handoverOf(workflow), `${HANDOVER}\n\n`);
+    commitAt(cwd, handoverOf(workflow), hour(h));
+  };
+  const inputOf = async (cwd: string, workflow: string, ...extra: string[]) => {
+    const r = await run(cwd, input(workflow, ...extra));
+    expect(r.code).toBe(0);
+    const text = fs.readFileSync(path.join(cwd, REL, `${workflow}-input-2.md`), "utf-8");
+    expect(r.json).toMatchObject({ bytes: Buffer.byteLength(text) });
+    return { text, err: r.err };
+  };
+
+  it("the next input holds the failed run's handover word for word under a dated heading", async () => {
+    const afterBuild = withIssue();
+    write(
+      afterBuild,
+      STATUS,
+      jsonl([started("build", 2), failed("build", 4), started("debug", 5)]),
+    );
+    committedHandover(afterBuild, "build", 3);
+    expect((await inputOf(afterBuild, "debug")).text).toBe(
+      `${PROMPT}\n${section("build", committed(3))}`,
+    );
+
+    // Plan again after a failed plan: after the audit reports, before the grill text.
+    const afterPlan = withIssue();
+    write(afterPlan, STATUS, jsonl([started("plan", 2), failed("plan", 4), started("plan", 5)]));
+    writtenAt(afterPlan, "plan", 3);
+    write(afterPlan, "docs/audits/a.md", "A report\n");
+    write(afterPlan, `${REL}/plan-grill-2.md`, GRILL);
+    expect((await inputOf(afterPlan, "plan", "--audit=docs/audits/a.md")).text).toBe(
+      `${PROMPT}\n` +
+        `## Audit Report — docs/audits/a.md — ${UNCOMMITTED}\n\nA report\n\n` +
+        `${section("plan", UNCOMMITTED)}\n${GRILL}`,
+    );
+  });
+
+  it("the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one", async () => {
+    const failedBuild = [started("build", 2), failed("build", 4)];
+
+    // Current: dated the same instant the failed run started, so not older than it.
+    const current = withIssue();
+    write(current, STATUS, jsonl(failedBuild));
+    committedHandover(current, "build", 2);
+    expect((await inputOf(current, "debug")).text).toBe(
+      `${PROMPT}\n${section("build", committed(2))}`,
+    );
+
+    // A later run of any workflow ended well.
+    const ended = withIssue();
+    write(ended, STATUS, jsonl([...failedBuild, started("debug", 5), done("debug", 6)]));
+    committedHandover(ended, "build", 3);
+    expect((await inputOf(ended, "debug")).text).toBe(PROMPT);
+
+    // Committed before the failed run started.
+    const older = withIssue();
+    write(older, STATUS, jsonl(failedBuild));
+    committedHandover(older, "build", 1);
+    expect((await inputOf(older, "debug")).text).toBe(PROMPT);
+
+    // Uncommitted, and written before the failed run started.
+    const olderFile = withIssue();
+    write(olderFile, STATUS, jsonl(failedBuild));
+    writtenAt(olderFile, "build", 1);
+    expect((await inputOf(olderFile, "debug")).text).toBe(PROMPT);
+
+    // The newest failed run wrote none; another workflow's earlier one is still there.
+    const earlier = withIssue();
+    write(earlier, STATUS, jsonl([started("plan", 0), failed("plan", 1), ...failedBuild]));
+    committedHandover(earlier, "plan", 1);
+    expect((await inputOf(earlier, "debug")).text).toBe(PROMPT);
+
+    // No start row for the failed run, so the handover cannot be dated against it.
+    const unstarted = withIssue();
+    write(unstarted, STATUS, jsonl([failed("build", 4)]));
+    committedHandover(unstarted, "build", 3);
+    expect((await inputOf(unstarted, "debug")).text).toBe(PROMPT);
+
+    // The done row is only in origin/dev's copy of status.jsonl.
+    const landed = withIssue();
+    write(landed, STATUS, jsonl([...failedBuild, started("debug", 5), done("debug", 6)]));
+    commitAt(landed, STATUS, hour(6));
+    git(landed, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    write(landed, STATUS, jsonl(failedBuild));
+    committedHandover(landed, "build", 3);
+    expect((await inputOf(landed, "debug")).text).toBe(PROMPT);
+
+    // A later run of the same workflow, still open, rewrote the file when it was stopped.
+    const rewritten = withIssue();
+    write(rewritten, STATUS, jsonl([...failedBuild, started("build", 5)]));
+    writtenAt(rewritten, "build", 5);
+    expect((await inputOf(rewritten, "debug")).text).toBe(PROMPT);
+  });
+
+  it("the next input takes a ship handover that is only on origin/dev", async () => {
+    const cwd = withIssue();
+    git(cwd, "checkout", "-q", "-b", "landed");
+    write(cwd, STATUS, jsonl([started("ship", 2), failed("ship", 4)]));
+    commitAt(cwd, STATUS, hour(4));
+    committedHandover(cwd, "ship", 3);
+    git(cwd, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    git(cwd, "checkout", "-q", "dev");
+    expect(fs.existsSync(path.join(cwd, handoverOf("ship")))).toBe(false);
+    // This branch's own copies are behind: an earlier done run, and another handover text.
+    write(cwd, STATUS, jsonl([started("plan", 0), done("plan", 1)]));
+    write(cwd, handoverOf("ship"), "An older ship handover.\n");
+
+    expect((await inputOf(cwd, "debug")).text).toBe(`${PROMPT}\n${section("ship", committed(3))}`);
+  });
+
+  it("without a handover every input stays the same", async () => {
+    const cwd = withIssue();
+    write(cwd, STATUS, jsonl([started("build", 2), failed("build", 4)]));
+    // An empty handover is no handover.
+    write(cwd, handoverOf("build"), "");
+    const today =
+      `${PROMPT}\n## Issue description — oldest\n\nThe ask.\n\n` +
+      "## Issue comment — posted 2026-10-01T00:00:00.000Z\n\nearlier\n\n" +
+      "## Issue comment — posted 2026-10-02T00:00:00.000Z\n\nlater\n";
+    const workflows = ["design", "plan", "build", "debug", "ship"];
+
+    for (const workflow of workflows) {
+      const { text, err } = await inputOf(cwd, workflow, ...ISSUE);
+      expect(text).toBe(today);
+      // This repo has no origin/dev ref: the run says so and goes on.
+      expect(err).toContain("cannot read origin/dev");
+    }
+
+    git(cwd, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    for (const workflow of workflows) {
+      const { text, err } = await inputOf(cwd, workflow, ...ISSUE);
+      expect(text).toBe(today);
+      expect(err).not.toContain("cannot read origin/dev");
+    }
+  });
+
+  it("a build started again after a failed build gets the handover start moved aside", async () => {
+    const failedBuild = jsonl([started("build", 2), failed("build", 4)]);
+    const moved = `${REL}/build-run-1/build-handover.md`;
+    const movedSection = (date: string) => `## Handover — ${moved} — ${date}\n\n${HANDOVER}\n`;
+
+    const again = withIssue();
+    write(again, STATUS, failedBuild);
+    committedHandover(again, "build", 3);
+    expect((await run(again, wf("start", "build"))).code).toBe(0);
+    expect(fs.existsSync(path.join(again, handoverOf("build")))).toBe(false);
+    expect((await inputOf(again, "build")).text).toBe(`${PROMPT}\n${movedSection(committed(3))}`);
+    // The move is committed: the date stays that of the failed run's own commit.
+    git(again, "add", "-A");
+    git(again, "commit", "-q", "-m", "moved");
+    expect((await inputOf(again, "debug")).text).toBe(`${PROMPT}\n${movedSection(committed(3))}`);
+    // Stopped while still open, the new run writes a handover of its own: none is added.
+    write(again, handoverOf("build"), "The open run's handover.\n");
+    expect((await inputOf(again, "debug")).text).toBe(PROMPT);
+
+    const uncommitted = withIssue();
+    write(uncommitted, STATUS, failedBuild);
+    writtenAt(uncommitted, "build", 3);
+    expect((await run(uncommitted, wf("start", "build"))).code).toBe(0);
+    expect((await inputOf(uncommitted, "build")).text).toBe(
+      `${PROMPT}\n${movedSection(UNCOMMITTED)}`,
+    );
+
+    const older = withIssue();
+    write(older, STATUS, failedBuild);
+    committedHandover(older, "build", 1);
+    expect((await run(older, wf("start", "build"))).code).toBe(0);
+    expect((await inputOf(older, "build")).text).toBe(PROMPT);
+  });
 });
 
 /** What `bkit tips --workflow=build` prints, under its heading; nothing when no tip fires. */
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 097401260..99cf1cdaf 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1741,9 +1741,13 @@ interface WaitingPause {
 }
 
 function readStatusRowsLenient(file: string): StatusRow[] {
-  if (!fs.existsSync(file)) return [];
+  return fs.existsSync(file) ? parseStatusRowsLenient(fs.readFileSync(file, "utf-8")) : [];
+}
+
+/** The typed rows of a status log's text; lines that do not parse are skipped. */
+function parseStatusRowsLenient(text: string): StatusRow[] {
   const rows: StatusRow[] = [];
-  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
+  for (const line of text.split("\n")) {
     const trimmed = line.trim();
     if (trimmed === "") continue;
     const parsed = parseJson(trimmed);
@@ -3702,13 +3706,15 @@ function utc(at: string | undefined): string | undefined {
 }
 
 /**
- * When a design or plan file last changed: the author date of its last commit (a
- * rebase keeps it, unlike the committer date), or undefined (newer than any commit) when the file
- * has uncommitted changes or no commit.
+ * When a file last changed: the author date of its last commit (a rebase keeps it,
+ * unlike the committer date), on `ref` when given. Without `ref`, undefined (newer
+ * than any commit) when the file has uncommitted changes or no commit.
  */
-function committedAt(cwd: string, rel: string): string | undefined {
-  if ((git(cwd, ["status", "--porcelain", "--", rel]) ?? "") !== "") return undefined;
-  return utc(git(cwd, ["log", "-1", "--format=%aI", "--", rel]) || undefined);
+function committedAt(cwd: string, rel: string, ref?: string): string | undefined {
+  if (ref === undefined && (git(cwd, ["status", "--porcelain", "--", rel]) ?? "") !== "")
+    return undefined;
+  const from = ref === undefined ? [] : [ref];
+  return utc(git(cwd, ["log", "-1", "--format=%aI", ...from, "--", rel]) || undefined);
 }
 
 const fileDate = (cwd: string, rel: string) => {
@@ -3735,6 +3741,95 @@ function newerThanPlan(cwd: string, plan: string | undefined, parts: IssuePart[]
   }).length;
 }
 
+/** A file's text on `ref`, relative to `cwd`; undefined when `ref` does not hold it. */
+function textAt(cwd: string, ref: string, name: string): string | undefined {
+  const shown = gitRaw(cwd, ["show", `${ref}:./${name}`]);
+  return shown.status === 0 ? shown.stdout : undefined;
+}
+
+/**
+ * The date of a handover `archiveBuildRun` moved out of `dir`: the author date of the
+ * last commit that wrote `name` there with this text, so the move itself never dates
+ * it. Undefined when no commit holds the text.
+ */
+function movedHandoverDate(dir: string, name: string, text: string): string | undefined {
+  const logged = git(dir, ["log", "-1", "--diff-filter=AM", "--format=%H %aI", "--", name]);
+  if (!logged) return undefined;
+  const [hash = "", at] = logged.split(" ");
+  return textAt(dir, hash, name)?.replace(/\s+$/, "") === text ? utc(at) : undefined;
+}
+
+/**
+ * The input section holding the handover of the feature's newest finished run, when
+ * that run failed and its handover is still its own, in `dir` or in the folder a later
+ * build start moved it to; null otherwise. Runs are read from `status` and from its
+ * copy on origin/dev.
+ */
+function failedRunHandover(ctx: RunContext, status: string): [string, string] | null {
+  const dir = path.dirname(status);
+  const ref = `origin/${DEV}`;
+  const local = readStatusRowsLenient(status);
+  const readable = git(dir, ["rev-parse", "--verify", "--quiet", ref]) !== null;
+  if (!readable)
+    ctx.log(`cannot read ${ref} — a finished run or a handover that is only there is left out`);
+  const shared = readable
+    ? parseStatusRowsLenient(textAt(dir, ref, path.basename(status)) ?? "")
+    : [];
+  const rows = [...local, ...shared];
+  const time = (row: StatusRow) => Date.parse(String(row.at));
+  const newest = (found: StatusRow[]) =>
+    found
+      .filter((r) => !Number.isNaN(time(r)))
+      .sort((a, b) => time(a) - time(b))
+      .at(-1);
+
+  const last = newest(
+    rows.filter((r) => r.type === "workflow-done" || r.type === "workflow-failed"),
+  );
+  if (last?.type !== "workflow-failed") return null;
+  const workflow = String(last.workflow);
+  if (!/^[a-z-]+$/.test(workflow)) return null;
+  const starts = rows.filter((r) => r.type === "workflow-started" && r.workflow === workflow);
+  const started = newest(starts.filter((r) => time(r) <= time(last)));
+  if (started === undefined) return null;
+
+  let name = `${workflow}-handover.md`;
+  const onlyShared = !local.some(
+    (r) => r.type === last.type && r.workflow === last.workflow && r.at === last.at,
+  );
+  const abs = path.join(dir, name);
+  let text: string | undefined;
+  let changed: string | undefined;
+  let date: string;
+  if (onlyShared) {
+    text = textAt(dir, ref, name)?.replace(/\s+$/, "");
+    changed = committedAt(dir, name, ref);
+    date = `last committed ${changed}`;
+  } else if (fs.existsSync(abs)) {
+    text = inputText(dir, name, "handover");
+    changed = committedAt(dir, name) ?? fs.statSync(abs).mtime.toISOString();
+    date = fileDate(dir, name);
+  } else {
+    if (workflow !== "build") return null;
+    const run = local.filter(
+      (r) => r.type === "workflow-started" && r.workflow === workflow && time(r) <= time(last),
+    ).length;
+    const moved = `build-run-${run}/${name}`;
+    if (!fs.existsSync(path.join(dir, moved))) return null;
+    text = inputText(dir, moved, "handover");
+    const at = movedHandoverDate(dir, name, text);
+    changed = at ?? fs.statSync(path.join(dir, moved)).mtime.toISOString();
+    date = at === undefined ? "uncommitted changes, newer than any commit" : `last committed ${at}`;
+    name = moved;
+  }
+  if (!text || changed === undefined) return null;
+  const at = Date.parse(changed);
+  // A stop in a later, still open run of the same workflow rewrites the file.
+  if (at < time(started) || starts.some((r) => time(r) > time(last) && time(r) <= at)) return null;
+  const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
+  return [`Handover — ${prefix}${name} — ${date}`, text];
+}
+
 function inputVerb(ctx: RunContext): number {
   const workflow = workflowName(String(ctx.flags.workflow));
   const fid = String(ctx.flags.fid);
@@ -3772,12 +3867,14 @@ function inputVerb(ctx: RunContext): number {
     sections.push([`Audit Report — ${audit} — ${fileDate(ctx.cwd, audit)}`, text]);
   }
   const abs = path.join(path.dirname(status), `${workflow}-input-${run}.md`);
+  fs.mkdirSync(path.dirname(abs), { recursive: true });
+  const handover = failedRunHandover(ctx, status);
+  if (handover !== null) sections.push(handover);
   const grill = path.join(path.dirname(status), `${workflow}-grill-${run}.md`);
   const sectionText = sections.map(([h, text]) => `## ${h}\n\n${text}\n`).join("\n");
   const body = fs.existsSync(grill)
     ? `${sectionText}\n${fs.readFileSync(grill, "utf-8")}`
     : sectionText;
-  fs.mkdirSync(path.dirname(abs), { recursive: true });
   fs.writeFileSync(abs, body);
   ctx.emit({
     path: path.relative(ctx.cwd, abs),
@@ -4416,7 +4513,7 @@ export const workflowsCommand: CommandSpec = {
     },
     input: {
       summary:
-        "Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end.",
+        "Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design, audit reports and any failed run's handover, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end.",
       use: "workflow",
       flags: [
         WORKFLOW_FLAG,
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 18e234170..df95600ef 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -505,7 +505,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
    **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
 
-4. Write the input file — session prompt, issue text, plan (when present):
+4. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    ```bash
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 11970e356..5515452ab 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -336,7 +336,7 @@ _No tracker connected, skip step._
 
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-3. Write the input file — session prompt, issue text, plan (when present):
+3. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 2478ce2de..d1533fe66 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -189,7 +189,7 @@ _No tracker connected, skip step._
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, then the issue text:
+4. Write the input file — session prompt, then the issue text, any failed run's handover:
    ```bash
    "{BKIT}" workflows input --workflow=design --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" || exit 1
    ```
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 6905c52e3..82b3db20e 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -199,7 +199,7 @@ _No tracker connected, skip step._
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+4. Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    ```bash
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 7966eb115..ccf064e18 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -221,7 +221,7 @@ Route:
   - Explain `reason` or unverified isolation.
   - Use text search within `searchRoot`.
 
-1. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    ```bash
    "{BKIT}" workflows input --workflow=ship --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index b2e6fd742..727daeaf6 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -588,7 +588,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
    **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
 
-4. Write the input file — session prompt, issue text, plan (when present):
+4. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    <!-- bkit:tracker true start -->
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    <!-- bkit:tracker true end -->
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 927bbe152..60e82ef7b 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -411,7 +411,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-3. Write the input file — session prompt, issue text, plan (when present):
+3. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    <!-- bkit:tracker true start -->
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    <!-- bkit:tracker true end -->
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 74016e521..9525cf845 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -264,7 +264,7 @@ description: "Design Feature — Autonomous design phase"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, then the issue text:
+4. Write the input file — session prompt, then the issue text, any failed run's handover:
    <!-- bkit:tracker true start -->
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    <!-- bkit:tracker true end -->
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 4cb85a503..064008c3a 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -278,7 +278,7 @@ description: "Plan Feature — Autonomous plan generation"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+4. Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 51a6ca8e9..58604aa70 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -299,7 +299,7 @@ Route:
   - Explain `reason` or unverified isolation.
   - Use text search within `searchRoot`.
 
-1. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    <!-- bkit:tracker true start -->
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    <!-- bkit:tracker true end -->
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e9e51d1e5..2a553f0e5 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -1,3 +1,7 @@
+{"schema":3,"ts":1798557678328,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"6bf73aee69a06640293c252ed2345846dee1724c"},"recurrenceCount":1}
+{"schema":3,"ts":1798585709219,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":13,"lastConfirmed":1798585709219}
+{"schema":3,"ts":1798585893042,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":14,"lastConfirmed":1798585893042}
+{"schema":3,"ts":1798588779353,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798588779353}
 {"schema":3,"ts":1798549201273,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":44,"lastConfirmed":1798549201273}
 {"schema":3,"ts":1798586401050,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":45,"lastConfirmed":1798586401050}
 {"schema":3,"ts":1798591500438,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":46,"lastConfirmed":1798591500438}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index d849641d3..0427fa157 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -6869,7 +6869,7 @@ Resolve `FID` — first match wins; NEVER borrow another feature's `FID` from a
 - carriers: workflow `bkit-build`, `bkit-debug`, `bkit-ship`
 
 ```text
-Write the input file — session prompt, issue text, plan (when present):
+Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
 ```
 
 ### workflow-exit-0
@@ -11812,7 +11812,7 @@ Sensitive-file block asked about
 
 ```text
 [scope-discipline] **Scope:** Write the design to `docs/plans/{YYYYMM}/`, which is the canonical month bucket set at the start. Write no plans or code, and do not carry out the design.
-Write the input file — session prompt, then the issue text:
+Write the input file — session prompt, then the issue text, any failed run's handover:
 **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
 **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
 [auto-apply] **If** `GRILL_ASK` = false → nobody is asked:
@@ -11901,7 +11901,7 @@ Hold `invocation` of `cd "{REPO_ROOT}" && "{BKIT}" status invocation --workflow=
 **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
 Parent FID extraction attempted
 Audit report paths extracted
-Write the input file — session prompt, issue text, parent design, audit reports:
+Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
 **If** `PARENT_FID` empty → drop `--design`.
 **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
 Parent design and audit reports appended
diff --git a/.bkit/version b/.bkit/version
index 8dcc5bdb3..e57f78400 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "0f67b0f15c0faf6f2e9a3e41ed580d960bf937a004aea174da92bd4e6ba3e5b6",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "ef687d8f108136c52104dcc51fca5138dcd0beda7d14acdc0a72b29c49fe75a3",
-    ".claude/commands/bkit-build.md": "366e64abf285e02e28e3898e0b5677176b91dca0eabb2922317096667e2cdcc5",
-    ".claude/commands/bkit-debug.md": "cfedd1891fa7f9024b96b5dc546923699f5696188c98f67a522b8674b1b5f03d",
-    ".claude/commands/bkit-design.md": "1c60b3b3ae6cf2f974377b14584d4f355989d386900242d7f37f6e11012b3f23",
-    ".claude/commands/bkit-plan.md": "c6a63218e0082d613e1bdd2d19e4db426e999e8c8eafef4379c46dff93f413af",
-    ".claude/commands/bkit-ship.md": "2bb31655ef1ab8c23ff5a79129fc3e0869b4d038b6be131d803afdd8a4182477",
+    ".claude/commands/bkit-build.md": "fd7838023178541f4043544e5c2de65b933cb8252b174744abfb227451da4ec8",
+    ".claude/commands/bkit-debug.md": "2627d8e5cc7617dba1e36b4f0e71be1145057ad835b837ca3ad1a5dd0aabb83e",
+    ".claude/commands/bkit-design.md": "8e370323e280f358c8e6f78f9fae8f44fc0601334de1bd1277d04f41203915d1",
+    ".claude/commands/bkit-plan.md": "944b4f95734eb60df59aea02908746c87e90bf6a60df980baaf39b6c761c8079",
+    ".claude/commands/bkit-ship.md": "353577dcd0aac1b777b2a27eab1b1ea1b2cbdf4d7df9ce28ea0df84856b80ccc",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "3ca714babcce31ee28148f8346ad45357dc87064e3aa440398a6281a6e87f876",
-    ".cursor/commands/bkit-build.md": "b8e27b8fbb3ae7aaf493b734b18caf39c99b57161c70c2241f3888a0d3498945",
-    ".cursor/commands/bkit-debug.md": "df5de9852d1bb5582bb325b74548dae8e2d6550a0cc9d5c042979710dd35cfc0",
-    ".cursor/commands/bkit-design.md": "3200909a3fd85a6a65693fb4325e4a000249075dca70bbb270ed5f15da9ab0bb",
-    ".cursor/commands/bkit-plan.md": "45ea9a4d4df4678cea01ef505231aedddd442ed1e32c5edded65d033f55badb4",
-    ".cursor/commands/bkit-ship.md": "28dc4274cb9492bdc4aee6e4489d9f8046daf8cfc240d34daa6fbb9b5a0aa71d",
+    ".cursor/commands/bkit-build.md": "a78729ce8703b5a6cc7b4151017d1cb5136f2056b9df4f6b28ec505c2ffd7f0d",
+    ".cursor/commands/bkit-debug.md": "2ac4dd590c60fbadf057bc2d8be74d1b1ccb88d4f9df6da288d9fcb8a9d69146",
+    ".cursor/commands/bkit-design.md": "d8bcbd114da083907384b116e46daf7aa12c15da1d29ff8485c6c4259b118a1f",
+    ".cursor/commands/bkit-plan.md": "9183784d65c6f741a2cfc7fa6b543c3245b882e56313feaebd3970f55d0228b5",
+    ".cursor/commands/bkit-ship.md": "4ae19df946cde520fc3726dd5254e3abbceea7eb3291632cf8784349ebf18970",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "af812d9212e14f0b4a23a834e41dd50420d879d40c509750dc0cf401ded182ef",
     ".opencode/agents/bkit-utility-update-documentation.md": "c65ee616c339011a0d05548f418ef3985cae741dac24408dff9ff7b4e048ff05",
     ".opencode/commands/bkit-auto.md": "ae41bd1b3f901ba94dee36e75cecc47411dea947f82b9f2ff8f3ead373630be9",
-    ".opencode/commands/bkit-build.md": "7aa6bc897d6a009700b8befc6a8f9dddffa567fa846da5982ed8200297c8f65a",
-    ".opencode/commands/bkit-debug.md": "7f96774b740ceaf286eb7347b207ad507fe9b4134126a2fc3d6d1f63c29aa445",
-    ".opencode/commands/bkit-design.md": "5ba9cd2a75190867c4a6ca8ee5eb6bf23b7bc5b5ef8068ae87e4c3ab5667be19",
-    ".opencode/commands/bkit-plan.md": "30009454f1bb76e0705c9f3e5fca646a8b14788fea2a90c2f12c23a2c795ae3f",
-    ".opencode/commands/bkit-ship.md": "b9226eca7bf76f6cee71baef48a90c18252816dc1742eac6c00f20f7add65e35",
+    ".opencode/commands/bkit-build.md": "d4b8834fbf7b371d48e06f4fa5b340b20032117999a8b3f3ae7d745b1e80845e",
+    ".opencode/commands/bkit-debug.md": "c3a34d73338dabf8ad99d801de95c3e8a674ce15fa2d06b9735a83ca287d2c3f",
+    ".opencode/commands/bkit-design.md": "0973cda5d41463d46cc0fb4beaa41566b8be8d2101bb2f8bc8cc25af1ce22485",
+    ".opencode/commands/bkit-plan.md": "709c43811cc7d13867b677883d869c21ea6d493dee2eebe472f4e110bbb23aad",
+    ".opencode/commands/bkit-ship.md": "a0423d8e02d39697748c214f2ffce2bb29f00b846b8d3552543345af3cd09e57",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
     ".opencode/agents/bkit-design-spike.md": "5b6de01b48ef5cec31d92ce87be48ecf6e2243371f344319c69db426e2887485",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
+    ".bkit/workflows.md": "1703faaa93f4799b85b61fbfd0d1fa2e9ecbad87c9357cfed063e2f1045f3271",
     ".bkit/README.md": "bc452634ab6693d1a8b7165c0671f482c3c2fd76f6894ba3cee5cf6ec96e3084",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "a7682cb81cde4399dfd3a8cff49261846f8fb41e0975910be5498e8c1ae44e38",
+    ".bkit/cli.md": "6090fc71e80baafcb76bd97b5b521ea0c375c3aa44a6b681ab210a6e64b0084d",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6b97f9c9c..eb5395b40 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -660,6 +660,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
 - `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
+- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 722456260..e4512cf8c 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -548,7 +548,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
    **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
 
-4. Write the input file — session prompt, issue text, plan (when present):
+4. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 191a2c691..776bc9fb8 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -370,7 +370,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-3. Write the input file — session prompt, issue text, plan (when present):
+3. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 00b52e7c1..6be1aa49a 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -223,7 +223,7 @@ description: "Design Feature — Autonomous design phase"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, then the issue text:
+4. Write the input file — session prompt, then the issue text, any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=design --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" || exit 1
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 7c0631df0..a20d672d2 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -235,7 +235,7 @@ description: "Plan Feature — Autonomous plan generation"
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+4. Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index deaa9d030..a719632d0 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -256,7 +256,7 @@ Route:
   - Explain `reason` or unverified isolation.
   - Use text search within `searchRoot`.
 
-1. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=ship --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 76d4f16bb..0cf31efc5 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -547,7 +547,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
    **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
 
-4. Write the input file — session prompt, issue text, plan (when present):
+4. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 2aab88f66..e2c28ac6d 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -369,7 +369,7 @@ Debug Feature — Autonomous diagnosis and remediation
 
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-3. Write the input file — session prompt, issue text, plan (when present):
+3. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index a6627b1da..0f6e57a4d 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -222,7 +222,7 @@ Design Feature — Autonomous design phase
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, then the issue text:
+4. Write the input file — session prompt, then the issue text, any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=design --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" || exit 1
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 63cf7eec0..51d560f42 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -234,7 +234,7 @@ Plan Feature — Autonomous plan generation
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+4. Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 6fb6028b6..b6634f3be 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -255,7 +255,7 @@ Route:
   - Explain `reason` or unverified isolation.
   - Use text search within `searchRoot`.
 
-1. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=ship --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index becc8dab8..27f9cbf31 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -551,7 +551,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
    **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
 
-4. Write the input file — session prompt, issue text, plan (when present):
+4. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 97602e8c4..f3543faf2 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -373,7 +373,7 @@ $ARGUMENTS
 
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-3. Write the input file — session prompt, issue text, plan (when present):
+3. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index f43b1fb39..11689b02a 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -226,7 +226,7 @@ $ARGUMENTS
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, then the issue text:
+4. Write the input file — session prompt, then the issue text, any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=design --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" || exit 1
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 3883b07c2..f8020e84a 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -238,7 +238,7 @@ $ARGUMENTS
    Hold `file` as `STATUS`, `run` as `RUN`.
    Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+4. Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index b2caa7533..52d6524f7 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -259,7 +259,7 @@ Route:
   - Explain `reason` or unverified isolation.
   - Use text search within `searchRoot`.
 
-1. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present), any failed run's handover:
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=ship --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
diff --git a/CHANGELOG.md b/CHANGELOG.md
index abba27694..4d65f049e 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -8,6 +8,12 @@ Any release can hold a breaking change, marked `BREAKING` in its entry. What the
 
 ---
 
+## [Unreleased]
+
+### Fixed
+
+- **The next run reads the failed run's handover.** When the newest finished run of a feature failed, `bkit workflows input` adds that run's handover to the input file, so `/bkit-debug` or a rerun starts with what was already tried. An out-of-date handover is left out.
+
 ## [6.4.0] — 2026-12-29
 
 ### Added
diff --git a/DETAILS.md b/DETAILS.md
index 8065331a1..98fd4901a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3024 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 4208caf7a..ffe23c149 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1347,10 +1347,12 @@ async function handoverVerb(ctx) {
     return code;
 }
 function readStatusRowsLenient(file) {
-    if (!fs.existsSync(file))
-        return [];
+    return fs.existsSync(file) ? parseStatusRowsLenient(fs.readFileSync(file, "utf-8")) : [];
+}
+/** The typed rows of a status log's text; lines that do not parse are skipped. */
+function parseStatusRowsLenient(text) {
     const rows = [];
-    for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
+    for (const line of text.split("\n")) {
         const trimmed = line.trim();
         if (trimmed === "")
             continue;
@@ -3027,14 +3029,15 @@ function utc(at) {
     return Number.isNaN(t) ? undefined : new Date(t).toISOString();
 }
 /**
- * When a design or plan file last changed: the author date of its last commit (a
- * rebase keeps it, unlike the committer date), or undefined (newer than any commit) when the file
- * has uncommitted changes or no commit.
+ * When a file last changed: the author date of its last commit (a rebase keeps it,
+ * unlike the committer date), on `ref` when given. Without `ref`, undefined (newer
+ * than any commit) when the file has uncommitted changes or no commit.
  */
-function committedAt(cwd, rel) {
-    if ((git(cwd, ["status", "--porcelain", "--", rel]) ?? "") !== "")
+function committedAt(cwd, rel, ref) {
+    if (ref === undefined && (git(cwd, ["status", "--porcelain", "--", rel]) ?? "") !== "")
         return undefined;
-    return utc(git(cwd, ["log", "-1", "--format=%aI", "--", rel]) || undefined);
+    const from = ref === undefined ? [] : [ref];
+    return utc(git(cwd, ["log", "-1", "--format=%aI", ...from, "--", rel]) || undefined);
 }
 const fileDate = (cwd, rel) => {
     const at = committedAt(cwd, rel);
@@ -3060,6 +3063,93 @@ function newerThanPlan(cwd, plan, parts) {
         return p.kind === "comment" && at !== undefined && at > since;
     }).length;
 }
+/** A file's text on `ref`, relative to `cwd`; undefined when `ref` does not hold it. */
+function textAt(cwd, ref, name) {
+    const shown = gitRaw(cwd, ["show", `${ref}:./${name}`]);
+    return shown.status === 0 ? shown.stdout : undefined;
+}
+/**
+ * The date of a handover `archiveBuildRun` moved out of `dir`: the author date of the
+ * last commit that wrote `name` there with this text, so the move itself never dates
+ * it. Undefined when no commit holds the text.
+ */
+function movedHandoverDate(dir, name, text) {
+    const logged = git(dir, ["log", "-1", "--diff-filter=AM", "--format=%H %aI", "--", name]);
+    if (!logged)
+        return undefined;
+    const [hash = "", at] = logged.split(" ");
+    return textAt(dir, hash, name)?.replace(/\s+$/, "") === text ? utc(at) : undefined;
+}
+/**
+ * The input section holding the handover of the feature's newest finished run, when
+ * that run failed and its handover is still its own, in `dir` or in the folder a later
+ * build start moved it to; null otherwise. Runs are read from `status` and from its
+ * copy on origin/dev.
+ */
+function failedRunHandover(ctx, status) {
+    const dir = path.dirname(status);
+    const ref = `origin/${DEV}`;
+    const local = readStatusRowsLenient(status);
+    const readable = git(dir, ["rev-parse", "--verify", "--quiet", ref]) !== null;
+    if (!readable)
+        ctx.log(`cannot read ${ref} — a finished run or a handover that is only there is left out`);
+    const shared = readable
+        ? parseStatusRowsLenient(textAt(dir, ref, path.basename(status)) ?? "")
+        : [];
+    const rows = [...local, ...shared];
+    const time = (row) => Date.parse(String(row.at));
+    const newest = (found) => found
+        .filter((r) => !Number.isNaN(time(r)))
+        .sort((a, b) => time(a) - time(b))
+        .at(-1);
+    const last = newest(rows.filter((r) => r.type === "workflow-done" || r.type === "workflow-failed"));
+    if (last?.type !== "workflow-failed")
+        return null;
+    const workflow = String(last.workflow);
+    if (!/^[a-z-]+$/.test(workflow))
+        return null;
+    const starts = rows.filter((r) => r.type === "workflow-started" && r.workflow === workflow);
+    const started = newest(starts.filter((r) => time(r) <= time(last)));
+    if (started === undefined)
+        return null;
+    let name = `${workflow}-handover.md`;
+    const onlyShared = !local.some((r) => r.type === last.type && r.workflow === last.workflow && r.at === last.at);
+    const abs = path.join(dir, name);
+    let text;
+    let changed;
+    let date;
+    if (onlyShared) {
+        text = textAt(dir, ref, name)?.replace(/\s+$/, "");
+        changed = committedAt(dir, name, ref);
+        date = `last committed ${changed}`;
+    }
+    else if (fs.existsSync(abs)) {
+        text = inputText(dir, name, "handover");
+        changed = committedAt(dir, name) ?? fs.statSync(abs).mtime.toISOString();
+        date = fileDate(dir, name);
+    }
+    else {
+        if (workflow !== "build")
+            return null;
+        const run = local.filter((r) => r.type === "workflow-started" && r.workflow === workflow && time(r) <= time(last)).length;
+        const moved = `build-run-${run}/${name}`;
+        if (!fs.existsSync(path.join(dir, moved)))
+            return null;
+        text = inputText(dir, moved, "handover");
+        const at = movedHandoverDate(dir, name, text);
+        changed = at ?? fs.statSync(path.join(dir, moved)).mtime.toISOString();
+        date = at === undefined ? "uncommitted changes, newer than any commit" : `last committed ${at}`;
+        name = moved;
+    }
+    if (!text || changed === undefined)
+        return null;
+    const at = Date.parse(changed);
+    // A stop in a later, still open run of the same workflow rewrites the file.
+    if (at < time(started) || starts.some((r) => time(r) > time(last) && time(r) <= at))
+        return null;
+    const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
+    return [`Handover — ${prefix}${name} — ${date}`, text];
+}
 function inputVerb(ctx) {
     const workflow = workflowName(String(ctx.flags.workflow));
     const fid = String(ctx.flags.fid);
@@ -3098,12 +3188,15 @@ function inputVerb(ctx) {
         sections.push([`Audit Report — ${audit} — ${fileDate(ctx.cwd, audit)}`, text]);
     }
     const abs = path.join(path.dirname(status), `${workflow}-input-${run}.md`);
+    fs.mkdirSync(path.dirname(abs), { recursive: true });
+    const handover = failedRunHandover(ctx, status);
+    if (handover !== null)
+        sections.push(handover);
     const grill = path.join(path.dirname(status), `${workflow}-grill-${run}.md`);
     const sectionText = sections.map(([h, text]) => `## ${h}\n\n${text}\n`).join("\n");
     const body = fs.existsSync(grill)
         ? `${sectionText}\n${fs.readFileSync(grill, "utf-8")}`
         : sectionText;
-    fs.mkdirSync(path.dirname(abs), { recursive: true });
     fs.writeFileSync(abs, body);
     ctx.emit({
         path: path.relative(ctx.cwd, abs),
@@ -3689,7 +3782,7 @@ export const workflowsCommand = {
             },
         },
         input: {
-            summary: "Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end.",
+            summary: "Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design, audit reports and any failed run's handover, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end.",
             use: "workflow",
             flags: [
                 WORKFLOW_FLAG,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 8a346d5ca..fb7d4d969 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3024 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -323,7 +323,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>139 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>145 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
       end
     end
@@ -366,7 +366,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|111| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|114| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|73| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|61| n_bkit_core_engine_commands_lib
@@ -384,10 +384,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|40| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|36| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_context -->|35| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 8b890e1cf..8636fa29b 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,4 +183,5 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798590124161,"firstTs":1798590124161,"updates":1,"kind":"knowledge","key":"build-start-moves-earlier-build-files-before-input-is-written","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/workflows.ts"],"status":"ACTIVE","summary":"workflows start moves an earlier build's build-* files into build-run-{n}/ before workflows input runs, so a reader of the previous build's files must also look there","rootCause":"archiveBuildRun runs when a new build run starts, and the build workflow starts the run before it writes the input file.","remediation":"Test a reader of a previous build's files with workflows start ahead of the call under test, not with status rows alone."}
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 0df6d8266..407dbdd96 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "manager-approves-edits-carrying-out-owner-decision (by owner, https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762): the tests and verify prompts accept the same approvals as the other build prompts"
   },
   "workflows": {
-    "ceiling": 59159,
-    "reason": "1192: merge dev + raised fix-loop tier wording (Q224 A, Q229 A, Q232 A)"
+    "ceiling": 59179,
+    "reason": "The five workflow input sentences name the failed run's handover: owner decision of 28 December 2026 and Q6 A of 29 December 2026 (https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472)"
   }
 }
