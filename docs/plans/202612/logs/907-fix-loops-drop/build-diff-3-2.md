diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 40afbe270..988c0d77e 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -90,10 +90,10 @@ tools:
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
-     - Name why each earlier attempt failed, try a different approach, and do not repeat an earlier attempt.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
-   - **Else** → apply a targeted fix to each gap.
+   - For each gap in `Repeat tests` or attempted in an earlier remediation log:
+     - Name why each earlier attempt failed, try a different approach, and do not repeat one.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
+   - For every other gap → apply a targeted fix.
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
index 728631ee3..7e3c688e1 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
@@ -69,11 +69,12 @@ tools:
    - When relevant, also check `docs/observability.md` and `docs/architecture.md`.
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
 5. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** prior diagnosis logs in this loop already attempted the same failure:
-     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat an earlier attempt.
+   - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
+     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat one.
      - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
-   - **Else** → run a targeted diagnosis, and set `Prior Attempts Reviewed` to `None`.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
+   - For every other failure → run a targeted diagnosis.
+   - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
@@ -114,7 +115,7 @@ tools:
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
     - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
-    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
+    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break, **or** `Recommended Remediation` carries `BLOCKED —`.
 17. Escalation check: `Mode` defaults to `NORMAL`.
     - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
       - Set `Mode` = `SOAK` via `Edit`.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index b12e66077..31b710d7a 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -1198,14 +1198,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
    ```
    Hold `value` as `TEST_ATTEMPT`.
-   Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-   Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` entries for `Sensitive files` items in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
-2. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
+2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+4. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
-3. Finish, then re-run Step 12:
+5. Finish, then re-run Step 12:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-failure-remediate --file="{STATUS}" --attempt-of=build-run-tests:current --agent=bkit-debug-failure-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-<attempt>-log.md" --number=14 --post --title="Failure Remediate" --message="chore({FID}): failure-remediate attempt <attempt>"
    ```
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index bc6b59ad2..205b57d0c 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -1199,14 +1199,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
    ```
    Hold `value` as `TEST_ATTEMPT`.
-   Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-   Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` entries for `Sensitive files` items in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
-2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
+2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
-3. Finish, then re-run Step 12:
+5. Finish, then re-run Step 12:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-failure-remediate --file="{STATUS}" --attempt-of=build-run-tests:current --agent=bkit-debug-failure-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-<attempt>-log.md" --number=14 --post --title="Failure Remediate" --message="chore({FID}): failure-remediate attempt <attempt>"
    ```
diff --git a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
index 360f2efba..9b1185d0c 100644
--- a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
+++ b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
@@ -599,6 +599,29 @@ describe("the Sensitive files rule after challenge round 2, group 10", () => {
   });
 });
 
+/** Numbered sub-steps (`1. ...`, `2. ...`) inside `body`. */
+function numberedSubSteps(body: string): string[][] {
+  const subSteps: string[][] = [];
+  for (const line of body.split("\n")) {
+    if (/^\d+\.\s/.test(line)) subSteps.push([line]);
+    else if (subSteps.length > 0) subSteps.at(-1)!.push(line);
+  }
+  return subSteps;
+}
+
+/** Whether `targetPredicate` is nested inside a `**If** \`TEST_ATTEMPT\`` guard in `subStepLines`. */
+function isNestedUnderTestAttemptGuard(
+  subStepLines: string[],
+  targetPredicate: (l: string) => boolean,
+): boolean {
+  const header = subStepLines[0] ?? "";
+  if (/^\d+\.\s+\*\*If\*\*\s+`TEST_ATTEMPT`/i.test(header)) return true;
+  const guardLine = subStepLines.find((l) => /\*\*If\*\*\s+`TEST_ATTEMPT`/i.test(l));
+  const targetLine = subStepLines.find(targetPredicate);
+  if (guardLine === undefined || targetLine === undefined) return false;
+  return targetLine.search(/\S/) > guardLine.search(/\S/);
+}
+
 describe("the Sensitive files rule after holistic verification, group 12", () => {
   it("TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments", () => {
     const build = read("workflows/bkit-build.md");
@@ -640,4 +663,23 @@ describe("the Sensitive files rule after holistic verification, group 12", () =>
       /latest[^.\n]*build-failure-remediate-\*-log\.md/i,
     );
   });
+
+  it("build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard", () => {
+    const build = read("workflows/bkit-build.md");
+    const step14 = section(build, /Step 14 — Failure Remediate/);
+    const subSteps = numberedSubSteps(step14);
+    const isApprovedLine = (l: string) => l.includes("Hold as `APPROVED_SENSITIVE`");
+    const approvedIdx = subSteps.findIndex((s) => s.some(isApprovedLine));
+    const dispatchIdx = subSteps.findIndex((s) =>
+      s.some((l) => l.includes("Invoke `@bkit-debug-failure-remediate`")),
+    );
+    expect(approvedIdx, "Step 14 computes APPROVED_SENSITIVE").toBeGreaterThanOrEqual(0);
+    expect(dispatchIdx, "Step 14 invokes @bkit-debug-failure-remediate").toBeGreaterThan(
+      approvedIdx,
+    );
+    expect(
+      isNestedUnderTestAttemptGuard(subSteps[approvedIdx]!, isApprovedLine),
+      "APPROVED_SENSITIVE calculation must run unconditionally outside the resume-only TEST_ATTEMPT guard",
+    ).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts b/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts
index 1a7a151ec..ef7304955 100644
--- a/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts
+++ b/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts
@@ -83,6 +83,35 @@ describe("an invocation id handed to a subagent names that subagent", () => {
   });
 });
 
+/** Numbered sub-steps (`1. ...`, `2. ...`) inside the `## ` section matching `heading`. */
+function sectionSubSteps(content: string, heading: RegExp): string[][] {
+  const lines = content.split("\n");
+  const start = lines.findIndex((l) => /^## /.test(l) && heading.test(l));
+  if (start < 0) return [];
+  const rest = lines.slice(start + 1);
+  const end = rest.findIndex((l) => /^## /.test(l));
+  const body = end < 0 ? rest : rest.slice(0, end);
+  const subSteps: string[][] = [];
+  for (const line of body) {
+    if (/^\d+\.\s/.test(line)) subSteps.push([line]);
+    else if (subSteps.length > 0) subSteps.at(-1)!.push(line);
+  }
+  return subSteps;
+}
+
+/** Whether `targetLine` is nested inside a `**If** \`TEST_ATTEMPT\`` guard in `subStepLines`. */
+function isNestedUnderTestAttemptGuard(
+  subStepLines: string[],
+  targetPredicate: (l: string) => boolean,
+): boolean {
+  const header = subStepLines[0] ?? "";
+  if (/^\d+\.\s+\*\*If\*\*\s+`TEST_ATTEMPT`/i.test(header)) return true;
+  const guardLine = subStepLines.find((l) => /\*\*If\*\*\s+`TEST_ATTEMPT`/i.test(l));
+  const targetLine = subStepLines.find(targetPredicate);
+  if (guardLine === undefined || targetLine === undefined) return false;
+  return targetLine.search(/\S/) > guardLine.search(/\S/);
+}
+
 /**
  * `ledgers append` refuses a decision row without `--invocation`, so every
  * dispatch of a subagent that writes decision rows must hand it an Invocation id.
@@ -109,4 +138,26 @@ describe("a decision-writing subagent is handed an Invocation id", () => {
     expect(seen).toBeGreaterThan(0);
     expect(missing).toEqual([]);
   });
+
+  it("build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard", () => {
+    const build = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf-8");
+    const subSteps = sectionSubSteps(build, /Step 14 — Failure Remediate/);
+    const isStep14Invocation = (l: string) =>
+      /status invocation\b[^\n]*--step=build-failure-remediate[^\n]*--agent=bkit-debug-failure-remediate/.test(
+        l,
+      );
+    const invIdx = subSteps.findIndex((s) => s.some(isStep14Invocation));
+    const dispatchIdx = subSteps.findIndex((s) =>
+      s.some((l) => l.includes("Invoke `@bkit-debug-failure-remediate`")),
+    );
+    expect(
+      invIdx,
+      "Step 14 mints status invocation for bkit-debug-failure-remediate",
+    ).toBeGreaterThanOrEqual(0);
+    expect(dispatchIdx, "Step 14 invokes @bkit-debug-failure-remediate").toBeGreaterThan(invIdx);
+    expect(
+      isNestedUnderTestAttemptGuard(subSteps[invIdx]!, isStep14Invocation),
+      "status invocation must run unconditionally outside the resume-only TEST_ATTEMPT guard",
+    ).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index bfc5da607..012475c80 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4307,3 +4307,64 @@ describe("fix loops drop strategy labels", () => {
     expect(webLine).toContain("SOAK");
   });
 });
+
+/** Read a core prompt markdown file by basename without extension. */
+function readCorePrompt(name: string): string {
+  return fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
+}
+
+/** Lines of numbered step `n` inside a prompt's `**Process:**` section. */
+function numberedProcessStep(content: string, stepNumber: number): string {
+  const processStart = content.indexOf("**Process:**");
+  if (processStart < 0) return "";
+  const afterProcess = content.slice(processStart);
+  const outputStart = afterProcess.indexOf("**Output format:**");
+  const processBody = outputStart < 0 ? afterProcess : afterProcess.slice(0, outputStart);
+  const lines = processBody.split("\n");
+  const start = lines.findIndex((l) => l.startsWith(`${stepNumber}. `));
+  if (start < 0) return "";
+  const rest = lines.slice(start + 1);
+  const end = rest.findIndex((l) => /^\d+\.\s/.test(l));
+  return [lines[start]!, ...(end < 0 ? rest : rest.slice(0, end))].join("\n");
+}
+
+describe("challenge round 1 prompt invariants (group 3)", () => {
+  it("bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation", () => {
+    const diagnose = readCorePrompt("bkit-debug-failure-diagnose");
+    const step16 = numberedProcessStep(diagnose, 16);
+    expect(step16, "Step 16 in bkit-debug-failure-diagnose.md").not.toBe("");
+    const failLine = step16.split("\n").find((l) => /^\s*-\s+`FAIL`\s*=/.test(l));
+    expect(failLine, "Step 16 FAIL verdict line").toBeDefined();
+    expect(failLine).toContain("Recommended Remediation");
+    expect(failLine).toContain("BLOCKED —");
+  });
+
+  it("gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds", () => {
+    const gapsStep6 = numberedProcessStep(readCorePrompt("bkit-build-plan-gaps-remediate"), 6);
+    const diagnoseStep5 = numberedProcessStep(readCorePrompt("bkit-debug-failure-diagnose"), 5);
+
+    const cases: Array<[string, string]> = [
+      ["bkit-build-plan-gaps-remediate Step 6", gapsStep6],
+      ["bkit-debug-failure-diagnose Step 5", diagnoseStep5],
+    ];
+    for (const [label, step] of cases) {
+      expect(step, label).not.toBe("");
+      expect(
+        step,
+        `${label}: must not use a round-level If Context names Repeat tests branch`,
+      ).not.toMatch(/^\s*-\s+\*\*If\*\*\s+Context names `Repeat tests`/m);
+      expect(step, `${label}: scopes retry rule per item`).toMatch(
+        /(?:for each|per[- ](?:item|gap|failure|test)|only (?:to|for)|each (?:gap|item|failure|test) (?:named|in))/i,
+      );
+      expect(
+        step,
+        `${label}: preserves targeted handling for new/other items in mixed rounds`,
+      ).toMatch(
+        /(?:every other|other|new|brand-new|first-attempt|unattempted|non-repeated)[^\n]*targeted|targeted[^\n]*(?:every other|other|new|brand-new|first-attempt|unattempted|non-repeated)/i,
+      );
+      expect(step, `${label}: names Repeat tests`).toContain("Repeat tests");
+      expect(step, `${label}: requires a different approach`).toMatch(/different approach/i);
+      expect(step, `${label}: keeps BLOCKED — escape hatch`).toContain("BLOCKED —");
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index cfec87b8d..434c1770c 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -1840,4 +1840,68 @@ describe("bkit counters progress without strategy fields", () => {
     expect("nextStrategy" in r.json).toBe(false);
     expect("finalSpent" in r.json).toBe(false);
   });
+
+  it("loopProgress reports stuck when the latest round makes no source change after an earlier closing round", () => {
+    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-stuck-latest-"));
+    dirs.push(repo);
+    const sh = (...a: string[]) =>
+      spawnSync("git", a, {
+        cwd: repo,
+        encoding: "utf-8",
+      }).stdout.trim();
+    sh("init", "-q");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "r1");
+    const sha1 = sh("rev-parse", "HEAD");
+    fs.writeFileSync(path.join(repo, "src.ts"), "export const v = 1;\n");
+    sh("add", "-A");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r2-src");
+    const sha2 = sh("rev-parse", "HEAD");
+    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
+    fs.mkdirSync(logs, { recursive: true });
+    fs.writeFileSync(path.join(logs, "note.md"), "blocked retry log only\n");
+    sh("add", "-A");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r3-log-only");
+    const sha3 = sh("rev-parse", "HEAD");
+    const file = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      file,
+      [
+        started("build", "2026-10-01T00:00:00Z"),
+        done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
+          failures: 5,
+          attempt: 1,
+          parentSha: sha1,
+          group: 1,
+        }),
+        done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
+          failures: 2,
+          attempt: 2,
+          parentSha: sha2,
+          group: 1,
+        }),
+        done("build", "build-plan-verify", "2026-10-01T00:30:00Z", {
+          failures: 2,
+          attempt: 3,
+          parentSha: sha3,
+          group: 1,
+        }),
+      ]
+        .map((x) => JSON.stringify(x))
+        .join("\n") + "\n",
+    );
+
+    const p = loopProgress(
+      file,
+      repo,
+      "build",
+      "build-plan-verify",
+      "build-plan-gaps-remediate",
+      1,
+    );
+    expect(p.counts).toBe("5 → 2 → 2");
+    expect(p.codeChanged).toBe(false);
+    expect(p.trend).toBe("stuck");
+    expect(p.recommend).toBe("stop");
+    expect(p.trendLine).toMatch(/no source code changed/i);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 8120a73c8..23d0d977e 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -495,27 +495,40 @@ export function loopProgress(
     return { ...r, failures };
   });
   const last = rounds.at(-1);
-  // Only rounds measured the same way are compared: the earliest round with the last round's
+  // Only rounds measured the same way are compared: rounds with the last round's
   // scope and the same gate state (ran or not).
   const lastIndex = rounds.length - 1;
-  const firstIndex =
+  const comparable =
     last === undefined
-      ? -1
-      : rounds.findIndex((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
-  const first = firstIndex < 0 ? undefined : rounds[firstIndex];
-  let codeChanged: boolean | null = null;
-  if (first && last && first !== last && first.parentSha && last.parentSha) {
+      ? []
+      : rounds.filter((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
+  const first = comparable[0];
+  const prev = comparable.length >= 3 ? comparable.at(-2) : undefined;
+  const sourceChanged = (
+    fromSha: string | undefined,
+    toSha: string | undefined,
+  ): boolean | null => {
+    if (!fromSha || !toSha) return null;
     const diff = runGit(checkoutOf(file, cwd), [
       "diff",
       "--quiet",
-      first.parentSha,
-      last.parentSha,
+      fromSha,
+      toSha,
       "--",
       ...SOURCE_PATHS,
     ]);
     // --quiet: exit 0 = no change, 1 = changed; anything else (unknown sha) leaves null.
-    if (diff.ok) codeChanged = false;
-    else if (diff.stderr === "") codeChanged = true;
+    if (diff.ok) return false;
+    return diff.stderr === "" ? true : null;
+  };
+  let codeChanged: boolean | null = null;
+  let latestUnchanged = false;
+  if (first && last && first !== last) {
+    codeChanged = sourceChanged(first.parentSha, last.parentSha);
+    if (codeChanged !== false && prev && sourceChanged(prev.parentSha, last.parentSha) === false) {
+      codeChanged = false;
+      latestUnchanged = true;
+    }
   }
   const sameScope = first !== undefined && last !== undefined && first !== last;
   const incomparable = rounds.length >= 2 && !sameScope;
@@ -548,7 +561,9 @@ export function loopProgress(
     lastFailures !== undefined &&
     lastFailures < firstFailures
   )
-    trendLine = `The count fell (${pairCounts}), but no source code changed between the rounds.`;
+    trendLine = latestUnchanged
+      ? `The count fell (${pairCounts}), but no source code changed on the latest round.`
+      : `The count fell (${pairCounts}), but no source code changed between the rounds.`;
   else trendLine = `The count did not fall between the first and the last round (${pairCounts}).`;
   const span =
     rounds[0] && last && rounds.length > 1
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index c855f8e59..23a2a320d 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5662,4 +5662,50 @@ describe("bkit decisions counts --loop for the debug fix and soak loops", () =>
     expect(legacyShown).toContain("## Progress");
     expect(legacyShown).not.toContain("Strategy:");
   });
+
+  it("decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round", async () => {
+    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-soak-stuck-"));
+    dirs.push(repo);
+    const sh = (...a: string[]) =>
+      spawnSync("git", a, {
+        cwd: repo,
+        encoding: "utf-8",
+      }).stdout.trim();
+    sh("init", "-q");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "r1");
+    const sha1 = sh("rev-parse", "HEAD");
+    fs.writeFileSync(path.join(repo, "src.ts"), "export const v = 1;\n");
+    sh("add", "-A");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r2-src");
+    const sha2 = sh("rev-parse", "HEAD");
+    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
+    fs.mkdirSync(logs, { recursive: true });
+    fs.writeFileSync(path.join(logs, "note.md"), "blocked retry log only\n");
+    sh("add", "-A");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r3-log-only");
+    const sha3 = sh("rev-parse", "HEAD");
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      status,
+      [
+        { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
+        debugRow("debug-run-tests", 0, { failures: 5, verdict: "FAIL", parentSha: sha1 }),
+        debugRow(FIX_STEP.fix, 1, { parentSha: sha1 }),
+        debugRow("debug-run-tests", 2, { failures: 2, verdict: "FAIL", parentSha: sha2 }),
+        debugRow(FIX_STEP.fix, 3, { parentSha: sha2 }),
+        debugRow("debug-run-tests", 4, { failures: 2, verdict: "FAIL", parentSha: sha3 }),
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const r = await countsFor({ root: repo, status }, "soak", "1", "2");
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      askNow: true,
+      trend: "stuck",
+    });
+    expect(String(r.json.trendLine)).toMatch(/no source code changed/i);
+    expect(said(r.json)).toContain("**Q1 — Soak:**");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 010897efb..c712873ab 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2961,4 +2961,38 @@ describe("bkit status route without strategy labels", () => {
     expect(resumed.code).toBe(0);
     expect(resumed.json.after).toBe("build-plan-gaps-remediate");
   });
+
+  it("status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row", async () => {
+    const buildFile = log([
+      started("build", "2026-10-01T00:00:00Z"),
+      testRun("build", "build-run-tests", "2026-10-01T00:01:00Z", 1, ["a"]),
+      testRun("build", "build-run-tests", "2026-10-01T00:02:00Z", 2, ["a"]),
+      started("build", "2026-10-02T00:00:00Z"),
+    ]);
+    const buildRoute = await run([
+      "status",
+      "route",
+      `--file=${buildFile}`,
+      "--workflow=build",
+      "--step=build-failure-diagnose",
+    ]);
+    expect(buildRoute.code).toBe(0);
+    expect(buildRoute.json.repeatTests).toEqual([]);
+
+    const debugFile = log([
+      started("debug", "2026-10-01T00:00:00Z"),
+      testRun("debug", "debug-run-tests", "2026-10-01T00:01:00Z", 1, ["b"]),
+      testRun("debug", "debug-run-tests", "2026-10-01T00:02:00Z", 2, ["b"]),
+      started("debug", "2026-10-02T00:00:00Z"),
+    ]);
+    const debugRoute = await run([
+      "status",
+      "route",
+      `--file=${debugFile}`,
+      "--workflow=debug",
+      "--step=debug-failure-diagnose",
+    ]);
+    expect(debugRoute.code).toBe(0);
+    expect(debugRoute.json.repeatTests).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/ledgers/status.test.ts b/.bkit/core/engine/ledgers/status.test.ts
index ab1059943..77ad711f1 100644
--- a/.bkit/core/engine/ledgers/status.test.ts
+++ b/.bkit/core/engine/ledgers/status.test.ts
@@ -7,6 +7,7 @@ import { describe, expect, it } from "vitest";
 
 import {
   type StatusEvent,
+  type StatusRow,
   actionHash,
   actionHistory,
   actionKey,
@@ -22,6 +23,7 @@ import {
   recordLedgerIntent,
   recordAction,
   recordLedgerOperation,
+  repeatTests,
   testRunProblem,
   validateCiSelection,
   ciSelectionIdentity,
@@ -1036,3 +1038,91 @@ describe("directed status rows", () => {
     expect(problems.join("\n")).toContain("by");
   });
 });
+
+describe("repeatTests run and attempt boundaries", () => {
+  it("repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run", () => {
+    const nullAttemptRows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate-1",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        failedTests: ["a"],
+      },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate-1",
+        at: "2026-10-01T00:02:00Z",
+        attempt: null,
+        failedTests: ["a"],
+      },
+    ];
+    expect(repeatTests(nullAttemptRows, "build", "build-group-gate-1", 0)).toEqual([]);
+
+    const emptyAttemptRows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate-1",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        failedTests: ["a"],
+      },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate-1",
+        at: "2026-10-01T00:02:00Z",
+        attempt: "",
+        failedTests: ["a"],
+      },
+    ];
+    expect(repeatTests(emptyAttemptRows, "build", "build-group-gate-1", 0)).toEqual([]);
+
+    const priorRunRows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-run-tests",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        failedTests: ["a"],
+      },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-run-tests",
+        at: "2026-10-01T00:02:00Z",
+        attempt: 2,
+        failedTests: ["a"],
+      },
+      { type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" },
+    ];
+    expect(repeatTests(priorRunRows, "build", "build-run-tests")).toEqual([]);
+
+    const syntheticRows: StatusRow[] = [
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-run-tests",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        failedTests: ["a"],
+      },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-run-tests",
+        at: "2026-10-01T00:02:00Z",
+        attempt: 2,
+        failedTests: ["a"],
+      },
+    ];
+    expect(repeatTests(syntheticRows, "build", "build-run-tests")).toEqual(["a"]);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index ea4be04e4..180eecf91 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -1303,8 +1303,8 @@ export function repeatTests(
     attempts.push({ key: `${run}:${String(r.attempt)}`, run, attempt: r.attempt, tests });
   }
   const latest = attempts.at(-1);
-  if (latest === undefined) return [];
-  if (current !== undefined && (latest.run !== run || Number(latest.attempt) !== current))
+  if (latest === undefined || latest.run !== run) return [];
+  if (current !== undefined && (typeof latest.attempt !== "number" || latest.attempt !== current))
     return [];
   const earlier = attempts.filter((a) => a.key !== latest.key);
   const repeated: string[] = [];
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 7e3047d1b..2aaf50b0e 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -1151,14 +1151,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
    ```
    Hold `value` as `TEST_ATTEMPT`.
-   Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-   Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` entries for `Sensitive files` items in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
-2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
+2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
-3. Finish, then re-run Step 12:
+5. Finish, then re-run Step 12:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-failure-remediate --file="{STATUS}" --attempt-of=build-run-tests:current --agent=bkit-debug-failure-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-<attempt>-log.md" --number=14 --post --title="Failure Remediate" --message="chore({FID}): failure-remediate attempt <attempt>"
    ```
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 388162b77..36013e1de 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -91,10 +91,10 @@ maxTurns: 100
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
-     - Name why each earlier attempt failed, try a different approach, and do not repeat an earlier attempt.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
-   - **Else** → apply a targeted fix to each gap.
+   - For each gap in `Repeat tests` or attempted in an earlier remediation log:
+     - Name why each earlier attempt failed, try a different approach, and do not repeat one.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
+   - For every other gap → apply a targeted fix.
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
diff --git a/.bkit/core/prompts/bkit-debug-failure-diagnose.md b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
index 7abd494fc..425503ab4 100644
--- a/.bkit/core/prompts/bkit-debug-failure-diagnose.md
+++ b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
@@ -70,11 +70,12 @@ maxTurns: 200
    - When relevant, also check `docs/observability.md` and `docs/architecture.md`.
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
 5. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** prior diagnosis logs in this loop already attempted the same failure:
-     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat an earlier attempt.
+   - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
+     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat one.
      - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
-   - **Else** → run a targeted diagnosis, and set `Prior Attempts Reviewed` to `None`.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
+   - For every other failure → run a targeted diagnosis.
+   - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
@@ -115,7 +116,7 @@ maxTurns: 200
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
     - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
-    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
+    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break, **or** `Recommended Remediation` carries `BLOCKED —`.
 17. Escalation check: `Mode` defaults to `NORMAL`.
     - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
       - Set `Mode` = `SOAK` via `Edit`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 00bb370f4..a963fe7cc 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -1237,14 +1237,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
    ```
    Hold `value` as `TEST_ATTEMPT`.
-   Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-   Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` entries for `Sensitive files` items in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
-2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
+2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
-3. Finish, then re-run Step 12:
+5. Finish, then re-run Step 12:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-failure-remediate --file="{STATUS}" --attempt-of=build-run-tests:current --agent=bkit-debug-failure-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-<attempt>-log.md" --number=14 --post --title="Failure Remediate" --message="chore({FID}): failure-remediate attempt <attempt>"
    ```
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7eab1bf1a..41e58ee3d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -156,3 +156,5 @@
 {"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
+{"schema":3,"ts":1797375514303,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797375514303}
+{"schema":3,"ts":1797378628126,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":12,"lastConfirmed":1797378628126}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 886c9cb84..84621a3d0 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -5337,8 +5337,10 @@ Re-diagnose: Right problem? Plan flawed? Upstream root cause? Explicit compariso
 
 ```text
 Separate first attempts from retries:
-Name why each earlier attempt failed{{where?}}, try a different approach, and do not repeat an earlier attempt.
-**If** the plan or the problem is wrong, **or** the root cause lies upstream → {{action}}
+For each {{item}} in `Repeat tests` or attempted in {{priorLog}}:
+Name why each earlier attempt failed{{where?}}, try a different approach, and do not repeat one.
+**If** the plan or problem is wrong, **or** the root cause is upstream → {{action}}
+For every other {{item}} → {{targeted}}
 ```
 
 ### remediate-verdict-concerns
@@ -10791,6 +10793,8 @@ Run this block exactly as written:
 **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
 Tests executed
 Exhausted test loop sent to the Decision Pause
+Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 Finish, then re-run Step 12:
 **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
 **Else** → sub-step 2.
@@ -11619,8 +11623,6 @@ Read the inputs, and find where to resume:
 Resume at the first gap that is not `DONE`.
 **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
 Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
-**If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
-**Else** → apply a targeted fix to each gap.
 Fix the gaps in `priority` order. For each gap:
 **If** the gap suggests missing tests → implement them before the fix.
 Apply a targeted fix by editing or creating source.
@@ -11768,9 +11770,8 @@ End **Create** with the caller's resume line and any `Next step:` line.
 ```text
 **Role:** Senior debug engineer specialising in CI / runtime failure root-cause analysis.
 When relevant, also check `docs/observability.md` and `docs/architecture.md`.
-**If** Context names `Repeat tests` **or** prior diagnosis logs in this loop already attempted the same failure:
 Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
-**Else** → run a targeted diagnosis, and set `Prior Attempts Reviewed` to `None`.
+**If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
 Read the historical gotchas:
 Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
 **If** any opened rows match → add them to `Prior Knowledge`.
@@ -11799,7 +11800,7 @@ Blast-radius check:
 Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
 `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
 `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
-`FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
+`FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break, **or** `Recommended Remediation` carries `BLOCKED —`.
 Escalation check: `Mode` defaults to `NORMAL`.
 **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
 Set `Mode` = `SOAK` via `Edit`.
diff --git a/.bkit/version b/.bkit/version
index e8cdf2a29..34fc0890f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "9320675f1e38931729a7b6258e18812cbee49a80ca6e93d9b4fb933e24526e1f",
+    ".claude/commands/bkit-build.md": "b37f621b9d9b8fdc0e0bcc67e6752a0e171b31f41e4fd5d102da0eb6fa6bfc2e",
     ".claude/commands/bkit-debug.md": "225f9c46cc8e827e72d60d0bf123df2d8f6c2803bcdb07e107a5f3ebb73d8c84",
     ".claude/commands/bkit-design.md": "1e8ae37ec94bba93042ebb81e13466247e7dfd27665f1fe11b5d3307d4288478",
     ".claude/commands/bkit-plan.md": "22c79194accd400223e9a6759e91cd4294fcc50522323e62f568b8b1ce6fc118",
@@ -20,10 +20,10 @@
     ".claude/agents/bkit-build-challenge-1.md": "4ac63f52402cdbdd2a179bf0c9a5105b0d50a2bf9ae9ef0c784be2c672ef816a",
     ".claude/agents/bkit-build-challenge-2.md": "6a6014f77125017d4affe1e69e3f0b4341043da78f720897f3ff26dd2f7d9311",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "6d77efce702daaf1d0d146571087b1bb95d6416f4b19774da0a3caf4f47a1035",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "9e29d4b7f3cc9d33450502ff38bfcdcf9b0b2b7602f93a8645899bca37678d6b",
     ".claude/agents/bkit-build-plan-verify.md": "bc6d320a48ecb10280dc63f604a19f630eec498e372cdf36986458513844e618",
     ".claude/agents/bkit-debug-abort-handover.md": "fd799f1108449bd77c2373432f5d0761a86d99c00c55c58e9cb6af0eec3b584c",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "6e7fe2ad638621daf7da06c8af25b251aedc48b52f594320fbd5e25448c37504",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "23a3ab8a6a9965ac86db42229bb098f127ad3a68490dc8b313976b611b440af3",
     ".claude/agents/bkit-debug-failure-remediate.md": "c5cbb373e1f18d3674de66e9bd4b5525f64fc7d3081987c3fe76668e56551c07",
     ".claude/agents/bkit-debug-failure-soak.md": "b154823559f21322e87651e55dba828418569285b95009530e049cb001954456",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "57ed62758268d126118312511ca5ffa546d0d230056bd4c3db11b00cf4f25971",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "3996210894901aebea1785d25df3268845f32640ca498dbea2e55dca5df3c03a",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "971f9ae8cc95c6b220cd7465a5689051ca98c8abebc6865a8427ab6af436439e",
+    ".cursor/commands/bkit-build.md": "5f251b4386eae5b190c77b54abadd7c54e8a1f879cc705c140b5f9e8f6566689",
     ".cursor/commands/bkit-debug.md": "a58e64cc616710b529ec735691f3c8593bb12c8947e9498b5c20f6c966eab27a",
     ".cursor/commands/bkit-design.md": "03b6456142de49ac5ce757eb35028c6085c2bc44edbef05d2830dd9b9e2d5f81",
     ".cursor/commands/bkit-plan.md": "26a91dca9be31b7fffc1104ae971568a97e1e37ad4dbc8931c12578b734fd9a4",
@@ -52,10 +52,10 @@
     ".cursor/agents/bkit-build-challenge-1.md": "2ff3ebbf85be59ad4c1ffda3ccc3c576c064e24f9314fd8d67e4676a43fd5d1e",
     ".cursor/agents/bkit-build-challenge-2.md": "4e54ba1da9af0c65cadd41005c2760f9041b93ce85f0aa1743f4de72a8da8bd8",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "d768230ad83090cbc119bc1db40cfccb76380a692daa29b1ba945c0395f5d2a1",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "6eff245715756b310cabf2821b1ea49c77665a59a8848d1feb01e05a141f8977",
     ".cursor/agents/bkit-build-plan-verify.md": "554ec8b3fc684ffb85647931c0f0776f9f91ebe6c794d80e7ca0e3fe903c1b69",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "5779620ea6eddc9a5089b8c163716537086a0d25211854c78a7fb1bbb689b2cf",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "2ba46c415816c4092deb301d69d630b3ecb0c17600685289ba5273d8c1d94ee4",
     ".cursor/agents/bkit-debug-failure-remediate.md": "433dbcb8735ddd9b183a83b25200c6b9107112e58250f375a87487e3e4dbc6fd",
     ".cursor/agents/bkit-debug-failure-soak.md": "010b2ca498fd0a3e581fa46d88d0c4878fb5ac3b554d037e5fd4b487705407d0",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "820b2164e38e2fc2b9f2c036a2331b80037190cac58d49d917740e1e146f87fb",
@@ -78,10 +78,10 @@
     ".opencode/agents/bkit-build-challenge-1.md": "f02506dee223fbcbf3573b03c24c4b3c289f240e4214cf634680871cc7a8a4c5",
     ".opencode/agents/bkit-build-challenge-2.md": "44fa76f2c89b3cf7f00c2c0e4f73522c88cacba43061d58fb60376793bfd0d1f",
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "fa07f305e9f84760afd5f0188fd9d2756572f86128752f96eeee78b497e69d5c",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "4db66b9e9a835d1b6139a5d418e67166245ee4524a2554e25ab520c3116de414",
     ".opencode/agents/bkit-build-plan-verify.md": "fc889d21fa6860b28571a770119d2b124439ccb4f4b849d2f14b36810b9702e8",
     ".opencode/agents/bkit-debug-abort-handover.md": "f5d90be4963227448c06d2175ed6c47f679382d63d27412da48bb61a4a94b614",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "5f095b3ed11f7772e5ecff895e9241cdd08fa2b0c7ca028ace811e4fa9f31396",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "203c0210d889a6fbc8ec6791d216d4ba80debe68ab55d2fc4f686aee98a1b846",
     ".opencode/agents/bkit-debug-failure-remediate.md": "ec18c2917bb1c06cf7f8e66f7f57ec16cd9faa5773878a3ea4f8fdf705600ac8",
     ".opencode/agents/bkit-debug-failure-soak.md": "37b47912e0976722294f41f792ad05e4963d263819c0afb401fc806588ba786a",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "e338f8529b446b0ace1f4d202bcdce814f0facf0a458f0bc0f3a80382d2f3942",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "c365918efe850095e2b34b1e64783640d84011ca257891777f8b2aff30dc4603",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "d979dd0491e30cd968f349064f5aadd13562122fe80ee85651aa3e1cbbf56880",
+    ".opencode/commands/bkit-build.md": "53fa20626e89043f1a1ca5281f43b1ee8418714f96794e8342e0e8602a58c7d6",
     ".opencode/commands/bkit-debug.md": "c6582269d7327f32ce2b7bb8884c24a8f58306af36218d45d37896fe5c999c86",
     ".opencode/commands/bkit-design.md": "b77ea87a11d8e2b0d11dc80d01b3cc693991c946a6e082e6b8808d1ac20087ea",
     ".opencode/commands/bkit-plan.md": "5a4bf43472526d10616555a05801a95cf1c03232b497ec53c207c27fcdaaa97a",
@@ -118,10 +118,10 @@
     ".codex/agents/bkit-build-challenge-2.toml": "069cefc09b2b8f2a70b65feb961f322ccb1e53b9752e814494690eac7c3feaa8",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
     ".codex/agents/bkit-build-plan-current.toml": "fde8333e3cda4683d13f7f11c2545271ebd8b73211fa815738e8d870ad7efbf4",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "7d1382b41184540cf9e389dfd115e1a36aeca8ca38b19404fb9217f68c78b79b",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "09e0eebae9109826106efd079b1158d4661af61a275bef5083f8b5aeb58e2e5f",
     ".codex/agents/bkit-build-plan-verify.toml": "d05afc996c26c59c76f6a042f404e51254bef61b651eb4d9ed4113fb2f04295e",
     ".codex/agents/bkit-debug-abort-handover.toml": "e5a376dec4472fc8b856e7e45c3fb0061e5f0afa3ffb12d5c6bfe27889555241",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "8ead8da7a089a5f9dbc9a807df5a992bace5ed3cb00dc3d9d8659ed5893a14fb",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "1110dadf6be7d903c1987471faa17547f51fe9362ce51331527c12becf7f3cf1",
     ".codex/agents/bkit-debug-failure-remediate.toml": "11cd4a16e40ebc11f32c012e0d57bd04e72c40a8f1ada8fd1f299ae39f9a625b",
     ".codex/agents/bkit-debug-failure-soak.toml": "b9137ff25581fb7ff57f5b97d9c2cd192a47ed68d70b734a759fc038552cf533",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "60e0e11d0a6b3dab492ad811a2b0239060537201092bbd392d80ac9904e2e4ae",
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 33a3ca18d..70c84b49d 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -93,10 +93,10 @@ autoCompactWindow: 300000
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
-     - Name why each earlier attempt failed, try a different approach, and do not repeat an earlier attempt.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
-   - **Else** → apply a targeted fix to each gap.
+   - For each gap in `Repeat tests` or attempted in an earlier remediation log:
+     - Name why each earlier attempt failed, try a different approach, and do not repeat one.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
+   - For every other gap → apply a targeted fix.
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
diff --git a/.claude/agents/bkit-debug-failure-diagnose.md b/.claude/agents/bkit-debug-failure-diagnose.md
index 035e025e7..e2d4d30f2 100644
--- a/.claude/agents/bkit-debug-failure-diagnose.md
+++ b/.claude/agents/bkit-debug-failure-diagnose.md
@@ -72,11 +72,12 @@ autoCompactWindow: 300000
    - When relevant, also check `docs/observability.md` and `docs/architecture.md`.
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
 5. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** prior diagnosis logs in this loop already attempted the same failure:
-     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat an earlier attempt.
+   - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
+     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat one.
      - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
-   - **Else** → run a targeted diagnosis, and set `Prior Attempts Reviewed` to `None`.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
+   - For every other failure → run a targeted diagnosis.
+   - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
@@ -117,7 +118,7 @@ autoCompactWindow: 300000
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
     - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
-    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
+    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break, **or** `Recommended Remediation` carries `BLOCKED —`.
 17. Escalation check: `Mode` defaults to `NORMAL`.
     - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
       - Set `Mode` = `SOAK` via `Edit`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index ffa377278..f3cad4236 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -1195,14 +1195,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
    ```
    Hold `value` as `TEST_ATTEMPT`.
-   Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-   Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` entries for `Sensitive files` items in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
-2. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
+2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
-3. Finish, then re-run Step 12:
+5. Finish, then re-run Step 12:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-failure-remediate --file="{STATUS}" --attempt-of=build-run-tests:current --agent=bkit-debug-failure-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-<attempt>-log.md" --number=14 --post --title="Failure Remediate" --message="chore({FID}): failure-remediate attempt <attempt>"
    ```
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 5c5eefd3f..59e8a87a1 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -80,10 +80,10 @@ developer_instructions = """
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
-     - Name why each earlier attempt failed, try a different approach, and do not repeat an earlier attempt.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
-   - **Else** → apply a targeted fix to each gap.
+   - For each gap in `Repeat tests` or attempted in an earlier remediation log:
+     - Name why each earlier attempt failed, try a different approach, and do not repeat one.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
+   - For every other gap → apply a targeted fix.
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
diff --git a/.codex/agents/bkit-debug-failure-diagnose.toml b/.codex/agents/bkit-debug-failure-diagnose.toml
index b81a34cd1..2fd224847 100644
--- a/.codex/agents/bkit-debug-failure-diagnose.toml
+++ b/.codex/agents/bkit-debug-failure-diagnose.toml
@@ -57,11 +57,12 @@ developer_instructions = """
    - When relevant, also check `docs/observability.md` and `docs/architecture.md`.
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
 5. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** prior diagnosis logs in this loop already attempted the same failure:
-     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat an earlier attempt.
+   - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
+     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat one.
      - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
-   - **Else** → run a targeted diagnosis, and set `Prior Attempts Reviewed` to `None`.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
+   - For every other failure → run a targeted diagnosis.
+   - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
@@ -102,7 +103,7 @@ developer_instructions = """
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
     - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
-    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
+    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break, **or** `Recommended Remediation` carries `BLOCKED —`.
 17. Escalation check: `Mode` defaults to `NORMAL`.
     - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
       - Set `Mode` = `SOAK` via `Edit`.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index a4643dfaa..9a3e8cc61 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -90,10 +90,10 @@ tools:
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
-     - Name why each earlier attempt failed, try a different approach, and do not repeat an earlier attempt.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
-   - **Else** → apply a targeted fix to each gap.
+   - For each gap in `Repeat tests` or attempted in an earlier remediation log:
+     - Name why each earlier attempt failed, try a different approach, and do not repeat one.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
+   - For every other gap → apply a targeted fix.
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
diff --git a/.cursor/agents/bkit-debug-failure-diagnose.md b/.cursor/agents/bkit-debug-failure-diagnose.md
index 6309bed4d..5b95d48a4 100644
--- a/.cursor/agents/bkit-debug-failure-diagnose.md
+++ b/.cursor/agents/bkit-debug-failure-diagnose.md
@@ -69,11 +69,12 @@ tools:
    - When relevant, also check `docs/observability.md` and `docs/architecture.md`.
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
 5. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** prior diagnosis logs in this loop already attempted the same failure:
-     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat an earlier attempt.
+   - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
+     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat one.
      - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
-   - **Else** → run a targeted diagnosis, and set `Prior Attempts Reviewed` to `None`.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
+   - For every other failure → run a targeted diagnosis.
+   - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
@@ -114,7 +115,7 @@ tools:
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
     - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
-    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
+    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break, **or** `Recommended Remediation` carries `BLOCKED —`.
 17. Escalation check: `Mode` defaults to `NORMAL`.
     - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
       - Set `Mode` = `SOAK` via `Edit`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index ccf7408de..9d29edabc 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -1194,14 +1194,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
    ```
    Hold `value` as `TEST_ATTEMPT`.
-   Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-   Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` entries for `Sensitive files` items in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
-2. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `Task` tool:
+2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+4. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `Task` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
-3. Finish, then re-run Step 12:
+5. Finish, then re-run Step 12:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-failure-remediate --file="{STATUS}" --attempt-of=build-run-tests:current --agent=bkit-debug-failure-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-<attempt>-log.md" --number=14 --post --title="Failure Remediate" --message="chore({FID}): failure-remediate attempt <attempt>"
    ```
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 7c9bd74bd..92c6d99f3 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -91,10 +91,10 @@ tools:
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
-     - Name why each earlier attempt failed, try a different approach, and do not repeat an earlier attempt.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
-   - **Else** → apply a targeted fix to each gap.
+   - For each gap in `Repeat tests` or attempted in an earlier remediation log:
+     - Name why each earlier attempt failed, try a different approach, and do not repeat one.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
+   - For every other gap → apply a targeted fix.
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
diff --git a/.opencode/agents/bkit-debug-failure-diagnose.md b/.opencode/agents/bkit-debug-failure-diagnose.md
index cf439debd..90599e7b3 100644
--- a/.opencode/agents/bkit-debug-failure-diagnose.md
+++ b/.opencode/agents/bkit-debug-failure-diagnose.md
@@ -70,11 +70,12 @@ tools:
    - When relevant, also check `docs/observability.md` and `docs/architecture.md`.
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
 5. Separate first attempts from retries:
-   - **If** Context names `Repeat tests` **or** prior diagnosis logs in this loop already attempted the same failure:
-     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat an earlier attempt.
+   - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
+     - Name why each earlier attempt failed in `Prior Attempts Reviewed`, try a different approach, and do not repeat one.
      - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
-     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
-   - **Else** → run a targeted diagnosis, and set `Prior Attempts Reviewed` to `None`.
+     - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
+   - For every other failure → run a targeted diagnosis.
+   - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
@@ -115,7 +116,7 @@ tools:
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
     - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
-    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
+    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break, **or** `Recommended Remediation` carries `BLOCKED —`.
 17. Escalation check: `Mode` defaults to `NORMAL`.
     - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
       - Set `Mode` = `SOAK` via `Edit`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index ff09a2b44..1f8b0fe67 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -1198,14 +1198,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
    ```
    Hold `value` as `TEST_ATTEMPT`.
-   Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-   Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` entries for `Sensitive files` items in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
-2. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `subagent` tool:
+2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+4. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `subagent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
    Update: Source and test files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-{TEST_ATTEMPT}-log.md`.
-3. Finish, then re-run Step 12:
+5. Finish, then re-run Step 12:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-failure-remediate --file="{STATUS}" --attempt-of=build-run-tests:current --agent=bkit-debug-failure-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-<attempt>-log.md" --number=14 --post --title="Failure Remediate" --message="chore({FID}): failure-remediate attempt <attempt>"
    ```
diff --git a/DETAILS.md b/DETAILS.md
index 381100c87..494e9e6a7 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2509 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2510 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>275 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index be34f73c8..78d0b31d1 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -335,28 +335,38 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
         return { ...r, failures };
     });
     const last = rounds.at(-1);
-    // Only rounds measured the same way are compared: the earliest round with the last round's
+    // Only rounds measured the same way are compared: rounds with the last round's
     // scope and the same gate state (ran or not).
     const lastIndex = rounds.length - 1;
-    const firstIndex = last === undefined
-        ? -1
-        : rounds.findIndex((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
-    const first = firstIndex < 0 ? undefined : rounds[firstIndex];
-    let codeChanged = null;
-    if (first && last && first !== last && first.parentSha && last.parentSha) {
+    const comparable = last === undefined
+        ? []
+        : rounds.filter((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
+    const first = comparable[0];
+    const prev = comparable.length >= 3 ? comparable.at(-2) : undefined;
+    const sourceChanged = (fromSha, toSha) => {
+        if (!fromSha || !toSha)
+            return null;
         const diff = runGit(checkoutOf(file, cwd), [
             "diff",
             "--quiet",
-            first.parentSha,
-            last.parentSha,
+            fromSha,
+            toSha,
             "--",
             ...SOURCE_PATHS,
         ]);
         // --quiet: exit 0 = no change, 1 = changed; anything else (unknown sha) leaves null.
         if (diff.ok)
+            return false;
+        return diff.stderr === "" ? true : null;
+    };
+    let codeChanged = null;
+    let latestUnchanged = false;
+    if (first && last && first !== last) {
+        codeChanged = sourceChanged(first.parentSha, last.parentSha);
+        if (codeChanged !== false && prev && sourceChanged(prev.parentSha, last.parentSha) === false) {
             codeChanged = false;
-        else if (diff.stderr === "")
-            codeChanged = true;
+            latestUnchanged = true;
+        }
     }
     const sameScope = first !== undefined && last !== undefined && first !== last;
     const incomparable = rounds.length >= 2 && !sameScope;
@@ -387,7 +397,9 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
     else if (firstFailures !== undefined &&
         lastFailures !== undefined &&
         lastFailures < firstFailures)
-        trendLine = `The count fell (${pairCounts}), but no source code changed between the rounds.`;
+        trendLine = latestUnchanged
+            ? `The count fell (${pairCounts}), but no source code changed on the latest round.`
+            : `The count fell (${pairCounts}), but no source code changed between the rounds.`;
     else
         trendLine = `The count did not fall between the first and the last round (${pairCounts}).`;
     const span = rounds[0] && last && rounds.length > 1
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index e13c7da22..777b45711 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -930,9 +930,9 @@ export function repeatTests(rows, workflow, step, current) {
         attempts.push({ key: `${run}:${String(r.attempt)}`, run, attempt: r.attempt, tests });
     }
     const latest = attempts.at(-1);
-    if (latest === undefined)
+    if (latest === undefined || latest.run !== run)
         return [];
-    if (current !== undefined && (latest.run !== run || Number(latest.attempt) !== current))
+    if (current !== undefined && (typeof latest.attempt !== "number" || latest.attempt !== current))
         return [];
     const earlier = attempts.filter((a) => a.key !== latest.key);
     const repeated = [];
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 8eb1deaa6..4fd42ad39 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2509 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2510 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>275 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -280,7 +280,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>39 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>38 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
@@ -413,9 +413,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_counters -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
@@ -555,7 +555,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_workflow_counters
-  n_bkit_core_engine_commands_workflow_counters -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
@@ -597,6 +596,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_context -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 9e81e0527..e06107b91 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,6 +1,6 @@
 {
   "prompts": {
-    "ceiling": 85205,
+    "ceiling": 85202,
     "reason": "1155: landing-review fixes for Step 14 APPROVED_SENSITIVE, debug Q1/headless resume, and TESTS_LOOP item shape"
   },
   "workflows": {
