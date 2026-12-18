diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index b2cdf34cf..506603aad 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -432,9 +432,9 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run="{CHECK_RUN}"
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -463,9 +463,9 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 41951de92..935baa26c 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -398,9 +398,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 556958c09..a50b8c3d6 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -433,9 +433,9 @@ description: "Design Feature — Autonomous design phase (Codex)"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run="{CHECK_RUN}"
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -464,9 +464,9 @@ description: "Design Feature — Autonomous design phase (Codex)"
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 08a46652f..9158bc615 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -399,9 +399,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 28edc5457..17b2a9565 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5157,4 +5157,37 @@ describe("plan and design shared findings prompts and workflows", () => {
       ).toBe(true);
     }
   });
+
+  it("plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion", () => {
+    const planChecks = commandLines(
+      stepBody(workflow("plan"), /Step 6 — Apply Review/),
+      "review check",
+    );
+    expect(planChecks.length, "plan Step 6 needs review check").toBeGreaterThanOrEqual(1);
+    for (const line of planChecks) {
+      expect(line).toContain("--key='{FINDING_KEY}'");
+      expect(line).toContain("--why='{CHECK_WHY}'");
+      expect(line).toContain("--run='{CHECK_RUN}'");
+      expect(line).not.toContain('--key="{FINDING_KEY}"');
+      expect(line).not.toContain('--why="{CHECK_WHY}"');
+      expect(line).not.toContain('--run="{CHECK_RUN}"');
+    }
+
+    const designChecks = commandLines(
+      stepBody(workflow("design"), /Step 8 — Apply Review/),
+      "review check",
+    );
+    expect(
+      designChecks.length,
+      "design Step 8 needs spike and remaining review check",
+    ).toBeGreaterThanOrEqual(2);
+    for (const line of designChecks) {
+      expect(line).toContain("--key='{FINDING_KEY}'");
+      expect(line).toContain("--why='{CHECK_WHY}'");
+      expect(line).toContain("--run='{CHECK_RUN}'");
+      expect(line).not.toContain('--key="{FINDING_KEY}"');
+      expect(line).not.toContain('--why="{CHECK_WHY}"');
+      expect(line).not.toContain('--run="{CHECK_RUN}"');
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index 791fa0a0f..94bbbce59 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -1815,4 +1815,95 @@ describe("review-findings plan and design section items", () => {
       }),
     ).toBe("FAIL");
   });
+
+  it("parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines", () => {
+    const cwd = makeTempDir("bkit-rf-section-backtick-markers-");
+    const report = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **Task 1:** Quoted markers in Evidence must not overwrite parsed fields.",
+      "  - **Location:** `src/real.ts:10`",
+      "  - **Confidence:** proven",
+      "  - **Evidence:** Parser checks `**Location:** src/fake.ts:99` and `**Confidence:** bogus` inside inline code.",
+      "- **Task 2:** Preserve `**Location:**` and `**Confidence:** bogus` in title text. **Location:** `src/title.ts:20` · **Confidence:** likely",
+      "",
+    ].join("\n");
+
+    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
+    expect(parsed).toHaveLength(2);
+    expect(parsed[0]).toMatchObject({
+      severity: "CRITICAL",
+      location: "src/real.ts:10",
+      confidence: "proven",
+      confidenceMarked: true,
+    });
+    expect(parsed[0]?.evidence).toContain("`**Location:** src/fake.ts:99`");
+    expect(parsed[0]?.evidence).toContain("`**Confidence:** bogus`");
+
+    expect(parsed[1]).toMatchObject({
+      severity: "CRITICAL",
+      location: "src/title.ts:20",
+      confidence: "likely",
+      confidenceMarked: true,
+    });
+    expect(parsed[1]?.title).toContain("`**Location:**`");
+    expect(parsed[1]?.title).toContain("`**Confidence:** bogus`");
+
+    const legacyReport = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **Legacy item:** Mentions `**Confidence:** invalid` in backticks without a real field.",
+      "",
+    ].join("\n");
+
+    const legacyParsed = parseSectionFindings(legacyReport, "plan-review-legacy.md", cwd);
+    expect(legacyParsed).toHaveLength(1);
+    expect(legacyParsed[0]).toMatchObject({
+      severity: "CRITICAL",
+      location: "",
+      confidence: "likely",
+      confidenceMarked: false,
+    });
+    expect(legacyParsed[0]?.title).toContain("`**Confidence:** invalid`");
+  });
+
+  it("parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead", () => {
+    const cwd = makeTempDir("bkit-rf-section-bold-punct-");
+    const report = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **(plan edit)**. Add snapshot schema check for round 2. **Confidence:** likely",
+      "- **(plan edit)**. Wire status route verdict floor for design review. **Confidence:** likely",
+      "- **Task 5 (`*.md`)**. Keep shared clauses in sync. **Confidence:** possible",
+      "",
+    ].join("\n");
+
+    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
+    expect(parsed).toHaveLength(3);
+    expect(parsed[0]?.title).toContain("Add snapshot schema check for round 2");
+    expect(parsed[1]?.title).toContain("Wire status route verdict floor for design review");
+    expect(parsed[0]?.title).not.toBe(parsed[1]?.title);
+    expect(parsed[2]?.title).toContain("Keep shared clauses in sync");
+
+    const merged = mergeSectionFindings([parsed]);
+    expect(merged.findings).toHaveLength(3);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index 7220413fa..342b22572 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -195,10 +195,16 @@ export function normalizeEvidenceFile(raw: string, cwd?: string): string {
   return norm === "." || norm === "" ? "" : norm;
 }
 
-/** Extract `**Field:** value` pairs from a single line using the given field regex. */
+/** Replace Markdown inline code spans with equal-length spaces so field regexes ignore matches inside them while keeping offsets intact. */
+function maskInlineCode(line: string): string {
+  return line.replace(ANY_SPAN, (match) => " ".repeat(match.length));
+}
+
+/** Extract `**Field:** value` pairs from a single line using the given field regex, ignoring matches inside inline code spans. */
 function extractInlineFields(line: string, pattern: RegExp): Map<string, string> {
   const out = new Map<string, string>();
-  const hits = [...line.matchAll(pattern)];
+  const masked = maskInlineCode(line);
+  const hits = [...masked.matchAll(pattern)];
   hits.forEach((h, i) => {
     const value = line.slice(h.index! + h[0].length, hits[i + 1]?.index);
     out.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
@@ -208,7 +214,8 @@ function extractInlineFields(line: string, pattern: RegExp): Map<string, string>
 
 /** Strip inline `**Location:**` / `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
 export function stripTitleFields(rawTitle: string): { title: string; fields: Map<string, string> } {
-  const hits = [...rawTitle.matchAll(TITLE_INLINE_FIELD)];
+  const masked = maskInlineCode(rawTitle);
+  const hits = [...masked.matchAll(TITLE_INLINE_FIELD)];
   if (hits.length === 0) return { title: rawTitle.trim(), fields: new Map() };
   const firstIdx = hits[0]!.index!;
   const title = rawTitle
@@ -245,13 +252,10 @@ export function metaFields(text: string): Map<string, string> {
       continue;
     }
     if (sawMeta) continue;
-    const hits = [...line.matchAll(META)];
-    if (hits.length === 0) continue;
+    const allMeta = extractInlineFields(line, META);
+    if (allMeta.size === 0) continue;
     sawMeta = true;
-    hits.forEach((h, i) => {
-      const value = line.slice(h.index! + h[0].length, hits[i + 1]?.index);
-      values.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
-    });
+    for (const [k, v] of allMeta) values.set(k, v);
   }
   return values;
 }
@@ -484,7 +488,7 @@ const stripTicks = (v: string): string =>
 /** Extract title from a section list item: bold lead plus next sentence, or first sentence without a bold lead. */
 function extractSectionTitle(raw: string): string {
   const trimmed = raw.trim();
-  const bold = /^\*\*([^*]+)\*\*\s*(.*)$/.exec(trimmed);
+  const bold = /^\*\*((?:[^*]|\*(?!\*))+)\*\*[.!?]*\s*(.*)$/.exec(trimmed);
   if (bold) {
     const lead = bold[1]!.trim();
     const rest = bold[2]!.trim();
@@ -978,6 +982,53 @@ export function checkStaleEvidence(
   return { staleIds, staleFiles: [...staleFilesSet].sort(), diffFailed };
 }
 
+/**
+ * Evaluate staleness only on the latest current-round `rejected` checks and unsuperseded
+ * prior-round `rejected` checks matching the active round's snapshot, so superseded stale
+ * rejections never discard a fresh re-check and fixed prior-round checks never poison later rounds.
+ */
+export function evaluateStaleRejectedChecks(opts: {
+  checks: readonly FindingCheckRow[];
+  round: number;
+  snapshot?: readonly SnapshotFinding[];
+  cwd: string;
+  warn?: (msg: string) => void;
+}): StaleEvidenceResult {
+  const { checks, round, snapshot, cwd, warn } = opts;
+  const latestCurrentById = new Map<string, FindingCheckRow>();
+  const latestPriorByKey = new Map<string, FindingCheckRow>();
+  for (const c of checks) {
+    if (c.round === round) latestCurrentById.set(c.id, c);
+    else if (c.round < round) latestPriorByKey.set(c.key, c);
+  }
+  const latestCurrentChecks = [...latestCurrentById.values()];
+  const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
+  const currentStale = checkStaleEvidence(currentRejectedChecks, cwd, warn);
+  const freshCurrentIds = new Set<string>();
+  const freshCurrentKeys = new Set<string>();
+  for (const c of latestCurrentChecks) {
+    if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
+      freshCurrentIds.add(c.id);
+      freshCurrentKeys.add(c.key);
+    }
+  }
+  const snapshotIds = new Set(snapshot?.map((f) => f.id) ?? []);
+  const snapshotKeys = new Set(snapshot?.map((f) => f.key) ?? []);
+  const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter(
+    (c) =>
+      c.result === "rejected" &&
+      !freshCurrentIds.has(c.id) &&
+      !freshCurrentKeys.has(c.key) &&
+      (snapshot === undefined || snapshotIds.has(c.id) || snapshotKeys.has(c.key)),
+  );
+  const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, cwd, warn);
+  return {
+    staleIds: new Set<string>([...currentStale.staleIds, ...priorStale.staleIds]),
+    staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
+    diffFailed: currentStale.diffFailed || priorStale.diffFailed,
+  };
+}
+
 /** Build a map of `findingKey -> PlanTaskBlock` for challenge tasks in the plan. */
 export function mapPlanTasksByFindingKey(
   planTasks: readonly PlanTaskBlock[],
@@ -1039,7 +1090,6 @@ export function deriveFindingStatuses(opts: DeriveStatusesOptions): DeriveStatus
   const validRoundCheckKeys = new Set<string>();
 
   for (const c of checks) {
-    if (opts.staleIds?.has(c.id)) continue;
     const byIdMatch = byId.get(c.id);
     let target: SnapshotFinding | undefined;
     if (byIdMatch !== undefined && byIdMatch.key === c.key) {
@@ -1058,10 +1108,11 @@ export function deriveFindingStatuses(opts: DeriveStatusesOptions): DeriveStatus
         continue;
       }
     }
-    boundChecks.set(target.id, [...(boundChecks.get(target.id) ?? []), c]);
     if (c.round === opts.round) {
       validRoundCheckKeys.add(findingCheckDedupKey(c));
     }
+    if (opts.staleIds?.has(c.id)) continue;
+    boundChecks.set(target.id, [...(boundChecks.get(target.id) ?? []), c]);
   }
 
   // Propagate bound checks across severity pairs (same location + title, different severity).
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index a4ffe4282..eef995915 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -3,13 +3,15 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import { EXIT, runCommand } from "../lib";
 import {
+  EXIT_BUDGET_SPENT,
   EXIT_CONFLICT,
   EXIT_DIFF_FAILED,
   EXIT_INVALID_CHECK,
+  EXIT_KEY_MISMATCH,
   EXIT_NO_FINDING,
   EXIT_NO_STATUS,
   reviewCommand,
@@ -2526,4 +2528,148 @@ describe("bkit review unit", () => {
     const designChecks = readStatus(designStatus).filter((r) => r.type === "finding-check");
     expect(designChecks.map((r) => r.id)).toContain("D1-1");
   });
+
+  it("review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup", async () => {
+    const { dir, sha, statusFile } = initTempRepo(1);
+    const key1 = findingKey("src/a.ts:1", "CRITICAL", "Stale rejected critical finding");
+
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "plan",
+        step: "plan-review",
+        status: "DONE",
+        at: "2026-12-16T10:05:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "P1-1",
+            key: key1,
+            severity: "CRITICAL",
+            location: "src/a.ts:1",
+            title: "Stale rejected critical finding",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "plan",
+        at: "2026-12-16T10:06:00Z",
+        id: "P1-1",
+        key: key1,
+        step: "plan-review",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "read",
+        why: "initial check before edit",
+        evidence: { run: "", files: ["src/a.ts"] },
+        sha,
+      },
+    ]);
+
+    // Edit src/a.ts so the round-1 rejected check becomes stale.
+    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
+
+    const openRes = await runReview(
+      ["open", `--file=${statusFile}`, "--workflow=plan", "--step=plan-review", "--round=1"],
+      dir,
+    );
+    expect(openRes.code, openRes.err).toBe(0);
+    expect(openRes.json?.needsValidation).toEqual([]);
+    const findings = openRes.json?.findings as Array<{
+      id: string;
+      overBudget?: boolean;
+      unsettled?: boolean;
+    }>;
+    expect(findings).toHaveLength(1);
+    expect(findings[0]).toMatchObject({ id: "P1-1", overBudget: true, unsettled: true });
+    const unsettledHigh = openRes.json?.unsettledHigh as Array<{ id: string }>;
+    expect(unsettledHigh.map((f) => f.id)).toEqual(["P1-1"]);
+
+    // review check agrees that the round-1 budget is spent (exit 25).
+    const checkRes = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--round=1",
+        "--attempt=1",
+        "--id=P1-1",
+        `--key=${key1}`,
+        "--result=rejected",
+        "--basis=read",
+        "--why=re-check after edit",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(checkRes.code, checkRes.err).toBe(EXIT_BUDGET_SPENT);
+  });
+
+  it("review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const envSecret = "super-secret-env-val-987654";
+    const urlPass = "pwsecret123";
+    const storedKey = findingKey("src/a.ts:1", "CRITICAL", `Stored finding leaking ${envSecret}`);
+
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "plan",
+        step: "plan-review",
+        status: "DONE",
+        at: "2026-12-16T10:05:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "P1-1",
+            key: storedKey,
+            severity: "CRITICAL",
+            location: "src/a.ts:1",
+            title: `Stored finding leaking ${envSecret}`,
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    vi.stubEnv("BKIT_TEST_REVIEW_TOKEN", envSecret);
+    try {
+      const res = await runReview(
+        [
+          "check",
+          `--file=${statusFile}`,
+          "--workflow=plan",
+          "--step=plan-review",
+          "--round=1",
+          "--attempt=1",
+          "--id=P1-1",
+          `--key=src/a.ts:1|CRITICAL|wrong-${envSecret}-https://user:${urlPass}@example.com`,
+          "--result=confirmed",
+          "--basis=read",
+          "--why=mismatch check",
+          "--evidence-file=src/a.ts",
+        ],
+        dir,
+      );
+      expect(res.code, res.err).toBe(EXIT_KEY_MISMATCH);
+      expect(res.err).not.toContain(envSecret);
+      expect(res.err).not.toContain(urlPass);
+      expect(res.err).toContain("<BKIT_TEST_REVIEW_TOKEN>");
+      expect(res.err).toContain("<redacted>");
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index cc552256c..7dd89570b 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -31,6 +31,7 @@ import {
   checkoutRoot,
   checkStaleEvidence,
   deriveFindingStatuses,
+  evaluateStaleRejectedChecks,
   isHexSha,
   mapPlanTasksByFindingKey,
   normalizeEvidenceFile,
@@ -497,23 +498,6 @@ export const reviewCommand: CommandSpec = {
 
         const logWarn = (m: string) => ctx.log(stripReviewPrefix(m));
         const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= targetRound);
-        const latestCurrentById = new Map<string, (typeof checks)[number]>();
-        const latestPriorByKey = new Map<string, (typeof checks)[number]>();
-        for (const c of checks) {
-          if (c.round === targetRound) latestCurrentById.set(c.id, c);
-          else if (c.round < targetRound) latestPriorByKey.set(c.key, c);
-        }
-        const latestCurrentChecks = [...latestCurrentById.values()];
-        const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
-        const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, logWarn);
-        const freshCurrentIds = new Set<string>();
-        const freshCurrentKeys = new Set<string>();
-        for (const c of latestCurrentChecks) {
-          if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
-            freshCurrentIds.add(c.id);
-            freshCurrentKeys.add(c.key);
-          }
-        }
         const targetStepRow = active
           .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === targetRound)
           .at(-1);
@@ -524,23 +508,13 @@ export const reviewCommand: CommandSpec = {
                 round: targetRound,
               })
             : undefined;
-        const targetSnapshotIds = new Set(targetSnapshot?.map((f) => f.id) ?? []);
-        const targetSnapshotKeys = new Set(targetSnapshot?.map((f) => f.key) ?? []);
-        const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter(
-          (c) =>
-            c.result === "rejected" &&
-            !freshCurrentIds.has(c.id) &&
-            !freshCurrentKeys.has(c.key) &&
-            (targetSnapshot === undefined ||
-              targetSnapshotIds.has(c.id) ||
-              targetSnapshotKeys.has(c.key)),
-        );
-        const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, logWarn);
-        const stale = {
-          staleIds: new Set<string>([...currentStale.staleIds, ...priorStale.staleIds]),
-          staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
-          diffFailed: currentStale.diffFailed || priorStale.diffFailed,
-        };
+        const stale = evaluateStaleRejectedChecks({
+          checks,
+          round: targetRound,
+          snapshot: targetSnapshot,
+          cwd: ctx.cwd,
+          warn: logWarn,
+        });
         const derived = deriveFindingStatuses({
           findings: snap.findings,
           rows,
@@ -901,7 +875,7 @@ export const reviewCommand: CommandSpec = {
         if (target.key !== key) {
           throw new CommandError(
             EXIT_KEY_MISMATCH,
-            `key mismatch for ${id}: expected "${target.key}", got "${key}"`,
+            `key mismatch for ${id}: expected "${scrubSecrets(target.key, ctx.cwd)}", got "${scrubSecrets(key, ctx.cwd)}"`,
           );
         }
 
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index e839cebfa..c9601d966 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -3421,4 +3421,103 @@ describe("bkit status route without strategy labels", () => {
     expect(concernsRouted.code, concernsRouted.err).toBe(0);
     expect(concernsRouted.json.verdict).toBe("CONCERNS");
   });
+
+  it("status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check", async () => {
+    const repoDir = tmp();
+    const gitEnv: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    const runGit = (...args: string[]) => {
+      const res = spawnSync("git", args, { cwd: repoDir, env: gitEnv, encoding: "utf-8" });
+      expect(res.status, res.stderr).toBe(0);
+      return res.stdout.trim();
+    };
+    runGit("init", "-q", "-b", "feat/1238-superseded");
+    runGit("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(repoDir, "src"), { recursive: true });
+    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 1;\n");
+    runGit("add", "src/a.ts");
+    runGit("commit", "-q", "-m", "init");
+    const staleSha = runGit("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 2;\n");
+    runGit("add", "src/a.ts");
+    runGit("commit", "-q", "-m", "edit evidence file");
+    const freshSha = runGit("rev-parse", "HEAD");
+
+    const statusFile = path.join(repoDir, "status.jsonl");
+    const findingKeyVal = "src/a.ts:1|CRITICAL|Superseded stale rejected finding";
+    fs.writeFileSync(
+      statusFile,
+      [
+        started("plan", "2026-12-16T10:00:00Z"),
+        done("plan", "plan-review", "2026-12-16T10:05:00Z", {
+          attempt: 1,
+          round: 1,
+          verdict: "PASS",
+          reviewFindings: [
+            {
+              id: "P1-1",
+              key: findingKeyVal,
+              severity: "CRITICAL",
+              location: "src/a.ts:1",
+              title: "Superseded stale rejected finding",
+              confidence: "possible",
+              confidenceMarked: true,
+            },
+          ],
+        }),
+        {
+          type: "finding-check",
+          workflow: "plan",
+          at: "2026-12-16T10:06:00Z",
+          id: "P1-1",
+          key: findingKeyVal,
+          step: "plan-review",
+          round: 1,
+          attempt: 1,
+          result: "rejected",
+          basis: "read",
+          why: "initial check before edit",
+          evidence: { run: "", files: ["src/a.ts"] },
+          sha: staleSha,
+        },
+        {
+          type: "finding-check",
+          workflow: "plan",
+          at: "2026-12-16T10:07:00Z",
+          id: "P1-1",
+          key: findingKeyVal,
+          step: "plan-review",
+          round: 1,
+          attempt: 1,
+          result: "rejected",
+          basis: "read",
+          why: "re-checked at HEAD after edit",
+          evidence: { run: "", files: ["src/a.ts"] },
+          sha: freshSha,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const routed = await run(
+      [
+        "status",
+        "route",
+        `--file=${statusFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--require=verdict",
+      ],
+      repoDir,
+    );
+    expect(routed.code, routed.err).toBe(0);
+    expect(routed.json.verdict).toBe("PASS");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index de7ec47b7..e73bf8b53 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -13,8 +13,8 @@ import {
   activeCheckRows,
   activeRunRows,
   checkoutRoot,
-  checkStaleEvidence,
   deriveFindingStatuses,
+  evaluateStaleRejectedChecks,
   reviewVerdict,
   snapshotFindings,
 } from "./review-findings.js";
@@ -381,8 +381,12 @@ function route(
             const effectiveCwd = cwd ?? process.cwd();
             const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
             const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
-            const rejectedChecks = checks.filter((c) => c.result === "rejected");
-            const stale = checkStaleEvidence(rejectedChecks, effectiveCwd);
+            const stale = evaluateStaleRejectedChecks({
+              checks,
+              round,
+              snapshot: snap,
+              cwd: effectiveCwd,
+            });
             const derived = deriveFindingStatuses({
               findings: snap,
               rows,
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index bc4db7526..1bc515884 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -386,9 +386,9 @@ _No tracker connected, skip step._
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run="{CHECK_RUN}"
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -417,9 +417,9 @@ _No tracker connected, skip step._
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index c3c0b2a78..0882e0286 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -350,9 +350,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index f157cbb04..fad91c77b 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -484,9 +484,9 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run="{CHECK_RUN}"
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -515,9 +515,9 @@ description: "Design Feature — Autonomous design phase"
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 0da546ca2..d857e55bb 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -452,9 +452,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 905e44a3f..7d0fb8c37 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -192,3 +192,4 @@
 {"schema":3,"ts":1797459593071,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":4,"lastConfirmed":1797459593071}
 {"schema":3,"ts":1797460055463,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":3,"lastConfirmed":1797460055463}
 {"schema":3,"ts":1797478532204,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":25,"lastConfirmed":1797478532204}
+{"schema":3,"ts":1797517377189,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":20,"lastConfirmed":1797517377189}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 78227215f..4edcdcf30 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -7078,10 +7078,10 @@ When `bkit:test:file` is not declared, use a read-only command and leave test-on
 ### workflow-review-check-record
 
 - workflow: where-used
-- carriers: workflow `bkit-build`, `bkit-design`, `bkit-plan`
+- carriers: workflow `bkit-design`, `bkit-plan`
 
 ```text
-Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
 ```
 
 ### workflow-review-open-refresh
@@ -11301,6 +11301,7 @@ Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brie
 Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 Run the CI-Dispatch Gate and hold `invocation` as `INVOCATION`:
 **If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
+Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
 ```
 
 #### bkit-debug
@@ -11551,7 +11552,7 @@ Parse plans:
 Plans parsed
 No tracker connected → Step 12.
 Write the open findings list, record spike-settled findings first, and validate remaining `possible` `CRITICAL` findings:
-**If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+**If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
 ```
 
 #### bkit-plan
diff --git a/.bkit/version b/.bkit/version
index 398359b71..51080438e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -14,8 +14,8 @@
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
     ".claude/commands/bkit-build.md": "d4fba89a2e039f7b154c5fcd3f65e09ea4a37a9d3d0fd96b805bccd11c22a92d",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
-    ".claude/commands/bkit-design.md": "783a27a4d39350f103fabf1435075201ccfef3fc1e7e6d8f03a9088c72d12d41",
-    ".claude/commands/bkit-plan.md": "0c143653c571150d3f3ade114f99bf4966ae316ce664bc6932fe961b9466599b",
+    ".claude/commands/bkit-design.md": "3a5e3871d6f66ace879b1fae9d2d3e5acfc76003f4dee4c09d5ce44e80a2494f",
+    ".claude/commands/bkit-plan.md": "dbd7949c263dc88fca40250bfd4a9062ba3c5a0151d18d6f377094cf7150aaa8",
     ".claude/commands/bkit-ship.md": "7b5a3232530e0b44b7e9f8687563afe65e8b961d119b17d74e82f43b2a0aa75a",
     ".claude/agents/bkit-build-challenge-1.md": "d863d5014f1b0c152c97f64b2967a91c64a3feb240f3a4b9c32703fd9baf7128",
     ".claude/agents/bkit-build-challenge-2.md": "ee5246dbcc2f44f187d2657ff37586790147cfa0be0b64c6c6984a1d74ce89c5",
@@ -46,8 +46,8 @@
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
     ".cursor/commands/bkit-build.md": "9acc655f15e31ca20b22849cd77922b97570a2bc73ca31a99ab44479d9bfc99f",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
-    ".cursor/commands/bkit-design.md": "d93f905a7ba3b4889f51a1aebe9e6565c8dfc035effebd53fa528d0862af1c02",
-    ".cursor/commands/bkit-plan.md": "cecc590b7f4375a193cae53eae1adc1a0a7883695bf4ef6d57719d09d31429f7",
+    ".cursor/commands/bkit-design.md": "8447bb5bb00b86e826a98fc4d7e7e0c754b07379902205bf313c91c362b992c5",
+    ".cursor/commands/bkit-plan.md": "296917b1399a5f430db75b7b40a408c9212ff5af4ba1616ce56d092e44b474fb",
     ".cursor/commands/bkit-ship.md": "63bcb57263d9af61f2b78dbfcd8a311accee5d47a8a106eb888488b15110cff2",
     ".cursor/agents/bkit-build-challenge-1.md": "5285f5327c25a69fc9d69f89cdebee1cd660e64ff1c863d8e8a8036d4cae8f51",
     ".cursor/agents/bkit-build-challenge-2.md": "afe5a21fea1d4bd3ffc3e3ebc92e8e544d5893fd2dae502fa0a703fb4a9c75f1",
@@ -104,8 +104,8 @@
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
     ".opencode/commands/bkit-build.md": "774b770974e9280264aa11fd41709f0afcb00b7ca6c0248274bc7d9ef35c282e",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
-    ".opencode/commands/bkit-design.md": "0567783828eb8ef51b34a6ffe3f2eadafe0e8c86a0fbcb78a10dff61ed396c28",
-    ".opencode/commands/bkit-plan.md": "c62ad035244fb6e2f6b09279fcfc6e72eff324543ac9b547ac6cb44e4fa34e33",
+    ".opencode/commands/bkit-design.md": "e20f8c85955759b32f0ee3f10d64d1157607211e440224b19566d84e6dfa0f53",
+    ".opencode/commands/bkit-plan.md": "e6e5bc912ce707fe8fa3cff01b8ebaf38b1a35b68edc762a67bfc991d5fad94d",
     ".opencode/commands/bkit-ship.md": "b1790e441c7e3e25b8dd9cef8b1a3eddc204392f1cd21c1ae81200fc2d95f9a9",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 71bf9286a..6fb1cd3cd 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -429,9 +429,9 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run="{CHECK_RUN}"
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -460,9 +460,9 @@ description: "Design Feature — Autonomous design phase"
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index cd4f705f2..c7a1c1a0b 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -395,9 +395,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index b2dfcb559..95191febc 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -428,9 +428,9 @@ Design Feature — Autonomous design phase
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run="{CHECK_RUN}"
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -459,9 +459,9 @@ Design Feature — Autonomous design phase
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index b0bd93d09..0bf018221 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -394,9 +394,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index f2c968fb1..6b59be10a 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -432,9 +432,9 @@ $ARGUMENTS
    "{BKIT}" review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"
    ```
    Hold `needsValidation` as `REVIEW_VALIDATE`.
-   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item that `design-spike.md` settles, record it first so no second run happens, omitting `--run` when `--basis=read`:
+   - **If** `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md` exists → for each `REVIEW_VALIDATE` item `design-spike.md` settles, record it first so no second run happens (`'`→`'\''`), omitting `--run` when `--basis=read`:
      ```bash
-     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run="{CHECK_RUN}"
+     "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md" --run='{CHECK_RUN}'
      ```
    - For each remaining `REVIEW_VALIDATE` item, up to the round check budget, writing no files:
      - **If** the check risks harm:
@@ -463,9 +463,9 @@ $ARGUMENTS
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=design-review --round=1 --attempt=1 --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `design-review-open.md`:
      ```bash
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index f3ef4d43e..7847bde8c 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -398,9 +398,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      - **Else** → reproduce the finding via `bkit:test:file` when declared, else a timed read-only command.
      - When `bkit:test:file` is not declared, use a read-only command and leave test-only claims `unsettled`.
      - **If** the check hits a held test lock (exit 81), times out or is refused → record `unsettled` with `--basis=read` and the cause as `--why`, and do not retry.
-     - Record the check with `--evidence-file` per file and omit `--run` when `--basis=read`:
+     - Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
        ```bash
-       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
+       "{BKIT}" review check --file="{STATUS}" --step=plan-review --round={APPLY_ROUND} --attempt={APPLY_ROUND} --id="{FINDING_ID}" --key='{FINDING_KEY}' --result={CHECK_RESULT} --basis={CHECK_BASIS} --why='{CHECK_WHY}' --evidence-file="{EVIDENCE_FILE}" --run='{CHECK_RUN}'
        ```
    - **If** any check ran → refresh `plan-review-open.md`:
      ```bash
diff --git a/DETAILS.md b/DETAILS.md
index bcbfc5c45..a3c4766dc 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2745 symbols · 64 files"]
+    n_bkit_core_engine_commands["commands<br/>2747 symbols · 64 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index 3c0f36605..b31684759 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -82,10 +82,15 @@ export function normalizeEvidenceFile(raw, cwd) {
     const norm = path.posix.normalize(p).replace(/^\.\//, "");
     return norm === "." || norm === "" ? "" : norm;
 }
-/** Extract `**Field:** value` pairs from a single line using the given field regex. */
+/** Replace Markdown inline code spans with equal-length spaces so field regexes ignore matches inside them while keeping offsets intact. */
+function maskInlineCode(line) {
+    return line.replace(ANY_SPAN, (match) => " ".repeat(match.length));
+}
+/** Extract `**Field:** value` pairs from a single line using the given field regex, ignoring matches inside inline code spans. */
 function extractInlineFields(line, pattern) {
     const out = new Map();
-    const hits = [...line.matchAll(pattern)];
+    const masked = maskInlineCode(line);
+    const hits = [...masked.matchAll(pattern)];
     hits.forEach((h, i) => {
         const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
         out.set(h[1], value.trim().replace(/[\s·]+$/, ""));
@@ -94,7 +99,8 @@ function extractInlineFields(line, pattern) {
 }
 /** Strip inline `**Location:**` / `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
 export function stripTitleFields(rawTitle) {
-    const hits = [...rawTitle.matchAll(TITLE_INLINE_FIELD)];
+    const masked = maskInlineCode(rawTitle);
+    const hits = [...masked.matchAll(TITLE_INLINE_FIELD)];
     if (hits.length === 0)
         return { title: rawTitle.trim(), fields: new Map() };
     const firstIdx = hits[0].index;
@@ -135,14 +141,12 @@ export function metaFields(text) {
         }
         if (sawMeta)
             continue;
-        const hits = [...line.matchAll(META)];
-        if (hits.length === 0)
+        const allMeta = extractInlineFields(line, META);
+        if (allMeta.size === 0)
             continue;
         sawMeta = true;
-        hits.forEach((h, i) => {
-            const value = line.slice(h.index + h[0].length, hits[i + 1]?.index);
-            values.set(h[1], value.trim().replace(/[\s·]+$/, ""));
-        });
+        for (const [k, v] of allMeta)
+            values.set(k, v);
     }
     return values;
 }
@@ -335,7 +339,7 @@ const stripTicks = (v) => v
 /** Extract title from a section list item: bold lead plus next sentence, or first sentence without a bold lead. */
 function extractSectionTitle(raw) {
     const trimmed = raw.trim();
-    const bold = /^\*\*([^*]+)\*\*\s*(.*)$/.exec(trimmed);
+    const bold = /^\*\*((?:[^*]|\*(?!\*))+)\*\*[.!?]*\s*(.*)$/.exec(trimmed);
     if (bold) {
         const lead = bold[1].trim();
         const rest = bold[2].trim();
@@ -743,6 +747,45 @@ export function checkStaleEvidence(checks, cwd, warn) {
     }
     return { staleIds, staleFiles: [...staleFilesSet].sort(), diffFailed };
 }
+/**
+ * Evaluate staleness only on the latest current-round `rejected` checks and unsuperseded
+ * prior-round `rejected` checks matching the active round's snapshot, so superseded stale
+ * rejections never discard a fresh re-check and fixed prior-round checks never poison later rounds.
+ */
+export function evaluateStaleRejectedChecks(opts) {
+    const { checks, round, snapshot, cwd, warn } = opts;
+    const latestCurrentById = new Map();
+    const latestPriorByKey = new Map();
+    for (const c of checks) {
+        if (c.round === round)
+            latestCurrentById.set(c.id, c);
+        else if (c.round < round)
+            latestPriorByKey.set(c.key, c);
+    }
+    const latestCurrentChecks = [...latestCurrentById.values()];
+    const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
+    const currentStale = checkStaleEvidence(currentRejectedChecks, cwd, warn);
+    const freshCurrentIds = new Set();
+    const freshCurrentKeys = new Set();
+    for (const c of latestCurrentChecks) {
+        if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
+            freshCurrentIds.add(c.id);
+            freshCurrentKeys.add(c.key);
+        }
+    }
+    const snapshotIds = new Set(snapshot?.map((f) => f.id) ?? []);
+    const snapshotKeys = new Set(snapshot?.map((f) => f.key) ?? []);
+    const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter((c) => c.result === "rejected" &&
+        !freshCurrentIds.has(c.id) &&
+        !freshCurrentKeys.has(c.key) &&
+        (snapshot === undefined || snapshotIds.has(c.id) || snapshotKeys.has(c.key)));
+    const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, cwd, warn);
+    return {
+        staleIds: new Set([...currentStale.staleIds, ...priorStale.staleIds]),
+        staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
+        diffFailed: currentStale.diffFailed || priorStale.diffFailed,
+    };
+}
 /** Build a map of `findingKey -> PlanTaskBlock` for challenge tasks in the plan. */
 export function mapPlanTasksByFindingKey(planTasks, cwd = process.cwd()) {
     const out = new Map();
@@ -775,8 +818,6 @@ export function deriveFindingStatuses(opts) {
     const boundChecks = new Map();
     const validRoundCheckKeys = new Set();
     for (const c of checks) {
-        if (opts.staleIds?.has(c.id))
-            continue;
         const byIdMatch = byId.get(c.id);
         let target;
         if (byIdMatch !== undefined && byIdMatch.key === c.key) {
@@ -796,10 +837,12 @@ export function deriveFindingStatuses(opts) {
                 continue;
             }
         }
-        boundChecks.set(target.id, [...(boundChecks.get(target.id) ?? []), c]);
         if (c.round === opts.round) {
             validRoundCheckKeys.add(findingCheckDedupKey(c));
         }
+        if (opts.staleIds?.has(c.id))
+            continue;
+        boundChecks.set(target.id, [...(boundChecks.get(target.id) ?? []), c]);
     }
     // Propagate bound checks across severity pairs (same location + title, different severity).
     const pairChecks = new Map();
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index eefd92ec3..7c368289b 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -11,7 +11,7 @@ import { resolveAcceptedFindings } from "./challenge.js";
 import { defaultRange } from "./feature-base.js";
 import { FID_PATTERNS } from "./fids.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { REVIEW_SEVERITY_ORDER, activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
+import { REVIEW_SEVERITY_ORDER, activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, evaluateStaleRejectedChecks, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
 import { positiveInt, str } from "./status.js";
 import { planCaps } from "./tests.js";
 import { scrubSecrets } from "./workflows.js";
@@ -392,25 +392,6 @@ export const reviewCommand = {
                 });
                 const logWarn = (m) => ctx.log(stripReviewPrefix(m));
                 const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= targetRound);
-                const latestCurrentById = new Map();
-                const latestPriorByKey = new Map();
-                for (const c of checks) {
-                    if (c.round === targetRound)
-                        latestCurrentById.set(c.id, c);
-                    else if (c.round < targetRound)
-                        latestPriorByKey.set(c.key, c);
-                }
-                const latestCurrentChecks = [...latestCurrentById.values()];
-                const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
-                const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, logWarn);
-                const freshCurrentIds = new Set();
-                const freshCurrentKeys = new Set();
-                for (const c of latestCurrentChecks) {
-                    if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
-                        freshCurrentIds.add(c.id);
-                        freshCurrentKeys.add(c.key);
-                    }
-                }
                 const targetStepRow = active
                     .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === targetRound)
                     .at(-1);
@@ -420,20 +401,13 @@ export const reviewCommand = {
                         round: targetRound,
                     })
                     : undefined;
-                const targetSnapshotIds = new Set(targetSnapshot?.map((f) => f.id) ?? []);
-                const targetSnapshotKeys = new Set(targetSnapshot?.map((f) => f.key) ?? []);
-                const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter((c) => c.result === "rejected" &&
-                    !freshCurrentIds.has(c.id) &&
-                    !freshCurrentKeys.has(c.key) &&
-                    (targetSnapshot === undefined ||
-                        targetSnapshotIds.has(c.id) ||
-                        targetSnapshotKeys.has(c.key)));
-                const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, logWarn);
-                const stale = {
-                    staleIds: new Set([...currentStale.staleIds, ...priorStale.staleIds]),
-                    staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
-                    diffFailed: currentStale.diffFailed || priorStale.diffFailed,
-                };
+                const stale = evaluateStaleRejectedChecks({
+                    checks,
+                    round: targetRound,
+                    snapshot: targetSnapshot,
+                    cwd: ctx.cwd,
+                    warn: logWarn,
+                });
                 const derived = deriveFindingStatuses({
                     findings: snap.findings,
                     rows,
@@ -741,7 +715,7 @@ export const reviewCommand = {
                     throw new CommandError(EXIT_NO_FINDING, `unknown finding id "${id}" in active-run ${step} snapshot`);
                 }
                 if (target.key !== key) {
-                    throw new CommandError(EXIT_KEY_MISMATCH, `key mismatch for ${id}: expected "${target.key}", got "${key}"`);
+                    throw new CommandError(EXIT_KEY_MISMATCH, `key mismatch for ${id}: expected "${scrubSecrets(target.key, ctx.cwd)}", got "${scrubSecrets(key, ctx.cwd)}"`);
                 }
                 const why = oneLine(scrubSecrets(whyRaw, ctx.cwd), MAX_CHECK_TEXT);
                 const run = runRaw ? oneLine(scrubSecrets(runRaw, ctx.cwd), MAX_CHECK_TEXT) : "";
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 7af0a0235..8d039fa3f 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -7,7 +7,7 @@ import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledge
 import { resolveGitSha } from "../../ledgers/telemetry.js";
 import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, reviewVerdict, snapshotFindings, } from "./review-findings.js";
+import { activeCheckRows, activeRunRows, checkoutRoot, deriveFindingStatuses, evaluateStaleRejectedChecks, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, DIRECTED_ROW_TYPES, directedRowProblems, ENGINE_ROW_TYPES, fold, lastRun, parseStatusLines, repeatTests, runNumber, runOrStepField, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
@@ -275,8 +275,12 @@ function route(runs, rows, workflow, step, group, file, cwd) {
                         const effectiveCwd = cwd ?? process.cwd();
                         const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
                         const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
-                        const rejectedChecks = checks.filter((c) => c.result === "rejected");
-                        const stale = checkStaleEvidence(rejectedChecks, effectiveCwd);
+                        const stale = evaluateStaleRejectedChecks({
+                            checks,
+                            round,
+                            snapshot: snap,
+                            cwd: effectiveCwd,
+                        });
                         const derived = deriveFindingStatuses({
                             findings: snap,
                             rows,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 465deb97e..048be1747 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2745 symbols · 64 files"]
+    n_bkit_core_engine_commands["commands<br/>2747 symbols · 64 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -300,7 +300,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>27 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>80 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>82 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>68 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
@@ -407,9 +407,9 @@ flowchart LR
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_counters -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|21| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
-  n_bkit_core_engine_commands_workflow_review -->|20| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_shared_chats -->|20| n_bkit_core_engine_shared_json
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f702223f0..9ef432a49 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -834,3 +834,5 @@
 {"schema":3,"ts":1797467293312,"firstTs":1797467293312,"updates":1,"kind":"deferral","key":"910-1014-gate-box-criterion-tracker-state","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md § Open Questions & Assumptions Q5","https://github.com/cbartens/bkit/issues/1014","1014-workflow-gate-blocks-retired-with-the-boxes"],"type":"issue","category":"agentic","severity":"LOW","reason":"needs-decision","summary":"Whether issue 1014 marks its gate-box criterion done once the issue 910 build deletes unread gate boxes and retires their shared clauses waits on an owner decision.","description":"Decision needed: does the owner approval recorded for issue 1014 (`1014-workflow-gate-blocks-retired-with-the-boxes`) reach the issue 910 build, and is that part of issue 1014 then done? Options: A) issue 910 carries out the gate-box scope and the owner marks that criterion of 1014 done; B) the box deletions and clause retirement stay with the 1014 build, and issue 910 only adds the `steps gate` checks. The reviewed plan asks this as Q5 and recommends A.","status":"OPEN"}
 {"schema":3,"ts":1797477050866,"firstTs":1797464117239,"updates":2,"kind":"deferral","key":"995-oos-steps-finish-invocation-flag","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:record-910-owner-answers"},"references":["#995 § Open Questions (gap 5)","#910","docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md § Out of Scope",".bkit/core/engine/commands/workflow/lib.ts","910-steps-finish-records-invocation","docs/plans/202612/910-bookkeeping-engine-keeps-plan.md § Task 9"],"status":"CLOSED","type":"issue","category":"tooling","severity":"LOW","reason":"scope-declared","summary":"bkit steps finish taking --invocation stays out of the #995 plan; the plan hands ids to subagents only","description":"The #995 plan (Open Question Q1, default A) leaves `bkit steps finish` without an `--invocation` flag. Only `ledgers` and `runs` accept INVOCATION_FLAG today (lib.ts). Linking a finished step row to the invocation is engine bookkeeping, the theme of #910. Closed: the owner added the flag to #910 on 17 December 2026; Task 9 of the #910 plan builds it.","remediation":"Add `--invocation` to `bkit steps finish` under #910, or reopen in #995 if the owner answers Q1 with B."}
 {"schema":3,"ts":1797477050868,"firstTs":1797464117240,"updates":2,"kind":"deferral","key":"995-oos-repeated-run-context-flags","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:record-910-owner-answers"},"references":["#995 § Open Questions","audit-deterministic-bookkeeping-repeated-run-context-flags","docs/audits/202611/failures-20261116T065554Z.md failures-11","#910","docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md § Out of Scope","910-repeated-run-context-flags-dropped"],"status":"CLOSED","type":"issue","category":"tooling","severity":"LOW","reason":"scope-declared","summary":"The repeated --workflow/--step/--file flags on workflow commands (audit failures-11) stay out of #995; their nearest home is #910","description":"Audit finding failures-11 (LOW) names repeated run-context flags on workflow commands and gives #910 as the nearest home. The #995 plan (Open Question Q3, default A) changes what subagents receive, not the flags orchestrators pass. Closed: the owner keeps the 17 November decision — the id stays explicit on every call — so the repeated flags stay and no issue takes them (Owner, 17 December 2026).","remediation":"Carry the finding in #910."}
+{"schema":3,"ts":1797513826310,"firstTs":1797513826310,"updates":1,"kind":"deferral","key":"1238-plan-design-reviews-challenge-low-bkit-core-engine-commands-workflow-summary-findings-ts-168-dfc22b88","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1238-plan-design-reviews"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`reviewRowAssessment` and `status route` fail open to PASS when `reviewFindings` is present and non-null but malformed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/summary-findings.ts:168: `reviewRowAssessment` and `status route` fail open to PASS when `reviewFindings` is present and non-null but malformed. Done when: Both `reviewRowAssessment` (`summary-findings.ts`) and `route()` (`status.ts`) treat any defined `reviewFindings` value that fails `snapshotFindings` validation (`snap === undefined`) as unreadable (`missingReport: true`), flooring a raw `PASS` verdict to `CONCERNS` instead of failing open","source":".bkit/core/engine/commands/workflow/summary-findings.ts:168","status":"OPEN"}
+{"schema":3,"ts":1797513826313,"firstTs":1797513826313,"updates":1,"kind":"deferral","key":"1238-plan-design-reviews-challenge-low-bkit-core-engine-commands-workflow-status-ts-377-1c2ee92f","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1238-plan-design-reviews"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Non-null malformed `reviewFindings` snapshots fail open to `PASS` in `status route` and `buildSummary` instead of flooring below `PASS`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/status.ts:377: Non-null malformed `reviewFindings` snapshots fail open to `PASS` in `status route` and `buildSummary` instead of flooring below `PASS`. Done when: `route` in `.bkit/core/engine/commands/workflow/status.ts:372-379` and `reviewRowAssessment` in `.bkit/core/engine/commands/workflow/summary-findings.ts:166-180` set `missingReport: true` whenever `reviewFindings !== undefined` fails `snapshotFindings` (`snap === undefined`, not only `reviewFindings === null`), so a corrupted or malformed non-null snapshot floors below `PASS` (`docs/security.md` § Input validation; rated `LOW` per `.agents/rules.md` § Threat model because `steps finish` emits only valid arrays or `null`), and `dist/commands/workflow/status.js` and `dist/commands/workflow/summary-findings.js` are rebuilt.","source":".bkit/core/engine/commands/workflow/status.ts:377","status":"OPEN"}
