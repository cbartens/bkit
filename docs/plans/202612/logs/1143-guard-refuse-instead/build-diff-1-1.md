diff --git a/.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts b/.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts
index 71831bb44..10a6b7ac4 100644
--- a/.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts
@@ -44,6 +44,26 @@ afterEach(() => {
 });
 
 describe("host-permissions OpenCode user file", () => {
+  it("reads a V2 permissions ask rule from opencode.jsonc with comments and a trailing comma", () => {
+    const file = path.join(home, ".config", "opencode", "opencode.jsonc");
+    const body = `{
+  // V2 rules
+  "permissions": [
+    { "action": "shell", "resource": "git push *", "effect": "ask" /* ask first */ },
+  ],
+}
+`;
+    fs.writeFileSync(file, body);
+
+    const findings = detectUserHostSettings();
+
+    expect(findings).toHaveLength(1);
+    expect(findings[0]?.severity).toBe("advisory");
+    expect(findings[0]?.detect).toContain(file);
+    expect(findings[0]?.detect).toContain("holds 1 ask rule: shell.git push *: ask");
+    expect(fs.readFileSync(file, "utf-8")).toBe(body);
+  });
+
   it("reads an ask rule from opencode.jsonc with comments and a trailing comma", () => {
     fs.writeFileSync(path.join(home, ".config", "opencode", "opencode.jsonc"), JSONC);
     const findings = detectUserHostSettings();
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 3ed96cec0..6cfd9d097 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -53,6 +53,82 @@ afterEach(() => {
 });
 
 describe("host-permissions", () => {
+  it('detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged', () => {
+    const body = JSON.stringify({
+      permissions: [{ action: "shell", resource: "git push *", effect: "ask" }],
+    });
+    const file = writeUser("BKIT_OPENCODE_USER_CONFIG", body);
+    fs.utimesSync(file, new Date("2020-01-01T00:00:00Z"), new Date("2020-01-01T00:00:00Z"));
+    const before = { body: fs.readFileSync(file), mtime: fs.statSync(file).mtimeMs };
+
+    const findings = detectUserHostSettings();
+
+    expect(findings).toHaveLength(1);
+    expect(findings[0]?.id).toMatch(/^host-user-ask-/);
+    expect(findings[0]?.severity).toBe("advisory");
+    expect(findings[0]?.detect).toContain(file);
+    expect(findings[0]?.detect).toContain("holds 1 ask rule: shell.git push *: ask");
+    expect(findings[0]?.action).toContain(file);
+    expect({ body: fs.readFileSync(file), mtime: fs.statSync(file).mtimeMs }).toEqual(before);
+  });
+
+  it("detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json", () => {
+    const file = path.join(tmpDir, "opencode.json");
+    const body = JSON.stringify({
+      permissions: [{ action: "shell", resource: "git push *", effect: "ask" }],
+    });
+    fs.writeFileSync(file, body);
+
+    const findings = detectHostPermissionAsks(tmpDir);
+
+    expect(findings).toHaveLength(1);
+    expect(findings[0]?.id).toBe("host-local-ask-opencode-json");
+    expect(findings[0]?.severity).toBe("advisory");
+    expect(findings[0]?.detect).toContain("opencode.json holds 1 ask rule: shell.git push *: ask");
+    expect(findings[0]?.action).toContain("opencode.json");
+    expect(fs.readFileSync(file, "utf-8")).toBe(body);
+  });
+
+  it("detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, lists a V2 rule without a resource by its action, keeps an ask a later allow overrides, and skips allow, deny and malformed V2 entries", () => {
+    writeUser(
+      "BKIT_OPENCODE_USER_CONFIG",
+      JSON.stringify({
+        permission: { bash: { "git stash drop *": "ask" } },
+        permissions: [
+          { action: "shell", resource: "git push *", effect: "ask" },
+          { action: "shell", resource: "git push *", effect: "allow" },
+          { action: "webfetch", resource: 42, effect: "ask" },
+          { action: "read", resource: "*", effect: "allow" },
+          { action: "write", resource: "*", effect: "deny" },
+          null,
+          "ask",
+          ["ask"],
+          {},
+          { resource: "missing-action", effect: "ask" },
+          { action: 42, resource: "non-string-action", effect: "ask" },
+          { action: "missing-effect", resource: "*" },
+          { action: "invalid-effect", resource: "*", effect: "prompt" },
+        ],
+      }),
+    );
+
+    const findings = detectUserHostSettings();
+
+    expect(findings).toHaveLength(1);
+    expect(findings[0]?.severity).toBe("advisory");
+    expect(findings[0]?.detect).toContain("holds 3 ask rules");
+    expect(findings[0]?.detect).toContain("bash.git stash drop *: ask");
+    expect(findings[0]?.detect).toContain("shell.git push *: ask");
+    expect(findings[0]?.detect).toContain("webfetch: ask");
+    expect(findings[0]?.detect).not.toContain("webfetch.42");
+    expect(findings[0]?.detect).not.toContain("read.*");
+    expect(findings[0]?.detect).not.toContain("write.*");
+    expect(findings[0]?.detect).not.toContain("missing-action");
+    expect(findings[0]?.detect).not.toContain("non-string-action");
+    expect(findings[0]?.detect).not.toContain("missing-effect");
+    expect(findings[0]?.detect).not.toContain("invalid-effect");
+  });
+
   it("detectHostPermissionAsks › reports local ask rules per host", () => {
     fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
     fs.writeFileSync(
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index c69b3513b..7a946af27 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -98,11 +98,20 @@ function asObject(value: unknown): Record<string, unknown> | null {
     : null;
 }
 
-/** Ask entries in a JSON host file: Claude/Cursor `permissions.ask`, OpenCode `permission.*: ask`. */
+/** Ask entries: Claude/Cursor `permissions.ask`, OpenCode V1 `permission` and V2 `permissions` (2.1.4). */
 function jsonAsks(doc: Record<string, unknown>): string[] {
   const out: string[] = [];
   const ask = asObject(doc["permissions"])?.["ask"];
   if (Array.isArray(ask)) for (const row of ask) if (typeof row === "string") out.push(row);
+  const rules = doc["permissions"];
+  if (Array.isArray(rules)) {
+    for (const row of rules) {
+      const rule = asObject(row);
+      if (typeof rule?.["action"] !== "string" || rule["effect"] !== "ask") continue;
+      const resource = typeof rule["resource"] === "string" ? `.${rule["resource"]}` : "";
+      out.push(`${rule["action"]}${resource}: ask`);
+    }
+  }
   const permission = asObject(doc["permission"]);
   for (const [tool, value] of Object.entries(permission ?? {})) {
     const table = asObject(value);
@@ -241,6 +250,7 @@ function codexValue(top: string, key: string): string | null {
   return hit?.[1] ?? null;
 }
 
+// OpenCode has no separate global permission-mode preset; jsonAsks checks its permission rules.
 function alignmentFindings(host: Host, file: string, text: string): PreflightFinding[] {
   const out: PreflightFinding[] = [];
   const push = (key: string, detect: string, action: string): void =>
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e780cafe3..d44d28cc9 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -359,3 +359,4 @@
 {"schema":3,"ts":1797937414647,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":36,"lastConfirmed":1797937414647}
 {"schema":3,"ts":1797937456105,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":32,"lastConfirmed":1797937456105}
 {"schema":3,"ts":1797980566223,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":37,"lastConfirmed":1797980566223}
+{"schema":3,"ts":1797980775850,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":38,"lastConfirmed":1797980775850}
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 280b01be8..5f8b02779 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -86,7 +86,7 @@ function asObject(value) {
         ? value
         : null;
 }
-/** Ask entries in a JSON host file: Claude/Cursor `permissions.ask`, OpenCode `permission.*: ask`. */
+/** Ask entries: Claude/Cursor `permissions.ask`, OpenCode V1 `permission` and V2 `permissions` (2.1.4). */
 function jsonAsks(doc) {
     const out = [];
     const ask = asObject(doc["permissions"])?.["ask"];
@@ -94,6 +94,16 @@ function jsonAsks(doc) {
         for (const row of ask)
             if (typeof row === "string")
                 out.push(row);
+    const rules = doc["permissions"];
+    if (Array.isArray(rules)) {
+        for (const row of rules) {
+            const rule = asObject(row);
+            if (typeof rule?.["action"] !== "string" || rule["effect"] !== "ask")
+                continue;
+            const resource = typeof rule["resource"] === "string" ? `.${rule["resource"]}` : "";
+            out.push(`${rule["action"]}${resource}: ask`);
+        }
+    }
     const permission = asObject(doc["permission"]);
     for (const [tool, value] of Object.entries(permission ?? {})) {
         const table = asObject(value);
@@ -226,6 +236,7 @@ function codexValue(top, key) {
     const hit = new RegExp(`^\\s*${key}\\s*=\\s*"([^"]*)"`, "m").exec(top);
     return hit?.[1] ?? null;
 }
+// OpenCode has no separate global permission-mode preset; jsonAsks checks its permission rules.
 function alignmentFindings(host, file, text) {
     const out = [];
     const push = (key, detect, action) => void out.push({
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 6a690a992..1d1da8eee 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1131,3 +1131,5 @@
 {"schema":3,"ts":1797914100851,"firstTs":1797914100851,"updates":1,"kind":"decision","key":"1236-disabled-evidence-candidate-scope","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1236","https://github.com/cbartens/bkit/issues/1236#issuecomment-7935757370"],"summary":"Limit P-1 changes to the reviewed disabled candidate and its production safeguards.","description":"Use only the inventory approved at b6107d422. Compare affected evidence in fixtures using existing records. Keep production review full. Candidate evidence cannot tick tasks. Any uncertain coverage requires full review. No trial, rollout or production narrowing.","rationale":"The reviewed example shows what evidence can survive a fix. Approval of the listed files does not establish measured benefit or authorize adoption.","status":"ACTIVE","decided":{"by":"owner","step":1}}
 {"schema":3,"ts":1797914101227,"firstTs":1797914101227,"updates":1,"kind":"decision","key":"1234-quiet-gate-after-static-corrections","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1234","https://github.com/cbartens/bkit/issues/1234#issuecomment-7935748089"],"summary":"Allow a bounded fixture and formatting repair and one quiet gate after focused verification.","description":"Reuse the host command table, format the two flagged files and regenerate affected copies. Keep every assertion, timeout and protection. Stop on failure or new scope. The test takeover route still applies.","rationale":"The completed gate isolated one lint issue, two formatting issues and five exhausted Git deadlines. It did not establish why preceding work was slow.","status":"ACTIVE","decided":{"by":"owner","step":3}}
 {"schema":3,"ts":1797914101653,"firstTs":1797914101653,"updates":1,"kind":"decision","key":"1314-plan-progress-and-file-boundaries","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1314","https://github.com/cbartens/bkit/issues/1314#issuecomment-7935061938"],"summary":"Count a substantive plan repair only when comparable failures fall. Keep workflow paths inside the checkout.","description":"Use the two tasks confirmed in the converted plan. Ignore checkbox-only edits and missing history. Check plan, test-result and decision paths before use, while keeping absolute paths inside the checkout valid.","rationale":"The owner accepted the checked plan. A changed requirement can count as progress only when comparable evidence demonstrates an improvement.","status":"ACTIVE","decided":{"by":"owner","step":5}}
+{"schema":3,"ts":1797981254264,"firstTs":1797686824811,"updates":2,"kind":"decision","key":"1143-cursor-approval-mode-allowlist-user-advisory","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1143","1283","docs/plans/202612/1143-guard-refuse-instead-plan.md",".bkit/core/engine/checks/after/host-permissions.ts","#1143","https://github.com/cbartens/bkit/issues/1143#issuecomment-7934548650","https://github.com/cbartens/bkit/issues/1143#issuecomment-7948269483",".bkit/core/.bkit/providers.md","1143-cursor-cli-ignores-user-cli-config-json"],"status":"SUPERSEDED","summary":"Retire the proposed Cursor allowlist advisory because the measured CLI ignores the old settings file.","description":"The earlier proposal read approvalMode from ~/.cursor/cli-config.json. The approved revision replaces it with 1143-cursor-cli-ignores-user-cli-config-json.","rationale":"The owner accepted the revised plan after the host checks showed that the setting had no effect.","decided":{"by":"owner","step":2}}
+{"schema":3,"ts":1797981254268,"firstTs":1797981254268,"updates":1,"kind":"decision","key":"1143-cursor-cli-ignores-user-cli-config-json","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1143","https://github.com/cbartens/bkit/issues/1143#issuecomment-7934548650","https://github.com/cbartens/bkit/issues/1143#issuecomment-7948269483","docs/plans/202612/1143-guard-refuse-instead-plan.md",".bkit/core/.bkit/providers.md","1143-cursor-approval-mode-allowlist-user-advisory"],"status":"ACTIVE","summary":"Leave the obsolete Cursor CLI approvalMode setting out of the host advisory.","description":"Grok Build 2.0.25 reads ~/.grok/config.toml. Cursor IDE 3.35.11 stores Run Mode in app state. Keep the measured results in the provider guide. A separate Grok advisory remains outside this change.","rationale":"Q21 and Q65 confirmed the measured scope. Checking an ignored file would give misleading advice.","decided":{"by":"owner","step":2}}
