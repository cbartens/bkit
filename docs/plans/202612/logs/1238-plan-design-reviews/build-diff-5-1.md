diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index e02417ee5..7c27efefb 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -1130,9 +1130,9 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-       - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+       - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
          ```bash
-         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 506603aad..05894e63f 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -432,9 +432,9 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -465,7 +465,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 935baa26c..ee0e28c51 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -400,7 +400,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index b470f7dc1..4aa98e21e 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -1131,9 +1131,9 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-       - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+       - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
          ```bash
-         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index a50b8c3d6..e13509a99 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -433,9 +433,9 @@ description: "Design Feature — Autonomous design phase (Codex)"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -466,7 +466,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 9158bc615..f4412dfb4 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -401,7 +401,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 17b2a9565..d762fd23a 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4256,6 +4256,42 @@ describe("build challenge shared findings workflow shape", () => {
       expect(setValidatedIdx, label).toBeGreaterThan(checkHarmIdx);
     }
   });
+
+  it("bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const step11 = stepBody(body, /Step 11 — Build Challenge/);
+      const reviewCheck = commandLines(step11, "review check");
+      expect(reviewCheck.length, `${label}: Step 11 needs review check`).toBeGreaterThanOrEqual(1);
+      for (const line of reviewCheck) {
+        expect(line, label).toContain("--key='{FINDING_KEY}'");
+        expect(line, label).toContain("--why='{CHECK_WHY}'");
+        expect(line, label).toContain("--run='{CHECK_RUN}'");
+        expect(line, label).not.toContain('--key="{FINDING_KEY}"');
+        expect(line, label).not.toContain('--why="{CHECK_WHY}"');
+        expect(line, label).not.toContain('--run="{CHECK_RUN}"');
+      }
+    }
+  });
+
+  it("build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const reviewCheck = commandLines(stepBody(body, /Step 11 — Build Challenge/), "review check");
+      expect(reviewCheck.length, `${label}: Step 11 needs review check`).toBeGreaterThanOrEqual(1);
+      for (const line of reviewCheck) {
+        for (const [flag, name] of [
+          ["key", "FINDING_KEY"],
+          ["why", "CHECK_WHY"],
+          ["run", "CHECK_RUN"],
+          ["evidence-file", "EVIDENCE_FILE"],
+        ] as const) {
+          expect(line, `${label}: ${flag}`).toContain(`--${flag}='{${name}}'`);
+          expect(line, `${label}: ${flag}`).not.toContain(`--${flag}="{${name}}"`);
+        }
+      }
+    }
+  });
 });
 
 describe("verify and challenge Fixable rules", () => {
@@ -5067,12 +5103,18 @@ describe("plan and design shared findings prompts and workflows", () => {
       step8Check.length,
       "Step 8 needs spike and remaining review check calls",
     ).toBeGreaterThanOrEqual(2);
+    expect(
+      validationBlock,
+      "Step 8 sets EVIDENCE_FILE to the committed design-spike.md path",
+    ).toContain("`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`");
     const spikeCheckIdx = step8Check.findIndex((line) =>
-      line.includes('--evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md"'),
-    );
-    expect(spikeCheckIdx, "Step 8 needs spike review check with design-spike.md").toBeGreaterThan(
-      -1,
+      line.includes("--evidence-file='{EVIDENCE_FILE}'"),
     );
+    expect(spikeCheckIdx, "Step 8 needs spike review check with EVIDENCE_FILE").toBeGreaterThan(-1);
+    expect(
+      step8Check[spikeCheckIdx],
+      "the spike check must not carry a literal design-spike.md path",
+    ).not.toContain("design-spike.md");
     const remainingCheckIdx = nextIndexMatching(step8Check, spikeCheckIdx, (line) =>
       line.includes("--step=design-review"),
     );
@@ -5152,9 +5194,12 @@ describe("plan and design shared findings prompts and workflows", () => {
       const step8Check = commandLines(step8, "review check");
       expect(step8Check.length, `${label}: Step 8 review check`).toBeGreaterThanOrEqual(2);
       expect(
-        step8Check.some((line) => line.includes("design-spike.md")),
+        step8Check.some((line) => line.includes("--evidence-file='{EVIDENCE_FILE}'")),
         `${label}: Step 8 spike review check`,
       ).toBe(true);
+      expect(step8, `${label}: Step 8 sets EVIDENCE_FILE to design-spike.md`).toContain(
+        "`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`",
+      );
     }
   });
 
@@ -5190,4 +5235,20 @@ describe("plan and design shared findings prompts and workflows", () => {
       expect(line).not.toContain('--run="{CHECK_RUN}"');
     }
   });
+
+  it("plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded", () => {
+    for (const [name, heading] of [
+      ["plan", /Step 6 — Apply Review/],
+      ["design", /Step 8 — Apply Review/],
+    ] as const) {
+      const lines = commandLines(stepBody(workflow(name), heading), "review check");
+      expect(lines.length, `${name}: review check`).toBeGreaterThanOrEqual(1);
+      const withEvidence = lines.filter((line) => line.includes("--evidence-file="));
+      expect(withEvidence.length, `${name}: --evidence-file`).toBeGreaterThanOrEqual(1);
+      for (const line of withEvidence) {
+        expect(line, name).toContain("--evidence-file='{EVIDENCE_FILE}'");
+        expect(line, name).not.toContain('--evidence-file="{EVIDENCE_FILE}"');
+      }
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index 5e4bb3f2b..a9c30df57 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -17,6 +17,7 @@ import {
   matchRoundFindings,
   mergeFindings,
   mergeSectionFindings,
+  metaFields,
   normalizeEvidenceFile,
   orderReportPaths,
   parseFindings,
@@ -1973,3 +1974,46 @@ describe("review-findings plan and design section items", () => {
     expect(parsed[2]?.location).not.toContain("../");
   });
 });
+
+describe("review-findings code spans that end in a backslash", () => {
+  it("metaFields keeps a backticked Prior after an Evidence code span that ends in a backslash", () => {
+    const text = [
+      "- [ ] **TASK 1:** Backslash span in Evidence",
+      "      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `src/a.ts:1`",
+      "  - **Evidence:** The folder is `C:\\dir\\` on disk. **Prior:** `P1-abc123`",
+      "",
+    ].join("\n");
+
+    const fields = metaFields(text);
+    expect(fields.get("Prior")).toBe("`P1-abc123`");
+    expect(fields.get("Evidence")).toBe("The folder is `C:\\dir\\` on disk.");
+    expect(fields.get("Evidence")).not.toContain("Prior");
+  });
+
+  it("parseSectionFindings keeps an inline Location after a title code span that ends in a backslash", () => {
+    const cwd = makeTempDir("bkit-rf-backslash-span-");
+    const report = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **Task 1:** The path `C:\\dir\\` is wrong and `x` is unused. **Location:** `src/a.ts:5` · **Confidence:** likely",
+      "",
+    ].join("\n");
+
+    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
+    expect(parsed).toHaveLength(1);
+    expect(parsed[0]).toMatchObject({
+      severity: "CRITICAL",
+      location: "src/a.ts:5",
+      confidence: "likely",
+      confidenceMarked: true,
+    });
+    expect(parsed[0]?.title).toContain("`C:\\dir\\`");
+    expect(parsed[0]?.title).not.toContain("Location");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index c9a2f1919..17bcb0ef4 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -196,9 +196,12 @@ export function normalizeEvidenceFile(raw: string, cwd?: string): string {
   return norm === "." || norm === "" ? "" : norm;
 }
 
+/** A Markdown code span: a backtick run closed by the next run of the same length, so a backslash never escapes a backtick. */
+const MARKDOWN_CODE_SPAN = /(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;
+
 /** Replace Markdown inline code spans with equal-length spaces so field regexes ignore matches inside them while keeping offsets intact. */
 function maskInlineCode(line: string): string {
-  return line.replace(ANY_SPAN, (match) => " ".repeat(match.length));
+  return line.replace(MARKDOWN_CODE_SPAN, (match) => " ".repeat(match.length));
 }
 
 /** Extract `**Field:** value` pairs from a single line using the given field regex, ignoring matches inside inline code spans. */
diff --git a/.bkit/core/engine/commands/workflow/scrub-secrets.ts b/.bkit/core/engine/commands/workflow/scrub-secrets.ts
index ebd6003f2..d2a50233c 100644
--- a/.bkit/core/engine/commands/workflow/scrub-secrets.ts
+++ b/.bkit/core/engine/commands/workflow/scrub-secrets.ts
@@ -5,6 +5,9 @@ import { repoRoot } from "../lib.js";
 
 const CREDENTIAL_NAME =
   /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
+/** Desktop and terminal session variables: they name a login session, not a credential. */
+const SESSION_LABEL_NAME =
+  /^(?:XDG_SESSION_[A-Z]+|DESKTOP_SESSION|GDMSESSION|SESSION_MANAGER|(?:TERM|ITERM)_SESSION_ID)$/;
 const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
 
 /** Token-shaped values scrubbed whatever the environment holds. */
@@ -35,7 +38,9 @@ export function scrubSecrets(input: string, cwd: string): string {
   for (const [name, value] of Object.entries(process.env)) {
     if (value === undefined || value.length < 4) continue;
     const marked =
-      (CREDENTIAL_NAME.test(name) && !/^(?:OLD)?PWD$/i.test(name)) ||
+      (CREDENTIAL_NAME.test(name) &&
+        !/^(?:OLD)?PWD$/i.test(name) &&
+        !SESSION_LABEL_NAME.test(name)) ||
       (/(?:_URL|DSN)$/i.test(name) && URL_PASSWORD.test(value));
     if (marked) values.push([name, value]);
   }
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 1901ee36f..3b2be8a53 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -7587,4 +7587,72 @@ describe("steps finish build-challenge shared findings", () => {
       vi.unstubAllEnvs();
     }
   });
+
+  it("steps finish plan-review keeps finding title and location words that only match a non-secret session env value", async () => {
+    const cwd = repo();
+    vi.stubEnv("XDG_SESSION_CLASS", "user");
+    vi.stubEnv("DESKTOP_SESSION", "ubuntu");
+    try {
+      write(
+        cwd,
+        "logs/status.jsonl",
+        JSON.stringify({ type: "workflow-started", workflow: "plan", at: "2026-12-16T00:00:00Z" }) +
+          "\n",
+      );
+      write(
+        cwd,
+        "logs/plan-review-1.md",
+        [
+          "Verdict: CONCERNS",
+          "Failures: 1",
+          "Redesign: false",
+          "",
+          "<!-- verdict:end -->",
+          "",
+          "# Plan Review",
+          "",
+          "## CRITICAL",
+          "",
+          "- **Task 1:** The user input is never validated in the ubuntu guide.",
+          "  - **Location:** `docs/user-guide.md:12`",
+          "  - **Confidence:** likely",
+          "",
+          "## OPTIONAL",
+          "None.",
+          "## OUT OF SCOPE",
+          "None.",
+          "## SUGGESTED SCOPE EXPANSION",
+          "None.",
+        ].join("\n"),
+      );
+
+      const res = await run(cwd, [
+        "steps",
+        "finish",
+        "--file=logs/status.jsonl",
+        "--workflow=plan",
+        "--step=plan-review",
+        "--attempt=1",
+        "--agent=bkit-plan-review-1",
+        "--artifact=logs/plan-review-1.md",
+        "--commit=none",
+      ]);
+      expect(res.code, res.err).toBe(0);
+      const snap = res.json.row.reviewFindings as Array<{
+        title: string;
+        location: string;
+        key: string;
+      }>;
+      expect(snap).toHaveLength(1);
+      expect(snap[0]?.location).toBe("docs/user-guide.md:12");
+      expect(snap[0]?.title).toContain("user input");
+      expect(snap[0]?.title).toContain("ubuntu guide");
+      expect(snap[0]?.title).not.toContain("<XDG_SESSION_CLASS>");
+      expect(snap[0]?.title).not.toContain("<DESKTOP_SESSION>");
+      expect(snap[0]?.key).not.toContain("XDG_SESSION_CLASS");
+      expect(snap[0]?.key).not.toContain("DESKTOP_SESSION");
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
 });
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index d7eb9487c..89198f2d5 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -1078,9 +1078,9 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-       - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+       - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
          ```bash
-         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 1bc515884..1ea84b312 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -386,9 +386,9 @@ _No tracker connected, skip step._
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -419,7 +419,7 @@ _No tracker connected, skip step._
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 0882e0286..26c88d30f 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -352,7 +352,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 3c5036d58..cf390c5aa 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -1171,9 +1171,9 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-       - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+       - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
          ```bash
-         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index fad91c77b..6c7d063c9 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -484,9 +484,9 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -517,7 +517,7 @@ description: "Design Feature — Autonomous design phase"
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index d857e55bb..20d6b034a 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -454,7 +454,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7d0fb8c37..7424c0c50 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -193,3 +193,6 @@
 {"schema":3,"ts":1797460055463,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":3,"lastConfirmed":1797460055463}
 {"schema":3,"ts":1797478532204,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":25,"lastConfirmed":1797478532204}
 {"schema":3,"ts":1797517377189,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":20,"lastConfirmed":1797517377189}
+{"schema":3,"ts":1797593208237,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":21,"lastConfirmed":1797593208237}
+{"schema":3,"ts":1797593208562,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":9,"lastConfirmed":1797593208562}
+{"schema":3,"ts":1797593366178,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":22,"lastConfirmed":1797593366178}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 124cc12b8..a7e204f64 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -7102,7 +7102,7 @@ When `bkit:test:file` is not declared, use a read-only command and leave test-on
 ### workflow-review-check-record
 
 - workflow: where-used
-- carriers: workflow `bkit-design`, `bkit-plan`
+- carriers: workflow `bkit-build`, `bkit-design`, `bkit-plan`
 
 ```text
 Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
@@ -11228,7 +11228,7 @@ For each `CHALLENGE_VALIDATE` item, writing no files:
 **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
 **Else** → run `bkit:test:file` or a timed read-only command.
 **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
 Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
 **If** `MERGE_ROUTE` = `none` → Step 12.
 **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
@@ -11325,7 +11325,7 @@ Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brie
 Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 Run the CI-Dispatch Gate and hold `invocation` as `INVOCATION`:
 **If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
-Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
 ```
 
 #### bkit-debug
@@ -11576,7 +11576,7 @@ Parse plans:
 Plans parsed
 No tracker connected → Step 12.
 Write the open findings list, record spike-settled findings first, and validate remaining `possible` `CRITICAL` findings:
-**If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+**If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
 ```
 
 #### bkit-plan
diff --git a/.bkit/version b/.bkit/version
index c667b8ded..2fcdb547d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,10 +12,10 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "d4fba89a2e039f7b154c5fcd3f65e09ea4a37a9d3d0fd96b805bccd11c22a92d",
+    ".claude/commands/bkit-build.md": "788f166f2355b42c2c9f699cb1a57cfc8a44e789532fa9c1056627f2ca8febfa",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
-    ".claude/commands/bkit-design.md": "3a5e3871d6f66ace879b1fae9d2d3e5acfc76003f4dee4c09d5ce44e80a2494f",
-    ".claude/commands/bkit-plan.md": "dbd7949c263dc88fca40250bfd4a9062ba3c5a0151d18d6f377094cf7150aaa8",
+    ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
+    ".claude/commands/bkit-plan.md": "7bb809a81a293674df80d7286f75bd2c04cd9e372d4127979ae994cf7d994fc8",
     ".claude/commands/bkit-ship.md": "7b5a3232530e0b44b7e9f8687563afe65e8b961d119b17d74e82f43b2a0aa75a",
     ".claude/agents/bkit-build-challenge-1.md": "d863d5014f1b0c152c97f64b2967a91c64a3feb240f3a4b9c32703fd9baf7128",
     ".claude/agents/bkit-build-challenge-2.md": "ee5246dbcc2f44f187d2657ff37586790147cfa0be0b64c6c6984a1d74ce89c5",
@@ -44,10 +44,10 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "3996210894901aebea1785d25df3268845f32640ca498dbea2e55dca5df3c03a",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "9acc655f15e31ca20b22849cd77922b97570a2bc73ca31a99ab44479d9bfc99f",
+    ".cursor/commands/bkit-build.md": "22c55f3365599b04a949a2483df247a5147ad8c800ca00566349b9bbe5bcc321",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
-    ".cursor/commands/bkit-design.md": "8447bb5bb00b86e826a98fc4d7e7e0c754b07379902205bf313c91c362b992c5",
-    ".cursor/commands/bkit-plan.md": "296917b1399a5f430db75b7b40a408c9212ff5af4ba1616ce56d092e44b474fb",
+    ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
+    ".cursor/commands/bkit-plan.md": "7b732ef5e4f4d4f01ae0ed0584aa4d9293372b36ccb3eaf0ba174e7c2076b46b",
     ".cursor/commands/bkit-ship.md": "63bcb57263d9af61f2b78dbfcd8a311accee5d47a8a106eb888488b15110cff2",
     ".cursor/agents/bkit-build-challenge-1.md": "5285f5327c25a69fc9d69f89cdebee1cd660e64ff1c863d8e8a8036d4cae8f51",
     ".cursor/agents/bkit-build-challenge-2.md": "afe5a21fea1d4bd3ffc3e3ebc92e8e544d5893fd2dae502fa0a703fb4a9c75f1",
@@ -102,10 +102,10 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "c365918efe850095e2b34b1e64783640d84011ca257891777f8b2aff30dc4603",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "774b770974e9280264aa11fd41709f0afcb00b7ca6c0248274bc7d9ef35c282e",
+    ".opencode/commands/bkit-build.md": "2b2f589e154080799785f0303cf596609c9d5b9829c0af69450815cc77d4cec6",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
-    ".opencode/commands/bkit-design.md": "e20f8c85955759b32f0ee3f10d64d1157607211e440224b19566d84e6dfa0f53",
-    ".opencode/commands/bkit-plan.md": "e6e5bc912ce707fe8fa3cff01b8ebaf38b1a35b68edc762a67bfc991d5fad94d",
+    ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
+    ".opencode/commands/bkit-plan.md": "98456920e3a3e1fd70f16c99de230f224db4c7181e90a657e82f32fe0d7f7da3",
     ".opencode/commands/bkit-ship.md": "b1790e441c7e3e25b8dd9cef8b1a3eddc204392f1cd21c1ae81200fc2d95f9a9",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 828a48ba6..4b0871a8e 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -1127,9 +1127,9 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-       - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+       - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
          ```bash
-         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 6fb1cd3cd..2374a353e 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -429,9 +429,9 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -462,7 +462,7 @@ description: "Design Feature — Autonomous design phase"
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index c7a1c1a0b..d9b7bbace 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -397,7 +397,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 757ec3fd6..09be57d88 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -1126,9 +1126,9 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-       - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+       - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
          ```bash
-         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 95191febc..c3ff6b7d9 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -428,9 +428,9 @@ Design Feature — Autonomous design phase
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -461,7 +461,7 @@ Design Feature — Autonomous design phase
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 0bf018221..96ad05d89 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -396,7 +396,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index c3b123a79..7cb3ebcdf 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -1130,9 +1130,9 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
-       - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+       - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
          ```bash
-         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+         "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 6b59be10a..11b2a3598 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -432,9 +432,9 @@ $ARGUMENTS
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), with `EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` and omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -465,7 +465,7 @@ $ARGUMENTS
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 7847bde8c..8ef0fa016 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -400,7 +400,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
      - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file='{EVIDENCE_FILE}' --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index f564a38cd..9be0a6dee 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -83,9 +83,11 @@ export function normalizeEvidenceFile(raw, cwd) {
     const norm = path.posix.normalize(p).replace(/^\.\//, "");
     return norm === "." || norm === "" ? "" : norm;
 }
+/** A Markdown code span: a backtick run closed by the next run of the same length, so a backslash never escapes a backtick. */
+const MARKDOWN_CODE_SPAN = /(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;
 /** Replace Markdown inline code spans with equal-length spaces so field regexes ignore matches inside them while keeping offsets intact. */
 function maskInlineCode(line) {
-    return line.replace(ANY_SPAN, (match) => " ".repeat(match.length));
+    return line.replace(MARKDOWN_CODE_SPAN, (match) => " ".repeat(match.length));
 }
 /** Extract `**Field:** value` pairs from a single line using the given field regex, ignoring matches inside inline code spans. */
 function extractInlineFields(line, pattern) {
diff --git a/dist/commands/workflow/scrub-secrets.js b/dist/commands/workflow/scrub-secrets.js
index 78b47046f..9c6671c95 100644
--- a/dist/commands/workflow/scrub-secrets.js
+++ b/dist/commands/workflow/scrub-secrets.js
@@ -2,6 +2,8 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import { repoRoot } from "../lib.js";
 const CREDENTIAL_NAME = /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
+/** Desktop and terminal session variables: they name a login session, not a credential. */
+const SESSION_LABEL_NAME = /^(?:XDG_SESSION_[A-Z]+|DESKTOP_SESSION|GDMSESSION|SESSION_MANAGER|(?:TERM|ITERM)_SESSION_ID)$/;
 const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
 /** Token-shaped values scrubbed whatever the environment holds. */
 const TOKEN_SHAPES = [
@@ -30,7 +32,9 @@ export function scrubSecrets(input, cwd) {
     for (const [name, value] of Object.entries(process.env)) {
         if (value === undefined || value.length < 4)
             continue;
-        const marked = (CREDENTIAL_NAME.test(name) && !/^(?:OLD)?PWD$/i.test(name)) ||
+        const marked = (CREDENTIAL_NAME.test(name) &&
+            !/^(?:OLD)?PWD$/i.test(name) &&
+            !SESSION_LABEL_NAME.test(name)) ||
             (/(?:_URL|DSN)$/i.test(name) && URL_PASSWORD.test(value));
         if (marked)
             values.push([name, value]);
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f9f61efff..829dcc41c 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -838,3 +838,4 @@
 {"schema":3,"ts":1797513826313,"firstTs":1797513826313,"updates":1,"kind":"deferral","key":"1238-plan-design-reviews-challenge-low-bkit-core-engine-commands-workflow-status-ts-377-1c2ee92f","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1238-plan-design-reviews"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Non-null malformed `reviewFindings` snapshots fail open to `PASS` in `status route` and `buildSummary` instead of flooring below `PASS`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/status.ts:377: Non-null malformed `reviewFindings` snapshots fail open to `PASS` in `status route` and `buildSummary` instead of flooring below `PASS`. Done when: `route` in `.bkit/core/engine/commands/workflow/status.ts:372-379` and `reviewRowAssessment` in `.bkit/core/engine/commands/workflow/summary-findings.ts:166-180` set `missingReport: true` whenever `reviewFindings !== undefined` fails `snapshotFindings` (`snap === undefined`, not only `reviewFindings === null`), so a corrupted or malformed non-null snapshot floors below `PASS` (`docs/security.md` § Input validation; rated `LOW` per `.agents/rules.md` § Threat model because `steps finish` emits only valid arrays or `null`), and `dist/commands/workflow/status.js` and `dist/commands/workflow/summary-findings.js` are rebuilt.","source":".bkit/core/engine/commands/workflow/status.ts:377","status":"OPEN"}
 {"schema":3,"ts":1797587838034,"firstTs":1797587838034,"updates":1,"kind":"deferral","key":"1238-plan-design-reviews-challenge-low-bkit-core-engine-commands-workflow-review-findings-ts-520-7b3a6499","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1238-plan-design-reviews"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A plan or design review that cites an absolute path outside both the checkout and the home folder (another volume or user folder) persists it verbatim into committed `status.jsonl` `reviewFindings`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/review-findings.ts:520: A plan or design review that cites an absolute path outside both the checkout and the home folder (another volume or user folder) persists it verbatim into committed `status.jsonl` `reviewFindings`. Done when: `normalizeSectionLocation` reduces an absolute path outside every checkout root and home to a form with no local directory names (for example a fixed `<outside>/` prefix plus the base name) before `steps finish` builds the key.","source":".bkit/core/engine/commands/workflow/review-findings.ts:520","status":"OPEN"}
 {"schema":3,"ts":1797587838043,"firstTs":1797587838043,"updates":1,"kind":"deferral","key":"1238-plan-design-reviews-challenge-out-of-goal-bkit-core-bkit-providers-md-677-4d461987","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1238-plan-design-reviews"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Shipped `providers.md` steers consumers to run managed Codex workers in `Full access` and Antigravity with `Non-Workspace File Access` and `Internet Access`, so an instruction injected through tracker, web or diff text runs with no OS sandbox and no recorded owner decision","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/.bkit/providers.md:677: Shipped `providers.md` steers consumers to run managed Codex workers in `Full access` and Antigravity with `Non-Workspace File Access` and `Internet Access`, so an instruction injected through tracker, web or diff text runs with no OS sandbox and no recorded owner decision. Done when: No agent can settle this, because recommending a host mode that removes the OS sandbox is an owner-only security relaxation; it closes when the owner records an ACTIVE decision in `docs/decisions.jsonl` that either keeps the Codex `Full access` and Antigravity `Non-Workspace File Access` / `Internet Access` advice, with `providers.md` citing that decision key, or drops it in favour of the workspace-scoped `Custom (config.toml)` profile.. Tests: `.bkit/core/engine/audits/repo/providers-smooth-runs.test.ts` `smooth managed-run rows cite an ACTIVE decision for every sandbox-relaxing host mode` fails on the Codex and Antigravity rows naming `Full access` and `Non-Workspace File Access` with no matching decision key in `docs/decisions.jsonl`","remediation":"No agent can settle this, because recommending a host mode that removes the OS sandbox is an owner-only security relaxation; it closes when the owner records an ACTIVE decision in `docs/decisions.jsonl` that either keeps the Codex `Full access` and Antigravity `Non-Workspace File Access` / `Internet Access` advice, with `providers.md` citing that decision key, or drops it in favour of the workspace-scoped `Custom (config.toml)` profile.","source":".bkit/core/.bkit/providers.md:677","status":"OPEN"}
+{"schema":3,"ts":1797589097682,"firstTs":1797587838043,"updates":2,"kind":"deferral","key":"1238-plan-design-reviews-challenge-out-of-goal-bkit-core-bkit-providers-md-677-4d461987","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1238-plan-design-reviews","decision 1280-managed-run-host-access-advice-kept"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Shipped `providers.md` steers consumers to run managed Codex workers in `Full access` and Antigravity with `Non-Workspace File Access` and `Internet Access`, so an instruction injected through tracker, web or diff text runs with no OS sandbox and no recorded owner decision","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/.bkit/providers.md:677: Shipped `providers.md` steers consumers to run managed Codex workers in `Full access` and Antigravity with `Non-Workspace File Access` and `Internet Access`, so an instruction injected through tracker, web or diff text runs with no OS sandbox and no recorded owner decision. Done when: No agent can settle this, because recommending a host mode that removes the OS sandbox is an owner-only security relaxation; it closes when the owner records an ACTIVE decision in `docs/decisions.jsonl` that either keeps the Codex `Full access` and Antigravity `Non-Workspace File Access` / `Internet Access` advice, with `providers.md` citing that decision key, or drops it in favour of the workspace-scoped `Custom (config.toml)` profile.. Tests: `.bkit/core/engine/audits/repo/providers-smooth-runs.test.ts` `smooth managed-run rows cite an ACTIVE decision for every sandbox-relaxing host mode` fails on the Codex and Antigravity rows naming `Full access` and `Non-Workspace File Access` with no matching decision key in `docs/decisions.jsonl`","remediation":"No agent can settle this, because recommending a host mode that removes the OS sandbox is an owner-only security relaxation; it closes when the owner records an ACTIVE decision in `docs/decisions.jsonl` that either keeps the Codex `Full access` and Antigravity `Non-Workspace File Access` / `Internet Access` advice, with `providers.md` citing that decision key, or drops it in favour of the workspace-scoped `Custom (config.toml)` profile.","source":".bkit/core/.bkit/providers.md:677","status":"CLOSED"}
