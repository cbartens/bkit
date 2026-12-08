diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index 813588d46..5f208e2e6 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -80,8 +80,11 @@ function rulesAdvisoryFile(sessionId) {
 
 function isTrustedRulesStateDir(st) {
   if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
-  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
-  return (st.mode & 0o022) === 0;
+  if (typeof process.getuid === "function") {
+    if (st.uid !== process.getuid()) return false;
+    if ((st.mode & 0o022) !== 0) return false;
+  }
+  return true;
 }
 
 function ensureTrustedRulesStateDir() {
diff --git a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
index fe756979b..79824f0f1 100644
--- a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
@@ -944,3 +944,46 @@ describe("group 2 — post-compaction advisory resilience and state-dir hardenin
     expect(res.content.map((p) => p.text).join("")).toBe(shellAdvisory());
   });
 });
+
+function evalNonPosixRulesOnce(
+  vmMod: typeof import("node:vm"),
+  advisorySrc: string,
+  tmpRoot: string,
+  sessionId: string,
+): unknown {
+  const winFs = {
+    ...fs,
+    lstatSync(target: fs.PathLike, options?: { throwIfNoEntry?: boolean }) {
+      const realStat =
+        options?.throwIfNoEntry === false
+          ? fs.lstatSync(target, { throwIfNoEntry: false })
+          : fs.lstatSync(target);
+      if (!realStat) return undefined;
+      const proto = Object.getPrototypeOf(realStat);
+      const mode = (realStat.mode & ~0o777) | 0o777;
+      return Object.assign(Object.create(proto), realStat, { mode });
+    },
+  };
+  const winOs = { ...os, tmpdir: () => tmpRoot };
+  const winProcess = { pid: process.pid, env: process.env };
+  const script = `${advisorySrc}\nrulesReadAdviceOnce(${JSON.stringify(sessionId)});`;
+  const sandbox = { Buffer, fs: winFs, os: winOs, path, process: winProcess };
+  return vmMod.runInNewContext(script, sandbox);
+}
+
+describe("group 4 — non-POSIX rules advisory state persistence", () => {
+  it("persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode", async () => {
+    const vmMod = await import("node:vm");
+    const advisoryPath = path.join(PARTS_DIR, "session-rules-advisory.js");
+    const advisorySrc = fs.readFileSync(advisoryPath, "utf-8");
+    const winTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-win-"));
+    const stateFile = path.join(winTmp, "bkit-rules-advisory", "win-s1.json");
+
+    const first = evalNonPosixRulesOnce(vmMod, advisorySrc, winTmp, "win-s1");
+    expect(first).toBe(jsAdvisory());
+
+    const second = evalNonPosixRulesOnce(vmMod, advisorySrc, winTmp, "win-s1");
+    expect(second).toBeNull();
+    expect(fs.existsSync(stateFile)).toBe(true);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index b223068c0..78e08ff11 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3484,3 +3484,38 @@ describe("validate — compactionRulesRereads requires compactions", () => {
     }
   });
 });
+
+describe("validate — chat usage.byRun object maps and sub-blocks", () => {
+  it("rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks", () => {
+    const badStr = chatEvent("claude-code:byrun-str", { usage: { byRun: "invalid" } });
+    const badMain = chatEvent("claude-code:byrun-main", {
+      usage: { byRun: { "run-1": { main: { turns: 1, compactionRulesRereads: 1 } } } },
+    });
+    const badRun = chatEvent("claude-code:byrun-run", {
+      usage: { byRun: { "run-1": { compactions: 1, compactionRulesRereads: 3 } } },
+    });
+    const badAgents = chatEvent("claude-code:byrun-agents", {
+      usage: { byRun: { "run-1": { agents: { turns: 1, compactionRulesRereads: 1 } } } },
+    });
+    expect(validate(badStr).ok).toBe(false);
+    expect(validate(badMain).ok).toBe(false);
+    expect(validate(badRun).ok).toBe(false);
+    expect(validate(badAgents).ok).toBe(false);
+
+    const okNull = chatEvent("claude-code:byrun-null", { usage: { byRun: null } });
+    const okEmpty = chatEvent("claude-code:byrun-empty", { usage: { byRun: {} } });
+    const okMap = chatEvent("claude-code:byrun-ok", {
+      usage: {
+        byRun: {
+          "run-1": {
+            main: { turns: 1, compactions: 1, compactionRulesRereads: 1 },
+            agents: { turns: 0, compactions: 0, compactionRulesRereads: 0 },
+          },
+        },
+      },
+    });
+    expect(validate(okNull)).toEqual({ ok: true });
+    expect(validate(okEmpty)).toEqual({ ok: true });
+    expect(validate(okMap)).toEqual({ ok: true });
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index baa71fbdc..89b16146c 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -1929,11 +1929,26 @@ export function validate(event: unknown): ValidationResult {
           if (prob !== undefined) return { ok: false, reason: prob };
         }
       }
-      if (Array.isArray(chatUsage["byRun"])) {
-        for (const [i, block] of chatUsage["byRun"].entries()) {
-          if (isObj(block)) {
-            const prob = compactionBoundsProblem(`usage.byRun[${i}]`, block);
-            if (prob !== undefined) return { ok: false, reason: prob };
+      const byRun = chatUsage["byRun"];
+      if (byRun !== undefined && byRun !== null) {
+        if (!Array.isArray(byRun) && !isObj(byRun)) {
+          return { ok: false, reason: "usage.byRun must be an object, array, or null" };
+        }
+        const entries: [string, unknown][] = Array.isArray(byRun)
+          ? byRun.map((block, i) => [`usage.byRun[${i}]`, block])
+          : Object.entries(byRun).map(([k, entry]) => [`usage.byRun.${k}`, entry]);
+        for (const [label, entry] of entries) {
+          if (!isObj(entry)) return { ok: false, reason: `${label} must be an object` };
+          const prob = compactionBoundsProblem(label, entry);
+          if (prob !== undefined) return { ok: false, reason: prob };
+          for (const sub of ["main", "agents"] as const) {
+            const subBlock = entry[sub];
+            if (subBlock === undefined) continue;
+            if (!isObj(subBlock)) {
+              return { ok: false, reason: `${label}.${sub} must be an object` };
+            }
+            const subProb = compactionBoundsProblem(`${label}.${sub}`, subBlock);
+            if (subProb !== undefined) return { ok: false, reason: subProb };
           }
         }
       }
diff --git a/.bkit/core/hooks/session-rules-advisory.js b/.bkit/core/hooks/session-rules-advisory.js
index f30339dd5..534e34717 100644
--- a/.bkit/core/hooks/session-rules-advisory.js
+++ b/.bkit/core/hooks/session-rules-advisory.js
@@ -38,8 +38,11 @@ function rulesAdvisoryFile(sessionId) {
 
 function isTrustedRulesStateDir(st) {
   if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
-  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
-  return (st.mode & 0o022) === 0;
+  if (typeof process.getuid === "function") {
+    if (st.uid !== process.getuid()) return false;
+    if ((st.mode & 0o022) !== 0) return false;
+  }
+  return true;
 }
 
 function ensureTrustedRulesStateDir() {
diff --git a/.bkit/version b/.bkit/version
index 1ed06b418..6398b5060 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -248,8 +248,8 @@
     ".opencode/agents/bkit-build-plan-convert.md": "267bfcdff7ab537aab2416b3e91561b7ddbc0da693d5c55c4f4674edb36c731c",
     ".codex/agents/bkit-build-plan-convert.toml": "0ad0149072142072119b1f52945d38171e55915e4b546aa58e742e0197404764",
     ".bkit/authoring.md": "d20bac27ca1b9e14d1f08f29f376f1c8f08a0b8c8e9670c06d5ea86ebfd77829",
-    ".codex/hooks/bkit-rules.cjs": "ae9391b1a3564bcd5354cd18def04fa314c2f5166559276177d70ddda48264b1",
-    ".opencode/plugin/bkit-rules.js": "7210dcc4ffb2cd0b3f219ecb7a82bf166970de364025ee3d39739a5b54db0bd3",
+    ".codex/hooks/bkit-rules.cjs": "53352964c67ba32273f417f06a412bb26b3c48fb0a953e36ab87fa275579c4ed",
+    ".opencode/plugin/bkit-rules.js": "eff63e28424f62e1a57fa837e5f22eb14feeeca098a649778aec6059a0b4870e",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
     ".bkit/cli.md": "ba09404cbfe0af467c1965fd6b52dcf058357e1bcfb5f6839852fe3f08aec85a",
     ".claude/agents/bkit-build-plan-tests.md": "5b38b3b61416499594b27d163c2b2b3e67304642907c1608bcc63b7191b4ea00",
diff --git a/.codex/hooks/bkit-rules.cjs b/.codex/hooks/bkit-rules.cjs
index e00da97d6..5bcfafd40 100644
--- a/.codex/hooks/bkit-rules.cjs
+++ b/.codex/hooks/bkit-rules.cjs
@@ -80,8 +80,11 @@ function rulesAdvisoryFile(sessionId) {
 
 function isTrustedRulesStateDir(st) {
   if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
-  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
-  return (st.mode & 0o022) === 0;
+  if (typeof process.getuid === "function") {
+    if (st.uid !== process.getuid()) return false;
+    if ((st.mode & 0o022) !== 0) return false;
+  }
+  return true;
 }
 
 function ensureTrustedRulesStateDir() {
diff --git a/.opencode/plugin/bkit-rules.js b/.opencode/plugin/bkit-rules.js
index a68c20ea0..2e91bb525 100644
--- a/.opencode/plugin/bkit-rules.js
+++ b/.opencode/plugin/bkit-rules.js
@@ -73,8 +73,11 @@ function rulesAdvisoryFile(sessionId) {
 
 function isTrustedRulesStateDir(st) {
   if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
-  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
-  return (st.mode & 0o022) === 0;
+  if (typeof process.getuid === "function") {
+    if (st.uid !== process.getuid()) return false;
+    if ((st.mode & 0o022) !== 0) return false;
+  }
+  return true;
 }
 
 function ensureTrustedRulesStateDir() {
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 225422593..780641662 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -1244,12 +1244,30 @@ export function validate(event) {
                         return { ok: false, reason: prob };
                 }
             }
-            if (Array.isArray(chatUsage["byRun"])) {
-                for (const [i, block] of chatUsage["byRun"].entries()) {
-                    if (isObj(block)) {
-                        const prob = compactionBoundsProblem(`usage.byRun[${i}]`, block);
-                        if (prob !== undefined)
-                            return { ok: false, reason: prob };
+            const byRun = chatUsage["byRun"];
+            if (byRun !== undefined && byRun !== null) {
+                if (!Array.isArray(byRun) && !isObj(byRun)) {
+                    return { ok: false, reason: "usage.byRun must be an object, array, or null" };
+                }
+                const entries = Array.isArray(byRun)
+                    ? byRun.map((block, i) => [`usage.byRun[${i}]`, block])
+                    : Object.entries(byRun).map(([k, entry]) => [`usage.byRun.${k}`, entry]);
+                for (const [label, entry] of entries) {
+                    if (!isObj(entry))
+                        return { ok: false, reason: `${label} must be an object` };
+                    const prob = compactionBoundsProblem(label, entry);
+                    if (prob !== undefined)
+                        return { ok: false, reason: prob };
+                    for (const sub of ["main", "agents"]) {
+                        const subBlock = entry[sub];
+                        if (subBlock === undefined)
+                            continue;
+                        if (!isObj(subBlock)) {
+                            return { ok: false, reason: `${label}.${sub} must be an object` };
+                        }
+                        const subProb = compactionBoundsProblem(`${label}.${sub}`, subBlock);
+                        if (subProb !== undefined)
+                            return { ok: false, reason: subProb };
                     }
                 }
             }
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 6ad147702..ef488afe5 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -539,3 +539,6 @@
 {"schema":3,"ts":1796168400504,"firstTs":1796168400504,"updates":1,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2507","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1104-ship-conflict-failure"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`resolveSentinelPath` accepts `--sentinel` paths targeting `.git` or files under `.git/`, letting `bkit branches sync` (`--merge` or `--reconcile-feature`) delete or truncate `.git/config`, `.git/hooks/*`, `.git/HEAD`, or a linked worktree's `.git` file","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:2507: `resolveSentinelPath` accepts `--sentinel` paths targeting `.git` or files under `.git/`, letting `bkit branches sync` (`--merge` or `--reconcile-feature`) delete or truncate `.git/config`, `.git/hooks/*`, `.git/HEAD`, or a linked worktree's `.git` file. Done when: Both `resolveSentinelPath` (`branches.ts:2484-2521`) and `sentinelSafeParent` (`branches.ts:2471-2482`) reject any `--sentinel` path containing a `.git` path segment (case-insensitively, blocking both `.git/**` in a standard checkout and `.git` as a regular file in a linked worktree, aligning with `docs/security.md` § Trust boundaries / § Input validation and § Secrets / § Supply-Chain pre-push hook integrity) with `CommandError(EXIT.USAGE, ...)` before `clearSentinel` or `writeSentinel` touches disk, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes","source":".bkit/core/engine/commands/workflow/branches.ts:2507","status":"OPEN"}
 {"schema":3,"ts":1796176169401,"firstTs":1796137911197,"updates":2,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2711","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1104-ship-conflict-failure","1104"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty `--sentinel=\"\"` on `bkit branches sync` is now rejected with exit 2 and tested (Task 7)","description":"Fixed in Task 7 (.bkit/core/engine/commands/workflow/branches.ts:2487-2489) and covered for both --merge and --reconcile-feature in branches.test.ts:4174.","source":".bkit/core/engine/commands/workflow/branches.ts:2711","status":"CLOSED"}
 {"schema":3,"ts":1796190537138,"firstTs":1796190537138,"updates":1,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-bkit-core-engine-render-trackers-ts-213","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["947-compaction-agents-skip"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`renderedWorkflowHeader` mis-slices workflows starting with `## ` at line 1, empty YAML frontmatter before a `---` rule, or CRLF `## ` boundaries","description":"LOW build challenge finding at .bkit/core/engine/render/trackers.ts:213: `renderedWorkflowHeader` mis-slices workflows starting with `## ` at line 1, empty YAML frontmatter before a `---` rule, or CRLF `## ` boundaries. Done when: `renderedWorkflowHeader` returns `\"\"` when the post-frontmatter body starts with `## `, handles empty `---\\n---\\n` frontmatter without consuming content up to a later horizontal rule `---`, strips `\\r` before `\\r\\n## ` boundaries cleanly, and `dist/` is rebuilt.","source":".bkit/core/engine/render/trackers.ts:213","status":"OPEN"}
+{"schema":3,"ts":1796199348407,"firstTs":1796199348407,"updates":1,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-bkit-core-hooks-session-rules-advisory-js-79","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["947-compaction-agents-skip"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`writeRulesStateFile` opens the state file with `O_WRONLY` without `O_NONBLOCK`, hanging `rulesCompactAdvice` and `rearmRulesCompactAdvice` indefinitely if a FIFO occupies the state file path","description":"LOW build challenge finding at .bkit/core/hooks/session-rules-advisory.js:79: `writeRulesStateFile` opens the state file with `O_WRONLY` without `O_NONBLOCK`, hanging `rulesCompactAdvice` and `rearmRulesCompactAdvice` indefinitely if a FIFO occupies the state file path. Done when: `writeRulesStateFile` in `.bkit/core/hooks/session-rules-advisory.js` includes `(fs.constants.O_NONBLOCK || 0)` in its `fs.openSync` flags (matching `readRulesStateFile`) so opening a FIFO fails fast with `ENXIO` or hits `fstatSync(fd).isFile()` without blocking and falls back fail-open (per `.bkit/core/.bkit/providers.md` § Rules-read advisory and `docs/security.md` § Trust boundaries), and rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) are refreshed.","source":".bkit/core/hooks/session-rules-advisory.js:79","status":"OPEN"}
+{"schema":3,"ts":1796199348408,"firstTs":1796199348408,"updates":1,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-scripts-harvest-bkit-harvest-mjs-433","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["947-compaction-agents-skip"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Quadratic ReDoS in `RULES_INPUT_REDIR` and `withoutOutRedir` lets an untrusted shell command in a harvested transcript stall `bkit-harvest.mjs`","description":"LOW build challenge finding at scripts/harvest/bkit-harvest.mjs:433: Quadratic ReDoS in `RULES_INPUT_REDIR` and `withoutOutRedir` lets an untrusted shell command in a harvested transcript stall `bkit-harvest.mjs`. Done when: `RULES_INPUT_REDIR` and the output-redirection stripping regex in `shellSegmentReadsRulesMd` (`scripts/harvest/bkit-harvest.mjs:433-454`) exclude `<` and `>` from the negated path character class (`[^\\s\"';|&<>]*`) and guard `>>?` with `(?<!>)` so untrusted shell commands containing repeated `<a/` or `>a/` runs before `.agents/rules.md` evaluate in linear time without O(n^2) backtracking (aligning with `docs/security.md` § Trust boundaries and § Shell-Edit Inspection bounded inspection of untrusted shell text), and `scripts/harvest/bkit-harvest.test.mjs` passes.","source":"scripts/harvest/bkit-harvest.mjs:433","status":"OPEN"}
+{"schema":3,"ts":1796199348409,"firstTs":1796199348409,"updates":1,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-bkit-core-engine-ledgers-telemetry-ts-1931","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["947-compaction-agents-skip"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`validate()` skips `compactionBoundsProblem` on object-map `chat.usage.byRun` entries and sub-blocks, letting malformed `byRun` compaction fields bypass ledger write validation","description":"LOW build challenge finding at .bkit/core/engine/ledgers/telemetry.ts:1931: `validate()` skips `compactionBoundsProblem` on object-map `chat.usage.byRun` entries and sub-blocks, letting malformed `byRun` compaction fields bypass ledger write validation. Done when: `validate()` in `.bkit/core/engine/ledgers/telemetry.ts` validates `chat.usage.byRun` against its documented object-map shape (`{<run key>: {main, agents}} | null` in `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, plus array fallback if kept), rejecting non-object/non-null `byRun` values and running `compactionBoundsProblem` on every `byRun` entry and its `main` and `agents` sub-blocks (matching `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts` and `docs/security.md` § Input validation), `dist/` is rebuilt, and `.bkit/core/engine/ledgers/telemetry.test.ts` passes.","source":".bkit/core/engine/ledgers/telemetry.ts:1931","status":"OPEN"}
