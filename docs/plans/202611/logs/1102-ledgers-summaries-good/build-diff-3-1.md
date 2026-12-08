diff --git a/.bkit/core/engine/commands/workflow/audit-report.test.ts b/.bkit/core/engine/commands/workflow/audit-report.test.ts
index 95959a92f..7b3dbaace 100644
--- a/.bkit/core/engine/commands/workflow/audit-report.test.ts
+++ b/.bkit/core/engine/commands/workflow/audit-report.test.ts
@@ -213,3 +213,130 @@ describe("auditLedgerRows", () => {
     });
   });
 });
+
+describe("auditLedgerRows — multiline summary and title sanitization", () => {
+  it("auditLedgerRows replaces multiline prior summary and sanitizes title newlines so rows pass validate", async () => {
+    const { validate } = await import("../../ledgers/telemetry");
+    const held = new Map<string, HeldRow>([
+      [
+        "1341-multiline-prior",
+        {
+          summary: "Legacy first line.\nLegacy second line.",
+          locations: ["src/a.ts:10"],
+          row: {
+            schema: 3,
+            ts: 1001,
+            kind: "failure",
+            key: "1341-multiline-prior",
+            repo: "o/r",
+            bkit: { version: "6.0.0" },
+            by: { workflow: "debug", step: "manual" },
+            summary: "Legacy first line.\nLegacy second line.",
+            severity: "MEDIUM",
+            description: "Prior multiline summary row",
+            status: "OPEN",
+          },
+        },
+      ],
+      [
+        "1342-crlf-prior",
+        {
+          summary: "First line.\r\nSecond line.",
+          locations: ["src/b.ts:5"],
+          row: {
+            schema: 3,
+            ts: 1002,
+            kind: "failure",
+            key: "1342-crlf-prior",
+            repo: "o/r",
+            bkit: { version: "6.0.0" },
+            by: { workflow: "debug", step: "manual" },
+            summary: "First line.\r\nSecond line.",
+            severity: "LOW",
+            description: "Prior CRLF summary row",
+            status: "OPEN",
+          },
+        },
+      ],
+      [
+        "1343-valid-prior",
+        {
+          summary: "Valid single-line prior summary.",
+          locations: ["src/c.ts:1"],
+          row: {
+            schema: 3,
+            ts: 1003,
+            kind: "failure",
+            key: "1343-valid-prior",
+            repo: "o/r",
+            bkit: { version: "6.0.0" },
+            by: { workflow: "debug", step: "manual" },
+            summary: "Valid single-line prior summary.",
+            severity: "HIGH",
+            description: "Prior valid summary row",
+            status: "TRIAGED",
+          },
+        },
+      ],
+    ]);
+
+    const rows = auditLedgerRows(
+      {
+        slug: "security",
+        findings: [
+          {
+            id: "security-1",
+            severity: "HIGH",
+            title: "Token logged\n  in debug output",
+            location: "src/a.ts:10",
+            priorKey: "1341-multiline-prior",
+          },
+          {
+            id: "security-2",
+            severity: "MEDIUM",
+            title: "Missing auth check",
+            location: "src/b.ts:5",
+            priorKey: "1342-crlf-prior",
+          },
+          {
+            id: "security-3",
+            severity: "LOW",
+            title: "Header\nmissing",
+            location: "src/c.ts:1",
+            priorKey: "1343-valid-prior",
+          },
+          {
+            id: "security-4",
+            severity: "MEDIUM",
+            title: "Verbose stack trace\r\n  returned to caller",
+            location: "src/d.ts:8",
+          },
+        ],
+      },
+      held,
+    );
+
+    const carriedLf = rows.find((r) => r["key"] === "1341-multiline-prior")!;
+    const carriedCrlf = rows.find((r) => r["key"] === "1342-crlf-prior")!;
+    const carriedValid = rows.find((r) => r["key"] === "1343-valid-prior")!;
+    const freshFinding = rows.find((r) => String(r["key"]).startsWith("audit-security-"))!;
+
+    expect(carriedLf["summary"]).toBe("Token logged in debug output");
+    expect(carriedCrlf["summary"]).toBe("Missing auth check");
+    expect(carriedValid["summary"]).toBe("Valid single-line prior summary.");
+    expect(freshFinding["summary"]).toBe("Verbose stack trace returned to caller");
+
+    for (const emitted of rows) {
+      expect(
+        validate({
+          schema: 3,
+          ts: 2001,
+          repo: "o/r",
+          bkit: { version: "6.2.0" },
+          by: { workflow: "utility", step: "manual" },
+          ...emitted,
+        }),
+      ).toEqual({ ok: true });
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/audit-report.ts b/.bkit/core/engine/commands/workflow/audit-report.ts
index 91ec77a45..c60bd689d 100644
--- a/.bkit/core/engine/commands/workflow/audit-report.ts
+++ b/.bkit/core/engine/commands/workflow/audit-report.ts
@@ -51,6 +51,8 @@ const kebab = (text: string) =>
     .replace(/^-+|-+$/g, "")
     .slice(0, 48);
 
+const singleLine = (text: string): string => text.replace(/\s*[\r\n]+\s*/g, " ").trim();
+
 export interface AuditEntry extends AuditFinding {
   /** Report-local, stable under reordering: `<slug>-<n>` over the severity/location/title order. */
   id: string;
@@ -87,11 +89,16 @@ export function auditEntries(
   return ordered.map((f, i) => {
     let key = f.priorKey;
     if (key === undefined) {
+      const title = singleLine(f.title) || "finding";
       const base = `audit-${result.slug}-${kebab(f.title) || "finding"}`;
       key = base;
       const same = (k: string) => {
         const row = held.get(k);
-        return row !== undefined && row.summary === f.title && row.locations.includes(f.location);
+        return (
+          row !== undefined &&
+          (row.summary === f.title || row.summary === title) &&
+          row.locations.includes(f.location)
+        );
       };
       for (let n = 2; used.has(key) || (held.has(key) && !same(key)); n += 1) key = `${base}-${n}`;
       used.add(key);
@@ -124,15 +131,18 @@ function carriedRow(
     const next = text.indexOf("; audit ", from + mark.length);
     text = text.slice(0, from) + (next < 0 ? "" : text.slice(next));
   }
+  const title = singleLine(e.title) || "Audit finding";
   const priorSummary =
-    typeof prior["summary"] === "string" && prior["summary"].trim() !== ""
+    typeof prior["summary"] === "string" &&
+    prior["summary"].trim() !== "" &&
+    !/[\r\n]/.test(prior["summary"])
       ? prior["summary"]
-      : e.title;
+      : title;
   return {
     ...Object.fromEntries(Object.entries(prior).filter(([k]) => !WRITER_FIELDS.includes(k))),
     summary: priorSummary,
     severity: rank(prior["severity"]) <= rank(e.severity) ? prior["severity"] : e.severity,
-    description: `${text || e.title}${mark}${e.id}: ${e.title} (${e.location})`,
+    description: `${text || title}${mark}${e.id}: ${title} (${e.location})`,
   };
 }
 
@@ -147,12 +157,13 @@ export function auditLedgerRows(
   return auditEntries(result, held).map((e) => {
     const prior = e.key.startsWith(`audit-${result.slug}-`) ? undefined : held.get(e.key)?.row;
     if (prior !== undefined) return carriedRow(prior, e, result.slug);
+    const title = singleLine(e.title) || "Audit finding";
     return {
       kind: "failure",
       key: e.key,
-      summary: e.title,
+      summary: title,
       severity: e.severity,
-      description: `${e.title} (${e.location}); audit ${result.slug} finding ${e.id}`,
+      description: `${title} (${e.location}); audit ${result.slug} finding ${e.id}`,
       status: "OPEN",
     };
   });
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index b1eeb5a0b..8e8f9e1ac 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -3534,3 +3534,186 @@ describe("the bookkeeping sinks check month and fid for every caller", () => {
     expect(staged(r)).toBe("");
   });
 });
+
+describe("bkit ledgers query --brief stats fallback and composite key edge cases", () => {
+  it("query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields", async () => {
+    const r = repo();
+    put(
+      r,
+      ".bkit/stats.jsonl",
+      [
+        JSON.stringify({
+          ts: 3001,
+          kind: "run",
+          key: "fp:000000000000:build:3001",
+          repo: "fp:000000000000",
+          workflow: "build",
+          fid: "fp:000000000000",
+          ending: "done",
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 3002,
+          kind: "counter",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "", step: "build-close-workflow" },
+          run: { parentSha: "sha-cnt" },
+          counter: { name: "   ", value: null },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 3003,
+          kind: "chat",
+          key: "codex:s-blank",
+          repo: "fp:000000000000",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "chat-stats", step: "scan" },
+          session: { platform: "", id: "s-blank" },
+          scan: { settled: false },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 3004,
+          kind: "compliance",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "   ", step: "build-close-workflow" },
+          run: { parentSha: "sha-comp-blank" },
+          rule: { id: "", verdict: "  " },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 3005,
+          kind: "outcome",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "ship\n  retry", step: "ship-close-workflow" },
+          run: { parentSha: "sha2\r\n  next" },
+          time: null,
+          ending: "   ",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 3006,
+          kind: "compliance",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "build\n  close", step: "build-close-workflow" },
+          run: { parentSha: "sha-comp-nl" },
+          rule: { id: "no-mirror\n  edit", verdict: "fail\r\n  late" },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 3007,
+          kind: "run",
+          key: "fp:000000000000:build:3007",
+          repo: "fp:000000000000",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "debug\n  1", step: "scan" },
+          run: { fid: "fp:111\r\n  222", issue: null, n: 2, parentSha: null, parentShas: [] },
+          ending: "close\n  failed",
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 3008,
+          kind: "chat",
+          key: "claude-code:s\n  1",
+          repo: "fp:000000000000",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "chat-stats", step: "scan" },
+          session: { platform: "claude\r\n  code", id: "s1" },
+          scan: { settled: true },
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const res = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
+    expect(res.code).toBe(0);
+    const summaries: string[] = res.json.rows.map((row: { summary: string }) => row.summary);
+    expect(summaries).toEqual([
+      "Workflow build run for fp:000000000000 ended done.",
+      "Workflow workflow close recorded counter counter=?.",
+      "Agent chat codex:s-blank (open).",
+      "Compliance rule rule recorded verdict unknown for workflow.",
+      "Workflow ship retry close ended done at sha2 next.",
+      "Compliance rule no-mirror edit recorded verdict fail late for build close.",
+      "Workflow debug 1 run #2 for fp:111 222 ended close failed.",
+      "Claude code chat claude-code:s 1 (settled).",
+    ]);
+    for (const s of summaries) {
+      expect(s).toMatch(/^\S[^\r\n]*$/);
+      expect(s).not.toContain("#null");
+      expect(s).not.toContain("=null");
+    }
+  });
+
+  it("query brief and key filter resolve null or empty key on composite stats rows to composite identity", async () => {
+    const r = repo();
+    put(
+      r,
+      ".bkit/stats.jsonl",
+      [
+        JSON.stringify({
+          schema: 3,
+          ts: 4001,
+          kind: "compliance",
+          key: null,
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: "sha-null" },
+          rule: { id: "no-mirror-edit", verdict: "pass" },
+          summary: "Compliance rule no-mirror-edit recorded verdict pass for build.",
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 4002,
+          kind: "counter",
+          key: "",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: "sha-empty" },
+          counter: { name: "verifyAttempt", value: 1, source: "shell-bus" },
+          summary: "Workflow build close recorded counter verifyAttempt=1.",
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 4003,
+          kind: "outcome",
+          key: "   ",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "ship", step: "ship-close-workflow" },
+          run: { parentSha: "sha-ws" },
+          time: null,
+          ending: "done",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+          summary: "Workflow ship close ended done at sha-ws.",
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const expectedKeys = [
+      "compliance o/r build sha-null no-mirror-edit",
+      "counter o/r build sha-empty verifyAttempt",
+      "outcome o/r ship sha-ws",
+    ];
+    const brief = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
+    expect(brief.code).toBe(0);
+    expect(brief.json.rows.map((row: { key: unknown }) => row.key)).toEqual(expectedKeys);
+
+    for (const compositeKey of expectedKeys) {
+      const opened = await run(r, [
+        "query",
+        `--root=${r}`,
+        "--ledger=stats",
+        `--key=${compositeKey}`,
+      ]);
+      expect(opened.code).toBe(0);
+      expect(opened.json.rows).toHaveLength(1);
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 2e0dfc010..47b6ff504 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -19,13 +19,14 @@ import { readBkitVersion } from "../../install/version-file.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import {
   APPEND_LEDGERS,
+  COMPOSITE_KEY_KINDS,
   SCHEMA,
   UNJUSTIFIED_REASON,
   gitEnv,
-  identity,
   normalize,
   parse,
   queryLedger,
+  resolvedRowKey,
   mintTs,
   resolveRepoSlug,
   defaultStatus,
@@ -2218,51 +2219,72 @@ const BRIEF_DESCRIPTION_CHARS = 200;
 const filled = (value: unknown): boolean =>
   value !== undefined && value !== null && !(typeof value === "string" && value.trim() === "");
 
+const plainObj = (value: unknown): Record<string, unknown> =>
+  value !== null && typeof value === "object" && !Array.isArray(value)
+    ? (value as Record<string, unknown>)
+    : {};
+
+/** Coerce a scalar field to a trimmed single-line string, treating null, blank and non-primitives as absent. */
+function cleanScalar(value: unknown): string | undefined {
+  if (typeof value === "string") {
+    const collapsed = value.replace(/\s*[\r\n]+\s*/g, " ").trim();
+    return collapsed === "" ? undefined : collapsed;
+  }
+  if (typeof value === "number") {
+    return Number.isFinite(value) ? String(value) : undefined;
+  }
+  if (typeof value === "boolean" || typeof value === "bigint") {
+    return String(value);
+  }
+  return undefined;
+}
+
 /** Ledgers readable through `bkit ledgers query`: all append ledgers plus `.bkit/issues.jsonl`. */
 const QUERY_LEDGERS: Record<string, { file: string }> = {
   ...APPEND_LEDGERS,
   issues: { file: COMPACT_LEDGERS.issues },
 };
 
-const COMPOSITE_KEY_KINDS = new Set(["compliance", "counter", "outcome"]);
-
 /** Synthesize a single-line fallback summary for an older stats row without `summary` or `description`. */
 function statsFallbackSummary(norm: Record<string, unknown>): string | undefined {
-  const kind = String(norm["kind"] ?? "");
-  const wf = String(
-    (norm["by"] as Record<string, unknown> | undefined)?.["workflow"] ?? "workflow",
-  );
+  const rec = plainObj(norm);
+  const kind = cleanScalar(rec["kind"]);
+  const wf = cleanScalar(plainObj(rec["by"])["workflow"]) ?? "workflow";
   if (kind === "compliance") {
-    const rule = (norm["rule"] as Record<string, unknown> | undefined) ?? {};
-    return `Compliance rule ${String(rule["id"] ?? "rule")} recorded verdict ${String(rule["verdict"] ?? "unknown")} for ${wf}.`;
+    const rule = plainObj(rec["rule"]);
+    const ruleId = cleanScalar(rule["id"]) ?? "rule";
+    const verdict = cleanScalar(rule["verdict"]) ?? "unknown";
+    return `Compliance rule ${ruleId} recorded verdict ${verdict} for ${wf}.`;
   }
   if (kind === "counter") {
-    const c = (norm["counter"] as Record<string, unknown> | undefined) ?? {};
-    const val = c["value"] !== undefined ? String(c["value"]) : "?";
-    return `Workflow ${wf} close recorded counter ${String(c["name"] ?? "counter")}=${val}.`;
+    const c = plainObj(rec["counter"]);
+    const name = cleanScalar(c["name"]) ?? "counter";
+    const val = cleanScalar(c["value"]) ?? "?";
+    return `Workflow ${wf} close recorded counter ${name}=${val}.`;
   }
   if (kind === "outcome") {
-    const ending = String(norm["ending"] ?? "done");
-    const run = (norm["run"] as Record<string, unknown> | undefined) ?? {};
-    const sha =
-      typeof run["parentSha"] === "string" && run["parentSha"] !== ""
-        ? ` at ${run["parentSha"]}`
-        : "";
+    const ending = cleanScalar(rec["ending"]) ?? "done";
+    const parentSha = cleanScalar(plainObj(rec["run"])["parentSha"]);
+    const sha = parentSha !== undefined ? ` at ${parentSha}` : "";
     return `Workflow ${wf} close ended ${ending}${sha}.`;
   }
   if (kind === "chat") {
-    const session = (norm["session"] as Record<string, unknown> | undefined) ?? {};
-    const platform = String(session["platform"] ?? "agent");
-    const scan = (norm["scan"] as Record<string, unknown> | undefined) ?? {};
+    const session = plainObj(rec["session"]);
+    const platform = cleanScalar(session["platform"]) ?? "agent";
+    const scan = plainObj(rec["scan"]);
     const state = scan["settled"] === false ? "open" : "settled";
-    const keyPart = typeof norm["key"] === "string" && norm["key"] !== "" ? ` ${norm["key"]}` : "";
+    const key = cleanScalar(rec["key"]);
+    const keyPart = key !== undefined ? ` ${key}` : "";
     return `${platform.charAt(0).toUpperCase() + platform.slice(1)} chat${keyPart} (${state}).`;
   }
   if (kind === "run") {
-    const r = (norm["run"] as Record<string, unknown> | undefined) ?? {};
-    const ordinal = r["n"] !== undefined ? ` #${String(r["n"])}` : "";
-    const fid = typeof r["fid"] === "string" && r["fid"] !== "" ? ` for ${r["fid"]}` : "";
-    return `Workflow ${wf} run${ordinal}${fid} ended ${String(norm["ending"] ?? "done")}.`;
+    const r = plainObj(rec["run"]);
+    const n = cleanScalar(r["n"]);
+    const ordinal = n !== undefined ? ` #${n}` : "";
+    const fidVal = cleanScalar(r["fid"]);
+    const fid = fidVal !== undefined ? ` for ${fidVal}` : "";
+    const ending = cleanScalar(rec["ending"]) ?? "done";
+    return `Workflow ${wf} run${ordinal}${fid} ended ${ending}.`;
   }
   return undefined;
 }
@@ -2270,13 +2292,14 @@ function statsFallbackSummary(norm: Record<string, unknown>): string | undefined
 /** The `--brief` listing of one row: the three fields a reader needs to pick the rows to read whole.
  * A row with no summary lists the start of its description (or a fallback summary on older stats rows). */
 function briefRow(row: unknown): Record<string, unknown> {
-  const stored = (row ?? {}) as Record<string, unknown>;
+  const stored = plainObj(row);
   const norm = normalize(stored);
   const brief: Record<string, unknown> = {};
-  if (stored["key"] !== undefined) {
+  const kind = typeof norm["kind"] === "string" ? norm["kind"] : "";
+  if (COMPOSITE_KEY_KINDS.has(kind)) {
+    brief.key = resolvedRowKey(norm as TelemetryEvent);
+  } else if (stored["key"] !== undefined) {
     brief.key = stored["key"];
-  } else if (COMPOSITE_KEY_KINDS.has(String(norm["kind"] ?? ""))) {
-    brief.key = identity(norm as TelemetryEvent);
   }
   if (stored["status"] !== undefined) brief.status = stored["status"];
   if (filled(stored.summary)) {
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index ea50d1be9..29a657682 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3319,3 +3319,38 @@ describe("summary validation across all 11 kinds and legacy read tolerance", ()
     expect(queryLedger(raw, { key: compId }).rows).toHaveLength(1);
   });
 });
+
+describe("queryLedger — composite stats identity on empty or blank key fields", () => {
+  it("queryLedger matches composite identity when a stats row carries an empty string key", () => {
+    const comp = complianceEvent({ ts: 5001, run: { parentSha: "sha-comp" } });
+    const cnt = counterEvent({ ts: 5002, run: { parentSha: "sha-cnt" } });
+    const out = outcomeEvent({ ts: 5003, run: { parentSha: "sha-out" } });
+    const compId = identity(comp);
+    const cntId = identity(cnt);
+    const outId = identity(out);
+
+    const raw =
+      [
+        JSON.stringify({ ...comp, key: "" }),
+        JSON.stringify({ ...cnt, key: "   " }),
+        JSON.stringify({ ...out, key: null }),
+      ].join("\n") + "\n";
+
+    expect(queryLedger(raw, { key: compId }).rows).toHaveLength(1);
+    expect(queryLedger(raw, { key: compId }).rows[0]).toMatchObject({
+      kind: "compliance",
+      run: { parentSha: "sha-comp" },
+    });
+    expect(queryLedger(raw, { key: cntId }).rows).toHaveLength(1);
+    expect(queryLedger(raw, { key: cntId }).rows[0]).toMatchObject({
+      kind: "counter",
+      run: { parentSha: "sha-cnt" },
+    });
+    expect(queryLedger(raw, { key: outId }).rows).toHaveLength(1);
+    expect(queryLedger(raw, { key: outId }).rows[0]).toMatchObject({
+      kind: "outcome",
+      run: { parentSha: "sha-out" },
+    });
+    expect(queryLedger(raw, { key: "" }).rows).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 261895965..4ce3bfa28 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -901,6 +901,25 @@ export function identity(event: TelemetryEvent): string {
   }
 }
 
+export const COMPOSITE_KEY_KINDS: ReadonlySet<string> = new Set([
+  "compliance",
+  "counter",
+  "outcome",
+]);
+
+/**
+ * Resolve the lookup `key` of a normalized row: on composite-key kinds (`compliance`,
+ * `counter`, `outcome`), `null`, empty or whitespace-only `key` values are treated as
+ * absent and fall back to {@link identity}.
+ */
+export function resolvedRowKey(event: TelemetryEvent): unknown {
+  const kind = typeof event.kind === "string" ? event.kind : "";
+  if (COMPOSITE_KEY_KINDS.has(kind)) {
+    return typeof event.key === "string" && event.key.trim() !== "" ? event.key : identity(event);
+  }
+  return event.key ?? identity(event);
+}
+
 // ---------------------------------------------------------------------------
 // Normalize — read a row written without `schema` in the schema-2 shape
 // ---------------------------------------------------------------------------
@@ -2049,7 +2068,7 @@ export function queryLedger(raw: string, filter: LedgerQuery = {}): LedgerQueryR
   const rows = winners
     .map(([, e]) => e)
     .filter((e) => {
-      if (filter.key !== undefined && (e.key ?? identity(e)) !== filter.key) return false;
+      if (filter.key !== undefined && resolvedRowKey(e) !== filter.key) return false;
       if (filter.status === undefined) return true;
       const status = e.status ?? defaultStatus(String(e.kind));
       return status === filter.status;
diff --git a/dist/commands/workflow/audit-report.js b/dist/commands/workflow/audit-report.js
index 04f3a00f0..71fb5e7f8 100644
--- a/dist/commands/workflow/audit-report.js
+++ b/dist/commands/workflow/audit-report.js
@@ -21,6 +21,7 @@ const kebab = (text) => text
     .replace(/[^a-z0-9]+/g, "-")
     .replace(/^-+|-+$/g, "")
     .slice(0, 48);
+const singleLine = (text) => text.replace(/\s*[\r\n]+\s*/g, " ").trim();
 /**
  * The findings in their one deterministic order, each with its ID and ledger key. A held key whose
  * row has the same summary and `file:line` is the same finding and is reused; a held key of a
@@ -36,11 +37,14 @@ export function auditEntries(result, held = new Map()) {
     return ordered.map((f, i) => {
         let key = f.priorKey;
         if (key === undefined) {
+            const title = singleLine(f.title) || "finding";
             const base = `audit-${result.slug}-${kebab(f.title) || "finding"}`;
             key = base;
             const same = (k) => {
                 const row = held.get(k);
-                return row !== undefined && row.summary === f.title && row.locations.includes(f.location);
+                return (row !== undefined &&
+                    (row.summary === f.title || row.summary === title) &&
+                    row.locations.includes(f.location));
             };
             for (let n = 2; used.has(key) || (held.has(key) && !same(key)); n += 1)
                 key = `${base}-${n}`;
@@ -68,14 +72,17 @@ function carriedRow(prior, e, slug) {
         const next = text.indexOf("; audit ", from + mark.length);
         text = text.slice(0, from) + (next < 0 ? "" : text.slice(next));
     }
-    const priorSummary = typeof prior["summary"] === "string" && prior["summary"].trim() !== ""
+    const title = singleLine(e.title) || "Audit finding";
+    const priorSummary = typeof prior["summary"] === "string" &&
+        prior["summary"].trim() !== "" &&
+        !/[\r\n]/.test(prior["summary"])
         ? prior["summary"]
-        : e.title;
+        : title;
     return {
         ...Object.fromEntries(Object.entries(prior).filter(([k]) => !WRITER_FIELDS.includes(k))),
         summary: priorSummary,
         severity: rank(prior["severity"]) <= rank(e.severity) ? prior["severity"] : e.severity,
-        description: `${text || e.title}${mark}${e.id}: ${e.title} (${e.location})`,
+        description: `${text || title}${mark}${e.id}: ${title} (${e.location})`,
     };
 }
 /**
@@ -87,12 +94,13 @@ export function auditLedgerRows(result, held = new Map()) {
         const prior = e.key.startsWith(`audit-${result.slug}-`) ? undefined : held.get(e.key)?.row;
         if (prior !== undefined)
             return carriedRow(prior, e, result.slug);
+        const title = singleLine(e.title) || "Audit finding";
         return {
             kind: "failure",
             key: e.key,
-            summary: e.title,
+            summary: title,
             severity: e.severity,
-            description: `${e.title} (${e.location}); audit ${result.slug} finding ${e.id}`,
+            description: `${title} (${e.location}); audit ${result.slug} finding ${e.id}`,
             status: "OPEN",
         };
     });
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 7b54aa3e3..9ed5626fa 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -15,7 +15,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { APPEND_LEDGERS, SCHEMA, UNJUSTIFIED_REASON, gitEnv, identity, normalize, parse, queryLedger, mintTs, resolveRepoSlug, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
+import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, UNJUSTIFIED_REASON, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
 import { COMPACT_LEDGERS, compactLedgers } from "../../ledgers/compact.js";
 import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, actionHash, appendHeld, appendLine, correctionScope, ledgerEffect, ledgerIntent, ledgerOperation, ledgerOperationsFile, pendingLedgerIntentsFor, recordLedgerIntent, recordLedgerOperation, statusTimestamp, withTargetLock, writePrepared, } from "../../ledgers/status.js";
 import { CommandError, CorrectionExhausted, EXIT, INVOCATION_FLAG, invocationDir, isIgnoredPath, isSharedBranch, NoWriteRejection, parseJson, UncertainEffect, wholeNumber, } from "../lib.js";
@@ -1787,60 +1787,83 @@ function decodeCursor(text) {
 /** How much of a description stands in for a missing summary in the `--brief` listing. */
 const BRIEF_DESCRIPTION_CHARS = 200;
 const filled = (value) => value !== undefined && value !== null && !(typeof value === "string" && value.trim() === "");
+const plainObj = (value) => value !== null && typeof value === "object" && !Array.isArray(value)
+    ? value
+    : {};
+/** Coerce a scalar field to a trimmed single-line string, treating null, blank and non-primitives as absent. */
+function cleanScalar(value) {
+    if (typeof value === "string") {
+        const collapsed = value.replace(/\s*[\r\n]+\s*/g, " ").trim();
+        return collapsed === "" ? undefined : collapsed;
+    }
+    if (typeof value === "number") {
+        return Number.isFinite(value) ? String(value) : undefined;
+    }
+    if (typeof value === "boolean" || typeof value === "bigint") {
+        return String(value);
+    }
+    return undefined;
+}
 /** Ledgers readable through `bkit ledgers query`: all append ledgers plus `.bkit/issues.jsonl`. */
 const QUERY_LEDGERS = {
     ...APPEND_LEDGERS,
     issues: { file: COMPACT_LEDGERS.issues },
 };
-const COMPOSITE_KEY_KINDS = new Set(["compliance", "counter", "outcome"]);
 /** Synthesize a single-line fallback summary for an older stats row without `summary` or `description`. */
 function statsFallbackSummary(norm) {
-    const kind = String(norm["kind"] ?? "");
-    const wf = String(norm["by"]?.["workflow"] ?? "workflow");
+    const rec = plainObj(norm);
+    const kind = cleanScalar(rec["kind"]);
+    const wf = cleanScalar(plainObj(rec["by"])["workflow"]) ?? "workflow";
     if (kind === "compliance") {
-        const rule = norm["rule"] ?? {};
-        return `Compliance rule ${String(rule["id"] ?? "rule")} recorded verdict ${String(rule["verdict"] ?? "unknown")} for ${wf}.`;
+        const rule = plainObj(rec["rule"]);
+        const ruleId = cleanScalar(rule["id"]) ?? "rule";
+        const verdict = cleanScalar(rule["verdict"]) ?? "unknown";
+        return `Compliance rule ${ruleId} recorded verdict ${verdict} for ${wf}.`;
     }
     if (kind === "counter") {
-        const c = norm["counter"] ?? {};
-        const val = c["value"] !== undefined ? String(c["value"]) : "?";
-        return `Workflow ${wf} close recorded counter ${String(c["name"] ?? "counter")}=${val}.`;
+        const c = plainObj(rec["counter"]);
+        const name = cleanScalar(c["name"]) ?? "counter";
+        const val = cleanScalar(c["value"]) ?? "?";
+        return `Workflow ${wf} close recorded counter ${name}=${val}.`;
     }
     if (kind === "outcome") {
-        const ending = String(norm["ending"] ?? "done");
-        const run = norm["run"] ?? {};
-        const sha = typeof run["parentSha"] === "string" && run["parentSha"] !== ""
-            ? ` at ${run["parentSha"]}`
-            : "";
+        const ending = cleanScalar(rec["ending"]) ?? "done";
+        const parentSha = cleanScalar(plainObj(rec["run"])["parentSha"]);
+        const sha = parentSha !== undefined ? ` at ${parentSha}` : "";
         return `Workflow ${wf} close ended ${ending}${sha}.`;
     }
     if (kind === "chat") {
-        const session = norm["session"] ?? {};
-        const platform = String(session["platform"] ?? "agent");
-        const scan = norm["scan"] ?? {};
+        const session = plainObj(rec["session"]);
+        const platform = cleanScalar(session["platform"]) ?? "agent";
+        const scan = plainObj(rec["scan"]);
         const state = scan["settled"] === false ? "open" : "settled";
-        const keyPart = typeof norm["key"] === "string" && norm["key"] !== "" ? ` ${norm["key"]}` : "";
+        const key = cleanScalar(rec["key"]);
+        const keyPart = key !== undefined ? ` ${key}` : "";
         return `${platform.charAt(0).toUpperCase() + platform.slice(1)} chat${keyPart} (${state}).`;
     }
     if (kind === "run") {
-        const r = norm["run"] ?? {};
-        const ordinal = r["n"] !== undefined ? ` #${String(r["n"])}` : "";
-        const fid = typeof r["fid"] === "string" && r["fid"] !== "" ? ` for ${r["fid"]}` : "";
-        return `Workflow ${wf} run${ordinal}${fid} ended ${String(norm["ending"] ?? "done")}.`;
+        const r = plainObj(rec["run"]);
+        const n = cleanScalar(r["n"]);
+        const ordinal = n !== undefined ? ` #${n}` : "";
+        const fidVal = cleanScalar(r["fid"]);
+        const fid = fidVal !== undefined ? ` for ${fidVal}` : "";
+        const ending = cleanScalar(rec["ending"]) ?? "done";
+        return `Workflow ${wf} run${ordinal}${fid} ended ${ending}.`;
     }
     return undefined;
 }
 /** The `--brief` listing of one row: the three fields a reader needs to pick the rows to read whole.
  * A row with no summary lists the start of its description (or a fallback summary on older stats rows). */
 function briefRow(row) {
-    const stored = (row ?? {});
+    const stored = plainObj(row);
     const norm = normalize(stored);
     const brief = {};
-    if (stored["key"] !== undefined) {
-        brief.key = stored["key"];
+    const kind = typeof norm["kind"] === "string" ? norm["kind"] : "";
+    if (COMPOSITE_KEY_KINDS.has(kind)) {
+        brief.key = resolvedRowKey(norm);
     }
-    else if (COMPOSITE_KEY_KINDS.has(String(norm["kind"] ?? ""))) {
-        brief.key = identity(norm);
+    else if (stored["key"] !== undefined) {
+        brief.key = stored["key"];
     }
     if (stored["status"] !== undefined)
         brief.status = stored["status"];
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index c6266115e..2fccd86f0 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -349,6 +349,23 @@ export function identity(event) {
             return `${event.kind} ${event.repo} ${event.key ?? event.ts}`;
     }
 }
+export const COMPOSITE_KEY_KINDS = new Set([
+    "compliance",
+    "counter",
+    "outcome",
+]);
+/**
+ * Resolve the lookup `key` of a normalized row: on composite-key kinds (`compliance`,
+ * `counter`, `outcome`), `null`, empty or whitespace-only `key` values are treated as
+ * absent and fall back to {@link identity}.
+ */
+export function resolvedRowKey(event) {
+    const kind = typeof event.kind === "string" ? event.kind : "";
+    if (COMPOSITE_KEY_KINDS.has(kind)) {
+        return typeof event.key === "string" && event.key.trim() !== "" ? event.key : identity(event);
+    }
+    return event.key ?? identity(event);
+}
 const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
 /** `o` without its undefined fields, so an absent value stays absent. */
 const defined = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
@@ -1332,7 +1349,7 @@ export function queryLedger(raw, filter = {}) {
     const rows = winners
         .map(([, e]) => e)
         .filter((e) => {
-        if (filter.key !== undefined && (e.key ?? identity(e)) !== filter.key)
+        if (filter.key !== undefined && resolvedRowKey(e) !== filter.key)
             return false;
         if (filter.status === undefined)
             return true;
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 3e3765316..1d552ceea 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -485,3 +485,5 @@
 {"schema":3,"ts":1796017991227,"firstTs":1794384383935,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-475","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A repo whose hook copy predates the log block entirely (no `BKIT_PRE_PUSH_LOGGED`) gets the `pre-push-direnv` tip asking it to \"replace the log block\", a block its hook does not have, so the agent following the ask has nothing to replace","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:652: A repo whose hook copy predates the log block entirely (no `BKIT_PRE_PUSH_LOGGED`) gets the `pre-push-direnv` tip asking it to \"replace the log block\", a block its hook does not have, so the agent following the ask has nothing to replace. Done when: Either `fires` requires `BKIT_PRE_PUSH_LOGGED` in the hook, or the `ask` says to add the template's log block below `set -e` when the hook has none, or replace it when it has one; `dist/checks/tips/catalogue.js` rebuilt to match.","source":".bkit/core/engine/checks/tips/catalogue.ts:652","status":"OPEN"}
 {"schema":3,"ts":1796017991228,"firstTs":1794384383934,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-480","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The `pre-push-direnv` tip goes silent for any hook that mentions `direnv exec` anywhere (a comment, or a repo extra such as `direnv exec . pnpm ...`), so a stale log block that still runs `sh \"$0\" \"$@\"` never gets the tip","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:659: The `pre-push-direnv` tip goes silent for any hook that mentions `direnv exec` anywhere (a comment, or a repo extra such as `direnv exec . pnpm ...`), so a stale log block that still runs `sh \"$0\" \"$@\"` never gets the tip. Done when: `fires` matches the inner-run line itself (e.g. `direnv exec . sh \"$0\"`) rather than the bare substring `direnv exec`, in `.bkit/core/engine/checks/tips/catalogue.ts` and the rebuilt `dist/checks/tips/catalogue.js`, and bkit's own repo still does not fire it.","source":".bkit/core/engine/checks/tips/catalogue.ts:659","status":"OPEN"}
 {"schema":3,"ts":1796017991229,"firstTs":1794458052291,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-after-github-ts-358","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip","description":"LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:369: On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip. Done when: `buildGithubProjectTokenScopeAdvisory` returns `null` when `BKIT_PRE_PUSH_LOGGED` is set (beside its `isCloudOrCi()` short-circuit), the same as `detectGhMcpToken`'s call site in `runPostInstallCheck`, and `dist/checks/after/github.js` is rebuilt; no other `bkit check` advisory names `BKIT_GH_TOKEN` while that token is unset on purpose.","source":".bkit/core/engine/checks/after/github.ts:369","status":"OPEN"}
+{"schema":3,"ts":1796108316373,"firstTs":1796108316373,"updates":1,"kind":"deferral","key":"1102-ledgers-summaries-good-challenge-low-scripts-harvest-bkit-harvest-mjs-1752","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1102-ledgers-summaries-good"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Harvest `runRows` drops runs when `status.jsonl` `workflow` contains a newline, `chatSummary` emits a leading space on blank `platform`, and `writableRows` throws `TypeError` on nullish row entries","description":"LOW build challenge finding at scripts/harvest/bkit-harvest.mjs:1752: Harvest `runRows` drops runs when `status.jsonl` `workflow` contains a newline, `chatSummary` emits a leading space on blank `platform`, and `writableRows` throws `TypeError` on nullish row entries. Done when: `runRows` collapses `/\\s*[\\r\\n]+\\s*/g` on `run.workflow` and falls back to `\"workflow\"` when missing or blank, `chatSummary` falls back to `\"agent\"` after trimming whitespace, and `writableRows` uses optional chaining (`r?.kind`, `r?.key`) in its rejection log lines instead of throwing on `null` or `undefined` inputs (`.bkit/core/.bkit/jsonl.md` § Summary vs Description, `docs/observability.md` § `[bkit-telemetry]` prefix)","source":"scripts/harvest/bkit-harvest.mjs:1752","status":"OPEN"}
+{"schema":3,"ts":1796108316379,"firstTs":1796108316379,"updates":1,"kind":"deferral","key":"1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-597","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1102-ledgers-summaries-good"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`restateOutcome` emits empty parentheses in `summary` when `dispatch.reason` is whitespace-only","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:597: `restateOutcome` emits empty parentheses in `summary` when `dispatch.reason` is whitespace-only. Done when: `restateOutcome` collapses `/\\s*[\\r\\n]+\\s*/g` and trims `entry.reason` into `cleanReason` before formatting and appends ` (${cleanReason})` only when `cleanReason !== \"\"` (matching `comply.ts:233`), and `dist/commands/workflow/run-facts.js` is rebuilt","source":".bkit/core/engine/commands/workflow/run-facts.ts:597","status":"OPEN"}
