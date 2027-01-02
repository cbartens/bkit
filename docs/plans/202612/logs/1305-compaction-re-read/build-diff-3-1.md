diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index e52510016..5082428e3 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -149,6 +149,14 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+
+```bash
+"{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+```
+
+Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
@@ -709,7 +717,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 **Run only if** the chat was compacted after Step 2.
 
-1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+1. **If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
    ```bash
    "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 2ea02c6b5..fed079824 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -148,6 +148,14 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+
+```bash
+"{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+```
+
+Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
@@ -708,7 +716,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 **Run only if** the chat was compacted after Step 2.
 
-1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+1. **If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
    ```bash
    "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 4393f5572..cbfb8700e 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3794,6 +3794,52 @@ describe("build publish ending", () => {
     }
   });
 
+  it("a compacted build chat takes the publish value of an ended run from its workflow-done row", () => {
+    const text = compacted();
+    const routeAt = text.indexOf('"{BKIT}" status route');
+    expect(routeAt).toBeGreaterThanOrEqual(0);
+    const before = text.slice(0, routeAt);
+    expect(before, "no `workflow-done` row ahead of `status route`").toContain("`workflow-done`");
+    expect(before).toContain("`ending`");
+    // `closeWorkflow` writes `ending` as `done` or `held` on the row.
+    expect(before).toMatch(/`done`[^\n`]{0,20}?(?<!not )\b(?:published|true)\b/);
+    expect(before).toMatch(/`held`[^\n`]{0,20}?\b(?:not published|false)\b/);
+    // Only this build run's last row counts: design, plan and earlier runs write the same type.
+    expect(before).toMatch(/\bended\b/i);
+    expect(before).toMatch(/\blast\b[^\n]*`workflow-done`/);
+    expect(before).toMatch(/\bbuild\b/);
+    expect(before).toMatch(/\b(?:own|this run)\b/i);
+  });
+
+  it("bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt", () => {
+    const failure = section(build, /Failure Path/).replace(/\\\n\s*/g, " ");
+    const fail = commandLines(failure, "workflows fail");
+    expect(fail).toHaveLength(1);
+    expect(fail[0]).toContain('--session-dir="{SESSION_DIR}"');
+    const failAt = failure.indexOf(fail[0]!);
+    const route = commandLines(failure, "status route");
+    expect(route, "no `status route` in the Failure Path").toHaveLength(1);
+    expect(route[0]).toContain("--workflow=build");
+    expect(route[0]).toContain('--file="{STATUS}"');
+    expect(route[0]).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
+    // A failed read goes on with the Failure Path, so the command never exits the shell.
+    expect(route[0]).not.toMatch(/\|\|\s*exit/);
+    const routeAt = failure.indexOf(route[0]!);
+    expect(routeAt, "the saved prompt is deleted by then").toBeLessThan(failAt);
+    const notHeldAt = failure.search(/`PUBLISH`[^\n]{0,20}not held|not hold(?:ing)? `PUBLISH`/);
+    expect(notHeldAt, "no not-held condition").toBeGreaterThanOrEqual(0);
+    expect(notHeldAt).toBeLessThan(routeAt);
+
+    const after = failure.slice(routeAt + route[0]!.length, failAt);
+    expect(after).toContain("`publish` as `PUBLISH`");
+    expect(after).toMatch(/\bfail(?:s|ed)?\b[^\n]*(?:not held|unknown)/i);
+    // `runtime assert` is ruled out here, and the no-push line stays as it was.
+    expect(commandLines(failure, "runtime assert")).toEqual([]);
+    expect(failure).toContain(
+      "- **If** `PUBLISH` = false **or** `PUBLISH` is not held yet → keep the record in the worktree, linked by branch, and NEVER pass `--push`, because a held run pushes nothing and neither does a failure before `status route` resolves `publish`:",
+    );
+  });
+
   it("warns when a non-LOCAL run resolves publish false", () => {
     const text = step2();
     expect(text).toContain("`PUBLISH_SOURCE` = coerced");
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index a1dfcfe03..d1d17f127 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -135,6 +135,14 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+
+```bash
+"{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+```
+
+Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
@@ -655,7 +663,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 **Run only if** the chat was compacted after Step 2.
 
-1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+1. **If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
    ```bash
    "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 2b1bdd62b..3e7506fad 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -161,6 +161,14 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+
+```bash
+"{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+```
+
+Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
@@ -748,7 +756,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 **Run only if** the chat was compacted after Step 2.
 
-1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+1. **If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
    ```bash
    "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 454e1ff2a..7d64cf577 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -69,3 +69,5 @@
 {"schema":3,"ts":1798812500843,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e6261353f21850ef5a200368e0f14ff036732c89"},"recurrenceCount":8,"lastConfirmed":1798812500843}
 {"schema":3,"ts":1798880013534,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":12,"lastConfirmed":1798880013534}
 {"schema":3,"ts":1798880389742,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":13,"lastConfirmed":1798880389742}
+{"schema":3,"ts":1798881732381,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e6261353f21850ef5a200368e0f14ff036732c89"},"recurrenceCount":9,"lastConfirmed":1798881732381}
+{"schema":3,"ts":1798882112308,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":14,"lastConfirmed":1798882112308}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 9302a01a9..e18cf9a52 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1279,7 +1279,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:547`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:555`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:230`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -11596,7 +11596,8 @@ Before `tests plan-check`, record the fix task `{N}`:
 Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
 **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-**If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+**If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
 **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
 Find the run's state:
 **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
diff --git a/.bkit/version b/.bkit/version
index 252a7aad0..8b912cbe2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
     ".opencode/opencode.json": "73b76c288036ce361d5d049ec964339cae79510e4ae93951483e04a3bf35251d",
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
-    ".claude/commands/bkit-build.md": "de81e0a8422750c725fe4a52004aa039437f2e5f33b6ccaab30855fca04150bf",
+    ".claude/commands/bkit-build.md": "e7bf45dbb1bef04a416bbf361bd38fc73a4e663677ddfce613e342e916cd4b52",
     ".claude/commands/bkit-debug.md": "abf56f211a3a6db8a395d7cd8802d4ed66caecf7c5ea397a0ce62efe06a349e1",
     ".claude/commands/bkit-design.md": "1d7009fcf7f09b19862c83fb3eae15f6b80a1a225a191ad6550e2f98106554f8",
     ".claude/commands/bkit-plan.md": "4a3ecc3e838c885ee3459d75efe729ce004d8582ea3b39203c05dd6cc13449f0",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
-    ".cursor/commands/bkit-build.md": "7ad0c1650364b636361fbcc6843d4d3e609f4bea6f0038b5ac4def81f3841cb6",
+    ".cursor/commands/bkit-build.md": "a661141058abf45e3dbbe91712e61e980e7c49ff3cc4dd39b37f2dd4368f08d9",
     ".cursor/commands/bkit-debug.md": "02801e04f773ea333e150c50d414c68aa658b5ca9604d3008288c9f9245bccb8",
     ".cursor/commands/bkit-design.md": "f1a461be20074806c56dfd856a7ec5aad5d7923201f14377982cfb05d6b2fd7d",
     ".cursor/commands/bkit-plan.md": "8762191bba1a2a40c0311e48b88a1409e7712b79d7d1b7a2f3f2eda936d01ead",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
     ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
-    ".opencode/commands/bkit-build.md": "6b0f773033a27d8ed25e9074a5e13e42537168c8e1c3e39bc978c2a49802e48d",
+    ".opencode/commands/bkit-build.md": "3fa3d122d374587aa3734a2ec24e93095921c9321742c5974beed8ad8c153cc8",
     ".opencode/commands/bkit-debug.md": "d37f8675c77f7d6b0533187b7d25625bfb4e8396becfb76fee8b2218ab4bcafa",
     ".opencode/commands/bkit-design.md": "e4f5d739912a11d534bf20e10274a29522e52f433625cf758b908f305f77cc03",
     ".opencode/commands/bkit-plan.md": "0598555b28b19c631738a34675dbb4c21cb8009d13260d09d124cea5cc0c3bb3",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index a3654716c..24b2042a6 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -144,6 +144,14 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+
+```bash
+"{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+```
+
+Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
@@ -704,7 +712,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 **Run only if** the chat was compacted after Step 2.
 
-1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+1. **If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
    ```bash
    "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 291c02da1..bd759a3f6 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -143,6 +143,14 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+
+```bash
+"{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+```
+
+Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
@@ -703,7 +711,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 **Run only if** the chat was compacted after Step 2.
 
-1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+1. **If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
    ```bash
    "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 643ca62e4..b5b30505e 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -147,6 +147,14 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
+**If** compacted after Step 2 **and** `PUBLISH` is not held → first:
+
+```bash
+"{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+```
+
+Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
@@ -707,7 +715,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 **Run only if** the chat was compacted after Step 2.
 
-1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+1. **If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
    ```bash
    "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
