diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 524d6dca3..ed7b41251 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -1231,6 +1231,41 @@ describe("writeTier2JsonContained", () => {
     writeTier2JsonContained(src, dst, false, secondWs);
     expect(secondWs.writes).toEqual([]);
   });
+
+  it("does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained", () => {
+    const src = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(src, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+
+    const movedRulesEntry: JsonValue = {
+      hooks: [
+        {
+          type: "command",
+          command:
+            'f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true',
+          statusMessage: "bkit rules",
+        },
+      ],
+    };
+    const craftedRaw = `{\n  "hooks": {\n    "__proto__": ${JSON.stringify(template.hooks)},\n    "Stop": ${JSON.stringify([movedRulesEntry])}\n  }\n}\n`;
+    const parsedCrafted = JSON.parse(craftedRaw) as { hooks: Record<string, JsonValue> };
+    expect(Object.hasOwn(parsedCrafted.hooks, "__proto__")).toBe(true);
+    fs.writeFileSync(dst, craftedRaw, "utf-8");
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      hooks: Record<string, JsonValue>;
+    };
+    expect(after.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(after.hooks.PreToolUse).toEqual(template.hooks.PreToolUse);
+    expect(Object.hasOwn(after.hooks, "Stop")).toBe(false);
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -1935,4 +1970,227 @@ describe("mergeManagedJson", () => {
       mergedShared,
     );
   });
+
+  it("does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson", () => {
+    const src = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(src, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const movedRulesEntry: JsonValue = {
+      hooks: [
+        {
+          type: "command",
+          command:
+            'f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true',
+          statusMessage: "bkit rules",
+        },
+      ],
+    };
+    const dormantGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/dormant-proto-hook.cjs" }],
+    };
+    const dormantDoc = JSON.parse(
+      `{"hooks":{"__proto__":${JSON.stringify({ PreToolUse: [dormantGroup] })},"Stop":${JSON.stringify([movedRulesEntry])}}}`,
+    ) as JsonValue;
+
+    const merged = mergeManagedJson(dormantDoc, template as JsonValue) as {
+      hooks: Record<string, JsonValue>;
+    };
+    expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(merged.hooks.PreToolUse).toEqual(template.hooks.PreToolUse);
+    expect(JSON.stringify(merged.hooks.PreToolUse)).not.toContain("dormant-proto-hook.cjs");
+
+    const protoEventsRaw =
+      `{\n  "hooks": {\n` +
+      `    "SessionStart": ${JSON.stringify(template.hooks.SessionStart)},\n` +
+      `    "PreToolUse": ${JSON.stringify(template.hooks.PreToolUse)},\n` +
+      `    "toString": ${JSON.stringify([movedRulesEntry])},\n` +
+      `    "constructor": ${JSON.stringify([movedRulesEntry])},\n` +
+      `    "__proto__": ${JSON.stringify([movedRulesEntry])}\n` +
+      `  }\n}\n`;
+
+    const mergedProto = mergeManagedJson(
+      JSON.parse(protoEventsRaw) as JsonValue,
+      template as JsonValue,
+    ) as { hooks: Record<string, JsonValue> };
+    expect(Object.hasOwn(mergedProto.hooks, "toString")).toBe(false);
+    expect(Object.hasOwn(mergedProto.hooks, "constructor")).toBe(false);
+    expect(Object.hasOwn(mergedProto.hooks, "__proto__")).toBe(false);
+    expect(Object.keys(mergedProto.hooks).sort()).toEqual(["PreToolUse", "SessionStart"]);
+
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    fs.writeFileSync(dst, protoEventsRaw, "utf-8");
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      hooks: Record<string, JsonValue>;
+    };
+    expect(Object.hasOwn(after.hooks, "toString")).toBe(false);
+    expect(Object.hasOwn(after.hooks, "constructor")).toBe(false);
+    expect(Object.hasOwn(after.hooks, "__proto__")).toBe(false);
+    expect(Object.keys(after.hooks).sort()).toEqual(["PreToolUse", "SessionStart"]);
+  });
+
+  it("preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name", () => {
+    const src = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(src, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const oldRulesGroup: JsonValue = {
+      matcher: "write_to_file|replace_file_content|view_file|run_command",
+      hooks: [
+        {
+          type: "command",
+          command:
+            'f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true',
+          statusMessage: "bkit rules",
+        },
+      ],
+    };
+    const hyphenatedRulesGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/my-bkit-rules.cjs" }],
+    };
+    const suffixedRulesGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/bkit-rules.cjs.local" }],
+    };
+    const stopGuardrails: JsonValue[] = [
+      { type: "command", command: "node scripts/post-bkit-guardrails.cjs" },
+    ];
+    const existing: JsonValue = {
+      hooks: {
+        SessionStart: template.hooks.SessionStart,
+        PreToolUse: [
+          ...template.hooks.PreToolUse,
+          oldRulesGroup,
+          hyphenatedRulesGroup,
+          suffixedRulesGroup,
+        ],
+        Stop: stopGuardrails,
+      },
+    };
+
+    const merged = mergeManagedJson(existing, template as JsonValue) as {
+      hooks: Record<string, JsonValue[]>;
+    };
+    expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(merged.hooks.PreToolUse).toEqual([
+      ...template.hooks.PreToolUse,
+      hyphenatedRulesGroup,
+      suffixedRulesGroup,
+    ]);
+    expect(merged.hooks.Stop).toEqual(stopGuardrails);
+
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    fs.writeFileSync(dst, JSON.stringify(existing, null, 2) + "\n", "utf-8");
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      hooks: Record<string, JsonValue[]>;
+    };
+    expect(after.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(after.hooks.PreToolUse).toEqual([
+      ...template.hooks.PreToolUse,
+      hyphenatedRulesGroup,
+      suffixedRulesGroup,
+    ]);
+    expect(after.hooks.Stop).toEqual(stopGuardrails);
+  });
+
+  it("keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks", () => {
+    const src = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(src, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const oldRulesGroup: JsonValue = {
+      matcher: "write_to_file|replace_file_content|view_file|run_command",
+      hooks: [
+        {
+          type: "command",
+          command:
+            'f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true',
+          statusMessage: "bkit rules",
+        },
+      ],
+    };
+    const myBkitRulesGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/my-bkit-rules.cjs" }],
+    };
+    const dotPrefixedRulesGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/custom.bkit-rules.cjs" }],
+    };
+    const suffixedRulesGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/bkit-rules.cjs.local" }],
+    };
+    const postAuditGuardrails: JsonValue[] = [
+      {
+        matcher: "run_command",
+        hooks: [{ type: "command", command: "node scripts/audit-bkit-guardrails.cjs" }],
+      },
+    ];
+    const stopAuditGuardrails: JsonValue[] = [
+      { type: "command", command: "node scripts/audit-bkit-guardrails.cjs" },
+    ];
+    const existing: JsonValue = {
+      hooks: {
+        SessionStart: template.hooks.SessionStart,
+        PreToolUse: [
+          ...template.hooks.PreToolUse,
+          oldRulesGroup,
+          myBkitRulesGroup,
+          dotPrefixedRulesGroup,
+          suffixedRulesGroup,
+        ],
+        PostToolUse: postAuditGuardrails,
+        Stop: stopAuditGuardrails,
+      },
+    };
+
+    const merged = mergeManagedJson(existing, template as JsonValue) as {
+      hooks: Record<string, JsonValue[]>;
+    };
+    expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(merged.hooks.PreToolUse).toEqual([
+      ...template.hooks.PreToolUse,
+      myBkitRulesGroup,
+      dotPrefixedRulesGroup,
+      suffixedRulesGroup,
+    ]);
+    expect(merged.hooks.PostToolUse).toEqual(postAuditGuardrails);
+    expect(merged.hooks.Stop).toEqual(stopAuditGuardrails);
+
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    fs.writeFileSync(dst, JSON.stringify(existing, null, 2) + "\n", "utf-8");
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      hooks: Record<string, JsonValue[]>;
+    };
+    expect(after.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(after.hooks.PreToolUse).toEqual([
+      ...template.hooks.PreToolUse,
+      myBkitRulesGroup,
+      dotPrefixedRulesGroup,
+      suffixedRulesGroup,
+    ]);
+    expect(after.hooks.PostToolUse).toEqual(postAuditGuardrails);
+    expect(after.hooks.Stop).toEqual(stopAuditGuardrails);
+  });
 });
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index a7980d851..6d3d13af3 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -85,7 +85,7 @@ export function deepContains(
     for (const key of Object.keys(tObj)) {
       const childPath = pathPrefix ? `${pathPrefix}.${key}` : key;
       const tVal = tObj[key]!;
-      const cVal = cObj[key];
+      const cVal = Object.hasOwn(cObj, key) ? cObj[key] : undefined;
       if (cVal === undefined) {
         // If template has null for this key, still ok
         if (tVal === null) continue;
@@ -155,6 +155,15 @@ function _deepContainsArray(
 //   - Primitives / null: override replaces base
 // ---------------------------------------------------------------------------
 
+function setOwnProperty(target: { [k: string]: JsonValue }, key: string, value: JsonValue): void {
+  Object.defineProperty(target, key, {
+    value,
+    writable: true,
+    enumerable: true,
+    configurable: true,
+  });
+}
+
 export function deepMergeJson(base: JsonValue, override: JsonValue): JsonValue {
   if (override === null || typeof override !== "object" || Array.isArray(override)) {
     return override;
@@ -174,9 +183,10 @@ export function deepMergeJson(base: JsonValue, override: JsonValue): JsonValue {
   const result: { [k: string]: JsonValue } = {};
   // 1. Template keys first, in template order (recurse where both sides are plain objects).
   for (const [key, val] of Object.entries(overrideObj)) {
-    const baseVal = baseObj[key];
+    const hasBase = Object.hasOwn(baseObj, key);
+    const baseVal = hasBase ? baseObj[key] : undefined;
     if (
-      key in baseObj &&
+      hasBase &&
       baseVal !== null &&
       typeof baseVal === "object" &&
       !Array.isArray(baseVal) &&
@@ -184,15 +194,15 @@ export function deepMergeJson(base: JsonValue, override: JsonValue): JsonValue {
       typeof val === "object" &&
       !Array.isArray(val)
     ) {
-      result[key] = deepMergeJson(baseVal, val);
+      setOwnProperty(result, key, deepMergeJson(baseVal, val));
     } else {
-      result[key] = val;
+      setOwnProperty(result, key, val);
     }
   }
   // 2. Consumer-only keys preserved, appended after the template's keys.
   for (const [key, val] of Object.entries(baseObj)) {
-    if (!(key in result)) {
-      result[key] = val;
+    if (!Object.hasOwn(result, key)) {
+      setOwnProperty(result, key, val);
     }
   }
   return result;
@@ -223,10 +233,12 @@ function groupCommands(group: { [k: string]: JsonValue }): string[] {
   return out;
 }
 
-// The bkit hook file a command runs (`bkit-gateguard.cjs`, `bkit-preflight.sh`, ...), so an
-// older spelling of the same bkit hook is still recognised as bkit's own.
+// The bkit hook file a command runs (`bkit-gateguard.cjs`, `bkit-preflight.sh`, ...), matched
+// only as a standalone basename so consumer hooks embedding a bkit filename stay untouched.
 function bkitHookFile(command: string): string | undefined {
-  return /\bbkit-[a-z0-9-]+\.(?:cjs|js|sh)\b/.exec(command)?.[0];
+  return /(?<![A-Za-z0-9_.-])bkit-[a-z0-9-]+\.(?:cjs|js|sh)(?![A-Za-z0-9_./\\-])/.exec(
+    command,
+  )?.[0];
 }
 
 function mergeManagedList(base: JsonValue[], override: JsonValue[]): JsonValue[] {
@@ -315,7 +327,7 @@ function pruneMovedBkitHooks(doc: JsonValue, template: JsonValue): JsonValue {
   const nextHooksMap: { [k: string]: JsonValue } = {};
   for (const [event, existingEntries] of Object.entries(doc.hooks)) {
     if (!Array.isArray(existingEntries)) {
-      nextHooksMap[event] = existingEntries;
+      setOwnProperty(nextHooksMap, event, existingEntries);
       continue;
     }
     const keepInEvent = templateFilesByEvent.get(event);
@@ -360,12 +372,12 @@ function pruneMovedBkitHooks(doc: JsonValue, template: JsonValue): JsonValue {
       nextEntries.push(entry);
     }
     if (!eventChanged) {
-      nextHooksMap[event] = existingEntries;
+      setOwnProperty(nextHooksMap, event, existingEntries);
       continue;
     }
     docChanged = true;
-    if (nextEntries.length > 0 || event in template.hooks) {
-      nextHooksMap[event] = nextEntries;
+    if (nextEntries.length > 0 || Object.hasOwn(template.hooks, event)) {
+      setOwnProperty(nextHooksMap, event, nextEntries);
     }
   }
   return docChanged ? { ...doc, hooks: nextHooksMap } : doc;
@@ -379,10 +391,14 @@ export function mergeManagedJson(base: JsonValue, override: JsonValue): JsonValu
   const baseObj = pruneMovedBkitHooks(base, override) as { [k: string]: JsonValue };
   const result: { [k: string]: JsonValue } = {};
   for (const [key, val] of Object.entries(override)) {
-    result[key] = key in baseObj ? mergeManagedJson(baseObj[key] as JsonValue, val) : val;
+    setOwnProperty(
+      result,
+      key,
+      Object.hasOwn(baseObj, key) ? mergeManagedJson(baseObj[key] as JsonValue, val) : val,
+    );
   }
   for (const [key, val] of Object.entries(baseObj)) {
-    if (!(key in result)) result[key] = val;
+    if (!Object.hasOwn(result, key)) setOwnProperty(result, key, val);
   }
   return result;
 }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8799e9fb1..4f117f5f2 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,4 @@
 {"schema":3,"ts":1795686794647,"kind":"friction","key":"build-optional-skill-installer-scope","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-install-skills"},"category":"permission-prompt","description":"The build skills helper attempted an optional Node.js skill installation beyond its report-only assignment. Automatic approval declined the installer. The manager confirmed using the installed skills.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794648,"kind":"friction","key":"build-local-instructions-reconcile-after-workflow-edit","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"Workflow generation stopped at new and obsolete local instruction entries. The scoped brief required a manager exception before reconciling those entries. Restoring the shared phrase kept its carrier list intact.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794649,"kind":"friction","key":"build-helper-fallback-during-active-test-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"The 20-minute helper timer expired while the changed-file tests were running. The resumed helper reused the original test process and preserved the five completed tasks.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1795933428218,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795933428218}
diff --git a/dist/install/write.js b/dist/install/write.js
index 1872e87fc..d0122276a 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -34,7 +34,7 @@ export function deepContains(template, consumer, pathPrefix = "") {
         for (const key of Object.keys(tObj)) {
             const childPath = pathPrefix ? `${pathPrefix}.${key}` : key;
             const tVal = tObj[key];
-            const cVal = cObj[key];
+            const cVal = Object.hasOwn(cObj, key) ? cObj[key] : undefined;
             if (cVal === undefined) {
                 // If template has null for this key, still ok
                 if (tVal === null)
@@ -94,6 +94,14 @@ function _deepContainsArray(template, consumer, pathPrefix, missing) {
 //   - Arrays: override replaces base (no concat — arrays are treated as atomic values)
 //   - Primitives / null: override replaces base
 // ---------------------------------------------------------------------------
+function setOwnProperty(target, key, value) {
+    Object.defineProperty(target, key, {
+        value,
+        writable: true,
+        enumerable: true,
+        configurable: true,
+    });
+}
 export function deepMergeJson(base, override) {
     if (override === null || typeof override !== "object" || Array.isArray(override)) {
         return override;
@@ -113,24 +121,25 @@ export function deepMergeJson(base, override) {
     const result = {};
     // 1. Template keys first, in template order (recurse where both sides are plain objects).
     for (const [key, val] of Object.entries(overrideObj)) {
-        const baseVal = baseObj[key];
-        if (key in baseObj &&
+        const hasBase = Object.hasOwn(baseObj, key);
+        const baseVal = hasBase ? baseObj[key] : undefined;
+        if (hasBase &&
             baseVal !== null &&
             typeof baseVal === "object" &&
             !Array.isArray(baseVal) &&
             val !== null &&
             typeof val === "object" &&
             !Array.isArray(val)) {
-            result[key] = deepMergeJson(baseVal, val);
+            setOwnProperty(result, key, deepMergeJson(baseVal, val));
         }
         else {
-            result[key] = val;
+            setOwnProperty(result, key, val);
         }
     }
     // 2. Consumer-only keys preserved, appended after the template's keys.
     for (const [key, val] of Object.entries(baseObj)) {
-        if (!(key in result)) {
-            result[key] = val;
+        if (!Object.hasOwn(result, key)) {
+            setOwnProperty(result, key, val);
         }
     }
     return result;
@@ -160,10 +169,10 @@ function groupCommands(group) {
     }
     return out;
 }
-// The bkit hook file a command runs (`bkit-gateguard.cjs`, `bkit-preflight.sh`, ...), so an
-// older spelling of the same bkit hook is still recognised as bkit's own.
+// The bkit hook file a command runs (`bkit-gateguard.cjs`, `bkit-preflight.sh`, ...), matched
+// only as a standalone basename so consumer hooks embedding a bkit filename stay untouched.
 function bkitHookFile(command) {
-    return /\bbkit-[a-z0-9-]+\.(?:cjs|js|sh)\b/.exec(command)?.[0];
+    return /(?<![A-Za-z0-9_.-])bkit-[a-z0-9-]+\.(?:cjs|js|sh)(?![A-Za-z0-9_./\\-])/.exec(command)?.[0];
 }
 function mergeManagedList(base, override) {
     const objectLists = [...base, ...override].every((e) => isPlainObject(e));
@@ -247,7 +256,7 @@ function pruneMovedBkitHooks(doc, template) {
     const nextHooksMap = {};
     for (const [event, existingEntries] of Object.entries(doc.hooks)) {
         if (!Array.isArray(existingEntries)) {
-            nextHooksMap[event] = existingEntries;
+            setOwnProperty(nextHooksMap, event, existingEntries);
             continue;
         }
         const keepInEvent = templateFilesByEvent.get(event);
@@ -290,12 +299,12 @@ function pruneMovedBkitHooks(doc, template) {
             nextEntries.push(entry);
         }
         if (!eventChanged) {
-            nextHooksMap[event] = existingEntries;
+            setOwnProperty(nextHooksMap, event, existingEntries);
             continue;
         }
         docChanged = true;
-        if (nextEntries.length > 0 || event in template.hooks) {
-            nextHooksMap[event] = nextEntries;
+        if (nextEntries.length > 0 || Object.hasOwn(template.hooks, event)) {
+            setOwnProperty(nextHooksMap, event, nextEntries);
         }
     }
     return docChanged ? { ...doc, hooks: nextHooksMap } : doc;
@@ -309,11 +318,11 @@ export function mergeManagedJson(base, override) {
     const baseObj = pruneMovedBkitHooks(base, override);
     const result = {};
     for (const [key, val] of Object.entries(override)) {
-        result[key] = key in baseObj ? mergeManagedJson(baseObj[key], val) : val;
+        setOwnProperty(result, key, Object.hasOwn(baseObj, key) ? mergeManagedJson(baseObj[key], val) : val);
     }
     for (const [key, val] of Object.entries(baseObj)) {
-        if (!(key in result))
-            result[key] = val;
+        if (!Object.hasOwn(result, key))
+            setOwnProperty(result, key, val);
     }
     return result;
 }
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 27939dfcf..9a62a5fd4 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -631,3 +631,5 @@
 {"schema":3,"ts":1795605698370,"firstTs":1795605698370,"updates":1,"kind":"deferral","key":"1056-finish-derived-artifact-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1499","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1056-finish-derived-artifact"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Equivalent local artifact paths stop a completed test round.","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1499: Equivalent local artifact paths stop a completed test round.. Done when: Local test completion accepts equivalent resolved paths to its recorded capture while still refusing a different file. The new literal `allArtifacts.includes(round.artifact)` check rejects `logs/local-round-1.md` when the completion names `./logs/local-round-1.md`, although `artifactProblem` resolves both to the same file and the status gate normalizes artifact paths. Preserve the existing required-presence check and artifact recording. This follows the plan's normal-caller preservation requirement and `docs/architecture.md` package ownership for CLI validation.","source":".bkit/core/engine/commands/workflow/steps.ts:1499","status":"OPEN"}
 {"schema":3,"ts":1795691467134,"firstTs":1795691467134,"updates":1,"kind":"deferral","key":"1038-gate-only-loop-question-wording","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","8c228c0e6ff55a2c9d7e3d77df2cec57a9504d35",".bkit/core/engine/commands/workflow/decisions.ts#counts"],"type":"issue","category":"ux","severity":"LOW","reason":"low-severity","summary":"The red-gate-only loop question still asks about another fix round or deciding nonexistent items.","description":"During independent review of #1038, a probe of the built CLI with a holistic gate failure and zero item questions displayed “another fix round?” above a Try again option that correctly promises a gate rerun. With Stop recommended the question can refer to “the items below”. The wording predates #1038. The options and recorded routes work, so the manager accepted the low-severity wording follow-up for the v6.4 filing batch.","remediation":"Describe the gate retry or handover in the question when there are zero items, and cover the Try again and Stop recommendations with display tests.","source":".bkit/core/engine/commands/workflow/decisions.ts#counts","status":"OPEN"}
 {"schema":3,"ts":1795693182071,"firstTs":1795693182071,"updates":1,"kind":"deferral","key":"1038-pending-takeover-interruption","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","fc466049e6be744191fad01db3b0471aa20a9df9",".bkit/core/workflows/bkit-build.md#Pending takeovers",".bkit/core/engine/commands/workflow/tasks.ts#pendingTakeovers",".bkit/core/engine/commands/workflow/step-table.ts#resumePoint"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"needs-decision","summary":"Interruption during another group's takeover tests can lose the return to a recorded retry.","description":"On fc466049e, status resume immediately after group 2 remediation and route=retry returns Step 9 in group 2. After the borrowed group 3 test writer records its completion, the same command returns Step 7 in group 3. The test writer's row precedes a required red check. A first red check with a gap already clears tasks takeover --pending even though Step 7 owes one rewrite. Ordinary and borrowed Step 7 write the same rows. Historical logs do not identify the caller, the remaining rewrite or the return group. The milestone manager retained the established fallback and separated this compound interruption from the original direct-interruption acceptance case.","remediation":"Decide whether to persist the borrowed tests' caller, outstanding action and terminal return, or retain the historical Step 7 fallback. Cover an unfinished rewrite, completed bookkeeping, opt-out, ordinary Step 7 and a superseding decision before changing scheduling.","source":".bkit/core/workflows/bkit-build.md#Pending takeovers","status":"OPEN"}
+{"schema":3,"ts":1795931516676,"firstTs":1795931516676,"updates":1,"kind":"deferral","key":"1117-retire-stale-antigravity-challenge-low-bkit-core-engine-install-write-ts-860","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1117-retire-stale-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Edited `bkit-rules.cjs` driver warning is silenced when `bkitAntigravityRules` appears only in comments","description":"LOW build challenge finding at .bkit/core/engine/install/write.ts:860: Edited `bkit-rules.cjs` driver warning is silenced when `bkitAntigravityRules` appears only in comments. Done when: `EDITED_DRIVER_FIXES[\".agents/plugins/bkit/hooks/bkit-rules.cjs\"].isStale` in `.bkit/core/engine/install/write.ts` inspects only the text below `// bkit:end` for an actual call (`/\\bbkitAntigravityRules\\s*\\(/`), `dist/install/write.js` is rebuilt, and `writeTier2` warns whenever the driver below `// bkit:end` omits `bkitAntigravityRules(...)` even if the header comment (`.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs:10`) or an inline comment names `bkitAntigravityRules` (per `docs/migrations.md` § Migrations).","source":".bkit/core/engine/install/write.ts:860","status":"OPEN"}
+{"schema":3,"ts":1795931516679,"firstTs":1795931516679,"updates":1,"kind":"deferral","key":"1117-retire-stale-antigravity-challenge-low-bkit-core-engine-install-write-ts-367","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1117-retire-stale-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`pruneMovedBkitHooks` retains an empty event array when a pruned non-template event collides with `Object.prototype`","description":"LOW build challenge finding at .bkit/core/engine/install/write.ts:367: `pruneMovedBkitHooks` retains an empty event array when a pruned non-template event collides with `Object.prototype`. Done when: `pruneMovedBkitHooks` at `.bkit/core/engine/install/write.ts:367` checks own properties (`Object.prototype.hasOwnProperty.call(template.hooks, event)` instead of `event in template.hooks`), `dist/install/write.js` is rebuilt, and `writeTier2JsonContained` drops emptied non-template event keys even when they collide with `Object.prototype` properties such as `constructor` (per `docs/migrations.md` § Migrations).","source":".bkit/core/engine/install/write.ts:367","status":"OPEN"}
