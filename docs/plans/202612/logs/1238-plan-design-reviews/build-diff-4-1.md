diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index 94bbbce59..5e4bb3f2b 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -1906,4 +1906,70 @@ describe("review-findings plan and design section items", () => {
     const merged = mergeSectionFindings([parsed]);
     expect(merged.findings).toHaveLength(3);
   });
+
+  it("parseSectionFindings normalises trailing punctuation on Prior and avoids unbalanced backticks in prose Location", () => {
+    const cwd = makeTempDir("bkit-rf-prior-loc-");
+    const report = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **Task 1:** Carry over prior finding with backticked id and trailing period.",
+      "  - **Location:** `docs/plans/foo.md` § Runbook",
+      "  - **Confidence:** likely",
+      "  - **Prior:** `P1-1`.",
+      "- **Task 2:** Carry over plain prior id with trailing punctuation and wrapped prose location.",
+      "  - **Location:** `docs/plans/bar.md § Design`",
+      "  - **Confidence:** possible",
+      "  - **Prior:** P1-2.",
+      "",
+    ].join("\n");
+
+    const parsed = parseSectionFindings(report, "plan-review-2.md", cwd);
+    expect(parsed).toHaveLength(2);
+    expect(parsed[0]?.prior).toBe("P1-1");
+    expect(parsed[1]?.prior).toBe("P1-2");
+    expect(parsed[0]?.location).toBe("`docs/plans/foo.md` § Runbook");
+    expect(parsed[0]?.location.split("`").length % 2).toBe(1);
+    expect(parsed[1]?.location).toBe("docs/plans/bar.md § Design");
+  });
+
+  it("parseSectionFindings normalizes absolute checkout paths and redacts home paths when line number is omitted", () => {
+    const cwd = makeTempDir("bkit-rf-abs-no-line-");
+    const checkoutPath = path.join(cwd, "docs/plans/spec.md");
+    const homeDir = os.homedir();
+    const homePath = path.join(homeDir, "private-notes/spec.md");
+    const report = [
+      "Verdict: CONCERNS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Plan Review",
+      "",
+      "## CRITICAL",
+      "",
+      "- **Task 1:** Checkout absolute path without line number.",
+      `  - **Location:** \`${checkoutPath}\``,
+      "  - **Confidence:** likely",
+      "- **Task 2:** Home directory path without line number.",
+      `  - **Location:** \`${homePath}\``,
+      "  - **Confidence:** likely",
+      "- **Task 3:** Out-of-checkout relative escape path without line number.",
+      "  - **Location:** `../../outside/secret.md`",
+      "  - **Confidence:** likely",
+      "",
+    ].join("\n");
+
+    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
+    expect(parsed).toHaveLength(3);
+    expect(parsed[0]?.location).toBe("docs/plans/spec.md");
+    expect(parsed[0]?.location).not.toContain(cwd);
+    expect(parsed[1]?.location).not.toContain(homeDir);
+    expect(parsed[1]?.location.startsWith("..")).toBe(false);
+    expect(parsed[2]?.location).not.toContain("../");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index 342b22572..c9a2f1919 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -1,5 +1,6 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 
 import type { StatusRow } from "../../ledgers/status.js";
@@ -485,6 +486,99 @@ const stripTicks = (v: string): string =>
     .replace(/^`+|`+$/g, "")
     .trim();
 
+const stripOuterTicks = (v: string): string => {
+  const t = v.trim();
+  const m = /^(`+)([\s\S]*?)\1$/.exec(t);
+  if (!m) return t;
+  const ticks = m[1]!;
+  const inner = m[2]!;
+  return inner.includes(ticks) ? t : inner.trim();
+};
+
+const stripPriorPunct = (v: string): string => v.replace(/[.,;)]+$/g, "");
+
+function normalizeSinglePath(
+  rawPath: string,
+  cwd: string,
+  sortedRoots: string[],
+  sortedHomes: string[],
+): string {
+  const posixRaw = rawPath.replace(/\\/g, "/");
+  if (path.isAbsolute(posixRaw)) {
+    const normAbs = path.posix.normalize(posixRaw);
+    const realAbs = realPathOrNearest(normAbs).replace(/\\/g, "/");
+    for (const r of sortedRoots) {
+      if (normAbs === r || realAbs === r) return ".";
+      if (normAbs.startsWith(`${r}/`)) return normAbs.slice(r.length + 1);
+      if (realAbs.startsWith(`${r}/`)) return realAbs.slice(r.length + 1);
+    }
+    for (const h of sortedHomes) {
+      if (normAbs === h || realAbs === h) return "~";
+      if (normAbs.startsWith(`${h}/`)) return `~/${normAbs.slice(h.length + 1)}`;
+      if (realAbs.startsWith(`${h}/`)) return `~/${realAbs.slice(h.length + 1)}`;
+    }
+    return normAbs;
+  }
+  const relCandidate = path.resolve(cwd, posixRaw);
+  const realTarget = realPathOrNearest(relCandidate).replace(/\\/g, "/");
+  for (const r of sortedRoots) {
+    if (realTarget === r) return ".";
+    if (realTarget.startsWith(`${r}/`)) return realTarget.slice(r.length + 1);
+  }
+  const normRel = path.posix.normalize(posixRaw).replace(/^\.\//, "");
+  return normRel.replace(/^(?:\.\.\/)+/, "").replace(/^\.\.$/, "");
+}
+
+function normalizeSectionLocation(raw: string, cwd: string): string {
+  const unwrapped = stripOuterTicks(raw);
+  if (unwrapped === "") return "";
+
+  const roots = new Set<string>();
+  for (const base of [checkoutRoot(cwd), cwd]) {
+    if (!base) continue;
+    roots.add(base.replace(/\\/g, "/"));
+    roots.add(realPathOrNearest(base).replace(/\\/g, "/"));
+  }
+  const sortedRoots = [...roots].filter((r) => r.length > 1).sort((a, b) => b.length - a.length);
+
+  const homes = new Set<string>();
+  const home = os.homedir();
+  if (home && home.length > 1) {
+    homes.add(home.replace(/\\/g, "/"));
+    homes.add(realPathOrNearest(home).replace(/\\/g, "/"));
+  }
+  const sortedHomes = [...homes].filter((h) => h.length > 1).sort((a, b) => b.length - a.length);
+
+  const lineMatch = /`?([^`\s]+?):(\d+)`?/.exec(unwrapped);
+  if (lineMatch && !URI_SCHEME.test(lineMatch[1]!)) {
+    const filePart = normalizeSinglePath(lineMatch[1]!, cwd, sortedRoots, sortedHomes);
+    return `${filePart}:${Number(lineMatch[2])}`;
+  }
+
+  if (!/\s/.test(unwrapped) && !URI_SCHEME.test(unwrapped)) {
+    const cleaned = unwrapped.replace(/^`+|`+$/g, "");
+    if (
+      path.isAbsolute(cleaned) ||
+      cleaned.startsWith("./") ||
+      cleaned.startsWith("../") ||
+      cleaned.includes("/../") ||
+      cleaned === ".." ||
+      cleaned.includes("\\")
+    ) {
+      return normalizeSinglePath(cleaned, cwd, sortedRoots, sortedHomes);
+    }
+  }
+
+  let out = unwrapped;
+  for (const r of sortedRoots) {
+    out = out.split(`${r}/`).join("").split(r).join(".");
+  }
+  for (const h of sortedHomes) {
+    out = out.split(`${h}/`).join("~/").split(h).join("~");
+  }
+  return out.replace(/(?:\.\.[/\\])+/g, "");
+}
+
 /** Extract title from a section list item: bold lead plus next sentence, or first sentence without a bold lead. */
 function extractSectionTitle(raw: string): string {
   const trimmed = raw.trim();
@@ -556,11 +650,11 @@ export function parseSectionFindings(
       const rawPrior = subFields.get("Prior") ?? firstLineFields.get("Prior");
 
       const locTrimmed = rawLocation?.trim() ?? "";
-      const location =
-        locTrimmed !== "" ? (normalizeLocation(locTrimmed, cwd) ?? stripTicks(locTrimmed)) : "";
+      const location = locTrimmed !== "" ? normalizeSectionLocation(locTrimmed, cwd) : "";
       const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
-      const priorToken = rawPrior ? (stripTicks(rawPrior).split(/\s/)[0] ?? "") : "";
-      const prior = priorToken ? stripTicks(priorToken) : undefined;
+      const priorFirst = rawPrior?.trim().split(/\s/)[0] ?? "";
+      const priorCleaned = stripPriorPunct(stripTicks(stripPriorPunct(priorFirst)));
+      const prior = priorCleaned || undefined;
 
       let confidence: Confidence = "likely";
       let confidenceMarked = false;
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 7dd89570b..f4168bace 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -43,7 +43,7 @@ import {
 } from "./review-findings.js";
 import { positiveInt, str } from "./status.js";
 import { planCaps } from "./tests.js";
-import { scrubSecrets } from "./workflows.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 
 /** Exit code: status.jsonl does not exist. */
 export const EXIT_NO_STATUS = 21;
diff --git a/.bkit/core/engine/commands/workflow/scrub-secrets.ts b/.bkit/core/engine/commands/workflow/scrub-secrets.ts
new file mode 100644
index 000000000..ebd6003f2
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/scrub-secrets.ts
@@ -0,0 +1,59 @@
+import * as fs from "node:fs";
+import * as os from "node:os";
+
+import { repoRoot } from "../lib.js";
+
+const CREDENTIAL_NAME =
+  /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
+const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
+
+/** Token-shaped values scrubbed whatever the environment holds. */
+const TOKEN_SHAPES: Array<[RegExp, string]> = [
+  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, "<redacted>"],
+  // A key cut by the stderr tail: a BEGIN that never ends, or base64 lines up to an END.
+  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*$/g, "<redacted>"],
+  [/(?:^[ \t]*[A-Za-z0-9+/=]+[ \t]*\r?\n)*-----END [A-Z ]*PRIVATE KEY-----/gm, "<redacted>"],
+  [/(Authorization["']?\s*:\s*["']?(?:Bearer|Basic)\s+)[^\s"']+/gi, "$1<redacted>"],
+  [/\b((?:[a-z0-9]+_)*token=)(?!<)[^\s&"']+/gi, "$1<redacted>"],
+  [/("(?:[a-z0-9]+_)*token"\s*:\s*")(?!<)[^"]+/gi, "$1<redacted>"],
+  [
+    /\b(?:gh[pousr]_|github_pat_|glpat-|xox[abpr]-|sk-|[sr]k_live_)[A-Za-z0-9_-]{8,}/g,
+    "<redacted>",
+  ],
+  // Key shapes: an AWS key ID with whatever letters and digits follow it, after any non-alphanumeric
+  // (`KEY_AKIA…` too), the rest fixed-length, so `npm_package_*` names and `ASIA_PACIFIC` stay.
+  [
+    /(?<![A-Za-z0-9])(?:AKIA|ASIA)[A-Z0-9]{16,}|\b(?:AIza[0-9A-Za-z_-]{35}|npm_[A-Za-z0-9]{36}\b)/g,
+    "<redacted>",
+  ],
+];
+
+/** Credentials, URL passwords and local account paths replaced in `input`. */
+export function scrubSecrets(input: string, cwd: string): string {
+  let text = input;
+  const values: Array<[string, string]> = [];
+  for (const [name, value] of Object.entries(process.env)) {
+    if (value === undefined || value.length < 4) continue;
+    const marked =
+      (CREDENTIAL_NAME.test(name) && !/^(?:OLD)?PWD$/i.test(name)) ||
+      (/(?:_URL|DSN)$/i.test(name) && URL_PASSWORD.test(value));
+    if (marked) values.push([name, value]);
+  }
+  // Longest value first, so a value holding another is replaced whole.
+  values.sort((x, y) => y[1].length - x[1].length);
+  for (const [name, value] of values) text = text.split(value).join(`<${name}>`);
+  text = text.replace(/(\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:)[^\s/@]+(@)/gi, "$1<redacted>$2");
+  for (const [re, to] of TOKEN_SHAPES) text = text.replace(re, to);
+  const roots = new Set<string>();
+  for (const base of [repoRoot(cwd), cwd]) {
+    roots.add(base);
+    // A missing directory has no real path.
+    if (fs.existsSync(base)) roots.add(fs.realpathSync(base));
+  }
+  for (const r of [...roots].sort((x, y) => y.length - x.length)) {
+    if (r.length > 1) text = text.split(`${r}/`).join("").split(r).join(".");
+  }
+  const home = os.homedir();
+  if (home.length > 1) text = text.split(home).join("~");
+  return text;
+}
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index c9601d966..01d291a16 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -3520,4 +3520,95 @@ describe("bkit status route without strategy labels", () => {
     expect(routed.code, routed.err).toBe(0);
     expect(routed.json.verdict).toBe("PASS");
   });
+
+  it("status route uses folded last step reviewFindings on union-merged out-of-order status rows", async () => {
+    const dir = tmp();
+    const outOfOrderFile = path.join(dir, "status-union-merged.jsonl");
+    const uncheckedCritical = {
+      id: "P1-1",
+      key: "src/a.ts:1|CRITICAL|Unchecked round 1 finding",
+      severity: "CRITICAL",
+      location: "src/a.ts:1",
+      title: "Unchecked round 1 finding",
+      confidence: "possible",
+      confidenceMarked: true,
+    };
+    fs.writeFileSync(
+      outOfOrderFile,
+      [
+        started("plan", "2026-12-16T10:00:00Z"),
+        done("plan", "plan-review", "2026-12-16T10:10:00Z", {
+          attempt: 2,
+          round: 2,
+          verdict: "PASS",
+          failures: 0,
+          reviewFindings: [],
+        }),
+        done("plan", "plan-review", "2026-12-16T10:01:00Z", {
+          attempt: 1,
+          round: 1,
+          verdict: "CONCERNS",
+          failures: 1,
+          reviewFindings: [uncheckedCritical],
+        }),
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const routed = await run(
+      [
+        "status",
+        "route",
+        `--file=${outOfOrderFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--require=verdict",
+      ],
+      dir,
+    );
+    expect(routed.code, routed.err).toBe(0);
+    expect(routed.json.verdict).toBe("PASS");
+
+    const nonDoneTrailingFile = path.join(dir, "status-non-done-trailing.jsonl");
+    fs.writeFileSync(
+      nonDoneTrailingFile,
+      [
+        started("plan", "2026-12-16T10:00:00Z"),
+        done("plan", "plan-review", "2026-12-16T10:10:00Z", {
+          attempt: 2,
+          round: 2,
+          verdict: "PASS",
+          failures: 0,
+          reviewFindings: [],
+        }),
+        {
+          type: "step-done",
+          workflow: "plan",
+          step: "plan-review",
+          status: "FAILED",
+          at: "2026-12-16T10:11:00Z",
+          attempt: 2,
+          round: 2,
+          reviewFindings: null,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const nonDoneRouted = await run(
+      [
+        "status",
+        "route",
+        `--file=${nonDoneTrailingFile}`,
+        "--workflow=plan",
+        "--step=plan-review",
+        "--require=verdict",
+      ],
+      dir,
+    );
+    expect(nonDoneRouted.code, nonDoneRouted.err).toBe(0);
+    expect(nonDoneRouted.json.verdict).toBe("PASS");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index e73bf8b53..8ffa673ac 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -11,7 +11,6 @@ import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig, type AskPoint, type AskSetting } from "../../shared/settings.js";
 import {
   activeCheckRows,
-  activeRunRows,
   checkoutRoot,
   deriveFindingStatuses,
   evaluateStaleRejectedChecks,
@@ -351,58 +350,50 @@ function route(
       problems.failures = problems.verdict;
     } else {
       out.verdict = last.verdict;
-      if (step === "plan-review" || step === "design-review") {
-        const active = activeRunRows(rows, workflow);
-        const activeStepRow = active
-          .filter(
-            (r) =>
-              r.type === "step-done" &&
-              r.step === step &&
-              (group === undefined || (r.group ?? r.subPlan) === group),
-          )
-          .at(-1);
-        if (activeStepRow !== undefined && activeStepRow.reviewFindings !== undefined) {
-          const round =
-            typeof activeStepRow.round === "number"
-              ? activeStepRow.round
-              : typeof activeStepRow.attempt === "number"
-                ? activeStepRow.attempt
-                : 1;
-          const prefix = step === "plan-review" ? "P" : "D";
-          const snap = snapshotFindings(activeStepRow.reviewFindings, { prefix, round });
-          if (snap === undefined) {
-            out.verdict = reviewVerdict({
-              headerVerdict: String(last.verdict),
-              derived: [],
-              missingReport: activeStepRow.reviewFindings === null,
-              criticalFloor: "CONCERNS",
-            });
-          } else {
-            const effectiveCwd = cwd ?? process.cwd();
-            const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
-            const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
-            const stale = evaluateStaleRejectedChecks({
-              checks,
-              round,
-              snapshot: snap,
-              cwd: effectiveCwd,
-            });
-            const derived = deriveFindingStatuses({
-              findings: snap,
-              rows,
-              workflow,
-              step,
-              round,
-              maxChecksPerRound,
-              staleIds: stale.staleIds,
-              cwd: effectiveCwd,
-            });
-            out.verdict = reviewVerdict({
-              headerVerdict: String(last.verdict),
-              derived: derived.findings,
-              criticalFloor: "CONCERNS",
-            });
-          }
+      if (
+        (step === "plan-review" || step === "design-review") &&
+        last.reviewFindings !== undefined
+      ) {
+        const round =
+          typeof last.round === "number"
+            ? last.round
+            : typeof last.attempt === "number"
+              ? last.attempt
+              : 1;
+        const prefix = step === "plan-review" ? "P" : "D";
+        const snap = snapshotFindings(last.reviewFindings, { prefix, round });
+        if (snap === undefined) {
+          out.verdict = reviewVerdict({
+            headerVerdict: String(last.verdict),
+            derived: [],
+            missingReport: last.reviewFindings === null,
+            criticalFloor: "CONCERNS",
+          });
+        } else {
+          const effectiveCwd = cwd ?? process.cwd();
+          const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
+          const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
+          const stale = evaluateStaleRejectedChecks({
+            checks,
+            round,
+            snapshot: snap,
+            cwd: effectiveCwd,
+          });
+          const derived = deriveFindingStatuses({
+            findings: snap,
+            rows,
+            workflow,
+            step,
+            round,
+            maxChecksPerRound,
+            staleIds: stale.staleIds,
+            cwd: effectiveCwd,
+          });
+          out.verdict = reviewVerdict({
+            headerVerdict: String(last.verdict),
+            derived: derived.findings,
+            criticalFloor: "CONCERNS",
+          });
         }
       }
       // An absent count on FAIL is unknown, never 0: a FAIL always has failures.
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index aeae02159..1901ee36f 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -7511,4 +7511,80 @@ describe("steps finish build-challenge shared findings", () => {
     });
     expect(String(confRes.json.problem)).toMatch(/proven\|likely\|possible/i);
   });
+
+  it("steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl", async () => {
+    const cwd = repo();
+    const secretVal = "super-secret-env-token-987654321";
+    const dbPass = "my-secret-db-pass-456";
+    const homeDir = os.homedir();
+    const homePath = path.join(homeDir, "local-private/spec.md");
+    vi.stubEnv("BKIT_TEST_API_TOKEN", secretVal);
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
+          `- **Task 1:** Token ${secretVal} leaked via https://admin:${dbPass}@db.example.com/prod referencing ${homePath}.`,
+          `  - **Location:** \`${homePath}\``,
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
+      expect(snap[0]?.title).not.toContain(secretVal);
+      expect(snap[0]?.title).not.toContain(dbPass);
+      expect(snap[0]?.title).not.toContain(homeDir);
+      expect(snap[0]?.location).not.toContain(homeDir);
+      expect(snap[0]?.key).not.toContain(secretVal);
+      expect(snap[0]?.key).not.toContain(dbPass);
+      expect(snap[0]?.key).not.toContain(homeDir);
+
+      const statusText = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8");
+      expect(statusText).not.toContain(secretVal);
+      expect(statusText).not.toContain(dbPass);
+      expect(statusText).not.toContain(homeDir);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 5ceea7f8e..ed32d6902 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -73,6 +73,7 @@ import {
   type SnapshotFinding,
 } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 import { buildComment } from "./issues.js";
 import {
   EXIT_FOREIGN_PATH,
@@ -1775,7 +1776,14 @@ async function finish(ctx: RunContext): Promise<number> {
       const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
       const merged = mergeSectionFindings(
         reportPaths.map((a) =>
-          parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd),
+          parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd).map(
+            (f) => ({
+              ...f,
+              location: scrubSecrets(f.location, ctx.cwd),
+              title: scrubSecrets(f.title, ctx.cwd),
+              ...(f.evidence !== undefined ? { evidence: scrubSecrets(f.evidence, ctx.cwd) } : {}),
+            }),
+          ),
         ),
       );
       const priorIds = new Set<string>();
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.ts b/.bkit/core/engine/commands/workflow/summary-findings.ts
index d23625ae9..145861eaf 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.ts
@@ -1,12 +1,15 @@
 import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import {
+  activeCheckRows,
   activeRunRows,
   assignFindingIds,
   checkoutRoot,
   deriveFindingStatuses,
+  evaluateStaleRejectedChecks,
   findingGoal,
   findingKey,
+  isHexSha,
   mergeFindings,
   normalizeLocation,
   parseFindings,
@@ -180,6 +183,50 @@ export function reviewRowAssessment(
   }
   const cwd = input.root ?? process.cwd();
   const maxChecksPerRound = readBkitConfig(checkoutRoot(cwd)).tasks.maxPerGroup;
+  const checks = activeCheckRows(input.rows as StatusRow[], workflow, step).filter(
+    (c) => c.round <= round,
+  );
+  let staleIds: ReadonlySet<string>;
+  if (input.root !== undefined) {
+    staleIds = evaluateStaleRejectedChecks({
+      checks,
+      round,
+      snapshot: snap,
+      cwd: input.root,
+    }).staleIds;
+  } else {
+    const latestCurrentById = new Map<string, (typeof checks)[number]>();
+    const latestPriorByKey = new Map<string, (typeof checks)[number]>();
+    for (const c of checks) {
+      if (c.round === round) latestCurrentById.set(c.id, c);
+      else if (c.round < round) latestPriorByKey.set(c.key, c);
+    }
+    const invalidStale = new Set<string>();
+    const freshCurrentIds = new Set<string>();
+    const freshCurrentKeys = new Set<string>();
+    for (const c of latestCurrentById.values()) {
+      if (c.result === "rejected" && !isHexSha(c.sha)) {
+        invalidStale.add(c.id);
+      } else {
+        freshCurrentIds.add(c.id);
+        freshCurrentKeys.add(c.key);
+      }
+    }
+    const snapshotIds = new Set(snap.map((f) => f.id));
+    const snapshotKeys = new Set(snap.map((f) => f.key));
+    for (const c of latestPriorByKey.values()) {
+      if (
+        c.result === "rejected" &&
+        !freshCurrentIds.has(c.id) &&
+        !freshCurrentKeys.has(c.key) &&
+        (snapshotIds.has(c.id) || snapshotKeys.has(c.key)) &&
+        !isHexSha(c.sha)
+      ) {
+        invalidStale.add(c.id);
+      }
+    }
+    staleIds = invalidStale;
+  }
   const derived = deriveFindingStatuses({
     findings: snap,
     rows: input.rows as StatusRow[],
@@ -187,6 +234,7 @@ export function reviewRowAssessment(
     step,
     round,
     maxChecksPerRound,
+    staleIds,
     cwd,
   });
   const uncheckedNeedsValidation = derived.findings.filter(
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 35ea9c5d4..feee2ea8f 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -1,4 +1,9 @@
+import { spawnSync } from "node:child_process";
 import { createHash } from "node:crypto";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
 import { describe, expect, it } from "vitest";
 
 import { decisionItems } from "./open-decision";
@@ -4173,4 +4178,142 @@ describe("buildSummary", () => {
     );
     expect(afterReject.verdict).toBe("PASS");
   });
+
+  it("plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha", () => {
+    const repoDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-stale-")));
+    try {
+      const gitEnv: NodeJS.ProcessEnv = {
+        ...process.env,
+        GIT_AUTHOR_NAME: "test",
+        GIT_AUTHOR_EMAIL: "test@example.com",
+        GIT_COMMITTER_NAME: "test",
+        GIT_COMMITTER_EMAIL: "test@example.com",
+      };
+      const runGit = (...args: string[]) => {
+        const res = spawnSync("git", args, { cwd: repoDir, env: gitEnv, encoding: "utf-8" });
+        expect(res.status, res.stderr).toBe(0);
+        return res.stdout.trim();
+      };
+      runGit("init", "-q", "-b", "feat/1238-summary-stale");
+      runGit("config", "commit.gpgsign", "false");
+      fs.mkdirSync(path.join(repoDir, "src"), { recursive: true });
+      fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 1;\n");
+      runGit("add", "src/a.ts");
+      runGit("commit", "-q", "-m", "init");
+      const staleSha = runGit("rev-parse", "HEAD");
+
+      fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 2;\n");
+      runGit("add", "src/a.ts");
+      runGit("commit", "-q", "-m", "modify cited evidence file");
+
+      const planFinding = {
+        id: "P1-1",
+        key: "src/a.ts:1|CRITICAL|Stale rejected plan finding",
+        severity: "CRITICAL",
+        location: "src/a.ts:1",
+        title: "Stale rejected plan finding",
+        confidence: "possible",
+        confidenceMarked: true,
+      };
+      const planSummary = buildSummary(
+        input({
+          workflow: "plan",
+          root: repoDir,
+          rows: [
+            { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
+            {
+              type: "step-done",
+              workflow: "plan",
+              step: "plan-review",
+              attempt: 1,
+              round: 1,
+              verdict: "PASS",
+              failures: 0,
+              reviewFindings: [planFinding],
+            },
+            {
+              type: "finding-check",
+              workflow: "plan",
+              at: "2026-12-16T10:05:00Z",
+              id: "P1-1",
+              key: planFinding.key,
+              step: "plan-review",
+              round: 1,
+              attempt: 1,
+              result: "rejected",
+              basis: "read",
+              why: "checked before file edit",
+              evidence: { run: "", files: ["src/a.ts"] },
+              sha: staleSha,
+            },
+            {
+              type: "step-done",
+              workflow: "plan",
+              step: "plan-apply-review",
+              attempt: 1,
+              verdict: "PASS",
+            },
+          ],
+        }),
+      );
+      expect(planSummary.verdict).toBe("CONCERNS");
+      expect(planSummary.markdown).toContain("| plan-review | CONCERNS");
+      expect(planSummary.markdown).not.toContain("| plan-review | PASS");
+
+      const designFinding = {
+        id: "D1-1",
+        key: "src/a.ts:1|CRITICAL|Empty sha rejected design finding",
+        severity: "CRITICAL",
+        location: "src/a.ts:1",
+        title: "Empty sha rejected design finding",
+        confidence: "possible",
+        confidenceMarked: true,
+      };
+      const designSummary = buildSummary(
+        input({
+          workflow: "design",
+          rows: [
+            { type: "workflow-started", workflow: "design", at: "2026-12-16T10:00:00Z" },
+            {
+              type: "step-done",
+              workflow: "design",
+              step: "design-review",
+              attempt: 1,
+              round: 1,
+              verdict: "PASS",
+              failures: 0,
+              reviewFindings: [designFinding],
+            },
+            {
+              type: "finding-check",
+              workflow: "design",
+              at: "2026-12-16T10:05:00Z",
+              id: "D1-1",
+              key: designFinding.key,
+              step: "design-review",
+              round: 1,
+              attempt: 1,
+              result: "rejected",
+              basis: "read",
+              why: "missing check sha",
+              evidence: { run: "", files: ["src/a.ts"] },
+              sha: "",
+            },
+            {
+              type: "step-done",
+              workflow: "design",
+              step: "design-apply-review",
+              attempt: 1,
+              verdict: "PASS",
+            },
+          ],
+        }),
+      );
+      expect(designSummary.verdict).toBe("CONCERNS");
+      expect(designSummary.markdown).toContain("| design-review | CONCERNS");
+      expect(designSummary.markdown).not.toContain("| design-review | PASS");
+    } finally {
+      fs.rmSync(repoDir, { recursive: true, force: true });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 5a0a29558..3d7b69001 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -110,6 +110,8 @@ import {
   type IssueComment,
   type IssuePart,
 } from "./issues.js";
+import { scrubSecrets } from "./scrub-secrets.js";
+export { scrubSecrets };
 import {
   EXIT_EMPTY,
   activeRecord,
@@ -629,61 +631,6 @@ const NEXT_STEP_SHAPE = /^\/bkit-[a-z0-9-]+(?: [#A-Za-z0-9._-]+)*$/;
 /** Path-safe FID slug allowlist: lowercase ASCII alphanumerics and hyphens, starting with an alphanumeric. */
 const FID_SLUG = /^[a-z0-9][a-z0-9-]*$/;
 
-const CREDENTIAL_NAME =
-  /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
-const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
-
-/** Token-shaped values scrubbed whatever the environment holds. */
-const TOKEN_SHAPES: Array<[RegExp, string]> = [
-  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, "<redacted>"],
-  // A key cut by the stderr tail: a BEGIN that never ends, or base64 lines up to an END.
-  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*$/g, "<redacted>"],
-  [/(?:^[ \t]*[A-Za-z0-9+/=]+[ \t]*\r?\n)*-----END [A-Z ]*PRIVATE KEY-----/gm, "<redacted>"],
-  [/(Authorization["']?\s*:\s*["']?(?:Bearer|Basic)\s+)[^\s"']+/gi, "$1<redacted>"],
-  [/\b((?:[a-z0-9]+_)*token=)(?!<)[^\s&"']+/gi, "$1<redacted>"],
-  [/("(?:[a-z0-9]+_)*token"\s*:\s*")(?!<)[^"]+/gi, "$1<redacted>"],
-  [
-    /\b(?:gh[pousr]_|github_pat_|glpat-|xox[abpr]-|sk-|[sr]k_live_)[A-Za-z0-9_-]{8,}/g,
-    "<redacted>",
-  ],
-  // Key shapes: an AWS key ID with whatever letters and digits follow it, after any non-alphanumeric
-  // (`KEY_AKIA…` too), the rest fixed-length, so `npm_package_*` names and `ASIA_PACIFIC` stay.
-  [
-    /(?<![A-Za-z0-9])(?:AKIA|ASIA)[A-Z0-9]{16,}|\b(?:AIza[0-9A-Za-z_-]{35}|npm_[A-Za-z0-9]{36}\b)/g,
-    "<redacted>",
-  ],
-];
-
-/** Credentials, URL passwords and local account paths replaced in `input`. */
-export function scrubSecrets(input: string, cwd: string): string {
-  let text = input;
-  const values: Array<[string, string]> = [];
-  for (const [name, value] of Object.entries(process.env)) {
-    if (value === undefined || value.length < 4) continue;
-    const marked =
-      (CREDENTIAL_NAME.test(name) && !/^(?:OLD)?PWD$/i.test(name)) ||
-      (/(?:_URL|DSN)$/i.test(name) && URL_PASSWORD.test(value));
-    if (marked) values.push([name, value]);
-  }
-  // Longest value first, so a value holding another is replaced whole.
-  values.sort((x, y) => y[1].length - x[1].length);
-  for (const [name, value] of values) text = text.split(value).join(`<${name}>`);
-  text = text.replace(/(\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:)[^\s/@]+(@)/gi, "$1<redacted>$2");
-  for (const [re, to] of TOKEN_SHAPES) text = text.replace(re, to);
-  const roots = new Set<string>();
-  for (const base of [repoRoot(cwd), cwd]) {
-    roots.add(base);
-    // A missing directory has no real path.
-    if (fs.existsSync(base)) roots.add(fs.realpathSync(base));
-  }
-  for (const r of [...roots].sort((x, y) => y.length - x.length)) {
-    if (r.length > 1) text = text.split(`${r}/`).join("").split(r).join(".");
-  }
-  const home = os.homedir();
-  if (home.length > 1) text = text.split(home).join("~");
-  return text;
-}
-
 /**
  * Rewrite the failure's error and stderr files in place before any commit or comment: configured
  * secrets, credential env values, URL passwords, and checkout and home paths are scrubbed, and the
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index b31684759..f564a38cd 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -1,5 +1,6 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 import { CommandError, git } from "../lib.js";
 import { ANY_SPAN, nextFence, parsePlanBlocks, TASK_HEAD, } from "./plan-blocks.js";
@@ -336,6 +337,94 @@ const stripTicks = (v) => v
     .trim()
     .replace(/^`+|`+$/g, "")
     .trim();
+const stripOuterTicks = (v) => {
+    const t = v.trim();
+    const m = /^(`+)([\s\S]*?)\1$/.exec(t);
+    if (!m)
+        return t;
+    const ticks = m[1];
+    const inner = m[2];
+    return inner.includes(ticks) ? t : inner.trim();
+};
+const stripPriorPunct = (v) => v.replace(/[.,;)]+$/g, "");
+function normalizeSinglePath(rawPath, cwd, sortedRoots, sortedHomes) {
+    const posixRaw = rawPath.replace(/\\/g, "/");
+    if (path.isAbsolute(posixRaw)) {
+        const normAbs = path.posix.normalize(posixRaw);
+        const realAbs = realPathOrNearest(normAbs).replace(/\\/g, "/");
+        for (const r of sortedRoots) {
+            if (normAbs === r || realAbs === r)
+                return ".";
+            if (normAbs.startsWith(`${r}/`))
+                return normAbs.slice(r.length + 1);
+            if (realAbs.startsWith(`${r}/`))
+                return realAbs.slice(r.length + 1);
+        }
+        for (const h of sortedHomes) {
+            if (normAbs === h || realAbs === h)
+                return "~";
+            if (normAbs.startsWith(`${h}/`))
+                return `~/${normAbs.slice(h.length + 1)}`;
+            if (realAbs.startsWith(`${h}/`))
+                return `~/${realAbs.slice(h.length + 1)}`;
+        }
+        return normAbs;
+    }
+    const relCandidate = path.resolve(cwd, posixRaw);
+    const realTarget = realPathOrNearest(relCandidate).replace(/\\/g, "/");
+    for (const r of sortedRoots) {
+        if (realTarget === r)
+            return ".";
+        if (realTarget.startsWith(`${r}/`))
+            return realTarget.slice(r.length + 1);
+    }
+    const normRel = path.posix.normalize(posixRaw).replace(/^\.\//, "");
+    return normRel.replace(/^(?:\.\.\/)+/, "").replace(/^\.\.$/, "");
+}
+function normalizeSectionLocation(raw, cwd) {
+    const unwrapped = stripOuterTicks(raw);
+    if (unwrapped === "")
+        return "";
+    const roots = new Set();
+    for (const base of [checkoutRoot(cwd), cwd]) {
+        if (!base)
+            continue;
+        roots.add(base.replace(/\\/g, "/"));
+        roots.add(realPathOrNearest(base).replace(/\\/g, "/"));
+    }
+    const sortedRoots = [...roots].filter((r) => r.length > 1).sort((a, b) => b.length - a.length);
+    const homes = new Set();
+    const home = os.homedir();
+    if (home && home.length > 1) {
+        homes.add(home.replace(/\\/g, "/"));
+        homes.add(realPathOrNearest(home).replace(/\\/g, "/"));
+    }
+    const sortedHomes = [...homes].filter((h) => h.length > 1).sort((a, b) => b.length - a.length);
+    const lineMatch = /`?([^`\s]+?):(\d+)`?/.exec(unwrapped);
+    if (lineMatch && !URI_SCHEME.test(lineMatch[1])) {
+        const filePart = normalizeSinglePath(lineMatch[1], cwd, sortedRoots, sortedHomes);
+        return `${filePart}:${Number(lineMatch[2])}`;
+    }
+    if (!/\s/.test(unwrapped) && !URI_SCHEME.test(unwrapped)) {
+        const cleaned = unwrapped.replace(/^`+|`+$/g, "");
+        if (path.isAbsolute(cleaned) ||
+            cleaned.startsWith("./") ||
+            cleaned.startsWith("../") ||
+            cleaned.includes("/../") ||
+            cleaned === ".." ||
+            cleaned.includes("\\")) {
+            return normalizeSinglePath(cleaned, cwd, sortedRoots, sortedHomes);
+        }
+    }
+    let out = unwrapped;
+    for (const r of sortedRoots) {
+        out = out.split(`${r}/`).join("").split(r).join(".");
+    }
+    for (const h of sortedHomes) {
+        out = out.split(`${h}/`).join("~/").split(h).join("~");
+    }
+    return out.replace(/(?:\.\.[/\\])+/g, "");
+}
 /** Extract title from a section list item: bold lead plus next sentence, or first sentence without a bold lead. */
 function extractSectionTitle(raw) {
     const trimmed = raw.trim();
@@ -397,10 +486,11 @@ export function parseSectionFindings(text, source, cwd, warn) {
             const rawEvidence = subFields.get("Evidence") ?? firstLineFields.get("Evidence");
             const rawPrior = subFields.get("Prior") ?? firstLineFields.get("Prior");
             const locTrimmed = rawLocation?.trim() ?? "";
-            const location = locTrimmed !== "" ? (normalizeLocation(locTrimmed, cwd) ?? stripTicks(locTrimmed)) : "";
+            const location = locTrimmed !== "" ? normalizeSectionLocation(locTrimmed, cwd) : "";
             const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
-            const priorToken = rawPrior ? (stripTicks(rawPrior).split(/\s/)[0] ?? "") : "";
-            const prior = priorToken ? stripTicks(priorToken) : undefined;
+            const priorFirst = rawPrior?.trim().split(/\s/)[0] ?? "";
+            const priorCleaned = stripPriorPunct(stripTicks(stripPriorPunct(priorFirst)));
+            const prior = priorCleaned || undefined;
             let confidence = "likely";
             let confidenceMarked = false;
             const cleanedConfidence = rawConfidence !== undefined ? stripTicks(rawConfidence) : "";
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 7c368289b..1f9e7233d 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -14,7 +14,7 @@ import { parsePlanBlocks } from "./plan-blocks.js";
 import { REVIEW_SEVERITY_ORDER, activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, evaluateStaleRejectedChecks, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
 import { positiveInt, str } from "./status.js";
 import { planCaps } from "./tests.js";
-import { scrubSecrets } from "./workflows.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 /** Exit code: status.jsonl does not exist. */
 export const EXIT_NO_STATUS = 21;
 /** Exit code: finding id is not in the active-run snapshot. */
diff --git a/dist/commands/workflow/scrub-secrets.js b/dist/commands/workflow/scrub-secrets.js
new file mode 100644
index 000000000..78b47046f
--- /dev/null
+++ b/dist/commands/workflow/scrub-secrets.js
@@ -0,0 +1,60 @@
+import * as fs from "node:fs";
+import * as os from "node:os";
+import { repoRoot } from "../lib.js";
+const CREDENTIAL_NAME = /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
+const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
+/** Token-shaped values scrubbed whatever the environment holds. */
+const TOKEN_SHAPES = [
+    [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, "<redacted>"],
+    // A key cut by the stderr tail: a BEGIN that never ends, or base64 lines up to an END.
+    [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*$/g, "<redacted>"],
+    [/(?:^[ \t]*[A-Za-z0-9+/=]+[ \t]*\r?\n)*-----END [A-Z ]*PRIVATE KEY-----/gm, "<redacted>"],
+    [/(Authorization["']?\s*:\s*["']?(?:Bearer|Basic)\s+)[^\s"']+/gi, "$1<redacted>"],
+    [/\b((?:[a-z0-9]+_)*token=)(?!<)[^\s&"']+/gi, "$1<redacted>"],
+    [/("(?:[a-z0-9]+_)*token"\s*:\s*")(?!<)[^"]+/gi, "$1<redacted>"],
+    [
+        /\b(?:gh[pousr]_|github_pat_|glpat-|xox[abpr]-|sk-|[sr]k_live_)[A-Za-z0-9_-]{8,}/g,
+        "<redacted>",
+    ],
+    // Key shapes: an AWS key ID with whatever letters and digits follow it, after any non-alphanumeric
+    // (`KEY_AKIA…` too), the rest fixed-length, so `npm_package_*` names and `ASIA_PACIFIC` stay.
+    [
+        /(?<![A-Za-z0-9])(?:AKIA|ASIA)[A-Z0-9]{16,}|\b(?:AIza[0-9A-Za-z_-]{35}|npm_[A-Za-z0-9]{36}\b)/g,
+        "<redacted>",
+    ],
+];
+/** Credentials, URL passwords and local account paths replaced in `input`. */
+export function scrubSecrets(input, cwd) {
+    let text = input;
+    const values = [];
+    for (const [name, value] of Object.entries(process.env)) {
+        if (value === undefined || value.length < 4)
+            continue;
+        const marked = (CREDENTIAL_NAME.test(name) && !/^(?:OLD)?PWD$/i.test(name)) ||
+            (/(?:_URL|DSN)$/i.test(name) && URL_PASSWORD.test(value));
+        if (marked)
+            values.push([name, value]);
+    }
+    // Longest value first, so a value holding another is replaced whole.
+    values.sort((x, y) => y[1].length - x[1].length);
+    for (const [name, value] of values)
+        text = text.split(value).join(`<${name}>`);
+    text = text.replace(/(\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:)[^\s/@]+(@)/gi, "$1<redacted>$2");
+    for (const [re, to] of TOKEN_SHAPES)
+        text = text.replace(re, to);
+    const roots = new Set();
+    for (const base of [repoRoot(cwd), cwd]) {
+        roots.add(base);
+        // A missing directory has no real path.
+        if (fs.existsSync(base))
+            roots.add(fs.realpathSync(base));
+    }
+    for (const r of [...roots].sort((x, y) => y.length - x.length)) {
+        if (r.length > 1)
+            text = text.split(`${r}/`).join("").split(r).join(".");
+    }
+    const home = os.homedir();
+    if (home.length > 1)
+        text = text.split(home).join("~");
+    return text;
+}
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 8d039fa3f..e7588cd16 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -7,7 +7,7 @@ import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledge
 import { resolveGitSha } from "../../ledgers/telemetry.js";
 import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { activeCheckRows, activeRunRows, checkoutRoot, deriveFindingStatuses, evaluateStaleRejectedChecks, reviewVerdict, snapshotFindings, } from "./review-findings.js";
+import { activeCheckRows, checkoutRoot, deriveFindingStatuses, evaluateStaleRejectedChecks, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, DIRECTED_ROW_TYPES, directedRowProblems, ENGINE_ROW_TYPES, fold, lastRun, parseStatusLines, repeatTests, runNumber, runOrStepField, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
@@ -248,55 +248,48 @@ function route(runs, rows, workflow, step, group, file, cwd) {
         }
         else {
             out.verdict = last.verdict;
-            if (step === "plan-review" || step === "design-review") {
-                const active = activeRunRows(rows, workflow);
-                const activeStepRow = active
-                    .filter((r) => r.type === "step-done" &&
-                    r.step === step &&
-                    (group === undefined || (r.group ?? r.subPlan) === group))
-                    .at(-1);
-                if (activeStepRow !== undefined && activeStepRow.reviewFindings !== undefined) {
-                    const round = typeof activeStepRow.round === "number"
-                        ? activeStepRow.round
-                        : typeof activeStepRow.attempt === "number"
-                            ? activeStepRow.attempt
-                            : 1;
-                    const prefix = step === "plan-review" ? "P" : "D";
-                    const snap = snapshotFindings(activeStepRow.reviewFindings, { prefix, round });
-                    if (snap === undefined) {
-                        out.verdict = reviewVerdict({
-                            headerVerdict: String(last.verdict),
-                            derived: [],
-                            missingReport: activeStepRow.reviewFindings === null,
-                            criticalFloor: "CONCERNS",
-                        });
-                    }
-                    else {
-                        const effectiveCwd = cwd ?? process.cwd();
-                        const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
-                        const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
-                        const stale = evaluateStaleRejectedChecks({
-                            checks,
-                            round,
-                            snapshot: snap,
-                            cwd: effectiveCwd,
-                        });
-                        const derived = deriveFindingStatuses({
-                            findings: snap,
-                            rows,
-                            workflow,
-                            step,
-                            round,
-                            maxChecksPerRound,
-                            staleIds: stale.staleIds,
-                            cwd: effectiveCwd,
-                        });
-                        out.verdict = reviewVerdict({
-                            headerVerdict: String(last.verdict),
-                            derived: derived.findings,
-                            criticalFloor: "CONCERNS",
-                        });
-                    }
+            if ((step === "plan-review" || step === "design-review") &&
+                last.reviewFindings !== undefined) {
+                const round = typeof last.round === "number"
+                    ? last.round
+                    : typeof last.attempt === "number"
+                        ? last.attempt
+                        : 1;
+                const prefix = step === "plan-review" ? "P" : "D";
+                const snap = snapshotFindings(last.reviewFindings, { prefix, round });
+                if (snap === undefined) {
+                    out.verdict = reviewVerdict({
+                        headerVerdict: String(last.verdict),
+                        derived: [],
+                        missingReport: last.reviewFindings === null,
+                        criticalFloor: "CONCERNS",
+                    });
+                }
+                else {
+                    const effectiveCwd = cwd ?? process.cwd();
+                    const maxChecksPerRound = readBkitConfig(checkoutRoot(effectiveCwd)).tasks.maxPerGroup;
+                    const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= round);
+                    const stale = evaluateStaleRejectedChecks({
+                        checks,
+                        round,
+                        snapshot: snap,
+                        cwd: effectiveCwd,
+                    });
+                    const derived = deriveFindingStatuses({
+                        findings: snap,
+                        rows,
+                        workflow,
+                        step,
+                        round,
+                        maxChecksPerRound,
+                        staleIds: stale.staleIds,
+                        cwd: effectiveCwd,
+                    });
+                    out.verdict = reviewVerdict({
+                        headerVerdict: String(last.verdict),
+                        derived: derived.findings,
+                        criticalFloor: "CONCERNS",
+                    });
                 }
             }
             // An absent count on FAIL is unknown, never 0: a FAIL always has failures.
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index f40f9b33e..00806fa11 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -27,6 +27,7 @@ import { finalizeCompactionAdvice, prepareCompactionAdvice, } from "./compaction
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import { activeRunRows, assignFindingIds, countedItems, findingGoal, matchRoundFindings, mergeFindings, mergeSectionFindings, orderReportPaths, parseFindings, parseSectionFindings, reportSection, reviewSectionText, sectionLines, snapshotFindings, } from "./review-findings.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 import { buildComment } from "./issues.js";
 import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledgers.js";
 import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
@@ -1441,7 +1442,12 @@ async function finish(ctx) {
         extras.round = roundNum;
         try {
             const reportPaths = orderReportPaths(artifacts.filter((a) => !isUrl(a)));
-            const merged = mergeSectionFindings(reportPaths.map((a) => parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd)));
+            const merged = mergeSectionFindings(reportPaths.map((a) => parseSectionFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd).map((f) => ({
+                ...f,
+                location: scrubSecrets(f.location, ctx.cwd),
+                title: scrubSecrets(f.title, ctx.cwd),
+                ...(f.evidence !== undefined ? { evidence: scrubSecrets(f.evidence, ctx.cwd) } : {}),
+            }))));
             const priorIds = new Set();
             const priorSnapshots = [];
             if (fs.existsSync(file)) {
diff --git a/dist/commands/workflow/summary-findings.js b/dist/commands/workflow/summary-findings.js
index 1bdedd9f3..f693d825f 100644
--- a/dist/commands/workflow/summary-findings.js
+++ b/dist/commands/workflow/summary-findings.js
@@ -1,6 +1,6 @@
 import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { activeRunRows, assignFindingIds, checkoutRoot, deriveFindingStatuses, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reviewVerdict, snapshotFindings, } from "./review-findings.js";
+import { activeCheckRows, activeRunRows, assignFindingIds, checkoutRoot, deriveFindingStatuses, evaluateStaleRejectedChecks, findingGoal, findingKey, isHexSha, mergeFindings, normalizeLocation, parseFindings, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 const artifacts = (row) => Array.isArray(row.artifacts)
     ? row.artifacts.filter((p) => typeof p === "string")
     : [];
@@ -99,6 +99,50 @@ export function reviewRowAssessment(input, row, workflow, step) {
     }
     const cwd = input.root ?? process.cwd();
     const maxChecksPerRound = readBkitConfig(checkoutRoot(cwd)).tasks.maxPerGroup;
+    const checks = activeCheckRows(input.rows, workflow, step).filter((c) => c.round <= round);
+    let staleIds;
+    if (input.root !== undefined) {
+        staleIds = evaluateStaleRejectedChecks({
+            checks,
+            round,
+            snapshot: snap,
+            cwd: input.root,
+        }).staleIds;
+    }
+    else {
+        const latestCurrentById = new Map();
+        const latestPriorByKey = new Map();
+        for (const c of checks) {
+            if (c.round === round)
+                latestCurrentById.set(c.id, c);
+            else if (c.round < round)
+                latestPriorByKey.set(c.key, c);
+        }
+        const invalidStale = new Set();
+        const freshCurrentIds = new Set();
+        const freshCurrentKeys = new Set();
+        for (const c of latestCurrentById.values()) {
+            if (c.result === "rejected" && !isHexSha(c.sha)) {
+                invalidStale.add(c.id);
+            }
+            else {
+                freshCurrentIds.add(c.id);
+                freshCurrentKeys.add(c.key);
+            }
+        }
+        const snapshotIds = new Set(snap.map((f) => f.id));
+        const snapshotKeys = new Set(snap.map((f) => f.key));
+        for (const c of latestPriorByKey.values()) {
+            if (c.result === "rejected" &&
+                !freshCurrentIds.has(c.id) &&
+                !freshCurrentKeys.has(c.key) &&
+                (snapshotIds.has(c.id) || snapshotKeys.has(c.key)) &&
+                !isHexSha(c.sha)) {
+                invalidStale.add(c.id);
+            }
+        }
+        staleIds = invalidStale;
+    }
     const derived = deriveFindingStatuses({
         findings: snap,
         rows: input.rows,
@@ -106,6 +150,7 @@ export function reviewRowAssessment(input, row, workflow, step) {
         step,
         round,
         maxChecksPerRound,
+        staleIds,
         cwd,
     });
     const uncheckedNeedsValidation = derived.findings.filter((f) => f.status === "needs-validation" && !f.overBudget).length;
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index b74d73ff3..9e92820df 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -37,6 +37,8 @@ import { fetchDev, landDir, pushToDev, sleep } from "../land.js";
 import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
 import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
+import { scrubSecrets } from "./scrub-secrets.js";
+export { scrubSecrets };
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
 import { issueIdOf, readIssueTracker } from "./fids.js";
 import { agentContextBlock, buildBlock, chatFingerprint, ciList, claudeChatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
@@ -396,63 +398,6 @@ const EXIT_NEXT_STEP_REFUSED = 6;
 const NEXT_STEP_SHAPE = /^\/bkit-[a-z0-9-]+(?: [#A-Za-z0-9._-]+)*$/;
 /** Path-safe FID slug allowlist: lowercase ASCII alphanumerics and hyphens, starting with an alphanumeric. */
 const FID_SLUG = /^[a-z0-9][a-z0-9-]*$/;
-const CREDENTIAL_NAME = /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
-const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
-/** Token-shaped values scrubbed whatever the environment holds. */
-const TOKEN_SHAPES = [
-    [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, "<redacted>"],
-    // A key cut by the stderr tail: a BEGIN that never ends, or base64 lines up to an END.
-    [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*$/g, "<redacted>"],
-    [/(?:^[ \t]*[A-Za-z0-9+/=]+[ \t]*\r?\n)*-----END [A-Z ]*PRIVATE KEY-----/gm, "<redacted>"],
-    [/(Authorization["']?\s*:\s*["']?(?:Bearer|Basic)\s+)[^\s"']+/gi, "$1<redacted>"],
-    [/\b((?:[a-z0-9]+_)*token=)(?!<)[^\s&"']+/gi, "$1<redacted>"],
-    [/("(?:[a-z0-9]+_)*token"\s*:\s*")(?!<)[^"]+/gi, "$1<redacted>"],
-    [
-        /\b(?:gh[pousr]_|github_pat_|glpat-|xox[abpr]-|sk-|[sr]k_live_)[A-Za-z0-9_-]{8,}/g,
-        "<redacted>",
-    ],
-    // Key shapes: an AWS key ID with whatever letters and digits follow it, after any non-alphanumeric
-    // (`KEY_AKIA…` too), the rest fixed-length, so `npm_package_*` names and `ASIA_PACIFIC` stay.
-    [
-        /(?<![A-Za-z0-9])(?:AKIA|ASIA)[A-Z0-9]{16,}|\b(?:AIza[0-9A-Za-z_-]{35}|npm_[A-Za-z0-9]{36}\b)/g,
-        "<redacted>",
-    ],
-];
-/** Credentials, URL passwords and local account paths replaced in `input`. */
-export function scrubSecrets(input, cwd) {
-    let text = input;
-    const values = [];
-    for (const [name, value] of Object.entries(process.env)) {
-        if (value === undefined || value.length < 4)
-            continue;
-        const marked = (CREDENTIAL_NAME.test(name) && !/^(?:OLD)?PWD$/i.test(name)) ||
-            (/(?:_URL|DSN)$/i.test(name) && URL_PASSWORD.test(value));
-        if (marked)
-            values.push([name, value]);
-    }
-    // Longest value first, so a value holding another is replaced whole.
-    values.sort((x, y) => y[1].length - x[1].length);
-    for (const [name, value] of values)
-        text = text.split(value).join(`<${name}>`);
-    text = text.replace(/(\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:)[^\s/@]+(@)/gi, "$1<redacted>$2");
-    for (const [re, to] of TOKEN_SHAPES)
-        text = text.replace(re, to);
-    const roots = new Set();
-    for (const base of [repoRoot(cwd), cwd]) {
-        roots.add(base);
-        // A missing directory has no real path.
-        if (fs.existsSync(base))
-            roots.add(fs.realpathSync(base));
-    }
-    for (const r of [...roots].sort((x, y) => y.length - x.length)) {
-        if (r.length > 1)
-            text = text.split(`${r}/`).join("").split(r).join(".");
-    }
-    const home = os.homedir();
-    if (home.length > 1)
-        text = text.split(home).join("~");
-    return text;
-}
 /**
  * Rewrite the failure's error and stderr files in place before any commit or comment: configured
  * secrets, credential env values, URL passwords, and checkout and home paths are scrubbed, and the
