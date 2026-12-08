diff --git a/.bkit/core/engine/commands/comply.test.ts b/.bkit/core/engine/commands/comply.test.ts
index 846c4186a..ea913bfb3 100644
--- a/.bkit/core/engine/commands/comply.test.ts
+++ b/.bkit/core/engine/commands/comply.test.ts
@@ -589,3 +589,39 @@ describe("gradeCompliance — the grade bkit workflows close runs before its rep
     expect(log.join("\n")).toContain("[bkit-comply] append failed");
   });
 });
+
+describe("buildComplianceRows — linear-time whitespace sanitization", () => {
+  it("buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS", () => {
+    const paddedEvidence = `HEAD subject: docs(1-x): ship [skip ci]\n  detail${" ".repeat(50_000)}`;
+    const start = performance.now();
+    const rows = buildComplianceRows({
+      violations: [
+        {
+          ruleId: "skip-ci-not-head",
+          description: "HEAD commit carries `[skip ci]` at ship close.",
+          evidence: paddedEvidence,
+          result: "fail",
+        },
+      ],
+      workflow: "ship",
+      parentSha: "abc1234",
+      step: "ship-close-workflow",
+    });
+    const elapsedMs = performance.now() - start;
+
+    expect(elapsedMs).toBeLessThan(500);
+    const skipCiRow = rows.find((r) => r.rule.id === "skip-ci-not-head")!;
+    expect(skipCiRow.summary).toBe(
+      "Compliance rule skip-ci-not-head recorded verdict fail for ship (HEAD subject: docs(1-x): ship [skip ci] detail).",
+    );
+    expect(
+      validate({
+        schema: 3,
+        ts: 1000,
+        repo: "o/r",
+        bkit: { version: "6.2.0" },
+        ...skipCiRow,
+      }),
+    ).toEqual({ ok: true });
+  });
+});
diff --git a/.bkit/core/engine/commands/comply.ts b/.bkit/core/engine/commands/comply.ts
index 82867062a..1c11637b0 100644
--- a/.bkit/core/engine/commands/comply.ts
+++ b/.bkit/core/engine/commands/comply.ts
@@ -230,7 +230,14 @@ export function buildComplianceRows(input: ComplianceRowInput): ComplianceRowDra
     const violation = violationByRule.get(ruleId);
     const verdict: "pass" | "fail" | "n/a" = violation != null ? violation.result : "pass";
     const evidence = violation?.evidence;
-    const cleanEvidence = evidence != null ? evidence.replace(/\s*[\r\n]+\s*/g, " ").trim() : "";
+    const cleanEvidence =
+      evidence != null
+        ? evidence
+            .split(/[\r\n]+/)
+            .map((part) => part.trim())
+            .filter(Boolean)
+            .join(" ")
+        : "";
     const summary =
       cleanEvidence !== ""
         ? `Compliance rule ${ruleId} recorded verdict ${verdict} for ${workflow} (${cleanEvidence}).`
diff --git a/.bkit/core/engine/commands/workflow/audit-report.test.ts b/.bkit/core/engine/commands/workflow/audit-report.test.ts
index 7b3dbaace..3b0f2445c 100644
--- a/.bkit/core/engine/commands/workflow/audit-report.test.ts
+++ b/.bkit/core/engine/commands/workflow/audit-report.test.ts
@@ -340,3 +340,44 @@ describe("auditLedgerRows — multiline summary and title sanitization", () => {
     }
   });
 });
+
+describe("auditLedgerRows — linear-time whitespace sanitization", () => {
+  it("auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS", async () => {
+    const { validate } = await import("../../ledgers/telemetry");
+    const paddedTitle = `Token logged\n  in debug output${" ".repeat(60_000)}`;
+    const start = performance.now();
+    const rows = auditLedgerRows({
+      slug: "security",
+      findings: [
+        {
+          id: "security-1",
+          severity: "HIGH",
+          title: paddedTitle,
+          location: "src/a.ts:10",
+        },
+      ],
+    });
+    const elapsedMs = performance.now() - start;
+
+    expect(elapsedMs).toBeLessThan(500);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      kind: "failure",
+      key: "audit-security-token-logged-in-debug-output",
+      summary: "Token logged in debug output",
+      severity: "HIGH",
+      description: "Token logged in debug output (src/a.ts:10); audit security finding security-1",
+      status: "OPEN",
+    });
+    expect(
+      validate({
+        schema: 3,
+        ts: 2001,
+        repo: "o/r",
+        bkit: { version: "6.2.0" },
+        by: { workflow: "utility", step: "manual" },
+        ...rows[0]!,
+      }),
+    ).toEqual({ ok: true });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/audit-report.ts b/.bkit/core/engine/commands/workflow/audit-report.ts
index c60bd689d..5cd6db9e2 100644
--- a/.bkit/core/engine/commands/workflow/audit-report.ts
+++ b/.bkit/core/engine/commands/workflow/audit-report.ts
@@ -51,7 +51,12 @@ const kebab = (text: string) =>
     .replace(/^-+|-+$/g, "")
     .slice(0, 48);
 
-const singleLine = (text: string): string => text.replace(/\s*[\r\n]+\s*/g, " ").trim();
+const singleLine = (text: string): string =>
+  text
+    .split(/[\r\n]+/)
+    .map((part) => part.trim())
+    .filter(Boolean)
+    .join(" ");
 
 export interface AuditEntry extends AuditFinding {
   /** Report-local, stable under reordering: `<slug>-<n>` over the severity/location/title order. */
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 8e8f9e1ac..ac420977b 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -3717,3 +3717,35 @@ describe("bkit ledgers query --brief stats fallback and composite key edge cases
     }
   });
 });
+
+describe("bkit ledgers query --brief — linear-time stats fallback sanitization", () => {
+  it("query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS", async () => {
+    const r = repo();
+    const paddedRuleId = `no-mirror\n  edit${" ".repeat(60_000)}`;
+    put(
+      r,
+      ".bkit/stats.jsonl",
+      JSON.stringify({
+        schema: 3,
+        ts: 5001,
+        kind: "compliance",
+        repo: "o/r",
+        bkit: { version: "6.0.0" },
+        by: { workflow: "build", step: "build-close-workflow" },
+        run: { parentSha: "sha-redos" },
+        rule: { id: paddedRuleId, verdict: "fail" },
+      }) + "\n",
+    );
+
+    const start = performance.now();
+    const res = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
+    const elapsedMs = performance.now() - start;
+
+    expect(res.code).toBe(0);
+    expect(elapsedMs).toBeLessThan(500);
+    expect(res.json.rows).toHaveLength(1);
+    expect(res.json.rows[0].summary).toBe(
+      "Compliance rule no-mirror edit recorded verdict fail for build.",
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 47b6ff504..3f7605e46 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -2227,7 +2227,11 @@ const plainObj = (value: unknown): Record<string, unknown> =>
 /** Coerce a scalar field to a trimmed single-line string, treating null, blank and non-primitives as absent. */
 function cleanScalar(value: unknown): string | undefined {
   if (typeof value === "string") {
-    const collapsed = value.replace(/\s*[\r\n]+\s*/g, " ").trim();
+    const collapsed = value
+      .split(/[\r\n]+/)
+      .map((part) => part.trim())
+      .filter(Boolean)
+      .join(" ");
     return collapsed === "" ? undefined : collapsed;
   }
   if (typeof value === "number") {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 82ed26baa..e56a24030 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -593,10 +593,20 @@ export function restateOutcome(
   const entry = ciEntry(dispatch);
   const ci = [...(draft.ci ?? []), entry];
   const ending = entry.status === "unresolved" ? "close-failed" : "done";
-  const ciStatus = (entry.status ?? "unknown").replace(/\s*[\r\n]+\s*/g, " ").trim() || "unknown";
-  const reasonSuffix = entry.reason
-    ? ` (${entry.reason.replace(/\s*[\r\n]+\s*/g, " ").trim()})`
+  const ciStatus =
+    (entry.status ?? "unknown")
+      .split(/[\r\n]+/)
+      .map((part) => part.trim())
+      .filter(Boolean)
+      .join(" ") || "unknown";
+  const cleanReason = entry.reason
+    ? entry.reason
+        .split(/[\r\n]+/)
+        .map((part) => part.trim())
+        .filter(Boolean)
+        .join(" ")
     : "";
+  const reasonSuffix = cleanReason ? ` (${cleanReason})` : "";
   const summary = `Workflow ${workflow} close restated as ${ending} after CI dispatch ${ciStatus}${reasonSuffix} at ${sha}.`;
   try {
     appendLedgerRows(tree, "stats", [{ ...draft, summary, ending, ci }]);
diff --git a/dist/commands/comply.js b/dist/commands/comply.js
index bf56fcb07..4bcca8456 100644
--- a/dist/commands/comply.js
+++ b/dist/commands/comply.js
@@ -144,7 +144,13 @@ export function buildComplianceRows(input) {
         const violation = violationByRule.get(ruleId);
         const verdict = violation != null ? violation.result : "pass";
         const evidence = violation?.evidence;
-        const cleanEvidence = evidence != null ? evidence.replace(/\s*[\r\n]+\s*/g, " ").trim() : "";
+        const cleanEvidence = evidence != null
+            ? evidence
+                .split(/[\r\n]+/)
+                .map((part) => part.trim())
+                .filter(Boolean)
+                .join(" ")
+            : "";
         const summary = cleanEvidence !== ""
             ? `Compliance rule ${ruleId} recorded verdict ${verdict} for ${workflow} (${cleanEvidence}).`
             : `Compliance rule ${ruleId} recorded verdict ${verdict} for ${workflow}.`;
diff --git a/dist/commands/workflow/audit-report.js b/dist/commands/workflow/audit-report.js
index 71fb5e7f8..8a64821a5 100644
--- a/dist/commands/workflow/audit-report.js
+++ b/dist/commands/workflow/audit-report.js
@@ -21,7 +21,11 @@ const kebab = (text) => text
     .replace(/[^a-z0-9]+/g, "-")
     .replace(/^-+|-+$/g, "")
     .slice(0, 48);
-const singleLine = (text) => text.replace(/\s*[\r\n]+\s*/g, " ").trim();
+const singleLine = (text) => text
+    .split(/[\r\n]+/)
+    .map((part) => part.trim())
+    .filter(Boolean)
+    .join(" ");
 /**
  * The findings in their one deterministic order, each with its ID and ledger key. A held key whose
  * row has the same summary and `file:line` is the same finding and is reused; a held key of a
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 9ed5626fa..56338760f 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -1793,7 +1793,11 @@ const plainObj = (value) => value !== null && typeof value === "object" && !Arra
 /** Coerce a scalar field to a trimmed single-line string, treating null, blank and non-primitives as absent. */
 function cleanScalar(value) {
     if (typeof value === "string") {
-        const collapsed = value.replace(/\s*[\r\n]+\s*/g, " ").trim();
+        const collapsed = value
+            .split(/[\r\n]+/)
+            .map((part) => part.trim())
+            .filter(Boolean)
+            .join(" ");
         return collapsed === "" ? undefined : collapsed;
     }
     if (typeof value === "number") {
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 9c4f64202..4944788b8 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -503,10 +503,19 @@ export function restateOutcome(tree, status, workflow, dispatch, log) {
     const entry = ciEntry(dispatch);
     const ci = [...(draft.ci ?? []), entry];
     const ending = entry.status === "unresolved" ? "close-failed" : "done";
-    const ciStatus = (entry.status ?? "unknown").replace(/\s*[\r\n]+\s*/g, " ").trim() || "unknown";
-    const reasonSuffix = entry.reason
-        ? ` (${entry.reason.replace(/\s*[\r\n]+\s*/g, " ").trim()})`
+    const ciStatus = (entry.status ?? "unknown")
+        .split(/[\r\n]+/)
+        .map((part) => part.trim())
+        .filter(Boolean)
+        .join(" ") || "unknown";
+    const cleanReason = entry.reason
+        ? entry.reason
+            .split(/[\r\n]+/)
+            .map((part) => part.trim())
+            .filter(Boolean)
+            .join(" ")
         : "";
+    const reasonSuffix = cleanReason ? ` (${cleanReason})` : "";
     const summary = `Workflow ${workflow} close restated as ${ending} after CI dispatch ${ciStatus}${reasonSuffix} at ${sha}.`;
     try {
         appendLedgerRows(tree, "stats", [{ ...draft, summary, ending, ci }]);
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 1d552ceea..8b8ded112 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -487,3 +487,6 @@
 {"schema":3,"ts":1796017991229,"firstTs":1794458052291,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-after-github-ts-358","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip","description":"LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:369: On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip. Done when: `buildGithubProjectTokenScopeAdvisory` returns `null` when `BKIT_PRE_PUSH_LOGGED` is set (beside its `isCloudOrCi()` short-circuit), the same as `detectGhMcpToken`'s call site in `runPostInstallCheck`, and `dist/checks/after/github.js` is rebuilt; no other `bkit check` advisory names `BKIT_GH_TOKEN` while that token is unset on purpose.","source":".bkit/core/engine/checks/after/github.ts:369","status":"OPEN"}
 {"schema":3,"ts":1796108316373,"firstTs":1796108316373,"updates":1,"kind":"deferral","key":"1102-ledgers-summaries-good-challenge-low-scripts-harvest-bkit-harvest-mjs-1752","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1102-ledgers-summaries-good"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Harvest `runRows` drops runs when `status.jsonl` `workflow` contains a newline, `chatSummary` emits a leading space on blank `platform`, and `writableRows` throws `TypeError` on nullish row entries","description":"LOW build challenge finding at scripts/harvest/bkit-harvest.mjs:1752: Harvest `runRows` drops runs when `status.jsonl` `workflow` contains a newline, `chatSummary` emits a leading space on blank `platform`, and `writableRows` throws `TypeError` on nullish row entries. Done when: `runRows` collapses `/\\s*[\\r\\n]+\\s*/g` on `run.workflow` and falls back to `\"workflow\"` when missing or blank, `chatSummary` falls back to `\"agent\"` after trimming whitespace, and `writableRows` uses optional chaining (`r?.kind`, `r?.key`) in its rejection log lines instead of throwing on `null` or `undefined` inputs (`.bkit/core/.bkit/jsonl.md` § Summary vs Description, `docs/observability.md` § `[bkit-telemetry]` prefix)","source":"scripts/harvest/bkit-harvest.mjs:1752","status":"OPEN"}
 {"schema":3,"ts":1796108316379,"firstTs":1796108316379,"updates":1,"kind":"deferral","key":"1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-597","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1102-ledgers-summaries-good"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`restateOutcome` emits empty parentheses in `summary` when `dispatch.reason` is whitespace-only","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:597: `restateOutcome` emits empty parentheses in `summary` when `dispatch.reason` is whitespace-only. Done when: `restateOutcome` collapses `/\\s*[\\r\\n]+\\s*/g` and trims `entry.reason` into `cleanReason` before formatting and appends ` (${cleanReason})` only when `cleanReason !== \"\"` (matching `comply.ts:233`), and `dist/commands/workflow/run-facts.js` is rebuilt","source":".bkit/core/engine/commands/workflow/run-facts.ts:597","status":"OPEN"}
+{"schema":3,"ts":1796115193512,"firstTs":1796115193512,"updates":1,"kind":"deferral","key":"1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-audit-report-ts-92","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1102-ledgers-summaries-good"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`auditEntries` forks duplicate `-2` keys when a held audit row has the `\"Audit finding\"` fallback summary or a legacy multiline summary","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/audit-report.ts:92: `auditEntries` forks duplicate `-2` keys when a held audit row has the `\"Audit finding\"` fallback summary or a legacy multiline summary. Done when: `auditEntries` falls back to `\"Audit finding\"` (matching `auditLedgerRows` and `carriedRow`) instead of `\"finding\"` and compares `singleLine(row.summary) === title` alongside `row.summary === f.title` so re-runs reuse the existing `audit-<slug>-*` key without forking `-2` duplicates (`.bkit/core/.bkit/jsonl.md` § Key & References, § Updating a Row), and `dist/commands/workflow/audit-report.js` is rebuilt","source":".bkit/core/engine/commands/workflow/audit-report.ts:92","status":"OPEN"}
+{"schema":3,"ts":1796115193513,"firstTs":1796115193513,"updates":1,"kind":"deferral","key":"1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2852","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1102-ledgers-summaries-good"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`unjustifiedRow` interpolates unsanitized multiline or whitespace-only `row.key` and `fid` into fallback `summary`, causing `bkit ledgers triage` to reject the whole batch with exit 8","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2852: `unjustifiedRow` interpolates unsanitized multiline or whitespace-only `row.key` and `fid` into fallback `summary`, causing `bkit ledgers triage` to reject the whole batch with exit 8. Done when: `unjustifiedRow` sanitizes `row[\"key\"]` (falling back to `\"deferral\"`) and `fid` through `cleanScalar` before constructing its fallback `summary` so every synthesized deferral `summary` is clean single-line text that clears `validate()` (`.bkit/core/.bkit/jsonl.md` § Write Idiom, § Summary vs Description), and `dist/commands/workflow/ledgers.js` is rebuilt","source":".bkit/core/engine/commands/workflow/ledgers.ts:2852","status":"OPEN"}
+{"schema":3,"ts":1796115193514,"firstTs":1796115193514,"updates":1,"kind":"deferral","key":"1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2299","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1102-ledgers-summaries-good"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`briefRow` emits `key: null` on `chat` / `run` rows with a null `key` and passes non-string `summary` values verbatim instead of falling back to `description` or `statsFallbackSummary`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2299: `briefRow` emits `key: null` on `chat` / `run` rows with a null `key` and passes non-string `summary` values verbatim instead of falling back to `description` or `statsFallbackSummary`. Done when: `briefRow` resolves `key: null` on `chat` and `run` rows through `resolvedRowKey(norm)` (matching `queryLedger` in `.bkit/core/engine/ledgers/telemetry.ts:920`) and guards `typeof stored.summary === \"string\" && filled(stored.summary)` so non-string legacy `summary` values fall through to `stored.description` or `statsFallbackSummary(norm)` (`.bkit/core/.bkit/jsonl.md` § Read Idiom), and `dist/commands/workflow/ledgers.js` is rebuilt","source":".bkit/core/engine/commands/workflow/ledgers.ts:2299","status":"OPEN"}
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 88ffe0760..a4f74d9ae 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -901,7 +901,12 @@ export function usageByRun(main, subs, runs) {
 }
 
 function chatSummary(platform, turns, wfNames, settled) {
-  const host = String(platform || "agent").replace(/\s*[\r\n]+\s*/g, " ").trim();
+  const host =
+    String(platform || "agent")
+      .split(/[\r\n]+/)
+      .map((part) => part.trim())
+      .filter(Boolean)
+      .join(" ") || "agent";
   const turnWord = turns === 1 ? "1 turn" : `${turns} turns`;
   const wfClause = wfNames.length > 0 ? ` on ${wfNames.join(", ")}` : "";
   const state = settled === false ? "open" : "settled";
