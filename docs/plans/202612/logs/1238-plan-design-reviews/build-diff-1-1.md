diff --git a/.bkit/cli.md b/.bkit/cli.md
index 3603c6c19..0a5524923 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -302,7 +302,7 @@ Inspect open review findings, build round-2 scope, and record engine-validated f
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `open` | workflow | **`--step`** **`--file`** `--plan` `--artifact` `--round` `--workflow` `--log` `--fid` `--attempt` `--reset-log` | Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact. |
+| `open` | workflow | **`--step`** **`--file`** `--plan` `--artifact` `--round` `--workflow` `--log` `--fid` `--attempt` `--reset-log` | Print open, needs-validation, unsettled and rejected findings with derived status, and optionally write a review-open markdown artifact. |
 | `check` | workflow | **`--file`** **`--step`** **`--round`** **`--attempt`** **`--id`** **`--key`** **`--result`** **`--basis`** **`--why`** `--run` `--evidence-file` `--workflow` | Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement. |
 
 ### `roadmap`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index c000e3412..51c534a0c 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -302,7 +302,7 @@ Inspect open review findings, build round-2 scope, and record engine-validated f
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `open` | workflow | **`--step`** **`--file`** `--plan` `--artifact` `--round` `--workflow` `--log` `--fid` `--attempt` `--reset-log` | Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact. |
+| `open` | workflow | **`--step`** **`--file`** `--plan` `--artifact` `--round` `--workflow` `--log` `--fid` `--attempt` `--reset-log` | Print open, needs-validation, unsettled and rejected findings with derived status, and optionally write a review-open markdown artifact. |
 | `check` | workflow | **`--file`** **`--step`** **`--round`** **`--attempt`** **`--id`** **`--key`** **`--result`** **`--basis`** **`--why`** `--run` `--evidence-file` `--workflow` | Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement. |
 
 ### `roadmap`
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index bdcee128d..7e0714ef7 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -47,6 +47,7 @@ import { ledgerRows } from "./workflows.js";
 
 import {
   EXIT_OLD_FORMAT,
+  REVIEW_SEVERITY_ORDER,
   SEVERITY_ORDER,
   activeCheckRows,
   activeRunRows,
@@ -68,6 +69,7 @@ import {
   snapshotFindings,
   type Finding,
   type GoalMark,
+  type ReviewSeverity,
   type Severity,
   type SnapshotFinding,
 } from "./review-findings.js";
@@ -320,10 +322,10 @@ function planProblems(text: string, written: Written, added: number[], caps: Tas
 /** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
 const inGoalCount = (
   findings: Array<{
-    severity: Severity;
+    severity: ReviewSeverity;
     location: string;
     title: string;
-    goal: "in" | "out";
+    goal?: "in" | "out";
     key?: string;
   }>,
   accepted: AcceptedFindings,
@@ -428,7 +430,7 @@ export const outOfGoalDeferralKey = (fid: string, location: string, title: strin
 export function matchesChallengeDeferral(
   key: string,
   fid: string,
-  finding: Pick<Finding, "severity" | "location" | "title">,
+  finding: { severity: ReviewSeverity; location: string; title: string },
 ): boolean {
   const category = finding.severity === "LOW" ? "low" : "out-of-goal";
   const locationKey = deferralLocationKey(fid, finding.location, category);
@@ -863,8 +865,8 @@ export const challengeCommand: CommandSpec = {
             .filter(({ f }) => f.status === "needs-validation" && !f.overBudget)
             .sort(
               (a, b) =>
-                SEVERITY_ORDER.indexOf(a.f.severity) - SEVERITY_ORDER.indexOf(b.f.severity) ||
-                a.idx - b.idx,
+                REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
+                  REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx,
             )
             .map(({ f }) => ({
               id: f.id,
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index cf737a0b9..791fa0a0f 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -16,9 +16,11 @@ import {
   findingKey,
   matchRoundFindings,
   mergeFindings,
+  mergeSectionFindings,
   normalizeEvidenceFile,
   orderReportPaths,
   parseFindings,
+  parseSectionFindings,
   reviewVerdict,
   snapshotFindings,
   type FindingCheckRow,
@@ -1431,3 +1433,386 @@ describe("review-findings Task 2: status derivation, binding, red-test join, mat
     expect(stale.staleFiles).toEqual(["packages/app/src/a.ts"]);
   });
 });
+
+describe("review-findings plan and design section items", () => {
+  it("parses plan and design section items with tagged bold leads, None sections, optional location, and first-line or indented fields", () => {
+    const cwd = makeTempDir("bkit-rf-section-parse-");
+
+    const noneReport = [
+      "Verdict: PASS",
+      "Failures: 0",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "None.",
+      "",
+      "## OPTIONAL",
+      "",
+      "",
+      "## OUT OF SCOPE",
+      "",
+      "- **Ignored:** Out-of-scope note should never become a finding.",
+      "",
+    ].join("\n");
+    expect(parseSectionFindings(noneReport, "plan-review-1.md", cwd)).toEqual([]);
+
+    const firstLineReport = [
+      "Verdict: CONCERNS",
+      "Failures: 3",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **(plan edit)** Missing round fallback in status route. **Location:** `src/status.ts:42` · **Confidence:** possible · **Evidence:** `src/status.ts:42` · **Prior:** P1-1",
+      "- **(plan edit)** Missing stale check filter in summary. **Confidence:** likely",
+      "- **Task 9:** Add snapshot schema without breaking legacy reads. **Confidence:** proven · **Evidence:** `src/status.ts:12`",
+      "",
+      "## OPTIONAL",
+      "",
+      "- Plain sentence finding with no bold lead. Extra explanation follows. **Confidence:** possible",
+      "",
+      "## OUT OF SCOPE",
+      "",
+      "- **Deferred:** Future audit format.",
+      "",
+    ].join("\n");
+
+    const indentedReport = [
+      "Verdict: CONCERNS",
+      "Failures: 1",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **(plan edit)** Missing round fallback in status route. **Location:** `src/old.ts:1` · **Confidence:** possible · **Evidence:** `src/old.ts:1` · **Prior:** P1-9",
+      "  - **Location:** `src/status.ts:42`",
+      "  - **Confidence:** proven",
+      "  - **Evidence:** `src/status.test.ts` reproduces round fallback failure",
+      "  - **Prior:** P1-1",
+      "",
+      "## OPTIONAL",
+      "",
+      "- None",
+      "",
+    ].join("\n");
+
+    const parsed = parseSectionFindings(firstLineReport, "plan-review-1.md", cwd);
+    expect(parsed).toHaveLength(4);
+    expect(parsed[0]).toMatchObject({
+      severity: "CRITICAL",
+      location: "src/status.ts:42",
+      confidence: "possible",
+      confidenceMarked: true,
+      evidence: "`src/status.ts:42`",
+      prior: "P1-1",
+    });
+    expect(parsed[1]).toMatchObject({
+      severity: "CRITICAL",
+      location: "",
+      confidence: "likely",
+      confidenceMarked: true,
+    });
+    // Shared tagged bold leads must not collapse into the same title.
+    expect(parsed[0]?.title).not.toBe(parsed[1]?.title);
+    expect(parsed[0]?.title).toContain("Missing round fallback");
+    expect(parsed[1]?.title).toContain("Missing stale check filter");
+    expect(parsed[2]).toMatchObject({
+      severity: "CRITICAL",
+      location: "",
+      confidence: "proven",
+      confidenceMarked: true,
+      evidence: "`src/status.ts:12`",
+    });
+    expect(parsed[2]?.title).toContain("Add snapshot schema");
+    expect(parsed[3]).toMatchObject({
+      severity: "OPTIONAL",
+      location: "",
+      confidence: "possible",
+      confidenceMarked: true,
+    });
+    expect(parsed[3]?.title).toContain("Plain sentence finding with no bold lead");
+
+    // Indented sub-line fields override first-line fields while preserving the same key.
+    const parsedIndented = parseSectionFindings(indentedReport, "plan-review-2.md", cwd);
+    expect(parsedIndented).toHaveLength(1);
+    expect(parsedIndented[0]).toMatchObject({
+      severity: "CRITICAL",
+      location: "src/status.ts:42",
+      confidence: "proven",
+      confidenceMarked: true,
+      evidence: "`src/status.test.ts` reproduces round fallback failure",
+      prior: "P1-1",
+    });
+    expect(findingKey(parsed[0]!.location, parsed[0]!.severity, parsed[0]!.title)).toBe(
+      findingKey(
+        parsedIndented[0]!.location,
+        parsedIndented[0]!.severity,
+        parsedIndented[0]!.title,
+      ),
+    );
+  });
+
+  it("refuses a level-3 heading or out-of-set confidence under CRITICAL or OPTIONAL", () => {
+    const cwd = makeTempDir("bkit-rf-section-invalid-");
+
+    const headingReport = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Design Review",
+      "",
+      "## CRITICAL",
+      "",
+      "### Missing auth boundary",
+      "",
+      "Details under a level-3 heading.",
+      "",
+    ].join("\n");
+    const headingErr = captureCommandError(() =>
+      parseSectionFindings(headingReport, "design-review-1.md", cwd),
+    );
+    expect(headingErr).not.toBeNull();
+    expect(headingErr?.code).toBe(EXIT_OLD_FORMAT);
+    expect(headingErr?.message).toMatch(/list[- ]item/i);
+
+    const badConfidenceReport = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## OPTIONAL",
+      "",
+      "- **Style:** Use shorter heading. **Confidence:** certain",
+      "",
+    ].join("\n");
+    const confErr = captureCommandError(() =>
+      parseSectionFindings(badConfidenceReport, "plan-review-1.md", cwd),
+    );
+    expect(confErr).not.toBeNull();
+    expect(confErr?.code).toBe(EXIT_OLD_FORMAT);
+    expect(confErr?.message).toMatch(/proven\|likely\|possible/i);
+  });
+
+  it("defaults missing confidence to unmarked likely and emits all-unmarked warning", () => {
+    const cwd = makeTempDir("bkit-rf-section-unmarked-");
+    const unmarkedReport = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Design Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **Schema gap:** Missing tenant filter on lookup.",
+      "",
+      "## OPTIONAL",
+      "",
+      "- **Naming:** Clarify section title.",
+      "",
+    ].join("\n");
+
+    const warnings: string[] = [];
+    const parsed = parseSectionFindings(unmarkedReport, "design-review-1.md", cwd, (msg) =>
+      warnings.push(msg),
+    );
+    expect(parsed).toHaveLength(2);
+    expect(parsed.map((f) => f.confidence)).toEqual(["likely", "likely"]);
+    expect(parsed.map((f) => f.confidenceMarked)).toEqual([false, false]);
+    expect(warnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
+
+    const mixedReport = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Design Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **Schema gap:** Missing tenant filter on lookup. **Confidence:** possible",
+      "- **Fallback gap:** Missing timeout default.",
+      "",
+    ].join("\n");
+    const mixedWarnings: string[] = [];
+    const parsedMixed = parseSectionFindings(mixedReport, "design-review-2.md", cwd, (msg) =>
+      mixedWarnings.push(msg),
+    );
+    expect(mixedWarnings).toHaveLength(0);
+    expect(parsedMixed.map((f) => f.confidenceMarked)).toEqual([true, false]);
+  });
+
+  it("merges section findings keeping stronger confidence, assigns P and D ids, and preserves Prior across rounds", () => {
+    const cwd = makeTempDir("bkit-rf-section-merge-");
+    const r1 = parseSectionFindings(
+      [
+        "Verdict: CONCERNS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "## CRITICAL",
+        "",
+        "- **Task 2:** Missing snapshot write. **Confidence:** possible",
+        "- **Task 3:** Shared wording ambiguity. **Confidence:** likely",
+        "",
+      ].join("\n"),
+      "plan-review-1.md",
+      cwd,
+    );
+    const r2 = parseSectionFindings(
+      [
+        "Verdict: CONCERNS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "## CRITICAL",
+        "",
+        "- **Task 2:** Missing snapshot write. **Confidence:** proven · **Evidence:** `steps.ts:120` · **Prior:** P1-1",
+        "",
+        "## OPTIONAL",
+        "",
+        "- **Task 3:** Shared wording ambiguity. **Confidence:** possible",
+        "- **Task 4:** Unmarked optional note.",
+        "",
+      ].join("\n"),
+      "plan-review-2.md",
+      cwd,
+    );
+
+    const merged = mergeSectionFindings([r1, r2]);
+    expect(merged.findings).toHaveLength(4);
+    const deduped = merged.findings[0];
+    expect(deduped?.severity).toBe("CRITICAL");
+    expect(deduped?.title).toContain("Missing snapshot write");
+    expect(deduped?.confidence).toBe("proven");
+    expect(deduped?.evidence).toBe("`steps.ts:120`");
+    expect(deduped?.prior).toBe("P1-1");
+    expect(merged.unmarkedConfidence).toBe(1);
+    expect(merged.matchedBySeverity).toHaveLength(1);
+
+    const assignedPlan = assignFindingIds(merged.findings, {
+      prefix: "P",
+      round: 2,
+      priorIds: new Set(["P1-1"]),
+    });
+    expect(assignedPlan.findings[0]?.id).toBe("P1-1");
+    expect(assignedPlan.findings[1]?.id).toBe("P2-2");
+    expect(assignedPlan.unknownPrior).toBe(0);
+
+    const assignedDesign = assignFindingIds(r1, { prefix: "D", round: 1 });
+    expect(assignedDesign.findings.map((f) => f.id)).toEqual(["D1-1", "D1-2"]);
+  });
+
+  it("floors plan and design reviewVerdict below PASS on missing report, unchecked possible CRITICAL, or unsettled CRITICAL without upgrading CONCERNS", () => {
+    const critSnap = snapshotFindings(
+      [
+        {
+          id: "P1-1",
+          severity: "CRITICAL",
+          location: "",
+          title: "Unchecked plan risk",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+        {
+          id: "P1-2",
+          severity: "OPTIONAL",
+          location: "",
+          title: "Optional cleanup",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+      { prefix: "P", round: 1 },
+    );
+    expect(critSnap).toBeDefined();
+    expect(critSnap).toHaveLength(2);
+
+    const startRow: StatusRow = {
+      type: "workflow-started",
+      workflow: "plan",
+      at: "2026-12-16T10:00:00Z",
+    };
+
+    const uncheckedDerived = deriveFindingStatuses({
+      findings: critSnap!,
+      rows: [startRow],
+      workflow: "plan",
+      step: "plan-review",
+      round: 1,
+    });
+    expect(uncheckedDerived.findings.map((f) => [f.id, f.status])).toEqual([
+      ["P1-1", "needs-validation"],
+      ["P1-2", "open"],
+    ]);
+
+    expect(
+      reviewVerdict({
+        headerVerdict: "PASS",
+        derived: [],
+        missingReport: true,
+        criticalFloor: "CONCERNS",
+      }),
+    ).toBe("CONCERNS");
+
+    expect(
+      reviewVerdict({
+        headerVerdict: "PASS",
+        derived: uncheckedDerived.findings,
+        criticalFloor: "CONCERNS",
+      }),
+    ).toBe("CONCERNS");
+
+    const unsettledDerived = deriveFindingStatuses({
+      findings: critSnap!,
+      rows: [
+        startRow,
+        makeCheckRow({
+          workflow: "plan",
+          step: "plan-review",
+          id: "P1-1",
+          key: critSnap![0]!.key,
+          result: "unsettled",
+        }),
+      ],
+      workflow: "plan",
+      step: "plan-review",
+      round: 1,
+    });
+
+    expect(
+      reviewVerdict({
+        headerVerdict: "PASS",
+        derived: unsettledDerived.findings,
+        criticalFloor: "CONCERNS",
+      }),
+    ).toBe("CONCERNS");
+    expect(
+      reviewVerdict({
+        headerVerdict: "CONCERNS",
+        derived: unsettledDerived.findings,
+        criticalFloor: "CONCERNS",
+      }),
+    ).toBe("CONCERNS");
+    expect(
+      reviewVerdict({
+        headerVerdict: "FAIL",
+        derived: unsettledDerived.findings,
+        criticalFloor: "CONCERNS",
+      }),
+    ).toBe("FAIL");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index d6ee79b5c..7220413fa 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -17,6 +17,15 @@ export const EXIT_OLD_FORMAT = 22;
 
 export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
 export const SEVERITY_ORDER: readonly Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
+export type SectionSeverity = "CRITICAL" | "OPTIONAL";
+export type ReviewSeverity = Severity | "OPTIONAL";
+export const REVIEW_SEVERITY_ORDER: readonly ReviewSeverity[] = [
+  "CRITICAL",
+  "HIGH",
+  "MEDIUM",
+  "LOW",
+  "OPTIONAL",
+];
 
 /** A finding's `**Goal:**` mark: inside the plan's goal, outside it, or a security finding whose attacker the plan does not name. */
 export type GoalMark = "in" | "out" | "unnamed-attacker";
@@ -53,14 +62,26 @@ export interface Finding {
   prior?: string;
 }
 
-/** One `challengeFindings` entry of a `build-challenge` `step-done` row. */
+export interface SectionFinding {
+  id?: string;
+  key?: string;
+  severity: SectionSeverity;
+  location: string;
+  title: string;
+  confidence: Confidence;
+  confidenceMarked: boolean;
+  evidence?: string;
+  prior?: string;
+}
+
+/** One `challengeFindings` or `reviewFindings` entry of a review `step-done` row. */
 export interface SnapshotFinding {
   id: string;
   key: string;
-  severity: Severity;
+  severity: ReviewSeverity;
   location: string;
   title: string;
-  goal: "in" | "out";
+  goal?: "in" | "out";
   confidence: Confidence;
   confidenceMarked: boolean;
   prior?: string;
@@ -100,7 +121,10 @@ export interface ReportLine {
 /** A finding block's meta fields on a meta line or heading line. */
 const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal|Confidence|Evidence|Prior):\*\*/g;
 const INLINE_FIELD = /\*\*(Confidence|Evidence|Prior):\*\*/g;
+const TITLE_INLINE_FIELD = /\*\*(Location|Confidence|Evidence|Prior):\*\*/g;
 const OWN_LINE_FIELD = /^\s*(?:[-*+]\s+)?\*\*(Confidence|Evidence|Prior):\*\*\s*(.*)$/;
+const OWN_LINE_SECTION_FIELD =
+  /^\s*(?:[-*+]\s+)?\*\*(Location|Confidence|Evidence|Prior):\*\*\s*(.*)$/;
 
 /** Collapse whitespace in a finding title so minor spacing differences still share a key. */
 export const normalizedTitle = (title: string): string => title.trim().replace(/\s+/g, " ");
@@ -182,16 +206,16 @@ function extractInlineFields(line: string, pattern: RegExp): Map<string, string>
   return out;
 }
 
-/** Strip inline `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
+/** Strip inline `**Location:**` / `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
 export function stripTitleFields(rawTitle: string): { title: string; fields: Map<string, string> } {
-  const hits = [...rawTitle.matchAll(INLINE_FIELD)];
+  const hits = [...rawTitle.matchAll(TITLE_INLINE_FIELD)];
   if (hits.length === 0) return { title: rawTitle.trim(), fields: new Map() };
   const firstIdx = hits[0]!.index!;
   const title = rawTitle
     .slice(0, firstIdx)
     .trim()
     .replace(/[\s·]+$/, "");
-  const fields = extractInlineFields(rawTitle.slice(firstIdx), INLINE_FIELD);
+  const fields = extractInlineFields(rawTitle.slice(firstIdx), TITLE_INLINE_FIELD);
   return { title, fields };
 }
 
@@ -451,12 +475,187 @@ export function parseFindings(
   return parsed;
 }
 
+const stripTicks = (v: string): string =>
+  v
+    .trim()
+    .replace(/^`+|`+$/g, "")
+    .trim();
+
+/** Extract title from a section list item: bold lead plus next sentence, or first sentence without a bold lead. */
+function extractSectionTitle(raw: string): string {
+  const trimmed = raw.trim();
+  const bold = /^\*\*([^*]+)\*\*\s*(.*)$/.exec(trimmed);
+  if (bold) {
+    const lead = bold[1]!.trim();
+    const rest = bold[2]!.trim();
+    if (!rest) return normalizedTitle(lead);
+    const sentence = /^(.*?[.!?])(?:\s+|$)/.exec(rest);
+    const nextSentence = sentence ? sentence[1]!.trim() : rest;
+    return normalizedTitle(`${lead} ${nextSentence}`);
+  }
+  const sentence = /^(.*?[.!?])(?:\s+|$)/.exec(trimmed);
+  return normalizedTitle(sentence ? sentence[1]! : trimmed);
+}
+
+/**
+ * Parse plan and design review findings from `## CRITICAL` and `## OPTIONAL` list items.
+ * Ignores `## OUT OF SCOPE`, allows `None` / empty sections as zero findings, refuses `###`
+ * headings or non-list top-level lines and out-of-set `**Confidence:**` values.
+ */
+export function parseSectionFindings(
+  text: string,
+  source: string,
+  cwd: string,
+  warn?: (msg: string) => void,
+): SectionFinding[] {
+  const parsed: SectionFinding[] = [];
+  for (const severity of ["CRITICAL", "OPTIONAL"] as const) {
+    const lines = sectionLines(text, `## ${severity}`);
+    const items: Array<{ line: number; firstLine: string; subLines: string[] }> = [];
+    for (const l of lines) {
+      if (!/^\s/.test(l.text)) {
+        if (NONE_LINE.test(l.text)) continue;
+        if (!LIST_ITEM.test(l.text)) {
+          throw new CommandError(
+            EXIT_OLD_FORMAT,
+            `${source}: line ${l.line}: expected a top-level list item under ## ${severity} (use list-item shape, not "${l.text.trim()}")`,
+          );
+        }
+        items.push({ line: l.line, firstLine: l.text, subLines: [] });
+      } else {
+        const current = items.at(-1);
+        if (current) {
+          current.subLines.push(l.text);
+        } else if (!NONE_LINE.test(l.text.trim())) {
+          throw new CommandError(
+            EXIT_OLD_FORMAT,
+            `${source}: line ${l.line}: expected a top-level list item under ## ${severity} (use list-item shape)`,
+          );
+        }
+      }
+    }
+
+    for (const item of items) {
+      const firstText = item.firstLine.replace(LIST_ITEM, "").trim();
+      const { title: strippedFirst, fields: firstLineFields } = stripTitleFields(firstText);
+      const subFields = new Map<string, string>();
+      for (const sub of item.subLines) {
+        if (OWN_LINE_SECTION_FIELD.test(sub)) {
+          const inline = extractInlineFields(sub, TITLE_INLINE_FIELD);
+          for (const [k, v] of inline) subFields.set(k, v);
+        }
+      }
+
+      const rawLocation = subFields.get("Location") ?? firstLineFields.get("Location");
+      const rawConfidence = subFields.get("Confidence") ?? firstLineFields.get("Confidence");
+      const rawEvidence = subFields.get("Evidence") ?? firstLineFields.get("Evidence");
+      const rawPrior = subFields.get("Prior") ?? firstLineFields.get("Prior");
+
+      const locTrimmed = rawLocation?.trim() ?? "";
+      const location =
+        locTrimmed !== "" ? (normalizeLocation(locTrimmed, cwd) ?? stripTicks(locTrimmed)) : "";
+      const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
+      const priorToken = rawPrior ? (stripTicks(rawPrior).split(/\s/)[0] ?? "") : "";
+      const prior = priorToken ? stripTicks(priorToken) : undefined;
+
+      let confidence: Confidence = "likely";
+      let confidenceMarked = false;
+      const cleanedConfidence = rawConfidence !== undefined ? stripTicks(rawConfidence) : "";
+      if (cleanedConfidence !== "") {
+        const norm = cleanedConfidence.toLowerCase();
+        if (!isConfidence(norm)) {
+          throw new CommandError(
+            EXIT_OLD_FORMAT,
+            `${source}: line ${item.line}: has **Confidence:** "${rawConfidence!.trim()}" outside proven|likely|possible (use list-item shape)`,
+          );
+        }
+        confidenceMarked = true;
+        confidence = norm === "proven" && evidence === undefined ? "likely" : norm;
+      }
+
+      const title = extractSectionTitle(strippedFirst);
+      parsed.push({
+        severity,
+        location,
+        title: title || `${severity} finding at line ${item.line}`,
+        confidence,
+        confidenceMarked,
+        ...(evidence !== undefined ? { evidence } : {}),
+        ...(prior !== undefined ? { prior } : {}),
+      });
+    }
+  }
+
+  if (parsed.length > 0 && parsed.every((f) => !f.confidenceMarked)) {
+    warn?.(
+      `[bkit-review] warning: ${source}: all ${parsed.length} finding(s) omit **Confidence:**; treating as likely`,
+    );
+  }
+  return parsed;
+}
+
+export interface MergeSectionFindingsResult {
+  findings: SectionFinding[];
+  unmarkedConfidence: number;
+  matchedBySeverity: Array<[SectionFinding, SectionFinding]>;
+}
+
+/** Merge section findings across reports, deduping by key and keeping stronger confidence. */
+export function mergeSectionFindings(reports: SectionFinding[][]): MergeSectionFindingsResult {
+  const byFinding = new Map<string, SectionFinding>();
+  for (const f of reports.flat()) {
+    const key = findingKey(f.location, f.severity, f.title);
+    const prior = byFinding.get(key);
+    if (prior === undefined) {
+      byFinding.set(key, f);
+      continue;
+    }
+    const fStronger =
+      f.confidenceMarked !== prior.confidenceMarked
+        ? f.confidenceMarked
+        : confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
+    const confidence = fStronger ? f.confidence : prior.confidence;
+    const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
+    const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
+    const priorId = prior.prior ?? f.prior;
+    const { evidence: _e, prior: _p, ...rest } = prior;
+    byFinding.set(key, {
+      ...rest,
+      confidence,
+      confidenceMarked,
+      ...(evidence !== undefined ? { evidence } : {}),
+      ...(priorId !== undefined ? { prior: priorId } : {}),
+    });
+  }
+  const findings = [...byFinding.values()];
+  const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+
+  const byLocTitle = new Map<string, SectionFinding[]>();
+  for (const f of findings) {
+    const k = severityPairKey(f.location, f.title);
+    byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
+  }
+  const matchedBySeverity: Array<[SectionFinding, SectionFinding]> = [];
+  for (const group of byLocTitle.values()) {
+    if (group.length < 2) continue;
+    for (let i = 0; i < group.length; i++) {
+      for (let j = i + 1; j < group.length; j++) {
+        if (group[i]!.severity !== group[j]!.severity) {
+          matchedBySeverity.push([group[i]!, group[j]!]);
+        }
+      }
+    }
+  }
+  return { findings, unmarkedConfidence, matchedBySeverity };
+}
+
 /**
  * Whether a finding is built (`in`) or deferred (`out`). `CRITICAL` and `HIGH` always
  * count as in goal; an unnamed-attacker finding below `HIGH` and an `out` finding are out;
  * an unmarked finding is in.
  */
-export function findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out" {
+export function findingGoal(f: { severity: ReviewSeverity; goal?: GoalMark }): "in" | "out" {
+  if (f.severity === "OPTIONAL") return "out";
   if (f.severity === "CRITICAL" || f.severity === "HIGH") return "in";
   return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
 }
@@ -536,7 +735,7 @@ export function mergeFindings(
 
 /** Assign stable `{prefix}{round}-{n}` ids in deterministic merge order, preserving cited `Prior` ids. */
 export function assignFindingIds<
-  T extends Pick<Finding, "location" | "severity" | "title" | "prior">,
+  T extends { location?: string; severity: ReviewSeverity; title: string; prior?: string },
 >(
   findings: readonly T[],
   opts: { prefix: string; round: number; priorIds?: ReadonlySet<string> },
@@ -544,7 +743,7 @@ export function assignFindingIds<
   let unknownPrior = 0;
   const used = new Set<string>();
   const out = findings.map((f, i) => {
-    const key = findingKey(f.location, f.severity, f.title);
+    const key = findingKey(f.location ?? "", f.severity, f.title);
     let nextSlot = i + 1;
     let id = `${opts.prefix}${opts.round}-${nextSlot}`;
     if (f.prior !== undefined) {
@@ -582,18 +781,19 @@ export function snapshotFindings(
     if (f === null || typeof f !== "object") return undefined;
     const e = f as Record<string, unknown>;
     if (
-      !SEVERITY_ORDER.includes(e.severity as Severity) ||
-      typeof e.location !== "string" ||
+      !REVIEW_SEVERITY_ORDER.includes(e.severity as ReviewSeverity) ||
+      (e.location !== undefined && typeof e.location !== "string") ||
       typeof e.title !== "string" ||
       (e.goal !== undefined && e.goal !== "in" && e.goal !== "out")
     )
       return undefined;
-    const severity = e.severity as Severity;
+    const severity = e.severity as ReviewSeverity;
+    const location = typeof e.location === "string" ? e.location : "";
     const id = typeof e.id === "string" && e.id.trim() !== "" ? e.id : `${prefix}${round}-${i + 1}`;
     const key =
       typeof e.key === "string" && e.key.trim() !== ""
         ? e.key
-        : findingKey(e.location, severity, e.title);
+        : findingKey(location, severity, e.title);
     const hasConfidence = typeof e.confidence === "string" && isConfidence(e.confidence);
     const confidence: Confidence = hasConfidence ? (e.confidence as Confidence) : "likely";
     const confidenceMarked =
@@ -603,13 +803,19 @@ export function snapshotFindings(
       e.match === "cited" || e.match === "key" || e.match === "text" || e.match === "new"
         ? e.match
         : undefined;
+    const isLegacyChallenge =
+      prefix === "C" &&
+      severity !== "OPTIONAL" &&
+      !(typeof e.id === "string" && /^[PD]\d+-/.test(e.id));
+    const goal =
+      e.goal !== undefined ? e.goal : isLegacyChallenge ? findingGoal({ severity }) : undefined;
     out.push({
       id,
       key,
       severity,
-      location: e.location,
+      location,
       title: e.title,
-      goal: e.goal ?? findingGoal({ severity }),
+      ...(goal !== undefined ? { goal } : {}),
       confidence,
       confidenceMarked,
       ...(prior !== undefined ? { prior } : {}),
@@ -990,8 +1196,8 @@ export function deriveFindingStatuses(opts: DeriveStatusesOptions): DeriveStatus
       .filter(({ f }) => f.status === "needs-validation")
       .sort(
         (a, b) =>
-          SEVERITY_ORDER.indexOf(a.f.severity) - SEVERITY_ORDER.indexOf(b.f.severity) ||
-          a.idx - b.idx,
+          REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
+            REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx,
       );
     for (const { idx } of pendingIndices.slice(remaining)) {
       derived[idx]!.overBudget = true;
@@ -1056,14 +1262,16 @@ export interface ReviewVerdictOptions {
   derived: readonly DerivedFinding[];
   missingReport?: boolean;
   budgetSpent?: boolean;
+  criticalFloor?: "FAIL" | "CONCERNS";
 }
 
 /**
  * Derive the floored review verdict: a missing report, an unchecked `needs-validation`
  * finding, an unsettled `HIGH`/`CRITICAL` finding, or a spent budget with open findings
- * never yields `PASS` (`CRITICAL` floors to `FAIL`).
+ * never yields `PASS` (`CRITICAL` floors to `criticalFloor`, default `FAIL`).
  */
 export function reviewVerdict(opts: ReviewVerdictOptions): ReviewVerdict {
+  const critFloor: ReviewVerdict = opts.criticalFloor ?? "FAIL";
   let verdict: ReviewVerdict =
     opts.headerVerdict === "FAIL"
       ? "FAIL"
@@ -1076,11 +1284,11 @@ export function reviewVerdict(opts: ReviewVerdictOptions): ReviewVerdict {
   for (const f of opts.derived) {
     if (f.status === "rejected" || f.status === "accepted") continue;
     if (f.status === "needs-validation") {
-      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
     } else if (f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH")) {
-      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
     } else if (opts.budgetSpent) {
-      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
     }
   }
 
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index b14013b9a..47147e8f8 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -571,4 +571,223 @@ describe("bkit review CLI integration", () => {
     expect(third.status).not.toBe(0);
     expect(third.stderr).toContain("[bkit-review]");
   });
+
+  it("plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact", () => {
+    writeStatusRows([{ type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" }]);
+    const reportRel = `${LOG_DIR}/plan-review-1.md`;
+    const planReport = (items: string[], failures: number) =>
+      [
+        "Verdict: CONCERNS",
+        `Failures: ${failures}`,
+        "Redesign: false",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Plan Review",
+        "",
+        "## CRITICAL",
+        "",
+        ...items,
+        "",
+        "## OPTIONAL",
+        "",
+        "None.",
+        "",
+        "## OUT OF SCOPE",
+        "",
+        "None.",
+        "",
+        "## SUGGESTED SCOPE EXPANSION",
+        "",
+        "None.",
+        "",
+      ].join("\n");
+
+    write(
+      reportRel,
+      planReport(
+        [
+          "- **Task 1:** Missing snapshot write. **Confidence:** possible",
+          "- **Task 2:** Missing round fallback. **Confidence:** likely",
+        ],
+        2,
+      ),
+    );
+    const finishR1 = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--attempt=next",
+      "--agent=bkit-plan-review-1",
+      `--artifact=${reportRel}`,
+      "--commit=none",
+    );
+    expect(finishR1.status, finishR1.stderr).toBe(0);
+    const r1Snap = (finishR1.json?.row as Record<string, unknown>)?.reviewFindings as Array<{
+      id: string;
+      key: string;
+    }>;
+    expect(r1Snap).toHaveLength(2);
+
+    const checkR1 = bkit(
+      "review",
+      "check",
+      `--file=${STATUS}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--round=1",
+      "--attempt=1",
+      `--id=${r1Snap[0]!.id}`,
+      `--key=${r1Snap[0]!.key}`,
+      "--result=rejected",
+      "--basis=read",
+      "--why=snapshot write already planned in Task 2",
+      "--evidence-file=src/a.ts",
+    );
+    expect(checkR1.status, checkR1.stderr).toBe(0);
+
+    // Overwrite round-1 report file with round-2 report citing P1-1.
+    write(
+      reportRel,
+      planReport(
+        [
+          "- **Task 1:** Missing snapshot write. **Confidence:** possible · **Prior:** P1-1",
+          "- **Task 2:** Missing round fallback. **Confidence:** likely",
+        ],
+        2,
+      ),
+    );
+    const finishR2 = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--attempt=next",
+      "--agent=bkit-plan-review-1",
+      `--artifact=${reportRel}`,
+      "--commit=none",
+    );
+    expect(finishR2.status, finishR2.stderr).toBe(0);
+
+    const openArtifact = `${LOG_DIR}/plan-review-open.md`;
+    const openR2 = bkit(
+      "review",
+      "open",
+      `--file=${STATUS}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--round=2",
+      `--artifact=${openArtifact}`,
+    );
+    expect(openR2.status, openR2.stderr).toBe(0);
+
+    const rows = readStatusRows().filter((r) => r.type === "step-done");
+    expect(rows).toHaveLength(2);
+    expect((rows[0]?.reviewFindings as Array<{ id: string }>).map((f) => f.id)).toEqual([
+      "P1-1",
+      "P1-2",
+    ]);
+
+    const openText = fs.readFileSync(path.join(cwd, openArtifact), "utf-8");
+    expect(openText).toContain("## Rejected Findings");
+    expect(openText).toContain("P1-1");
+    expect(openText).toContain("snapshot write already planned in Task 2");
+    expect(openText).toContain("Missing round fallback");
+  });
+
+  it("design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact", () => {
+    writeStatusRows([{ type: "workflow-started", workflow: "design", at: "2026-12-16T11:00:00Z" }]);
+    const reportRel = `${LOG_DIR}/design-review-1.md`;
+    const spikeRel = `${LOG_DIR}/design-spike.md`;
+    write(spikeRel, "# Design Spike\n\nConfirmed API supports optional location.\n");
+    write(
+      reportRel,
+      [
+        "Verdict: CONCERNS",
+        "Spike: true",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Design Review",
+        "",
+        "## Prior Art Search",
+        "Checked.",
+        "## Stack Feasibility",
+        "Feasible.",
+        "## Library / API Evaluation",
+        "Checked.",
+        "## Integration Risk",
+        "Low.",
+        "## PoC Approach",
+        "Spike run.",
+        "## Unknowns & Blockers",
+        "None.",
+        "## Verdict Reasoning",
+        "One possible critical item.",
+        "## CRITICAL",
+        "",
+        "- **Optional location:** Snapshot reader may reject empty location. **Confidence:** possible",
+        "",
+        "## OPTIONAL",
+        "None.",
+        "## OUT OF SCOPE",
+        "None.",
+      ].join("\n"),
+    );
+
+    const finishRes = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=design",
+      "--step=design-review",
+      "--attempt=1",
+      "--agent=bkit-design-review-1",
+      `--artifact=${reportRel}`,
+      "--commit=none",
+    );
+    expect(finishRes.status, finishRes.stderr).toBe(0);
+    const snap = (finishRes.json?.row as Record<string, unknown>)?.reviewFindings as Array<{
+      id: string;
+      key: string;
+    }>;
+    expect(snap).toHaveLength(1);
+
+    const checkRes = bkit(
+      "review",
+      "check",
+      `--file=${STATUS}`,
+      "--workflow=design",
+      "--step=design-review",
+      "--round=1",
+      "--attempt=1",
+      `--id=${snap[0]!.id}`,
+      `--key=${snap[0]!.key}`,
+      "--result=rejected",
+      "--basis=ran",
+      "--why=spike proved snapshot reader accepts omitted location",
+      `--evidence-file=${spikeRel}`,
+    );
+    expect(checkRes.status, checkRes.stderr).toBe(0);
+
+    const openArtifact = `${LOG_DIR}/design-review-open.md`;
+    const openRes = bkit(
+      "review",
+      "open",
+      `--file=${STATUS}`,
+      "--workflow=design",
+      "--step=design-review",
+      `--artifact=${openArtifact}`,
+    );
+    expect(openRes.status, openRes.stderr).toBe(0);
+
+    const openText = fs.readFileSync(path.join(cwd, openArtifact), "utf-8");
+    expect(openText).toContain("## Rejected Findings");
+    expect(openText).toContain("D1-1");
+    expect(openText).toContain("spike proved snapshot reader accepts omitted location");
+    expect(openText).not.toContain("``");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index 21dd6f0a6..a4ffe4282 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -2123,4 +2123,407 @@ describe("bkit review unit", () => {
     expect(checkRow?.why).toBe("line1 # Injected Heading line2");
     expect((checkRow?.evidence as { run: string }).run).toBe("pnpm test --flag");
   });
+
+  it("review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const keyOpen = findingKey("", "CRITICAL", "Missing round-2 guard");
+    const keyUnsettled = findingKey("src/a.ts:1", "CRITICAL", "Possible race in lock");
+    const keyRejected = findingKey("src/a.ts:1", "CRITICAL", "Suspected missing import");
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
+            key: keyRejected,
+            severity: "CRITICAL",
+            location: "src/a.ts:1",
+            title: "Suspected missing import",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "step-done",
+        workflow: "plan",
+        step: "plan-review",
+        status: "DONE",
+        at: "2026-12-16T10:15:00Z",
+        attempt: 2,
+        round: 2,
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "P2-1",
+            key: keyOpen,
+            severity: "CRITICAL",
+            location: "",
+            title: "Missing round-2 guard",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "P2-2",
+            key: keyUnsettled,
+            severity: "CRITICAL",
+            location: "src/a.ts:1",
+            title: "Possible race in lock",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "P1-1",
+            key: keyRejected,
+            severity: "CRITICAL",
+            location: "src/a.ts:1",
+            title: "Suspected missing import",
+            confidence: "possible",
+            confidenceMarked: true,
+            prior: "P1-1",
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "plan",
+        at: "2026-12-16T10:16:00Z",
+        id: "P2-2",
+        key: keyUnsettled,
+        step: "plan-review",
+        round: 2,
+        attempt: 1,
+        result: "unsettled",
+        basis: "read",
+        why: "requires runtime stress test",
+        evidence: { run: "", files: ["src/a.ts"] },
+        sha,
+      },
+      {
+        type: "finding-check",
+        workflow: "plan",
+        at: "2026-12-16T10:17:00Z",
+        id: "P1-1",
+        key: keyRejected,
+        step: "plan-review",
+        round: 2,
+        attempt: 1,
+        result: "rejected",
+        basis: "read",
+        why: "import already exists at line 1",
+        evidence: { run: "", files: ["src/a.ts"] },
+        sha,
+      },
+    ]);
+
+    const artifactRel = "docs/plans/202612/logs/1237-test/plan-review-open.md";
+    const res = await runReview(
+      [
+        "open",
+        `--file=${statusFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--round=2",
+        `--artifact=${artifactRel}`,
+      ],
+      dir,
+    );
+    expect(res.code, res.err).toBe(0);
+    const artifact = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
+    expect(artifact).not.toContain("## Changes Since Round 1");
+    expect(artifact).toContain("## Open Findings");
+    expect(artifact).toContain("P2-1");
+    expect(artifact).toContain("P2-2");
+    expect(artifact).toMatch(/unsettled/i);
+    expect(artifact).toContain("## Rejected Findings");
+    expect(artifact).toContain("P1-1");
+    expect(artifact).toContain("import already exists at line 1");
+  });
+
+  it("review open for plan-review round 2 uses latestStepSnapshot and does not resurrect fixed round-1 findings", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const keyFixed = findingKey("", "CRITICAL", "Fixed round-1 finding");
+    const keyStillOpen = findingKey("", "CRITICAL", "Remaining round-2 finding");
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
+            key: keyFixed,
+            severity: "CRITICAL",
+            location: "",
+            title: "Fixed round-1 finding",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "step-done",
+        workflow: "plan",
+        step: "plan-review",
+        status: "DONE",
+        at: "2026-12-16T10:15:00Z",
+        attempt: 2,
+        round: 2,
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "P2-1",
+            key: keyStillOpen,
+            severity: "CRITICAL",
+            location: "",
+            title: "Remaining round-2 finding",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const artifactRel = "docs/plans/202612/logs/1237-test/plan-review-r2-open.md";
+    const res = await runReview(
+      [
+        "open",
+        `--file=${statusFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--round=2",
+        `--artifact=${artifactRel}`,
+      ],
+      dir,
+    );
+    expect(res.code, res.err).toBe(0);
+    const findings = res.json?.findings as Array<{ id: string }>;
+    expect(findings.map((f) => f.id)).toEqual(["P2-1"]);
+    const needsVal = res.json?.needsValidation as Array<{ id: string }>;
+    expect(needsVal).toEqual([]);
+    const artifact = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
+    expect(artifact).toContain("P2-1");
+    expect(artifact).not.toContain("P1-1");
+    expect(artifact).not.toContain("Fixed round-1 finding");
+  });
+
+  it("review open for design-review handles findings with omitted location and exposes needsValidation items", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const keyNeed = findingKey("", "CRITICAL", "Unverified design assumption");
+    const keyRejected = findingKey("", "CRITICAL", "Disproved design concern");
+    const keyOpt = findingKey("", "OPTIONAL", "Optional design polish");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "design", at: "2026-12-16T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "design",
+        step: "design-review",
+        status: "DONE",
+        at: "2026-12-16T10:05:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "D1-1",
+            key: keyNeed,
+            severity: "CRITICAL",
+            location: "",
+            title: "Unverified design assumption",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "D1-2",
+            key: keyRejected,
+            severity: "CRITICAL",
+            location: "",
+            title: "Disproved design concern",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "D1-3",
+            key: keyOpt,
+            severity: "OPTIONAL",
+            location: "",
+            title: "Optional design polish",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "design",
+        at: "2026-12-16T10:06:00Z",
+        id: "D1-2",
+        key: keyRejected,
+        step: "design-review",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "read",
+        why: "covered by existing API contract",
+        evidence: { run: "", files: ["src/a.ts"] },
+        sha,
+      },
+    ]);
+
+    const artifactRel = "docs/plans/202612/logs/1237-test/design-review-open.md";
+    const res = await runReview(
+      [
+        "open",
+        `--file=${statusFile}`,
+        "--workflow=design",
+        "--step=design-review",
+        `--artifact=${artifactRel}`,
+      ],
+      dir,
+    );
+    expect(res.code, res.err).toBe(0);
+    const needsVal = res.json?.needsValidation as Array<{ id: string }>;
+    expect(needsVal.map((f) => f.id)).toEqual(["D1-1"]);
+    const rejected = res.json?.rejected as Array<{ id: string; why?: string }>;
+    expect(rejected.map((f) => f.id)).toEqual(["D1-2"]);
+
+    const artifact = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
+    expect(artifact).not.toContain("``");
+    expect(artifact).toContain("D1-1");
+    expect(artifact).toContain("## Rejected Findings");
+    expect(artifact).toContain("D1-2");
+    expect(artifact).toContain("covered by existing API contract");
+  });
+
+  it("review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const planKey = findingKey("", "CRITICAL", "Plan attempt-2 finding");
+    const designKey = findingKey("", "CRITICAL", "Design finding without location");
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
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "P1-1",
+            key: findingKey("", "CRITICAL", "Earlier attempt-1 finding"),
+            severity: "CRITICAL",
+            location: "",
+            title: "Earlier attempt-1 finding",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "step-done",
+        workflow: "plan",
+        step: "plan-review",
+        status: "DONE",
+        at: "2026-12-16T10:10:00Z",
+        attempt: 2,
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "P2-1",
+            key: planKey,
+            severity: "CRITICAL",
+            location: "",
+            title: "Plan attempt-2 finding",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const planCheck = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--round=2",
+        "--attempt=1",
+        "--id=P2-1",
+        `--key=${planKey}`,
+        "--result=confirmed",
+        "--basis=read",
+        "--why=confirmed against codebase",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(planCheck.code, planCheck.err).toBe(0);
+    const planChecks = readStatus(statusFile).filter((r) => r.type === "finding-check");
+    expect(planChecks.map((r) => r.id)).toContain("P2-1");
+
+    const designStatus = path.join(dir, "docs/plans/202612/logs/1237-test/design-status.jsonl");
+    writeStatus(designStatus, [
+      { type: "workflow-started", workflow: "design", at: "2026-12-16T11:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "design",
+        step: "design-review",
+        status: "DONE",
+        at: "2026-12-16T11:05:00Z",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        reviewFindings: [
+          {
+            id: "D1-1",
+            key: designKey,
+            severity: "CRITICAL",
+            location: "",
+            title: "Design finding without location",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const designCheck = await runReview(
+      [
+        "check",
+        `--file=${designStatus}`,
+        "--workflow=design",
+        "--step=design-review",
+        "--round=1",
+        "--attempt=1",
+        "--id=D1-1",
+        `--key=${designKey}`,
+        "--result=rejected",
+        "--basis=read",
+        "--why=disproved by source check",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(designCheck.code, designCheck.err).toBe(0);
+    const designChecks = readStatus(designStatus).filter((r) => r.type === "finding-check");
+    expect(designChecks.map((r) => r.id)).toContain("D1-1");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 3856cab3a..cc552256c 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -25,6 +25,7 @@ import { defaultRange } from "./feature-base.js";
 import { FID_PATTERNS } from "./fids.js";
 import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
 import {
+  REVIEW_SEVERITY_ORDER,
   activeCheckRows,
   activeRunRows,
   checkoutRoot,
@@ -103,6 +104,9 @@ function stepPrefix(step: string): string {
   return "C";
 }
 
+const rowRoundOf = (r: StatusRow): number =>
+  typeof r.round === "number" ? r.round : typeof r.attempt === "number" ? r.attempt : 1;
+
 function latestStepSnapshot(
   active: readonly StatusRow[],
   step: string,
@@ -110,11 +114,9 @@ function latestStepSnapshot(
 ): { row?: StatusRow; findings: SnapshotFinding[]; round: number } {
   const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
   const matching =
-    round !== undefined
-      ? stepRows.filter((r) => (typeof r.round === "number" ? r.round : 1) === round).at(-1)
-      : stepRows.at(-1);
+    round !== undefined ? stepRows.filter((r) => rowRoundOf(r) === round).at(-1) : stepRows.at(-1);
   if (!matching) return { findings: [], round: round ?? 1 };
-  const rowRound = typeof matching.round === "number" ? matching.round : 1;
+  const rowRound = rowRoundOf(matching);
   const raw = matching.challengeFindings ?? matching.reviewFindings;
   const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
   return { row: matching, findings, round: rowRound };
@@ -126,16 +128,15 @@ function foldedStepSnapshot(
   requestedRound?: number,
 ): { row?: StatusRow; findings: SnapshotFinding[]; round: number } {
   const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
-  const normalizedRound = (r: StatusRow): number => (typeof r.round === "number" ? r.round : 1);
   const latest =
     requestedRound !== undefined
-      ? (stepRows.filter((r) => normalizedRound(r) === requestedRound).at(-1) ?? stepRows.at(-1))
+      ? (stepRows.filter((r) => rowRoundOf(r) === requestedRound).at(-1) ?? stepRows.at(-1))
       : stepRows.at(-1);
   if (!latest) return { findings: [], round: requestedRound ?? 1 };
-  const targetRound = requestedRound ?? normalizedRound(latest);
+  const targetRound = requestedRound ?? rowRoundOf(latest);
   const latestByRound = new Map<number, StatusRow>();
   for (const r of stepRows) {
-    const rowRound = normalizedRound(r);
+    const rowRound = rowRoundOf(r);
     if (rowRound > targetRound) continue;
     latestByRound.set(rowRound, r);
   }
@@ -273,6 +274,14 @@ function renderOpenArtifact(opts: {
     severity: string;
     status: string;
     statusBasis?: string;
+    unsettled?: boolean;
+    location: string;
+    title: string;
+    checks: FindingCheckRow[];
+  }>;
+  rejectedFindings?: Array<{
+    id: string;
+    severity: string;
     location: string;
     title: string;
     checks: FindingCheckRow[];
@@ -312,13 +321,28 @@ function renderOpenArtifact(opts: {
   } else {
     for (const f of opts.openFindings) {
       const basis = f.statusBasis ? ` (${f.statusBasis})` : "";
-      lines.push(`- **${f.id}** [${f.severity}] \`${f.location}\` — ${f.title}`);
-      lines.push(`  - **Status:** ${f.status}${basis}`);
+      const unsettledTag = f.unsettled ? " [unsettled]" : "";
+      const loc = f.location ? ` \`${f.location}\`` : "";
+      lines.push(`- **${f.id}** [${f.severity}]${loc} — ${f.title}`);
+      lines.push(`  - **Status:** ${f.status}${basis}${unsettledTag}`);
       for (const c of f.checks) {
         lines.push(`  - **Check (${c.result}/${c.basis}):** ${oneLine(c.why, MAX_CHECK_TEXT)}`);
       }
     }
   }
+  if (opts.rejectedFindings && opts.rejectedFindings.length > 0) {
+    lines.push("", "## Rejected Findings", "");
+    for (const f of opts.rejectedFindings) {
+      const loc = f.location ? ` \`${f.location}\`` : "";
+      const latestCheck = f.checks.at(-1);
+      lines.push(`- **${f.id}** [${f.severity}]${loc} — ${f.title}`);
+      if (latestCheck) {
+        lines.push(
+          `  - **Rejected (${latestCheck.basis}):** ${oneLine(latestCheck.why, MAX_CHECK_TEXT)}`,
+        );
+      }
+    }
+  }
   if (diffBody && diffBody.trim()) {
     lines.push("", `## Round ${opts.round} Scope Diff`, "", diffBody.trimEnd());
   }
@@ -342,7 +366,7 @@ export const reviewCommand: CommandSpec = {
   verbs: {
     open: {
       summary:
-        "Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact.",
+        "Print open, needs-validation, unsettled and rejected findings with derived status, and optionally write a review-open markdown artifact.",
       use: "workflow",
       flags: [
         {
@@ -393,6 +417,9 @@ export const reviewCommand: CommandSpec = {
         step: "the review step",
         round: "the round evaluated",
         findings: "open findings with derived status, statusBasis, and check history",
+        needsValidation:
+          "unchecked needs-validation findings within the check budget, ordered by severity then report order",
+        rejected: "rejected findings with their check basis and reason",
         unsettledHigh:
           "still-unsettled HIGH/CRITICAL findings with plan task numbers and check history",
         widened: "normalised repo-relative files widened into scope due to stale check evidence",
@@ -436,7 +463,10 @@ export const reviewCommand: CommandSpec = {
         const rows = readStatusRows(filePath);
         const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "workflow");
         const active = activeRunRows(rows, workflow);
-        const snap = foldedStepSnapshot(active, step, requestedRound);
+        const snap =
+          step === "build-challenge"
+            ? foldedStepSnapshot(active, step, requestedRound)
+            : latestStepSnapshot(active, step, requestedRound);
         const targetRound = requestedRound ?? snap.round;
 
         let planTasks: PlanTaskBlock[] = [];
@@ -485,12 +515,7 @@ export const reviewCommand: CommandSpec = {
           }
         }
         const targetStepRow = active
-          .filter(
-            (r) =>
-              r.type === "step-done" &&
-              r.step === step &&
-              (typeof r.round === "number" ? r.round : 1) === targetRound,
-          )
+          .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === targetRound)
           .at(-1);
         const targetSnapshot =
           targetStepRow !== undefined
@@ -534,6 +559,33 @@ export const reviewCommand: CommandSpec = {
         const openFindings = derived.findings.filter(
           (f) => f.status !== "rejected" && f.status !== "accepted",
         );
+        const needsValidation = derived.findings
+          .map((f, idx) => ({ f, idx }))
+          .filter(({ f }) => f.status === "needs-validation" && !f.overBudget)
+          .sort(
+            (a, b) =>
+              REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
+                REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx,
+          )
+          .map(({ f }) => ({
+            id: f.id,
+            key: f.key,
+            severity: f.severity,
+            location: f.location,
+            title: f.title,
+          }));
+        const rejectedFindings = derived.findings.filter((f) => f.status === "rejected");
+        const rejected = rejectedFindings.map((f) => {
+          const latestCheck = f.checks.at(-1);
+          return {
+            id: f.id,
+            key: f.key,
+            severity: f.severity,
+            location: f.location,
+            title: f.title,
+            ...(latestCheck ? { basis: latestCheck.basis, why: latestCheck.why } : {}),
+          };
+        });
         const unsettledHigh = derived.findings
           .filter((f) => f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH"))
           .map((f) => ({
@@ -554,15 +606,10 @@ export const reviewCommand: CommandSpec = {
         if (ctx.flags.artifact !== undefined) {
           const artifactArg = String(ctx.flags.artifact);
           const artifactAbs = path.resolve(ctx.cwd, artifactArg);
-          if (targetRound >= 2) {
+          if (step === "build-challenge" && targetRound >= 2) {
             const r1Row =
               active
-                .filter(
-                  (r) =>
-                    r.type === "step-done" &&
-                    r.step === step &&
-                    (typeof r.round === "number" ? r.round : 1) === 1,
-                )
+                .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === 1)
                 .at(-1) ?? snap.row;
             const baseSha =
               typeof r1Row?.parentSha === "string"
@@ -643,6 +690,7 @@ export const reviewCommand: CommandSpec = {
                 step,
                 round: targetRound,
                 openFindings,
+                rejectedFindings,
                 widened: stale.staleFiles,
                 diffText,
                 widenedDiffs,
@@ -661,6 +709,7 @@ export const reviewCommand: CommandSpec = {
                 step,
                 round: targetRound,
                 openFindings,
+                rejectedFindings,
                 widened: stale.staleFiles,
                 diffText,
                 widenedDiffs,
@@ -676,6 +725,8 @@ export const reviewCommand: CommandSpec = {
           step,
           round: targetRound,
           findings: openFindings,
+          needsValidation,
+          rejected,
           unsettledHigh,
           widened: stale.staleFiles,
           ...(ctx.flags.artifact !== undefined ? { artifact: String(ctx.flags.artifact) } : {}),
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index d075a0a72..e839cebfa 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -3221,4 +3221,204 @@ describe("bkit status route without strategy labels", () => {
     expect(debugRoute.code).toBe(0);
     expect(debugRoute.json.repeatTests).toEqual([]);
   });
+
+  it("status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS", async () => {
+    const nullFile = log([
+      started("plan", "2026-12-16T10:00:00Z"),
+      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
+        attempt: 1,
+        round: 1,
+        verdict: "PASS",
+        reviewFindings: null,
+      }),
+    ]);
+    const nullRouted = await run([
+      "status",
+      "route",
+      `--file=${nullFile}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--require=verdict",
+    ]);
+    expect(nullRouted.code, nullRouted.err).toBe(0);
+    expect(nullRouted.json.verdict).toBe("CONCERNS");
+
+    const uncheckedFile = log([
+      started("plan", "2026-12-16T10:00:00Z"),
+      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
+        attempt: 1,
+        round: 1,
+        verdict: "PASS",
+        reviewFindings: [
+          {
+            id: "P1-1",
+            key: "|CRITICAL|Unchecked plan risk",
+            severity: "CRITICAL",
+            location: "",
+            title: "Unchecked plan risk",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      }),
+    ]);
+    const uncheckedRouted = await run([
+      "status",
+      "route",
+      `--file=${uncheckedFile}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--require=verdict",
+    ]);
+    expect(uncheckedRouted.code, uncheckedRouted.err).toBe(0);
+    expect(uncheckedRouted.json.verdict).toBe("CONCERNS");
+
+    // Stale rejected check: modify evidence file after recorded check SHA.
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
+    runGit("init", "-q", "-b", "feat/1238-stale");
+    runGit("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(repoDir, "src"), { recursive: true });
+    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 1;\n");
+    runGit("add", "src/a.ts");
+    runGit("commit", "-q", "-m", "init");
+    const checkSha = runGit("rev-parse", "HEAD");
+    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 2;\n");
+
+    const staleFile = path.join(repoDir, "status.jsonl");
+    const findingKeyVal = "src/a.ts:1|CRITICAL|Stale rejected plan finding";
+    fs.writeFileSync(
+      staleFile,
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
+              title: "Stale rejected plan finding",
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
+          why: "checked before edit",
+          evidence: { run: "", files: ["src/a.ts"] },
+          sha: checkSha,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const staleRouted = await run(
+      [
+        "status",
+        "route",
+        `--file=${staleFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--require=verdict",
+      ],
+      repoDir,
+    );
+    expect(staleRouted.code, staleRouted.err).toBe(0);
+    expect(staleRouted.json.verdict).toBe("CONCERNS");
+  });
+
+  it("status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL", async () => {
+    const finding = {
+      id: "P1-1",
+      key: "|CRITICAL|Unsettled plan risk",
+      severity: "CRITICAL",
+      location: "",
+      title: "Unsettled plan risk",
+      confidence: "possible",
+      confidenceMarked: true,
+    };
+    const unsettledCheck = {
+      type: "finding-check",
+      workflow: "plan",
+      at: "2026-12-16T10:06:00Z",
+      id: "P1-1",
+      key: finding.key,
+      step: "plan-review",
+      round: 1,
+      attempt: 1,
+      result: "unsettled",
+      basis: "read",
+      why: "cannot confirm without runtime probe",
+      evidence: { run: "", files: [] },
+      sha: SHA,
+    };
+
+    const rawPassFile = log([
+      started("plan", "2026-12-16T10:00:00Z"),
+      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
+        attempt: 1,
+        round: 1,
+        verdict: "PASS",
+        reviewFindings: [finding],
+      }),
+      unsettledCheck,
+    ]);
+    const rawPassRouted = await run([
+      "status",
+      "route",
+      `--file=${rawPassFile}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--require=verdict",
+    ]);
+    expect(rawPassRouted.code, rawPassRouted.err).toBe(0);
+    expect(rawPassRouted.json.verdict).toBe("CONCERNS");
+
+    const concernsFile = log([
+      started("plan", "2026-12-16T10:00:00Z"),
+      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        reviewFindings: [finding],
+      }),
+      unsettledCheck,
+    ]);
+    const concernsRouted = await run([
+      "status",
+      "route",
+      `--file=${concernsFile}`,
+      "--workflow=plan",
+      "--step=plan-review",
+      "--require=verdict",
+    ]);
+    expect(concernsRouted.code, concernsRouted.err).toBe(0);
+    expect(concernsRouted.json.verdict).toBe("CONCERNS");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index ac91f949a..de7ec47b7 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -9,6 +9,15 @@ import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledge
 import { resolveGitSha } from "../../ledgers/telemetry.js";
 import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig, type AskPoint, type AskSetting } from "../../shared/settings.js";
+import {
+  activeCheckRows,
+  activeRunRows,
+  checkoutRoot,
+  checkStaleEvidence,
+  deriveFindingStatuses,
+  reviewVerdict,
+  snapshotFindings,
+} from "./review-findings.js";
 import {
   activeDoneSteps,
   validateCiSelection,
@@ -295,6 +304,7 @@ function route(
   step: string | undefined,
   group?: number,
   file?: string,
+  cwd?: string,
 ) {
   const out: Record<string, unknown> = {
     verdict: null,
@@ -341,6 +351,56 @@ function route(
       problems.failures = problems.verdict;
     } else {
       out.verdict = last.verdict;
+      if (step === "plan-review" || step === "design-review") {
+        const active = activeRunRows(rows, workflow);
+        const activeStepRow = active
+          .filter(
+            (r) =>
+              r.type === "step-done" &&
+              r.step === step &&
+              (group === undefined || (r.group ?? r.subPlan) === group),
+          )
+          .at(-1);
+        if (activeStepRow !== undefined && activeStepRow.reviewFindings !== undefined) {
+          const round =
+            typeof activeStepRow.round === "number"
+              ? activeStepRow.round
+              : typeof activeStepRow.attempt === "number"
+                ? activeStepRow.attempt
+                : 1;
+          const prefix = step === "plan-review" ? "P" : "D";
+          const snap = snapshotFindings(activeStepRow.reviewFindings, { prefix, round });
+          if (snap === undefined) {
+            out.verdict = reviewVerdict({
+              headerVerdict: String(last.verdict),
+              derived: [],
+              missingReport: activeStepRow.reviewFindings === null,
+              criticalFloor: "CONCERNS",
+            });
+          } else {
+            const effectiveCwd = cwd ?? process.cwd();
+            const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
+            const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
+            const rejectedChecks = checks.filter((c) => c.result === "rejected");
+            const stale = checkStaleEvidence(rejectedChecks, effectiveCwd);
+            const derived = deriveFindingStatuses({
+              findings: snap,
+              rows,
+              workflow,
+              step,
+              round,
+              maxChecksPerRound,
+              staleIds: stale.staleIds,
+              cwd: effectiveCwd,
+            });
+            out.verdict = reviewVerdict({
+              headerVerdict: String(last.verdict),
+              derived: derived.findings,
+              criticalFloor: "CONCERNS",
+            });
+          }
+        }
+      }
       // An absent count on FAIL is unknown, never 0: a FAIL always has failures.
       const failures = last.failures ?? (last.verdict === "FAIL" ? null : 0);
       if (failures === null) out.failures = null;
@@ -756,6 +816,7 @@ export const statusCommand: CommandSpec = {
           step,
           positiveInt(ctx.flags.group, "group"),
           file,
+          ctx.cwd,
         );
         if (promptFile !== undefined) {
           const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 3985b2aa8..aeae02159 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -14,6 +14,7 @@ import { COMMANDS } from "../registry";
 import { newRecord, readRecord, writeRecord } from "./ledgers";
 import { appendRecord, clampFile } from "./context";
 import {
+  EXIT_INVALID,
   EXIT_SOURCE_TOUCHED,
   EXIT_TESTS_TOUCHED,
   ROW_FIELDS,
@@ -7147,4 +7148,367 @@ describe("steps finish build-challenge shared findings", () => {
     const snapshot = r.json.row.challengeFindings as Array<{ id: string }>;
     expect(snapshot.map((f) => f.id)).toEqual(["C2-1", "C2-2"]);
   });
+
+  it("steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      "logs/status.jsonl",
+      JSON.stringify({ type: "workflow-started", workflow: "plan", at: "2026-12-16T00:00:00Z" }) +
+        "\n",
+    );
+    write(
+      cwd,
+      "logs/plan-review-1.md",
+      [
+        "Verdict: CONCERNS",
+        "Failures: 2",
+        "Redesign: false",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Plan Review",
+        "",
+        "## CRITICAL",
+        "",
+        "- **Task 1:** Missing snapshot schema. **Confidence:** possible",
+        "- **Task 2:** Missing unmarked confidence count.",
+        "",
+        "## OPTIONAL",
+        "",
+        "None.",
+        "",
+        "## OUT OF SCOPE",
+        "",
+        "None.",
+        "",
+        "## SUGGESTED SCOPE EXPANSION",
+        "",
+        "None.",
+        "",
+      ].join("\n"),
+    );
+
+    const r = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=plan",
+      "--step=plan-review",
+      "--attempt=next",
+      "--agent=bkit-plan-review-1",
+      "--artifact=logs/plan-review-1.md",
+      "--commit=none",
+    ]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.unmarkedConfidence).toBe(1);
+    expect(r.json.row.round).toBe(1);
+    const snap = r.json.row.reviewFindings as Array<Record<string, unknown>>;
+    expect(snap).toHaveLength(2);
+    expect(snap.map((f) => f.id)).toEqual(["P1-1", "P1-2"]);
+    expect(snap[0]).toMatchObject({
+      severity: "CRITICAL",
+      confidence: "possible",
+      confidenceMarked: true,
+    });
+    expect(snap[1]).toMatchObject({
+      severity: "CRITICAL",
+      confidence: "likely",
+      confidenceMarked: false,
+    });
+  });
+
+  it("steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      "logs/status.jsonl",
+      JSON.stringify({ type: "workflow-started", workflow: "plan", at: "2026-12-16T00:00:00Z" }) +
+        "\n",
+    );
+    const planReport = (criticalItems: string[], failures: number) =>
+      [
+        "Verdict: CONCERNS",
+        `Failures: ${failures}`,
+        "Redesign: false",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Plan Review",
+        "",
+        "## CRITICAL",
+        "",
+        ...criticalItems,
+        "",
+        "## OPTIONAL",
+        "",
+        "None.",
+        "",
+        "## OUT OF SCOPE",
+        "",
+        "None.",
+        "",
+        "## SUGGESTED SCOPE EXPANSION",
+        "",
+        "None.",
+        "",
+      ].join("\n");
+
+    write(
+      cwd,
+      "logs/plan-review-1.md",
+      planReport(
+        [
+          "- **Task 1:** Missing snapshot schema. **Confidence:** possible",
+          "- **Task 2:** Missing round fallback. **Confidence:** likely",
+        ],
+        2,
+      ),
+    );
+    const r1 = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=plan",
+      "--step=plan-review",
+      "--attempt=next",
+      "--agent=bkit-plan-review-1",
+      "--artifact=logs/plan-review-1.md",
+      "--commit=none",
+    ]);
+    expect(r1.code, r1.err).toBe(0);
+    expect(r1.json.row.round).toBe(1);
+
+    // Overwrite the round-1 report file with round-2 findings citing P1-1 and repeating Task 2 by key.
+    write(
+      cwd,
+      "logs/plan-review-1.md",
+      planReport(
+        [
+          "- **Task 1:** Missing snapshot schema. **Confidence:** likely · **Prior:** P1-1",
+          "- **Task 2:** Missing round fallback. **Confidence:** likely",
+        ],
+        2,
+      ),
+    );
+    const r2 = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=plan",
+      "--step=plan-review",
+      "--attempt=next",
+      "--agent=bkit-plan-review-1",
+      "--artifact=logs/plan-review-1.md",
+      "--commit=none",
+    ]);
+    expect(r2.code, r2.err).toBe(0);
+    expect(r2.json.row.round).toBe(2);
+    const snap2 = r2.json.row.reviewFindings as Array<Record<string, unknown>>;
+    expect(snap2).toHaveLength(2);
+    expect(snap2[0]).toMatchObject({ id: "P1-1", match: "cited" });
+    expect(snap2[1]).toMatchObject({ match: "key" });
+
+    // Round-1 snapshot remains intact in status.jsonl after overwrite.
+    const rows = fs
+      .readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as Record<string, unknown>);
+    const reviewRows = rows.filter((row) => row.type === "step-done");
+    expect(reviewRows).toHaveLength(2);
+    const snap1 = reviewRows[0]?.reviewFindings as Array<Record<string, unknown>>;
+    expect(snap1.map((f) => f.id)).toEqual(["P1-1", "P1-2"]);
+  });
+
+  it("steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      "logs/status.jsonl",
+      JSON.stringify({ type: "workflow-started", workflow: "design", at: "2026-12-16T00:00:00Z" }) +
+        "\n",
+    );
+    write(
+      cwd,
+      "logs/design-review-1.md",
+      [
+        "Verdict: CONCERNS",
+        "Spike: false",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Design Review",
+        "",
+        "## Prior Art Search",
+        "",
+        "Checked existing engine commands.",
+        "",
+        "## Stack Feasibility",
+        "",
+        "Feasible in TypeScript.",
+        "",
+        "## Library / API Evaluation",
+        "",
+        "No new libraries needed.",
+        "",
+        "## Integration Risk",
+        "",
+        "Low.",
+        "",
+        "## PoC Approach",
+        "",
+        "Not required.",
+        "",
+        "## Unknowns & Blockers",
+        "",
+        "None.",
+        "",
+        "## Verdict Reasoning",
+        "",
+        "One possible critical risk.",
+        "",
+        "## CRITICAL",
+        "",
+        "- **Auth boundary:** Missing tenant scope check. **Confidence:** possible",
+        "",
+        "## OPTIONAL",
+        "",
+        "- **Naming:** Clarify snapshot key.",
+        "",
+        "## OUT OF SCOPE",
+        "",
+        "None.",
+        "",
+      ].join("\n"),
+    );
+
+    const r = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=design",
+      "--step=design-review",
+      "--attempt=1",
+      "--agent=bkit-design-review-1",
+      "--artifact=logs/design-review-1.md",
+      "--commit=none",
+    ]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.row.round).toBe(1);
+    expect(r.json.unmarkedConfidence).toBe(1);
+    const snap = r.json.row.reviewFindings as Array<Record<string, unknown>>;
+    expect(snap).toHaveLength(2);
+    expect(snap.map((f) => [f.id, f.severity])).toEqual([
+      ["D1-1", "CRITICAL"],
+      ["D1-2", "OPTIONAL"],
+    ]);
+  });
+
+  it("steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      "logs/status.jsonl",
+      JSON.stringify({ type: "workflow-started", workflow: "design", at: "2026-12-16T00:00:00Z" }) +
+        "\n",
+    );
+    write(
+      cwd,
+      "logs/design-review-heading.md",
+      [
+        "Verdict: CONCERNS",
+        "Spike: false",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Design Review",
+        "",
+        "## Prior Art Search",
+        "Checked.",
+        "## Stack Feasibility",
+        "Feasible.",
+        "## Library / API Evaluation",
+        "Checked.",
+        "## Integration Risk",
+        "Low.",
+        "## PoC Approach",
+        "None.",
+        "## Unknowns & Blockers",
+        "None.",
+        "## Verdict Reasoning",
+        "One issue.",
+        "## CRITICAL",
+        "",
+        "### Level-3 heading finding",
+        "Should be a list item.",
+        "",
+        "## OPTIONAL",
+        "None.",
+        "## OUT OF SCOPE",
+        "None.",
+      ].join("\n"),
+    );
+
+    const headingRes = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=design",
+      "--step=design-review",
+      "--attempt=1",
+      "--agent=bkit-design-review-1",
+      "--artifact=logs/design-review-heading.md",
+      "--commit=none",
+    ]);
+    expect(headingRes.code).toBe(EXIT_INVALID);
+    expect(headingRes.json.reask).toEqual({
+      agent: "bkit-design-review-1",
+      artifact: "logs/design-review-heading.md",
+    });
+    expect(String(headingRes.json.problem)).toMatch(/list[- ]item/i);
+
+    write(
+      cwd,
+      "logs/plan-review-bad-conf.md",
+      [
+        "Verdict: CONCERNS",
+        "Failures: 1",
+        "Redesign: false",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Plan Review",
+        "",
+        "## CRITICAL",
+        "",
+        "- **Task 1:** Missing snapshot write. **Confidence:** certain",
+        "",
+        "## OPTIONAL",
+        "None.",
+        "## OUT OF SCOPE",
+        "None.",
+        "## SUGGESTED SCOPE EXPANSION",
+        "None.",
+      ].join("\n"),
+    );
+
+    const confRes = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=plan",
+      "--step=plan-review",
+      "--attempt=1",
+      "--agent=bkit-plan-review-1",
+      "--artifact=logs/plan-review-bad-conf.md",
+      "--commit=none",
+    ]);
+    expect(confRes.code).toBe(EXIT_INVALID);
+    expect(confRes.json.reask).toEqual({
+      agent: "bkit-plan-review-1",
+      artifact: "logs/plan-review-bad-conf.md",
+    });
+    expect(String(confRes.json.problem)).toMatch(/proven\|likely\|possible/i);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 1bff070f5..5ceea7f8e 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -59,14 +59,18 @@ import {
   assignFindingIds,
   countedItems,
   findingGoal,
+  matchRoundFindings,
   mergeFindings,
+  mergeSectionFindings,
   orderReportPaths,
   parseFindings,
+  parseSectionFindings,
   reportSection,
   reviewSectionText,
   sectionLines,
   snapshotFindings,
   type ReportLine,
+  type SnapshotFinding,
 } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -552,6 +556,14 @@ const REVIEW_AGENTS = new Set([
   "bkit-build-challenge-2",
 ]);
 
+const SECTION_REVIEW_AGENTS = new Set([
+  "bkit-plan-review-1",
+  "bkit-plan-review-2",
+  "bkit-plan-scope-check",
+  "bkit-design-review-1",
+  "bkit-design-review-2",
+]);
+
 /** A repair may create a missing report, but never follow a redirected path. */
 function repairableReport(cwd: string, artifact: string): boolean {
   if (isUrl(artifact)) return false;
@@ -1471,6 +1483,13 @@ function bodyProblem(
     if (counted !== value)
       return `${at}: ${d.name} is ${value} but ${d.count.heading} counted ${counted}${d.count.rule === "items" ? ' (the rule: top-level "-", "*", "+" or numbered items outside code fences and comments, not "None")' : ""}`;
   }
+  if (SECTION_REVIEW_AGENTS.has(agent)) {
+    try {
+      parseSectionFindings(text, artifact, ctx.cwd);
+    } catch (error) {
+      return `${at}: ${error instanceof Error ? error.message : String(error)}`;
+    }
+  }
   return undefined;
 }
 
@@ -1611,7 +1630,18 @@ async function finish(ctx: RunContext): Promise<number> {
             )
           : undefined;
       if (reason !== undefined) {
-        const problem = `${artifacts[i]}: ${reason}`;
+        let problem = `${artifacts[i]}: ${reason}`;
+        if (SECTION_REVIEW_AGENTS.has(agent)) {
+          try {
+            parseSectionFindings(
+              fs.readFileSync(path.resolve(ctx.cwd, artifacts[i]!), "utf-8"),
+              artifacts[i]!,
+              ctx.cwd,
+            );
+          } catch (error) {
+            problem += `; ${agent} ${artifacts[i]}: ${error instanceof Error ? error.message : String(error)}`;
+          }
+        }
         ctx.log(problem);
         ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem });
         return EXIT_INVALID;
@@ -1651,6 +1681,7 @@ async function finish(ctx: RunContext): Promise<number> {
     });
     return agents.length ? EXIT_INVALID : EXIT.USAGE;
   }
+  let unmarkedConfidence: number | undefined;
   if (workflow === "build" && step === "build-challenge") {
     try {
       const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
@@ -1728,6 +1759,97 @@ async function finish(ctx: RunContext): Promise<number> {
       );
     }
   }
+  if (
+    (workflow === "plan" && step === "plan-review") ||
+    (workflow === "design" && step === "design-review")
+  ) {
+    const prefix = workflow === "plan" ? "P" : "D";
+    const roundNum =
+      typeof extras.round === "number" && Number.isInteger(extras.round) && extras.round > 0
+        ? extras.round
+        : attempt !== undefined && attempt > 0
+          ? attempt
+          : 1;
+    extras.round = roundNum;
+    try {
+      const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
+      const merged = mergeSectionFindings(
+        reportPaths.map((a) =>
+          parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd),
+        ),
+      );
+      const priorIds = new Set<string>();
+      const priorSnapshots: SnapshotFinding[] = [];
+      if (fs.existsSync(file)) {
+        for (const r of activeRunRows(readStatusRows(file), workflow)) {
+          if (r.type !== "step-done" || r.step !== step) continue;
+          const rowRound =
+            typeof r.round === "number" ? r.round : typeof r.attempt === "number" ? r.attempt : 1;
+          if (rowRound >= roundNum) continue;
+          const snap = snapshotFindings(r.reviewFindings, { prefix, round: rowRound });
+          if (snap) {
+            for (const item of snap) {
+              priorIds.add(item.id);
+              priorSnapshots.push(item);
+            }
+          }
+        }
+      }
+      const { findings: withIds } = assignFindingIds(merged.findings, {
+        prefix,
+        round: roundNum,
+        priorIds,
+      });
+      const baseSnapshots: SnapshotFinding[] = withIds.map((f) => ({
+        id: f.id,
+        key: f.key,
+        severity: f.severity,
+        location: f.location,
+        title: f.title,
+        confidence: f.confidence,
+        confidenceMarked: f.confidenceMarked,
+        ...(f.prior !== undefined ? { prior: f.prior } : {}),
+      }));
+      extras.reviewFindings =
+        roundNum > 1 && priorSnapshots.length > 0
+          ? matchRoundFindings(baseSnapshots, priorSnapshots).findings
+          : baseSnapshots;
+      unmarkedConfidence = merged.unmarkedConfidence;
+      if (withIds.length > 0 && merged.unmarkedConfidence === withIds.length) {
+        ctx.log(
+          `[bkit-review] warning: all ${withIds.length} finding(s) in ${step} omit Confidence (unmarkedConfidence=${merged.unmarkedConfidence}); defaulting to likely`,
+        );
+        if (journalEnabled()) {
+          try {
+            const top = repoRoot(ctx.cwd);
+            const row = frictionRow({
+              workflow,
+              step,
+              noun: "steps",
+              verb: "finish",
+              code: null,
+              bookRoot: top,
+              parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
+            });
+            row["key"] = `steps-finish-unmarked-confidence/${step}`;
+            row["category"] = "agent-rework";
+            row["severity"] = "LOW";
+            row["summary"] = `all ${step} findings omitted Confidence`;
+            row["description"] =
+              `\`bkit steps finish\` saw ${withIds.length} finding(s) in ${step} with no **Confidence:** field; all defaulted to likely.`;
+            appendFrictionRow(top, row);
+          } catch (frictionError) {
+            ctx.log(`unmarked-confidence friction row skipped: ${String(frictionError)}`);
+          }
+        }
+      }
+    } catch (error) {
+      extras.reviewFindings = null;
+      ctx.log(
+        `[bkit-review] warning: ${step} findings unavailable: ${String(error)}; the original verdict remains unresolved until the report is corrected`,
+      );
+    }
+  }
   if (workflow === "debug" && step === "debug-failure-reproduce" && fields.Reproduced !== undefined)
     extras.reproduced = fields.Reproduced;
   if (workflow === "build" && step === "build-plan-verify" && fields.Loosened !== undefined)
@@ -2364,6 +2486,7 @@ async function finish(ctx: RunContext): Promise<number> {
     // Written after the step's commit, so the commit never carries it.
     commentFile: commentFileOf(ctx.cwd, comment, ctx),
     ...(tracker === undefined ? {} : { tracker }),
+    ...(unmarkedConfidence === undefined ? {} : { unmarkedConfidence }),
   });
   if (written.code !== EXIT.OK) return written.code;
   return pass ? EXIT.OK : EXIT.NO;
@@ -2683,6 +2806,8 @@ export const stepsCommand: CommandSpec = {
         generate:
           "a build code step's `bkit:generate`: ran, undeclared, failed (the step still lands; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
         pass: "every gate check passed",
+        unmarkedConfidence:
+          "count of plan-review or design-review findings that omitted Confidence",
         progressLine: "the exact chat progress line after a successful numbered completion",
         ticked:
           "[task numbers] ticked in --plan before the verify commit (build-plan-verify / build-plan-verify-holistic with --plan only)",
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.ts b/.bkit/core/engine/commands/workflow/summary-findings.ts
index bb62b299b..d23625ae9 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.ts
@@ -1,7 +1,9 @@
 import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
+import { readBkitConfig } from "../../shared/settings.js";
 import {
   activeRunRows,
   assignFindingIds,
+  checkoutRoot,
   deriveFindingStatuses,
   findingGoal,
   findingKey,
@@ -143,6 +145,72 @@ export function challengeRowVerdict(input: SummaryInput, row: Row, tasks: Task[]
   return reviewVerdict({ headerVerdict: header, derived: derived.findings });
 }
 
+export interface ReviewRowAssessment {
+  effectiveVerdict: ReviewVerdict;
+  missingReport: boolean;
+  uncheckedNeedsValidation: number;
+  unsettledCritical: number;
+}
+
+/** Derive the floored `reviewVerdict` and finding counts for a `plan-review` or `design-review` row. */
+export function reviewRowAssessment(
+  input: SummaryInput,
+  row: Row,
+  workflow: string,
+  step: string,
+): ReviewRowAssessment {
+  const header = typeof row.verdict === "string" ? row.verdict : "PASS";
+  const round =
+    typeof row.round === "number" ? row.round : typeof row.attempt === "number" ? row.attempt : 1;
+  const prefix = step.startsWith("plan-") ? "P" : step.startsWith("design-") ? "D" : "C";
+  const snap = snapshotFindings(row.reviewFindings, { prefix, round });
+  if (snap === undefined) {
+    const missingReport = row.reviewFindings === null;
+    return {
+      effectiveVerdict: reviewVerdict({
+        headerVerdict: header,
+        derived: [],
+        ...(missingReport ? { missingReport: true } : {}),
+        criticalFloor: "CONCERNS",
+      }),
+      missingReport,
+      uncheckedNeedsValidation: 0,
+      unsettledCritical: 0,
+    };
+  }
+  const cwd = input.root ?? process.cwd();
+  const maxChecksPerRound = readBkitConfig(checkoutRoot(cwd)).tasks.maxPerGroup;
+  const derived = deriveFindingStatuses({
+    findings: snap,
+    rows: input.rows as StatusRow[],
+    workflow,
+    step,
+    round,
+    maxChecksPerRound,
+    cwd,
+  });
+  const uncheckedNeedsValidation = derived.findings.filter(
+    (f) => f.status === "needs-validation" && !f.overBudget,
+  ).length;
+  const unsettledCritical = derived.findings.filter(
+    (f) =>
+      f.severity === "CRITICAL" &&
+      f.status !== "rejected" &&
+      f.status !== "accepted" &&
+      (f.overBudget || (f.unsettled && f.status !== "needs-validation")),
+  ).length;
+  return {
+    effectiveVerdict: reviewVerdict({
+      headerVerdict: header,
+      derived: derived.findings,
+      criticalFloor: "CONCERNS",
+    }),
+    missingReport: false,
+    uncheckedNeedsValidation,
+    unsettledCritical,
+  };
+}
+
 /** Unreadable or incomplete evidence leaves the recorded assessment unresolved. */
 export function challengeResolution(
   input: SummaryInput,
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 3fa255083..35ea9c5d4 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3989,4 +3989,188 @@ describe("buildSummary", () => {
     expect(critRejectedLines).toHaveLength(1);
     expect(s.markdown).toContain("- unmarkedConfidence: 1");
   });
+
+  it("plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL", () => {
+    const nullFindings = buildSummary(
+      input({
+        workflow: "plan",
+        rows: [
+          { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
+          {
+            type: "step-done",
+            workflow: "plan",
+            step: "plan-review",
+            attempt: 1,
+            round: 1,
+            verdict: "PASS",
+            failures: 0,
+            reviewFindings: null,
+          },
+          {
+            type: "step-done",
+            workflow: "plan",
+            step: "plan-apply-review",
+            attempt: 1,
+            verdict: "PASS",
+          },
+        ],
+      }),
+    );
+    expect(nullFindings.verdict).toBe("CONCERNS");
+    expect(nullFindings.markdown).toContain("| plan-review | CONCERNS");
+    expect(nullFindings.markdown).not.toContain("| plan-review | PASS");
+
+    const uncheckedFinding = {
+      id: "P1-1",
+      key: "|CRITICAL|Unchecked plan risk",
+      severity: "CRITICAL",
+      location: "",
+      title: "Unchecked plan risk",
+      confidence: "possible",
+      confidenceMarked: true,
+    };
+    const unchecked = buildSummary(
+      input({
+        workflow: "plan",
+        rows: [
+          { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
+          {
+            type: "step-done",
+            workflow: "plan",
+            step: "plan-review",
+            attempt: 1,
+            round: 1,
+            verdict: "PASS",
+            failures: 0,
+            reviewFindings: [uncheckedFinding],
+          },
+          {
+            type: "step-done",
+            workflow: "plan",
+            step: "plan-apply-review",
+            attempt: 1,
+            verdict: "PASS",
+          },
+        ],
+      }),
+    );
+    expect(unchecked.verdict).toBe("CONCERNS");
+    expect(unchecked.markdown).toContain("| plan-review | CONCERNS");
+    expect(unchecked.markdown).not.toContain("| plan-review | PASS");
+  });
+
+  it("design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions", () => {
+    const critFinding = {
+      id: "D1-1",
+      key: "|CRITICAL|Unsettled API throughput limit",
+      severity: "CRITICAL",
+      location: "",
+      title: "Unsettled API throughput limit",
+      confidence: "possible",
+      confidenceMarked: true,
+    };
+    const s = buildSummary(
+      input({
+        workflow: "design",
+        rows: [
+          { type: "workflow-started", workflow: "design", at: "2026-12-16T10:00:00Z" },
+          {
+            type: "step-done",
+            workflow: "design",
+            step: "design-review",
+            attempt: 1,
+            round: 1,
+            verdict: "PASS",
+            reviewFindings: [critFinding],
+          },
+          {
+            type: "finding-check",
+            workflow: "design",
+            at: "2026-12-16T10:05:00Z",
+            id: "D1-1",
+            key: critFinding.key,
+            step: "design-review",
+            round: 1,
+            attempt: 1,
+            result: "unsettled",
+            basis: "read",
+            why: "provider rate limit not documented",
+            evidence: { run: "", files: [] },
+            sha: "a".repeat(40),
+          },
+          {
+            type: "step-done",
+            workflow: "design",
+            step: "design-apply-review",
+            attempt: 1,
+            verdict: "PASS",
+          },
+        ],
+      }),
+    );
+    expect(s.verdict).toBe("CONCERNS");
+    expect(s.markdown).toContain("| design-review | CONCERNS");
+    expect(s.markdown).not.toContain("| design-review | PASS");
+  });
+
+  it("plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step", () => {
+    const critFinding = {
+      id: "P1-1",
+      key: "src/a.ts:10|CRITICAL|Suspected circular import",
+      severity: "CRITICAL",
+      location: "src/a.ts:10",
+      title: "Suspected circular import",
+      confidence: "possible",
+      confidenceMarked: true,
+    };
+    const baseRows = [
+      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "plan",
+        step: "plan-review",
+        attempt: 1,
+        round: 1,
+        verdict: "CONCERNS",
+        failures: 1,
+        reviewFindings: [critFinding],
+      },
+      {
+        type: "step-done",
+        workflow: "plan",
+        step: "plan-apply-review",
+        attempt: 1,
+        verdict: "PASS",
+      },
+    ];
+
+    const beforeCheck = buildSummary(input({ workflow: "plan", rows: baseRows }));
+    expect(beforeCheck.verdict).toBe("CONCERNS");
+
+    const afterReject = buildSummary(
+      input({
+        workflow: "plan",
+        rows: [
+          ...baseRows.slice(0, 2),
+          {
+            type: "finding-check",
+            workflow: "plan",
+            at: "2026-12-16T10:05:00Z",
+            id: "P1-1",
+            key: critFinding.key,
+            step: "plan-review",
+            round: 1,
+            attempt: 1,
+            result: "rejected",
+            basis: "read",
+            why: "module graph is acyclic",
+            evidence: { run: "", files: ["src/a.ts"] },
+            sha: "a".repeat(40),
+          },
+          baseRows[2]!,
+        ],
+      }),
+    );
+    expect(afterReject.verdict).toBe("PASS");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 07e0867b2..3fcf4d3e9 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -27,6 +27,7 @@ import { oneLine } from "../../shared/text.js";
 import {
   challengeResolution,
   challengeRowVerdict,
+  reviewRowAssessment,
   taskVerified,
   type RejectedSummaryItem,
   type UnsettledSummaryItem,
@@ -684,7 +685,23 @@ export function buildSummary(input: SummaryInput): Summary {
         continue;
       }
     }
-    if (row.verdict !== "FAIL" && row.verdict !== "CONCERNS") continue;
+    const isSectionReview =
+      ((workflow === "plan" && g.step === "plan-review") ||
+        (workflow === "design" && g.step === "design-review")) &&
+      row.reviewFindings !== undefined;
+    const sectionAssessment = isSectionReview
+      ? reviewRowAssessment(input, row, workflow, g.step)
+      : undefined;
+    const effectiveVerdict = sectionAssessment?.effectiveVerdict ?? str(row.verdict);
+    if (
+      sectionAssessment !== undefined &&
+      (sectionAssessment.missingReport || sectionAssessment.uncheckedNeedsValidation > 0)
+    ) {
+      if (effectiveVerdict === "FAIL") fails.push(`${g.label} FAIL`);
+      else concerns.push(`${g.label} CONCERNS`);
+      continue;
+    }
+    if (effectiveVerdict !== "FAIL" && effectiveVerdict !== "CONCERNS") continue;
     if (g.step === "debug-failure-reproduce" && notReproduced) continue;
     if (
       workflow === "build" &&
@@ -699,11 +716,11 @@ export function buildSummary(input: SummaryInput): Summary {
     const spike = workflow === "design" && g.step === "design-spike";
     const answers = spike
       ? ["design-apply-review"]
-      : review || row.verdict === "FAIL"
+      : review || effectiveVerdict === "FAIL"
         ? (RESOLVED_BY[`${workflow}/${g.step}`] ?? [])
         : [];
     const runAnswers =
-      row.verdict === "FAIL" ? (RESOLVED_BY_RUN[`${workflow}/${g.step}`] ?? []) : [];
+      effectiveVerdict === "FAIL" ? (RESOLVED_BY_RUN[`${workflow}/${g.step}`] ?? []) : [];
     const sub = taskGroupOf(row);
     const needsScope = SAME_SCOPE.has(`${workflow}/${g.step}`);
     const fixScope = needsScope
@@ -747,14 +764,25 @@ export function buildSummary(input: SummaryInput): Summary {
         continue;
       }
     }
-    if (answer !== undefined && !spike && answer.row.verdict === "CONCERNS")
+    if (
+      answer !== undefined &&
+      sectionAssessment !== undefined &&
+      sectionAssessment.unsettledCritical > 0
+    ) {
+      concerns.push(
+        `${g.step}: ${sectionAssessment.unsettledCritical} unsettled CRITICAL finding(s) remain for owner review`,
+      );
+      reassessed.push(
+        `${g.label} ${effectiveVerdict}, unsettled CRITICAL finding(s) addressed by ${String(answer.row.step)} for owner review`,
+      );
+    } else if (answer !== undefined && !spike && answer.row.verdict === "CONCERNS")
       reassessed.push(
-        `${g.label} ${String(row.verdict)}, remaining findings assessed by ${String(answer.row.step)}`,
+        `${g.label} ${effectiveVerdict}, remaining findings assessed by ${String(answer.row.step)}`,
       );
     else if (answer !== undefined && !spike && DIAGNOSE.has(`${workflow}/${g.step}`))
       concerns.push(`${g.label} FAIL, tests passed since (${String(answer.row.step)})`);
     else if (answer !== undefined && !spike) resolved.set(g.key, String(answer.row.step));
-    else if (row.verdict === "FAIL") {
+    else if (effectiveVerdict === "FAIL") {
       const rule = RESOLVED_BY_RERUN[`${workflow}/${g.step}`];
       const pause =
         rule === undefined ? undefined : gateRerunPause(input.rows, groups, index, sub, rule, read);
@@ -988,7 +1016,11 @@ export function buildSummary(input: SummaryInput): Summary {
     const displayVerdict =
       workflow === "build" && g.step === "build-challenge"
         ? challengeRowVerdict(input, row, tasks)
-        : (str(row.verdict) ?? "-");
+        : ((workflow === "plan" && g.step === "plan-review") ||
+              (workflow === "design" && g.step === "design-review")) &&
+            row.reviewFindings !== undefined
+          ? reviewRowAssessment(input, row, workflow, g.step).effectiveVerdict
+          : (str(row.verdict) ?? "-");
     out.push(
       `| ${g.label} | ${displayVerdict} | ${typeof row.failures === "number" ? row.failures : "-"} | ${g.rows.length} | ${artifact || "-"} |`,
     );
@@ -1017,7 +1049,11 @@ export function buildSummary(input: SummaryInput): Summary {
     const displayVerdict =
       workflow === "build" && g.step === "build-challenge"
         ? challengeRowVerdict(input, row, tasks)
-        : (str(row.verdict) ?? "-");
+        : ((workflow === "plan" && g.step === "plan-review") ||
+              (workflow === "design" && g.step === "design-review")) &&
+            row.reviewFindings !== undefined
+          ? reviewRowAssessment(input, row, workflow, g.step).effectiveVerdict
+          : (str(row.verdict) ?? "-");
     out.push(
       `| ${g.label} | ${displayVerdict} | ${String(row.attempt ?? "-")} | ${
         artifactsOf(row)
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 7de88ec9f..4cc6844e1 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -292,10 +292,12 @@ export type Step = {
   reproduced?: string;
   /** Where a debug-run-tests verdict came from: `local` (a gate ran) or `ci` (selected CI evidence). */
   source?: string;
-  /** Challenge round number on `build-challenge` rows. */
+  /** Review round number on `build-challenge`, `plan-review` and `design-review` rows. */
   round?: number;
   /** Snapshot of merged findings recorded on `build-challenge` rows. */
   challengeFindings?: unknown;
+  /** Snapshot of merged findings recorded on `plan-review` and `design-review` rows. */
+  reviewFindings?: unknown;
 };
 
 export interface LocalEvidenceRef {
@@ -455,10 +457,10 @@ export type StatusEvent =
   | ({ type: "finding-check"; workflow: string; at: string } & Record<string, unknown>);
 
 // Identity for de-dup under union merge. `step-done` is unique per
-// (workflow, step, parentSha, at); workflow-level events per (type, workflow, at).
+// (workflow, step, parentSha, at, attempt); workflow-level events per (type, workflow, at).
 function identity(e: StatusEvent): string {
   if (e.type === "step-done")
-    return `S\u0000${e.workflow}\u0000${e.step}\u0000${e.parentSha}\u0000${e.at}${e.ciGeneration === undefined ? "" : `\u0000${e.status}\u0000${e.ciGeneration}`}`;
+    return `S\u0000${e.workflow}\u0000${e.step}\u0000${e.parentSha}\u0000${e.at}${e.attempt === undefined ? "" : `\u0000A${e.attempt}`}${e.ciGeneration === undefined ? "" : `\u0000${e.status}\u0000${e.ciGeneration}`}`;
   if (e.type === "workflow-meta" && e.ciSelection !== undefined)
     return `M\u0000${e.workflow}\u0000${e.at}\u0000${e.ciGeneration}\u0000${JSON.stringify(e.ciSelection)}`;
   return `W\u0000${e.type}\u0000${e.workflow}\u0000${e.at}`;
diff --git a/.bkit/version b/.bkit/version
index edc062f38..033478dae 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "9c15fb01b33160f5e097b6bdd3d00af75d2010bb8286a0f1977c1e7edbb6f786",
+    ".bkit/cli.md": "554b77113ef07e8568560bb74e5f100e563f1e44edd56fa730039888eb9b1977",
     ".claude/agents/bkit-build-plan-tests.md": "dc8124a529a12cb7da3641641dbaae104f1d74c44cfe33f1afb7daaa0a89d0cc",
     ".cursor/agents/bkit-build-plan-tests.md": "b20e31cbe0f32568a495127b862df7aac7ea96bb2e0d21566f01f2e2e6ee57bf",
     ".opencode/agents/bkit-build-plan-tests.md": "184c627b18c1b71e5f774f5e6b5a7621540711bc3e67f4622108e18725335c4e",
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index c540b8437..ca39f89e0 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -36,7 +36,7 @@ import { runStatusRows } from "./run-facts.js";
 import { readStatusEvents } from "./status.js";
 import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
 import { ledgerRows } from "./workflows.js";
-import { EXIT_OLD_FORMAT, SEVERITY_ORDER, activeCheckRows, activeRunRows, assignFindingIds, checkStaleEvidence, deriveFindingStatuses, fencedLines, findingGoal, findingKey, matchRoundFindings, mergeFindings, metaFields, normalizeLocation, normalizedTitle, orderReportPaths, parseFindings, reportSection, severityPairKey, snapshotFindings, } from "./review-findings.js";
+import { EXIT_OLD_FORMAT, REVIEW_SEVERITY_ORDER, SEVERITY_ORDER, activeCheckRows, activeRunRows, assignFindingIds, checkStaleEvidence, deriveFindingStatuses, fencedLines, findingGoal, findingKey, matchRoundFindings, mergeFindings, metaFields, normalizeLocation, normalizedTitle, orderReportPaths, parseFindings, reportSection, severityPairKey, snapshotFindings, } from "./review-findings.js";
 export { EXIT_OLD_FORMAT, fencedLines, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reportSection, snapshotFindings, };
 /**
  * The most tasks one merge writes: four full groups. More fresh findings than this write
@@ -646,8 +646,8 @@ export const challengeCommand = {
                     const validationFindings = derivedResult.findings
                         .map((f, idx) => ({ f, idx }))
                         .filter(({ f }) => f.status === "needs-validation" && !f.overBudget)
-                        .sort((a, b) => SEVERITY_ORDER.indexOf(a.f.severity) - SEVERITY_ORDER.indexOf(b.f.severity) ||
-                        a.idx - b.idx)
+                        .sort((a, b) => REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
+                        REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx)
                         .map(({ f }) => ({
                         id: f.id,
                         key: f.key,
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index 9ce5496a5..3c0f36605 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -6,12 +6,21 @@ import { ANY_SPAN, nextFence, parsePlanBlocks, TASK_HEAD, } from "./plan-blocks.
 /** Exit code: a report is not in task-block form or carries an invalid field value. */
 export const EXIT_OLD_FORMAT = 22;
 export const SEVERITY_ORDER = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
+export const REVIEW_SEVERITY_ORDER = [
+    "CRITICAL",
+    "HIGH",
+    "MEDIUM",
+    "LOW",
+    "OPTIONAL",
+];
 const GOAL_MARKS = ["in", "out", "unnamed-attacker"];
 export const CONFIDENCE_ORDER = ["proven", "likely", "possible"];
 /** A finding block's meta fields on a meta line or heading line. */
 const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal|Confidence|Evidence|Prior):\*\*/g;
 const INLINE_FIELD = /\*\*(Confidence|Evidence|Prior):\*\*/g;
+const TITLE_INLINE_FIELD = /\*\*(Location|Confidence|Evidence|Prior):\*\*/g;
 const OWN_LINE_FIELD = /^\s*(?:[-*+]\s+)?\*\*(Confidence|Evidence|Prior):\*\*\s*(.*)$/;
+const OWN_LINE_SECTION_FIELD = /^\s*(?:[-*+]\s+)?\*\*(Location|Confidence|Evidence|Prior):\*\*\s*(.*)$/;
 /** Collapse whitespace in a finding title so minor spacing differences still share a key. */
 export const normalizedTitle = (title) => title.trim().replace(/\s+/g, " ");
 /** The key a finding and an earlier merged task share: location, severity and normalized title. */
@@ -83,9 +92,9 @@ function extractInlineFields(line, pattern) {
     });
     return out;
 }
-/** Strip inline `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
+/** Strip inline `**Location:**` / `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
 export function stripTitleFields(rawTitle) {
-    const hits = [...rawTitle.matchAll(INLINE_FIELD)];
+    const hits = [...rawTitle.matchAll(TITLE_INLINE_FIELD)];
     if (hits.length === 0)
         return { title: rawTitle.trim(), fields: new Map() };
     const firstIdx = hits[0].index;
@@ -93,7 +102,7 @@ export function stripTitleFields(rawTitle) {
         .slice(0, firstIdx)
         .trim()
         .replace(/[\s·]+$/, "");
-    const fields = extractInlineFields(rawTitle.slice(firstIdx), INLINE_FIELD);
+    const fields = extractInlineFields(rawTitle.slice(firstIdx), TITLE_INLINE_FIELD);
     return { title, fields };
 }
 /** The Severity / Class / Fixable / Location / Round / Goal / Confidence / Evidence / Prior values of a task block. */
@@ -319,12 +328,158 @@ export function parseFindings(text, source, cwd, warn) {
     }
     return parsed;
 }
+const stripTicks = (v) => v
+    .trim()
+    .replace(/^`+|`+$/g, "")
+    .trim();
+/** Extract title from a section list item: bold lead plus next sentence, or first sentence without a bold lead. */
+function extractSectionTitle(raw) {
+    const trimmed = raw.trim();
+    const bold = /^\*\*([^*]+)\*\*\s*(.*)$/.exec(trimmed);
+    if (bold) {
+        const lead = bold[1].trim();
+        const rest = bold[2].trim();
+        if (!rest)
+            return normalizedTitle(lead);
+        const sentence = /^(.*?[.!?])(?:\s+|$)/.exec(rest);
+        const nextSentence = sentence ? sentence[1].trim() : rest;
+        return normalizedTitle(`${lead} ${nextSentence}`);
+    }
+    const sentence = /^(.*?[.!?])(?:\s+|$)/.exec(trimmed);
+    return normalizedTitle(sentence ? sentence[1] : trimmed);
+}
+/**
+ * Parse plan and design review findings from `## CRITICAL` and `## OPTIONAL` list items.
+ * Ignores `## OUT OF SCOPE`, allows `None` / empty sections as zero findings, refuses `###`
+ * headings or non-list top-level lines and out-of-set `**Confidence:**` values.
+ */
+export function parseSectionFindings(text, source, cwd, warn) {
+    const parsed = [];
+    for (const severity of ["CRITICAL", "OPTIONAL"]) {
+        const lines = sectionLines(text, `## ${severity}`);
+        const items = [];
+        for (const l of lines) {
+            if (!/^\s/.test(l.text)) {
+                if (NONE_LINE.test(l.text))
+                    continue;
+                if (!LIST_ITEM.test(l.text)) {
+                    throw new CommandError(EXIT_OLD_FORMAT, `${source}: line ${l.line}: expected a top-level list item under ## ${severity} (use list-item shape, not "${l.text.trim()}")`);
+                }
+                items.push({ line: l.line, firstLine: l.text, subLines: [] });
+            }
+            else {
+                const current = items.at(-1);
+                if (current) {
+                    current.subLines.push(l.text);
+                }
+                else if (!NONE_LINE.test(l.text.trim())) {
+                    throw new CommandError(EXIT_OLD_FORMAT, `${source}: line ${l.line}: expected a top-level list item under ## ${severity} (use list-item shape)`);
+                }
+            }
+        }
+        for (const item of items) {
+            const firstText = item.firstLine.replace(LIST_ITEM, "").trim();
+            const { title: strippedFirst, fields: firstLineFields } = stripTitleFields(firstText);
+            const subFields = new Map();
+            for (const sub of item.subLines) {
+                if (OWN_LINE_SECTION_FIELD.test(sub)) {
+                    const inline = extractInlineFields(sub, TITLE_INLINE_FIELD);
+                    for (const [k, v] of inline)
+                        subFields.set(k, v);
+                }
+            }
+            const rawLocation = subFields.get("Location") ?? firstLineFields.get("Location");
+            const rawConfidence = subFields.get("Confidence") ?? firstLineFields.get("Confidence");
+            const rawEvidence = subFields.get("Evidence") ?? firstLineFields.get("Evidence");
+            const rawPrior = subFields.get("Prior") ?? firstLineFields.get("Prior");
+            const locTrimmed = rawLocation?.trim() ?? "";
+            const location = locTrimmed !== "" ? (normalizeLocation(locTrimmed, cwd) ?? stripTicks(locTrimmed)) : "";
+            const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
+            const priorToken = rawPrior ? (stripTicks(rawPrior).split(/\s/)[0] ?? "") : "";
+            const prior = priorToken ? stripTicks(priorToken) : undefined;
+            let confidence = "likely";
+            let confidenceMarked = false;
+            const cleanedConfidence = rawConfidence !== undefined ? stripTicks(rawConfidence) : "";
+            if (cleanedConfidence !== "") {
+                const norm = cleanedConfidence.toLowerCase();
+                if (!isConfidence(norm)) {
+                    throw new CommandError(EXIT_OLD_FORMAT, `${source}: line ${item.line}: has **Confidence:** "${rawConfidence.trim()}" outside proven|likely|possible (use list-item shape)`);
+                }
+                confidenceMarked = true;
+                confidence = norm === "proven" && evidence === undefined ? "likely" : norm;
+            }
+            const title = extractSectionTitle(strippedFirst);
+            parsed.push({
+                severity,
+                location,
+                title: title || `${severity} finding at line ${item.line}`,
+                confidence,
+                confidenceMarked,
+                ...(evidence !== undefined ? { evidence } : {}),
+                ...(prior !== undefined ? { prior } : {}),
+            });
+        }
+    }
+    if (parsed.length > 0 && parsed.every((f) => !f.confidenceMarked)) {
+        warn?.(`[bkit-review] warning: ${source}: all ${parsed.length} finding(s) omit **Confidence:**; treating as likely`);
+    }
+    return parsed;
+}
+/** Merge section findings across reports, deduping by key and keeping stronger confidence. */
+export function mergeSectionFindings(reports) {
+    const byFinding = new Map();
+    for (const f of reports.flat()) {
+        const key = findingKey(f.location, f.severity, f.title);
+        const prior = byFinding.get(key);
+        if (prior === undefined) {
+            byFinding.set(key, f);
+            continue;
+        }
+        const fStronger = f.confidenceMarked !== prior.confidenceMarked
+            ? f.confidenceMarked
+            : confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
+        const confidence = fStronger ? f.confidence : prior.confidence;
+        const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
+        const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
+        const priorId = prior.prior ?? f.prior;
+        const { evidence: _e, prior: _p, ...rest } = prior;
+        byFinding.set(key, {
+            ...rest,
+            confidence,
+            confidenceMarked,
+            ...(evidence !== undefined ? { evidence } : {}),
+            ...(priorId !== undefined ? { prior: priorId } : {}),
+        });
+    }
+    const findings = [...byFinding.values()];
+    const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+    const byLocTitle = new Map();
+    for (const f of findings) {
+        const k = severityPairKey(f.location, f.title);
+        byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
+    }
+    const matchedBySeverity = [];
+    for (const group of byLocTitle.values()) {
+        if (group.length < 2)
+            continue;
+        for (let i = 0; i < group.length; i++) {
+            for (let j = i + 1; j < group.length; j++) {
+                if (group[i].severity !== group[j].severity) {
+                    matchedBySeverity.push([group[i], group[j]]);
+                }
+            }
+        }
+    }
+    return { findings, unmarkedConfidence, matchedBySeverity };
+}
 /**
  * Whether a finding is built (`in`) or deferred (`out`). `CRITICAL` and `HIGH` always
  * count as in goal; an unnamed-attacker finding below `HIGH` and an `out` finding are out;
  * an unmarked finding is in.
  */
 export function findingGoal(f) {
+    if (f.severity === "OPTIONAL")
+        return "out";
     if (f.severity === "CRITICAL" || f.severity === "HIGH")
         return "in";
     return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
@@ -391,7 +546,7 @@ export function assignFindingIds(findings, opts) {
     let unknownPrior = 0;
     const used = new Set();
     const out = findings.map((f, i) => {
-        const key = findingKey(f.location, f.severity, f.title);
+        const key = findingKey(f.location ?? "", f.severity, f.title);
         let nextSlot = i + 1;
         let id = `${opts.prefix}${opts.round}-${nextSlot}`;
         if (f.prior !== undefined) {
@@ -427,16 +582,17 @@ export function snapshotFindings(value, opts) {
         if (f === null || typeof f !== "object")
             return undefined;
         const e = f;
-        if (!SEVERITY_ORDER.includes(e.severity) ||
-            typeof e.location !== "string" ||
+        if (!REVIEW_SEVERITY_ORDER.includes(e.severity) ||
+            (e.location !== undefined && typeof e.location !== "string") ||
             typeof e.title !== "string" ||
             (e.goal !== undefined && e.goal !== "in" && e.goal !== "out"))
             return undefined;
         const severity = e.severity;
+        const location = typeof e.location === "string" ? e.location : "";
         const id = typeof e.id === "string" && e.id.trim() !== "" ? e.id : `${prefix}${round}-${i + 1}`;
         const key = typeof e.key === "string" && e.key.trim() !== ""
             ? e.key
-            : findingKey(e.location, severity, e.title);
+            : findingKey(location, severity, e.title);
         const hasConfidence = typeof e.confidence === "string" && isConfidence(e.confidence);
         const confidence = hasConfidence ? e.confidence : "likely";
         const confidenceMarked = typeof e.confidenceMarked === "boolean" ? e.confidenceMarked : hasConfidence;
@@ -444,13 +600,17 @@ export function snapshotFindings(value, opts) {
         const match = e.match === "cited" || e.match === "key" || e.match === "text" || e.match === "new"
             ? e.match
             : undefined;
+        const isLegacyChallenge = prefix === "C" &&
+            severity !== "OPTIONAL" &&
+            !(typeof e.id === "string" && /^[PD]\d+-/.test(e.id));
+        const goal = e.goal !== undefined ? e.goal : isLegacyChallenge ? findingGoal({ severity }) : undefined;
         out.push({
             id,
             key,
             severity,
-            location: e.location,
+            location,
             title: e.title,
-            goal: e.goal ?? findingGoal({ severity }),
+            ...(goal !== undefined ? { goal } : {}),
             confidence,
             confidenceMarked,
             ...(prior !== undefined ? { prior } : {}),
@@ -763,8 +923,8 @@ export function deriveFindingStatuses(opts) {
         const pendingIndices = derived
             .map((f, idx) => ({ f, idx }))
             .filter(({ f }) => f.status === "needs-validation")
-            .sort((a, b) => SEVERITY_ORDER.indexOf(a.f.severity) - SEVERITY_ORDER.indexOf(b.f.severity) ||
-            a.idx - b.idx);
+            .sort((a, b) => REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
+            REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx);
         for (const { idx } of pendingIndices.slice(remaining)) {
             derived[idx].overBudget = true;
             derived[idx].unsettled = true;
@@ -810,9 +970,10 @@ function floorVerdict(current, min) {
 /**
  * Derive the floored review verdict: a missing report, an unchecked `needs-validation`
  * finding, an unsettled `HIGH`/`CRITICAL` finding, or a spent budget with open findings
- * never yields `PASS` (`CRITICAL` floors to `FAIL`).
+ * never yields `PASS` (`CRITICAL` floors to `criticalFloor`, default `FAIL`).
  */
 export function reviewVerdict(opts) {
+    const critFloor = opts.criticalFloor ?? "FAIL";
     let verdict = opts.headerVerdict === "FAIL"
         ? "FAIL"
         : opts.headerVerdict === "CONCERNS"
@@ -824,13 +985,13 @@ export function reviewVerdict(opts) {
         if (f.status === "rejected" || f.status === "accepted")
             continue;
         if (f.status === "needs-validation") {
-            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
         }
         else if (f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH")) {
-            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
         }
         else if (opts.budgetSpent) {
-            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? "FAIL" : "CONCERNS");
+            verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
         }
     }
     return verdict;
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index b5a942a4f..eefd92ec3 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -11,7 +11,7 @@ import { resolveAcceptedFindings } from "./challenge.js";
 import { defaultRange } from "./feature-base.js";
 import { FID_PATTERNS } from "./fids.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
+import { REVIEW_SEVERITY_ORDER, activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
 import { positiveInt, str } from "./status.js";
 import { planCaps } from "./tests.js";
 import { scrubSecrets } from "./workflows.js";
@@ -73,30 +73,28 @@ function stepPrefix(step) {
         return "D";
     return "C";
 }
+const rowRoundOf = (r) => typeof r.round === "number" ? r.round : typeof r.attempt === "number" ? r.attempt : 1;
 function latestStepSnapshot(active, step, round) {
     const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
-    const matching = round !== undefined
-        ? stepRows.filter((r) => (typeof r.round === "number" ? r.round : 1) === round).at(-1)
-        : stepRows.at(-1);
+    const matching = round !== undefined ? stepRows.filter((r) => rowRoundOf(r) === round).at(-1) : stepRows.at(-1);
     if (!matching)
         return { findings: [], round: round ?? 1 };
-    const rowRound = typeof matching.round === "number" ? matching.round : 1;
+    const rowRound = rowRoundOf(matching);
     const raw = matching.challengeFindings ?? matching.reviewFindings;
     const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
     return { row: matching, findings, round: rowRound };
 }
 function foldedStepSnapshot(active, step, requestedRound) {
     const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
-    const normalizedRound = (r) => (typeof r.round === "number" ? r.round : 1);
     const latest = requestedRound !== undefined
-        ? (stepRows.filter((r) => normalizedRound(r) === requestedRound).at(-1) ?? stepRows.at(-1))
+        ? (stepRows.filter((r) => rowRoundOf(r) === requestedRound).at(-1) ?? stepRows.at(-1))
         : stepRows.at(-1);
     if (!latest)
         return { findings: [], round: requestedRound ?? 1 };
-    const targetRound = requestedRound ?? normalizedRound(latest);
+    const targetRound = requestedRound ?? rowRoundOf(latest);
     const latestByRound = new Map();
     for (const r of stepRows) {
-        const rowRound = normalizedRound(r);
+        const rowRound = rowRoundOf(r);
         if (rowRound > targetRound)
             continue;
         latestByRound.set(rowRound, r);
@@ -237,13 +235,26 @@ function renderOpenArtifact(opts) {
     else {
         for (const f of opts.openFindings) {
             const basis = f.statusBasis ? ` (${f.statusBasis})` : "";
-            lines.push(`- **${f.id}** [${f.severity}] \`${f.location}\` — ${f.title}`);
-            lines.push(`  - **Status:** ${f.status}${basis}`);
+            const unsettledTag = f.unsettled ? " [unsettled]" : "";
+            const loc = f.location ? ` \`${f.location}\`` : "";
+            lines.push(`- **${f.id}** [${f.severity}]${loc} — ${f.title}`);
+            lines.push(`  - **Status:** ${f.status}${basis}${unsettledTag}`);
             for (const c of f.checks) {
                 lines.push(`  - **Check (${c.result}/${c.basis}):** ${oneLine(c.why, MAX_CHECK_TEXT)}`);
             }
         }
     }
+    if (opts.rejectedFindings && opts.rejectedFindings.length > 0) {
+        lines.push("", "## Rejected Findings", "");
+        for (const f of opts.rejectedFindings) {
+            const loc = f.location ? ` \`${f.location}\`` : "";
+            const latestCheck = f.checks.at(-1);
+            lines.push(`- **${f.id}** [${f.severity}]${loc} — ${f.title}`);
+            if (latestCheck) {
+                lines.push(`  - **Rejected (${latestCheck.basis}):** ${oneLine(latestCheck.why, MAX_CHECK_TEXT)}`);
+            }
+        }
+    }
     if (diffBody && diffBody.trim()) {
         lines.push("", `## Round ${opts.round} Scope Diff`, "", diffBody.trimEnd());
     }
@@ -265,7 +276,7 @@ export const reviewCommand = {
     summary: "Inspect open review findings, build round-2 scope, and record engine-validated finding-check rows.",
     verbs: {
         open: {
-            summary: "Print open findings with derived status and basis, emit unsettledHigh with plan task numbers and check history, and optionally write a round-2 scope artifact.",
+            summary: "Print open, needs-validation, unsettled and rejected findings with derived status, and optionally write a review-open markdown artifact.",
             use: "workflow",
             flags: [
                 {
@@ -316,6 +327,8 @@ export const reviewCommand = {
                 step: "the review step",
                 round: "the round evaluated",
                 findings: "open findings with derived status, statusBasis, and check history",
+                needsValidation: "unchecked needs-validation findings within the check budget, ordered by severity then report order",
+                rejected: "rejected findings with their check basis and reason",
                 unsettledHigh: "still-unsettled HIGH/CRITICAL findings with plan task numbers and check history",
                 widened: "normalised repo-relative files widened into scope due to stale check evidence",
                 artifact: "written artifact path when --artifact was passed",
@@ -349,7 +362,9 @@ export const reviewCommand = {
                 const rows = readStatusRows(filePath);
                 const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "workflow");
                 const active = activeRunRows(rows, workflow);
-                const snap = foldedStepSnapshot(active, step, requestedRound);
+                const snap = step === "build-challenge"
+                    ? foldedStepSnapshot(active, step, requestedRound)
+                    : latestStepSnapshot(active, step, requestedRound);
                 const targetRound = requestedRound ?? snap.round;
                 let planTasks = [];
                 if (ctx.flags.plan !== undefined) {
@@ -397,9 +412,7 @@ export const reviewCommand = {
                     }
                 }
                 const targetStepRow = active
-                    .filter((r) => r.type === "step-done" &&
-                    r.step === step &&
-                    (typeof r.round === "number" ? r.round : 1) === targetRound)
+                    .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === targetRound)
                     .at(-1);
                 const targetSnapshot = targetStepRow !== undefined
                     ? snapshotFindings(targetStepRow.challengeFindings ?? targetStepRow.reviewFindings, {
@@ -436,6 +449,30 @@ export const reviewCommand = {
                     warn: logWarn,
                 });
                 const openFindings = derived.findings.filter((f) => f.status !== "rejected" && f.status !== "accepted");
+                const needsValidation = derived.findings
+                    .map((f, idx) => ({ f, idx }))
+                    .filter(({ f }) => f.status === "needs-validation" && !f.overBudget)
+                    .sort((a, b) => REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
+                    REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx)
+                    .map(({ f }) => ({
+                    id: f.id,
+                    key: f.key,
+                    severity: f.severity,
+                    location: f.location,
+                    title: f.title,
+                }));
+                const rejectedFindings = derived.findings.filter((f) => f.status === "rejected");
+                const rejected = rejectedFindings.map((f) => {
+                    const latestCheck = f.checks.at(-1);
+                    return {
+                        id: f.id,
+                        key: f.key,
+                        severity: f.severity,
+                        location: f.location,
+                        title: f.title,
+                        ...(latestCheck ? { basis: latestCheck.basis, why: latestCheck.why } : {}),
+                    };
+                });
                 const unsettledHigh = derived.findings
                     .filter((f) => f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH"))
                     .map((f) => ({
@@ -454,11 +491,9 @@ export const reviewCommand = {
                 if (ctx.flags.artifact !== undefined) {
                     const artifactArg = String(ctx.flags.artifact);
                     const artifactAbs = path.resolve(ctx.cwd, artifactArg);
-                    if (targetRound >= 2) {
+                    if (step === "build-challenge" && targetRound >= 2) {
                         const r1Row = active
-                            .filter((r) => r.type === "step-done" &&
-                            r.step === step &&
-                            (typeof r.round === "number" ? r.round : 1) === 1)
+                            .filter((r) => r.type === "step-done" && r.step === step && rowRoundOf(r) === 1)
                             .at(-1) ?? snap.row;
                         const baseSha = typeof r1Row?.parentSha === "string"
                             ? r1Row.parentSha
@@ -529,6 +564,7 @@ export const reviewCommand = {
                             step,
                             round: targetRound,
                             openFindings,
+                            rejectedFindings,
                             widened: stale.staleFiles,
                             diffText,
                             widenedDiffs,
@@ -545,6 +581,7 @@ export const reviewCommand = {
                             step,
                             round: targetRound,
                             openFindings,
+                            rejectedFindings,
                             widened: stale.staleFiles,
                             diffText,
                             widenedDiffs,
@@ -559,6 +596,8 @@ export const reviewCommand = {
                     step,
                     round: targetRound,
                     findings: openFindings,
+                    needsValidation,
+                    rejected,
                     unsettledHigh,
                     widened: stale.staleFiles,
                     ...(ctx.flags.artifact !== undefined ? { artifact: String(ctx.flags.artifact) } : {}),
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 081a2c4a5..7af0a0235 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -7,6 +7,7 @@ import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledge
 import { resolveGitSha } from "../../ledgers/telemetry.js";
 import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig } from "../../shared/settings.js";
+import { activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, DIRECTED_ROW_TYPES, directedRowProblems, ENGINE_ROW_TYPES, fold, lastRun, parseStatusLines, repeatTests, runNumber, runOrStepField, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
@@ -201,7 +202,7 @@ function debugTestRound(runs, workflow) {
         normalAttempt: rows.length === 0 ? null : rows.length,
     };
 }
-function route(runs, rows, workflow, step, group, file) {
+function route(runs, rows, workflow, step, group, file, cwd) {
     const out = {
         verdict: null,
         failures: null,
@@ -247,6 +248,53 @@ function route(runs, rows, workflow, step, group, file) {
         }
         else {
             out.verdict = last.verdict;
+            if (step === "plan-review" || step === "design-review") {
+                const active = activeRunRows(rows, workflow);
+                const activeStepRow = active
+                    .filter((r) => r.type === "step-done" &&
+                    r.step === step &&
+                    (group === undefined || (r.group ?? r.subPlan) === group))
+                    .at(-1);
+                if (activeStepRow !== undefined && activeStepRow.reviewFindings !== undefined) {
+                    const round = typeof activeStepRow.round === "number"
+                        ? activeStepRow.round
+                        : typeof activeStepRow.attempt === "number"
+                            ? activeStepRow.attempt
+                            : 1;
+                    const prefix = step === "plan-review" ? "P" : "D";
+                    const snap = snapshotFindings(activeStepRow.reviewFindings, { prefix, round });
+                    if (snap === undefined) {
+                        out.verdict = reviewVerdict({
+                            headerVerdict: String(last.verdict),
+                            derived: [],
+                            missingReport: activeStepRow.reviewFindings === null,
+                            criticalFloor: "CONCERNS",
+                        });
+                    }
+                    else {
+                        const effectiveCwd = cwd ?? process.cwd();
+                        const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
+                        const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
+                        const rejectedChecks = checks.filter((c) => c.result === "rejected");
+                        const stale = checkStaleEvidence(rejectedChecks, effectiveCwd);
+                        const derived = deriveFindingStatuses({
+                            findings: snap,
+                            rows,
+                            workflow,
+                            step,
+                            round,
+                            maxChecksPerRound,
+                            staleIds: stale.staleIds,
+                            cwd: effectiveCwd,
+                        });
+                        out.verdict = reviewVerdict({
+                            headerVerdict: String(last.verdict),
+                            derived: derived.findings,
+                            criticalFloor: "CONCERNS",
+                        });
+                    }
+                }
+            }
             // An absent count on FAIL is unknown, never 0: a FAIL always has failures.
             const failures = last.failures ?? (last.verdict === "FAIL" ? null : 0);
             if (failures === null)
@@ -595,7 +643,7 @@ export const statusCommand = {
                 }
                 const statusRows = promptFile !== undefined && !fs.existsSync(file) ? [] : readStatusRows(file);
                 const runs = fold(statusRows);
-                const { out, problems } = route(runs, statusRows, String(ctx.flags.workflow), step, positiveInt(ctx.flags.group, "group"), file);
+                const { out, problems } = route(runs, statusRows, String(ctx.flags.workflow), step, positiveInt(ctx.flags.group, "group"), file, ctx.cwd);
                 if (promptFile !== undefined) {
                     const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                     const config = readBkitConfig(root);
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index ba1c5397b..f40f9b33e 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -25,7 +25,7 @@ import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { hostChat, planFiles, runStatusRows } from "./run-facts.js";
 import { finalizeCompactionAdvice, prepareCompactionAdvice, } from "./compaction-advice.js";
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
-import { activeRunRows, assignFindingIds, countedItems, findingGoal, mergeFindings, orderReportPaths, parseFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
+import { activeRunRows, assignFindingIds, countedItems, findingGoal, matchRoundFindings, mergeFindings, mergeSectionFindings, orderReportPaths, parseFindings, parseSectionFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
 import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledgers.js";
@@ -406,6 +406,13 @@ const REVIEW_AGENTS = new Set([
     "bkit-build-challenge-1",
     "bkit-build-challenge-2",
 ]);
+const SECTION_REVIEW_AGENTS = new Set([
+    "bkit-plan-review-1",
+    "bkit-plan-review-2",
+    "bkit-plan-scope-check",
+    "bkit-design-review-1",
+    "bkit-design-review-2",
+]);
 /** A repair may create a missing report, but never follow a redirected path. */
 function repairableReport(cwd, artifact) {
     if (isUrl(artifact))
@@ -1170,6 +1177,14 @@ function bodyProblem(ctx, agent, artifact, declared, header, verdict) {
         if (counted !== value)
             return `${at}: ${d.name} is ${value} but ${d.count.heading} counted ${counted}${d.count.rule === "items" ? ' (the rule: top-level "-", "*", "+" or numbered items outside code fences and comments, not "None")' : ""}`;
     }
+    if (SECTION_REVIEW_AGENTS.has(agent)) {
+        try {
+            parseSectionFindings(text, artifact, ctx.cwd);
+        }
+        catch (error) {
+            return `${at}: ${error instanceof Error ? error.message : String(error)}`;
+        }
+    }
     return undefined;
 }
 function requirePlanFile(opts) {
@@ -1295,7 +1310,15 @@ async function finish(ctx) {
                 ? unfinishedBody(fs.readFileSync(path.resolve(ctx.cwd, artifacts[i]), "utf-8"), header.sections, !REVIEW_AGENTS.has(agent))
                 : undefined;
             if (reason !== undefined) {
-                const problem = `${artifacts[i]}: ${reason}`;
+                let problem = `${artifacts[i]}: ${reason}`;
+                if (SECTION_REVIEW_AGENTS.has(agent)) {
+                    try {
+                        parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, artifacts[i]), "utf-8"), artifacts[i], ctx.cwd);
+                    }
+                    catch (error) {
+                        problem += `; ${agent} ${artifacts[i]}: ${error instanceof Error ? error.message : String(error)}`;
+                    }
+                }
                 ctx.log(problem);
                 ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem });
                 return EXIT_INVALID;
@@ -1333,6 +1356,7 @@ async function finish(ctx) {
         });
         return agents.length ? EXIT_INVALID : EXIT.USAGE;
     }
+    let unmarkedConfidence;
     if (workflow === "build" && step === "build-challenge") {
         try {
             const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
@@ -1406,6 +1430,89 @@ async function finish(ctx) {
             ctx.log(`challenge findings unavailable: ${String(error)}; the original verdict remains unresolved until the report is corrected`);
         }
     }
+    if ((workflow === "plan" && step === "plan-review") ||
+        (workflow === "design" && step === "design-review")) {
+        const prefix = workflow === "plan" ? "P" : "D";
+        const roundNum = typeof extras.round === "number" && Number.isInteger(extras.round) && extras.round > 0
+            ? extras.round
+            : attempt !== undefined && attempt > 0
+                ? attempt
+                : 1;
+        extras.round = roundNum;
+        try {
+            const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
+            const merged = mergeSectionFindings(reportPaths.map((a) => parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd)));
+            const priorIds = new Set();
+            const priorSnapshots = [];
+            if (fs.existsSync(file)) {
+                for (const r of activeRunRows(readStatusRows(file), workflow)) {
+                    if (r.type !== "step-done" || r.step !== step)
+                        continue;
+                    const rowRound = typeof r.round === "number" ? r.round : typeof r.attempt === "number" ? r.attempt : 1;
+                    if (rowRound >= roundNum)
+                        continue;
+                    const snap = snapshotFindings(r.reviewFindings, { prefix, round: rowRound });
+                    if (snap) {
+                        for (const item of snap) {
+                            priorIds.add(item.id);
+                            priorSnapshots.push(item);
+                        }
+                    }
+                }
+            }
+            const { findings: withIds } = assignFindingIds(merged.findings, {
+                prefix,
+                round: roundNum,
+                priorIds,
+            });
+            const baseSnapshots = withIds.map((f) => ({
+                id: f.id,
+                key: f.key,
+                severity: f.severity,
+                location: f.location,
+                title: f.title,
+                confidence: f.confidence,
+                confidenceMarked: f.confidenceMarked,
+                ...(f.prior !== undefined ? { prior: f.prior } : {}),
+            }));
+            extras.reviewFindings =
+                roundNum > 1 && priorSnapshots.length > 0
+                    ? matchRoundFindings(baseSnapshots, priorSnapshots).findings
+                    : baseSnapshots;
+            unmarkedConfidence = merged.unmarkedConfidence;
+            if (withIds.length > 0 && merged.unmarkedConfidence === withIds.length) {
+                ctx.log(`[bkit-review] warning: all ${withIds.length} finding(s) in ${step} omit Confidence (unmarkedConfidence=${merged.unmarkedConfidence}); defaulting to likely`);
+                if (journalEnabled()) {
+                    try {
+                        const top = repoRoot(ctx.cwd);
+                        const row = frictionRow({
+                            workflow,
+                            step,
+                            noun: "steps",
+                            verb: "finish",
+                            code: null,
+                            bookRoot: top,
+                            parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
+                        });
+                        row["key"] = `steps-finish-unmarked-confidence/${step}`;
+                        row["category"] = "agent-rework";
+                        row["severity"] = "LOW";
+                        row["summary"] = `all ${step} findings omitted Confidence`;
+                        row["description"] =
+                            `\`bkit steps finish\` saw ${withIds.length} finding(s) in ${step} with no **Confidence:** field; all defaulted to likely.`;
+                        appendFrictionRow(top, row);
+                    }
+                    catch (frictionError) {
+                        ctx.log(`unmarked-confidence friction row skipped: ${String(frictionError)}`);
+                    }
+                }
+            }
+        }
+        catch (error) {
+            extras.reviewFindings = null;
+            ctx.log(`[bkit-review] warning: ${step} findings unavailable: ${String(error)}; the original verdict remains unresolved until the report is corrected`);
+        }
+    }
     if (workflow === "debug" && step === "debug-failure-reproduce" && fields.Reproduced !== undefined)
         extras.reproduced = fields.Reproduced;
     if (workflow === "build" && step === "build-plan-verify" && fields.Loosened !== undefined)
@@ -1978,6 +2085,7 @@ async function finish(ctx) {
         // Written after the step's commit, so the commit never carries it.
         commentFile: commentFileOf(ctx.cwd, comment, ctx),
         ...(tracker === undefined ? {} : { tracker }),
+        ...(unmarkedConfidence === undefined ? {} : { unmarkedConfidence }),
     });
     if (written.code !== EXIT.OK)
         return written.code;
@@ -2270,6 +2378,7 @@ export const stepsCommand = {
                 commit: "the new commit's sha, or null with --commit=none",
                 generate: "a build code step's `bkit:generate`: ran, undeclared, failed (the step still lands; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
                 pass: "every gate check passed",
+                unmarkedConfidence: "count of plan-review or design-review findings that omitted Confidence",
                 progressLine: "the exact chat progress line after a successful numbered completion",
                 ticked: "[task numbers] ticked in --plan before the verify commit (build-plan-verify / build-plan-verify-holistic with --plan only)",
                 checks: "[{check, ok, detail}] per gate check",
diff --git a/dist/commands/workflow/summary-findings.js b/dist/commands/workflow/summary-findings.js
index 9a8a6c2af..1bdedd9f3 100644
--- a/dist/commands/workflow/summary-findings.js
+++ b/dist/commands/workflow/summary-findings.js
@@ -1,5 +1,6 @@
 import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
-import { activeRunRows, assignFindingIds, deriveFindingStatuses, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reviewVerdict, snapshotFindings, } from "./review-findings.js";
+import { readBkitConfig } from "../../shared/settings.js";
+import { activeRunRows, assignFindingIds, checkoutRoot, deriveFindingStatuses, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 const artifacts = (row) => Array.isArray(row.artifacts)
     ? row.artifacts.filter((p) => typeof p === "string")
     : [];
@@ -76,6 +77,53 @@ export function challengeRowVerdict(input, row, tasks) {
     });
     return reviewVerdict({ headerVerdict: header, derived: derived.findings });
 }
+/** Derive the floored `reviewVerdict` and finding counts for a `plan-review` or `design-review` row. */
+export function reviewRowAssessment(input, row, workflow, step) {
+    const header = typeof row.verdict === "string" ? row.verdict : "PASS";
+    const round = typeof row.round === "number" ? row.round : typeof row.attempt === "number" ? row.attempt : 1;
+    const prefix = step.startsWith("plan-") ? "P" : step.startsWith("design-") ? "D" : "C";
+    const snap = snapshotFindings(row.reviewFindings, { prefix, round });
+    if (snap === undefined) {
+        const missingReport = row.reviewFindings === null;
+        return {
+            effectiveVerdict: reviewVerdict({
+                headerVerdict: header,
+                derived: [],
+                ...(missingReport ? { missingReport: true } : {}),
+                criticalFloor: "CONCERNS",
+            }),
+            missingReport,
+            uncheckedNeedsValidation: 0,
+            unsettledCritical: 0,
+        };
+    }
+    const cwd = input.root ?? process.cwd();
+    const maxChecksPerRound = readBkitConfig(checkoutRoot(cwd)).tasks.maxPerGroup;
+    const derived = deriveFindingStatuses({
+        findings: snap,
+        rows: input.rows,
+        workflow,
+        step,
+        round,
+        maxChecksPerRound,
+        cwd,
+    });
+    const uncheckedNeedsValidation = derived.findings.filter((f) => f.status === "needs-validation" && !f.overBudget).length;
+    const unsettledCritical = derived.findings.filter((f) => f.severity === "CRITICAL" &&
+        f.status !== "rejected" &&
+        f.status !== "accepted" &&
+        (f.overBudget || (f.unsettled && f.status !== "needs-validation"))).length;
+    return {
+        effectiveVerdict: reviewVerdict({
+            headerVerdict: header,
+            derived: derived.findings,
+            criticalFloor: "CONCERNS",
+        }),
+        missingReport: false,
+        uncheckedNeedsValidation,
+        unsettledCritical,
+    };
+}
 /** Unreadable or incomplete evidence leaves the recorded assessment unresolved. */
 export function challengeResolution(input, row, index, tasks) {
     const paths = artifacts(row);
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 3159aadbd..74081c3d8 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -9,7 +9,7 @@ import { parsePlanBlocks } from "./plan-blocks.js";
 import { SETTLE_POINTS } from "../../shared/settings.js";
 import { managerUnstickEpisodes } from "../../ledgers/status.js";
 import { oneLine } from "../../shared/text.js";
-import { challengeResolution, challengeRowVerdict, taskVerified, } from "./summary-findings.js";
+import { challengeResolution, challengeRowVerdict, reviewRowAssessment, taskVerified, } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
 /** What a taken-over test's red state proves, in the summary's words. */
 const handedWords = (state) => {
@@ -532,7 +532,22 @@ export function buildSummary(input) {
                 continue;
             }
         }
-        if (row.verdict !== "FAIL" && row.verdict !== "CONCERNS")
+        const isSectionReview = ((workflow === "plan" && g.step === "plan-review") ||
+            (workflow === "design" && g.step === "design-review")) &&
+            row.reviewFindings !== undefined;
+        const sectionAssessment = isSectionReview
+            ? reviewRowAssessment(input, row, workflow, g.step)
+            : undefined;
+        const effectiveVerdict = sectionAssessment?.effectiveVerdict ?? str(row.verdict);
+        if (sectionAssessment !== undefined &&
+            (sectionAssessment.missingReport || sectionAssessment.uncheckedNeedsValidation > 0)) {
+            if (effectiveVerdict === "FAIL")
+                fails.push(`${g.label} FAIL`);
+            else
+                concerns.push(`${g.label} CONCERNS`);
+            continue;
+        }
+        if (effectiveVerdict !== "FAIL" && effectiveVerdict !== "CONCERNS")
             continue;
         if (g.step === "debug-failure-reproduce" && notReproduced)
             continue;
@@ -547,10 +562,10 @@ export function buildSummary(input) {
         const spike = workflow === "design" && g.step === "design-spike";
         const answers = spike
             ? ["design-apply-review"]
-            : review || row.verdict === "FAIL"
+            : review || effectiveVerdict === "FAIL"
                 ? (RESOLVED_BY[`${workflow}/${g.step}`] ?? [])
                 : [];
-        const runAnswers = row.verdict === "FAIL" ? (RESOLVED_BY_RUN[`${workflow}/${g.step}`] ?? []) : [];
+        const runAnswers = effectiveVerdict === "FAIL" ? (RESOLVED_BY_RUN[`${workflow}/${g.step}`] ?? []) : [];
         const sub = taskGroupOf(row);
         const needsScope = SAME_SCOPE.has(`${workflow}/${g.step}`);
         const fixScope = needsScope
@@ -582,13 +597,19 @@ export function buildSummary(input) {
                 continue;
             }
         }
-        if (answer !== undefined && !spike && answer.row.verdict === "CONCERNS")
-            reassessed.push(`${g.label} ${String(row.verdict)}, remaining findings assessed by ${String(answer.row.step)}`);
+        if (answer !== undefined &&
+            sectionAssessment !== undefined &&
+            sectionAssessment.unsettledCritical > 0) {
+            concerns.push(`${g.step}: ${sectionAssessment.unsettledCritical} unsettled CRITICAL finding(s) remain for owner review`);
+            reassessed.push(`${g.label} ${effectiveVerdict}, unsettled CRITICAL finding(s) addressed by ${String(answer.row.step)} for owner review`);
+        }
+        else if (answer !== undefined && !spike && answer.row.verdict === "CONCERNS")
+            reassessed.push(`${g.label} ${effectiveVerdict}, remaining findings assessed by ${String(answer.row.step)}`);
         else if (answer !== undefined && !spike && DIAGNOSE.has(`${workflow}/${g.step}`))
             concerns.push(`${g.label} FAIL, tests passed since (${String(answer.row.step)})`);
         else if (answer !== undefined && !spike)
             resolved.set(g.key, String(answer.row.step));
-        else if (row.verdict === "FAIL") {
+        else if (effectiveVerdict === "FAIL") {
             const rule = RESOLVED_BY_RERUN[`${workflow}/${g.step}`];
             const pause = rule === undefined ? undefined : gateRerunPause(input.rows, groups, index, sub, rule, read);
             if (rule !== undefined && pause !== undefined)
@@ -763,7 +784,11 @@ export function buildSummary(input) {
             .join(", ");
         const displayVerdict = workflow === "build" && g.step === "build-challenge"
             ? challengeRowVerdict(input, row, tasks)
-            : (str(row.verdict) ?? "-");
+            : ((workflow === "plan" && g.step === "plan-review") ||
+                (workflow === "design" && g.step === "design-review")) &&
+                row.reviewFindings !== undefined
+                ? reviewRowAssessment(input, row, workflow, g.step).effectiveVerdict
+                : (str(row.verdict) ?? "-");
         out.push(`| ${g.label} | ${displayVerdict} | ${typeof row.failures === "number" ? row.failures : "-"} | ${g.rows.length} | ${artifact || "-"} |`);
     }
     out.push("", "## Resolved Findings", "");
@@ -780,7 +805,11 @@ export function buildSummary(input) {
         .sort((a, b) => a.index - b.index)) {
         const displayVerdict = workflow === "build" && g.step === "build-challenge"
             ? challengeRowVerdict(input, row, tasks)
-            : (str(row.verdict) ?? "-");
+            : ((workflow === "plan" && g.step === "plan-review") ||
+                (workflow === "design" && g.step === "design-review")) &&
+                row.reviewFindings !== undefined
+                ? reviewRowAssessment(input, row, workflow, g.step).effectiveVerdict
+                : (str(row.verdict) ?? "-");
         out.push(`| ${g.label} | ${displayVerdict} | ${String(row.attempt ?? "-")} | ${artifactsOf(row)
             .map((a) => `\`${a}\``)
             .join(", ") || "-"} |`);
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index e52b57105..7260a0d00 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -307,10 +307,10 @@ export function ciRoundMatches(row, selection, generation) {
         row.headSha === selection.headSha);
 }
 // Identity for de-dup under union merge. `step-done` is unique per
-// (workflow, step, parentSha, at); workflow-level events per (type, workflow, at).
+// (workflow, step, parentSha, at, attempt); workflow-level events per (type, workflow, at).
 function identity(e) {
     if (e.type === "step-done")
-        return `S\u0000${e.workflow}\u0000${e.step}\u0000${e.parentSha}\u0000${e.at}${e.ciGeneration === undefined ? "" : `\u0000${e.status}\u0000${e.ciGeneration}`}`;
+        return `S\u0000${e.workflow}\u0000${e.step}\u0000${e.parentSha}\u0000${e.at}${e.attempt === undefined ? "" : `\u0000A${e.attempt}`}${e.ciGeneration === undefined ? "" : `\u0000${e.status}\u0000${e.ciGeneration}`}`;
     if (e.type === "workflow-meta" && e.ciSelection !== undefined)
         return `M\u0000${e.workflow}\u0000${e.at}\u0000${e.ciGeneration}\u0000${JSON.stringify(e.ciSelection)}`;
     return `W\u0000${e.type}\u0000${e.workflow}\u0000${e.at}`;
