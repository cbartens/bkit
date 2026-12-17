diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 17b24c890..541a617f3 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -3942,6 +3942,353 @@ describe("bkit decisions record", () => {
       }),
     ]);
   });
+
+  it("refuses settled-questions files with subheadings or an empty section instead of silently exiting 0", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\nline 3\n");
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const runSettled = (name: string, content: string) => {
+      const file = path.join(logs, name);
+      fs.writeFileSync(file, content);
+      return run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=plan",
+          "--point=plan.questions",
+          `--from-settled=${file}`,
+        ],
+        root,
+      );
+    };
+
+    const leadingSubheading = await runSettled(
+      "plan-settled-leading-sub.md",
+      [
+        "## Settled questions",
+        "",
+        "### Group A",
+        "",
+        "- Which format?",
+        "  - Settled: CSV",
+        "  - Step: 3",
+        "  - Reason: Matches existing tools",
+        "  - Evidence: src/a.ts:2",
+        "",
+      ].join("\n"),
+    );
+    expect(leadingSubheading.code).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    const trailingSubheading = await runSettled(
+      "plan-settled-trailing-sub.md",
+      [
+        "## Settled questions",
+        "",
+        "- First question?",
+        "  - Settled: First answer",
+        "  - Step: 3",
+        "  - Reason: Matches source",
+        "  - Evidence: src/a.ts:1",
+        "",
+        "### More questions",
+        "",
+        "- Second question?",
+        "  - Settled: Second answer",
+        "  - Step: 3",
+        "  - Reason: Matches source",
+        "  - Evidence: src/a.ts:2",
+        "",
+      ].join("\n"),
+    );
+    expect(trailingSubheading.code).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    const emptySection = await runSettled(
+      "plan-settled-empty.md",
+      ["## Settled questions", "", "## Notes", "", "Nothing settled.", ""].join("\n"),
+    );
+    expect(emptySection.code).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    const noneSentinel = await runSettled(
+      "plan-settled-none.md",
+      ["## Settled questions", "", "None.", ""].join("\n"),
+    );
+    expect(noneSentinel.code, noneSentinel.err).toBe(0);
+    expect(noneSentinel.json).toMatchObject({ recorded: 0 });
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    const level2Stops = await runSettled(
+      "plan-settled-h2-stop.md",
+      [
+        "## Settled questions",
+        "",
+        "- Which format?",
+        "  - Settled: CSV",
+        "  - Step: 3",
+        "  - Reason: Matches existing tools",
+        "  - Evidence: src/a.ts:2",
+        "",
+        "## Notes",
+        "",
+        "Ignored trailing prose.",
+        "",
+      ].join("\n"),
+    );
+    expect(level2Stops.code, level2Stops.err).toBe(0);
+    expect(level2Stops.json).toMatchObject({ recorded: 1 });
+    expect(answerRows(status)).toHaveLength(1);
+  });
+
+  it("refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, "docs/decisions.jsonl"),
+      [
+        {
+          schema: 3,
+          ts: 1700000000000,
+          repo: "owner/repo",
+          kind: "decision",
+          key: "compacted-superseded",
+          status: "SUPERSEDED",
+          summary: "Old superseded decision",
+        },
+        {
+          schema: 3,
+          ts: 1700000001000,
+          repo: "owner/repo",
+          kind: "decision",
+          key: "overturned-decision",
+          status: "ACTIVE",
+          summary: "Initially active decision",
+        },
+        {
+          schema: 3,
+          ts: 1700000002000,
+          repo: "owner/repo",
+          kind: "decision",
+          key: "overturned-decision",
+          status: "SUPERSEDED",
+          summary: "Superseded by newer decision",
+        },
+        {
+          schema: 3,
+          ts: 1700000003000,
+          repo: "owner/repo",
+          kind: "decision",
+          key: "live-active",
+          status: "ACTIVE",
+          summary: "Active decision",
+        },
+        {
+          schema: 3,
+          ts: 1700000004000,
+          repo: "owner/repo",
+          kind: "decision",
+          key: "implicit-active",
+          summary: "Decision with omitted status defaults to ACTIVE",
+        },
+      ]
+        .map((row) => JSON.stringify(row))
+        .join("\n") + "\n",
+    );
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=plan",
+      "--point=plan.questions",
+      "--question=Which ledger format?",
+      "--chose=A) JSONL",
+      "--reason=matches prior ADR",
+    ];
+
+    for (const stale of ["compacted-superseded", "overturned-decision"]) {
+      const r = await run([...base, `--evidence=${stale}`], root);
+      expect(r.code, `expected exit 2 for SUPERSEDED key ${stale}`).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(text).toMatch(/evidence/i);
+      expect(fs.readFileSync(status, "utf-8")).toBe(before);
+    }
+
+    for (const active of ["live-active", "implicit-active"]) {
+      const r = await run([...base, `--evidence=${active}`], root);
+      expect(r.code, `expected exit 0 for ACTIVE key ${active}: ${r.err}`).toBe(0);
+    }
+    expect(answerRows(status).map((row) => row.evidence)).toEqual([
+      "live-active",
+      "implicit-active",
+    ]);
+  });
+
+  it("redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=plan",
+      "--point=plan.questions",
+      "--question=Which API docs?",
+      "--chose=A) Official docs",
+      "--reason=matches runtime docs",
+    ];
+
+    const cases: Array<{ url: string; secrets: string[] }> = [
+      { url: "https:///user:secret@example.com/docs", secrets: ["secret", "user:secret"] },
+      { url: "https:///user:secret@example.com/docs extra", secrets: ["secret", "user:secret"] },
+      {
+        url: "https:////user:topsecret@example.com/docs",
+        secrets: ["topsecret", "user:topsecret"],
+      },
+      { url: "https:///@example.com", secrets: [] },
+      { url: "https://@example.com/docs", secrets: [] },
+    ];
+
+    for (const { url, secrets } of cases) {
+      const r = await run([...base, `--evidence=${url}`], root);
+      expect(r.code, `expected exit 2 for ${JSON.stringify(url)}`).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(text).toMatch(/evidence/i);
+      for (const secret of secrets) {
+        expect(text, `error leaked secret "${secret}" for ${url}`).not.toContain(secret);
+      }
+      expect(fs.readFileSync(status, "utf-8")).toBe(before);
+    }
+  });
+
+  it("refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=plan",
+      "--point=plan.questions",
+    ];
+
+    const emptyVal = await run([...base, "--from-settled="], root);
+    expect(emptyVal.code).toBe(2);
+    const emptyText = `${JSON.stringify(emptyVal.json)}${emptyVal.err}`;
+    expect(emptyText).not.toContain("EISDIR");
+    expect(emptyText).not.toMatch(NOT_A_CLI_REFUSAL);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    const dirVal = await run([...base, `--from-settled=${logs}`], root);
+    expect(dirVal.code).toBe(2);
+    const dirText = `${JSON.stringify(dirVal.json)}${dirVal.err}`;
+    expect(dirText).not.toContain("EISDIR");
+    expect(dirText).not.toMatch(NOT_A_CLI_REFUSAL);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    // Missing file under a symlinked checkout reports missing --from-settled rather than --artifact.
+    const linkParent = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-link-"));
+    dirs.push(linkParent);
+    const linkRoot = path.join(linkParent, "checkout-link");
+    fs.symlinkSync(root, linkRoot, "dir");
+    const missingRel = "docs/plans/202610/logs/7-x/missing-settled.md";
+    const missingUnderLink = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${path.join(linkRoot, "docs/plans/202610/logs/7-x/status.jsonl")}`,
+        "--workflow=plan",
+        "--point=plan.questions",
+        `--from-settled=${missingRel}`,
+      ],
+      linkRoot,
+    );
+    expect(missingUnderLink.code).toBe(2);
+    const missingText = `${JSON.stringify(missingUnderLink.json)}${missingUnderLink.err}`;
+    expect(missingText).not.toContain("--artifact");
+    expect(missingText).not.toContain("EISDIR");
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+  });
+
+  it("refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=plan",
+      "--point=plan.questions",
+      "--question=Which API docs?",
+      "--chose=A) Official docs",
+      "--reason=matches runtime docs",
+    ];
+
+    const credUrls: Array<{ url: string; secrets: string[] }> = [
+      {
+        url: "https://example.com/docs?token=tok_secret_123",
+        secrets: ["tok_secret_123"],
+      },
+      {
+        url: "https://example.com/docs?api_key=key_secret_456",
+        secrets: ["key_secret_456"],
+      },
+      {
+        url: "https://example.com/docs?access_token=acc_secret_789",
+        secrets: ["acc_secret_789"],
+      },
+      {
+        url: "https://example.com/bucket/obj?X-Amz-Signature=sig_secret_111&X-Amz-Security-Token=sts_secret_222",
+        secrets: ["sig_secret_111", "sts_secret_222"],
+      },
+      {
+        url: "https://example.com/callback#access_token=frag_secret_333&token_type=bearer",
+        secrets: ["frag_secret_333"],
+      },
+    ];
+
+    for (const { url, secrets } of credUrls) {
+      const r = await run([...base, `--evidence=${url}`], root);
+      expect(r.code, `expected exit 2 for ${url}`).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(text).toMatch(/evidence/i);
+      for (const secret of secrets) {
+        expect(text, `error leaked secret "${secret}" for ${url}`).not.toContain(secret);
+      }
+      expect(fs.readFileSync(status, "utf-8")).toBe(before);
+    }
+
+    const benign = await run([...base, "--evidence=https://example.com/docs/guide?v=1#top"], root);
+    expect(benign.code, benign.err).toBe(0);
+    expect(answerRows(status)).toEqual([
+      expect.objectContaining({
+        workflow: "plan",
+        point: "plan.questions",
+        evidence: "https://example.com/docs/guide?v=1#top",
+      }),
+    ]);
+  });
 });
 
 /** A grill file whose `### Assumed, not confirmed` section holds `lines`. */
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 1537c9d4e..9384b7939 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -41,7 +41,8 @@ import {
   type DecisionAnswerRow,
   type DecisionCountsRow,
 } from "../../ledgers/status.js";
-import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
+import { queryLedger } from "../../ledgers/telemetry.js";
+import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../lib.js";
 import {
   askPoint,
@@ -563,29 +564,68 @@ function projectGoalNames(top: string): Set<string> {
   return names;
 }
 
-/** True when `docs/decisions.jsonl` on disk holds a JSON object row with `key === target`. */
+/** True when `docs/decisions.jsonl` folds to an `ACTIVE` `kind: "decision"` winner with `key === target`. */
 function hasDecisionKey(top: string, target: string): boolean {
   const file = path.join(top, "docs", "decisions.jsonl");
   if (!fs.existsSync(file)) return false;
-  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
-    const trimmed = line.trim();
-    if (trimmed === "") continue;
-    const parsed = parseJson(trimmed);
-    if (
-      parsed.ok &&
-      typeof parsed.value === "object" &&
-      parsed.value !== null &&
-      (parsed.value as Record<string, unknown>).key === target
-    ) {
-      return true;
-    }
-  }
-  return false;
+  const { rows } = queryLedger(fs.readFileSync(file, "utf-8"), { key: target, status: "ACTIVE" });
+  return rows.some((row) => row.kind === "decision");
 }
 
-/** Redact any `user:pass@` or `user@` authority credentials from an `http(s)://` URL before echoing it in errors. */
+const CREDENTIAL_URL_PARAMS = new Set([
+  "token",
+  "access_token",
+  "id_token",
+  "refresh_token",
+  "auth_token",
+  "private_token",
+  "api_key",
+  "apikey",
+  "secret",
+  "client_secret",
+  "password",
+  "passwd",
+  "x-amz-signature",
+  "x-amz-security-token",
+  "x-amz-credential",
+  "x-goog-signature",
+  "x-goog-credential",
+]);
+
+/** Redact authority credentials and credential query/fragment parameter values from an `http(s)://` URL before echoing it in errors. */
 function redactUrlCredentials(raw: string): string {
-  return raw.replace(/^(https?:\/\/)([^/?#]*)@/i, "$1***@");
+  const withoutAuth = raw.replace(/^(https?:\/\/+)([^/?#]*)@/i, "$1***@");
+  return withoutAuth.replace(
+    /([?&#])([^=&#\s]+)=([^&#\s]*)/g,
+    (match, sep: string, key: string, val: string) => {
+      let decoded = key;
+      try {
+        decoded = decodeURIComponent(key);
+      } catch {
+        // Keep raw key when percent-encoding is malformed.
+      }
+      if (val !== "" && CREDENTIAL_URL_PARAMS.has(decoded.toLowerCase())) {
+        return `${sep}${key}=***`;
+      }
+      return match;
+    },
+  );
+}
+
+/** True when a parsed URL carries a non-empty credential parameter in its query string or hash fragment. */
+function hasCredentialUrlParam(u: URL): boolean {
+  for (const [k, v] of u.searchParams) {
+    if (v !== "" && CREDENTIAL_URL_PARAMS.has(k.toLowerCase())) return true;
+  }
+  const hash = u.hash.startsWith("#") ? u.hash.slice(1) : "";
+  if (hash !== "") {
+    const q = hash.indexOf("?");
+    const fragParams = new URLSearchParams(q >= 0 ? hash.slice(q + 1) : hash);
+    for (const [k, v] of fragParams) {
+      if (v !== "" && CREDENTIAL_URL_PARAMS.has(k.toLowerCase())) return true;
+    }
+  }
+  return false;
 }
 
 /** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
@@ -604,11 +644,16 @@ function validateEvidence(top: string, value: unknown): string {
     } catch {
       throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
     }
-    if (u.username !== "" || u.password !== "" || /^https?:\/\/[^/?#]*@/i.test(ev))
+    if (u.username !== "" || u.password !== "" || /^https?:\/\/+[^/?#]*@/i.test(ev))
       throw new CommandError(
         EXIT.USAGE,
         `--evidence ${safe} must not contain embedded URL credentials`,
       );
+    if (hasCredentialUrlParam(u))
+      throw new CommandError(
+        EXIT.USAGE,
+        `--evidence ${safe} must not contain credential query or fragment parameters`,
+      );
     if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "") return ev;
     throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
   }
@@ -758,9 +803,14 @@ function settledQuestionEntries(top: string, file: string, text: string): Settle
   if (at < 0) throw new CommandError(EXIT.USAGE, `${file} has no "## Settled questions" heading`);
   const section: string[] = [];
   for (const l of lines.slice(at + 1)) {
-    if (/^#{1,6}\s/.test(l)) break;
+    if (/^#{1,2}\s/.test(l)) break;
     if (l.trim() !== "") section.push(l);
   }
+  if (section.length === 0)
+    throw new CommandError(
+      EXIT.USAGE,
+      `${file}: "## Settled questions" is empty; list settled entries or "None."`,
+    );
   if (section.length === 1 && section[0]!.trim() === "None.") return [];
   const raw: Array<{ question: string; fields: Record<string, string> }> = [];
   for (const l of section) {
@@ -1199,16 +1249,17 @@ export const decisionsCommand: CommandSpec = {
             ...(g.goal === undefined ? {} : { goal: g.goal }),
           }));
         } else if (fromSettled !== undefined) {
-          const settled = path.resolve(ctx.cwd, fromSettled);
+          const settledPath = lineFlag("from-settled", fromSettled);
+          const settled = path.resolve(ctx.cwd, settledPath);
+          if (!fs.existsSync(settled) || !fs.statSync(settled).isFile())
+            throw new CommandError(
+              EXIT.USAGE,
+              `--from-settled ${settledPath} does not exist or is not a regular file`,
+            );
           const artifact =
             f.artifact !== undefined
               ? relArtifact(lineFlag("artifact", f.artifact))
-              : relArtifact(
-                  path.relative(
-                    fs.realpathSync(top),
-                    fs.existsSync(settled) ? fs.realpathSync(settled) : settled,
-                  ),
-                );
+              : relArtifact(path.relative(fs.realpathSync(top), fs.realpathSync(settled)));
           rows = settledQuestionEntries(top, artifact, readText(settled)).map((s) => ({
             ...base,
             question: s.question,
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index c56889d1f..5b782bc5f 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -31,7 +31,8 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
-import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
+import { queryLedger } from "../../ledgers/telemetry.js";
+import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
@@ -403,29 +404,67 @@ function projectGoalNames(top) {
     }
     return names;
 }
-/** True when `docs/decisions.jsonl` on disk holds a JSON object row with `key === target`. */
+/** True when `docs/decisions.jsonl` folds to an `ACTIVE` `kind: "decision"` winner with `key === target`. */
 function hasDecisionKey(top, target) {
     const file = path.join(top, "docs", "decisions.jsonl");
     if (!fs.existsSync(file))
         return false;
-    for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
-        const trimmed = line.trim();
-        if (trimmed === "")
-            continue;
-        const parsed = parseJson(trimmed);
-        if (parsed.ok &&
-            typeof parsed.value === "object" &&
-            parsed.value !== null &&
-            parsed.value.key === target) {
+    const { rows } = queryLedger(fs.readFileSync(file, "utf-8"), { key: target, status: "ACTIVE" });
+    return rows.some((row) => row.kind === "decision");
+}
+const CREDENTIAL_URL_PARAMS = new Set([
+    "token",
+    "access_token",
+    "id_token",
+    "refresh_token",
+    "auth_token",
+    "private_token",
+    "api_key",
+    "apikey",
+    "secret",
+    "client_secret",
+    "password",
+    "passwd",
+    "x-amz-signature",
+    "x-amz-security-token",
+    "x-amz-credential",
+    "x-goog-signature",
+    "x-goog-credential",
+]);
+/** Redact authority credentials and credential query/fragment parameter values from an `http(s)://` URL before echoing it in errors. */
+function redactUrlCredentials(raw) {
+    const withoutAuth = raw.replace(/^(https?:\/\/+)([^/?#]*)@/i, "$1***@");
+    return withoutAuth.replace(/([?&#])([^=&#\s]+)=([^&#\s]*)/g, (match, sep, key, val) => {
+        let decoded = key;
+        try {
+            decoded = decodeURIComponent(key);
+        }
+        catch {
+            // Keep raw key when percent-encoding is malformed.
+        }
+        if (val !== "" && CREDENTIAL_URL_PARAMS.has(decoded.toLowerCase())) {
+            return `${sep}${key}=***`;
+        }
+        return match;
+    });
+}
+/** True when a parsed URL carries a non-empty credential parameter in its query string or hash fragment. */
+function hasCredentialUrlParam(u) {
+    for (const [k, v] of u.searchParams) {
+        if (v !== "" && CREDENTIAL_URL_PARAMS.has(k.toLowerCase()))
             return true;
+    }
+    const hash = u.hash.startsWith("#") ? u.hash.slice(1) : "";
+    if (hash !== "") {
+        const q = hash.indexOf("?");
+        const fragParams = new URLSearchParams(q >= 0 ? hash.slice(q + 1) : hash);
+        for (const [k, v] of fragParams) {
+            if (v !== "" && CREDENTIAL_URL_PARAMS.has(k.toLowerCase()))
+                return true;
         }
     }
     return false;
 }
-/** Redact any `user:pass@` or `user@` authority credentials from an `http(s)://` URL before echoing it in errors. */
-function redactUrlCredentials(raw) {
-    return raw.replace(/^(https?:\/\/)([^/?#]*)@/i, "$1***@");
-}
 /** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
 function validateEvidence(top, value) {
     const ev = lineFlag("evidence", value);
@@ -440,8 +479,10 @@ function validateEvidence(top, value) {
         catch {
             throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
         }
-        if (u.username !== "" || u.password !== "" || /^https?:\/\/[^/?#]*@/i.test(ev))
+        if (u.username !== "" || u.password !== "" || /^https?:\/\/+[^/?#]*@/i.test(ev))
             throw new CommandError(EXIT.USAGE, `--evidence ${safe} must not contain embedded URL credentials`);
+        if (hasCredentialUrlParam(u))
+            throw new CommandError(EXIT.USAGE, `--evidence ${safe} must not contain credential query or fragment parameters`);
         if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "")
             return ev;
         throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
@@ -553,11 +594,13 @@ function settledQuestionEntries(top, file, text) {
         throw new CommandError(EXIT.USAGE, `${file} has no "## Settled questions" heading`);
     const section = [];
     for (const l of lines.slice(at + 1)) {
-        if (/^#{1,6}\s/.test(l))
+        if (/^#{1,2}\s/.test(l))
             break;
         if (l.trim() !== "")
             section.push(l);
     }
+    if (section.length === 0)
+        throw new CommandError(EXIT.USAGE, `${file}: "## Settled questions" is empty; list settled entries or "None."`);
     if (section.length === 1 && section[0].trim() === "None.")
         return [];
     const raw = [];
@@ -940,10 +983,13 @@ export const decisionsCommand = {
                     }));
                 }
                 else if (fromSettled !== undefined) {
-                    const settled = path.resolve(ctx.cwd, fromSettled);
+                    const settledPath = lineFlag("from-settled", fromSettled);
+                    const settled = path.resolve(ctx.cwd, settledPath);
+                    if (!fs.existsSync(settled) || !fs.statSync(settled).isFile())
+                        throw new CommandError(EXIT.USAGE, `--from-settled ${settledPath} does not exist or is not a regular file`);
                     const artifact = f.artifact !== undefined
                         ? relArtifact(lineFlag("artifact", f.artifact))
-                        : relArtifact(path.relative(fs.realpathSync(top), fs.existsSync(settled) ? fs.realpathSync(settled) : settled));
+                        : relArtifact(path.relative(fs.realpathSync(top), fs.realpathSync(settled)));
                     rows = settledQuestionEntries(top, artifact, readText(settled)).map((s) => ({
                         ...base,
                         question: s.question,
