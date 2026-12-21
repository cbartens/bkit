diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 58302dacb..603043d49 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -5198,6 +5198,37 @@ describe("five-way time split helpers in run-facts", () => {
     expect(validate(outcomeRow)).toEqual({ ok: true });
   });
 
+  it("chatTimestamps returns null when a subagent chat of a single-host run cannot be read", () => {
+    const SID = "33333333-4444-5555-6666-777777777777";
+    const dir = tmp();
+    const proj = path.join(dir, "projects", "-tmp-sub-unreadable");
+    const sub = path.join(proj, SID, "subagents");
+    fs.mkdirSync(sub, { recursive: true });
+    const msg = (min: number, role: "user" | "assistant") =>
+      JSON.stringify({
+        type: role,
+        timestamp: isoAt(min),
+        message: { role, content: [{ type: "text", text: "ok" }] },
+      });
+    fs.writeFileSync(
+      path.join(proj, `${SID}.jsonl`),
+      [msg(1, "user"), msg(2, "assistant"), msg(15, "assistant")].join("\n") + "\n",
+    );
+    const subFile = path.join(sub, "agent-1.jsonl");
+    fs.writeFileSync(
+      subFile,
+      [msg(5, "user"), msg(8, "assistant"), msg(11, "assistant")].join("\n") + "\n",
+    );
+    fs.chmodSync(subFile, 0o000);
+    let stamps: number[] | null;
+    try {
+      stamps = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
+    } finally {
+      fs.chmodSync(subFile, 0o644);
+    }
+    expect(stamps).toBeNull();
+  });
+
   it("chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps", () => {
     const SID = "22222222-3333-4444-5555-666666666666";
 
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 49df0366e..3686cb21d 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -46,6 +46,7 @@ import {
   type ChatRecord,
   type ModelCall,
   type Platform,
+  unreadFiles,
 } from "../../shared/chats.js";
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
@@ -936,6 +937,9 @@ export function chatTimestamps(
     }
     const linked = new Set<string>(wanted);
     if (chatId !== undefined) linked.add(chatFingerprint(host, chatId));
+    const hostStamps: number[] = [];
+    const unreadBefore = unreadFiles();
+    let readFailed = false;
     for (const entry of entries) {
       const parts: ChatRecord[][] = [];
       if (host === "claude-code") {
@@ -944,6 +948,7 @@ export function chatTimestamps(
           parts.push(chat.main, ...chat.subs.map((sub) => sub.records));
         } catch (err) {
           log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+          readFailed = true;
           continue;
         }
       } else {
@@ -952,17 +957,23 @@ export function chatTimestamps(
             parts.push(member.read());
           } catch (err) {
             log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+            readFailed = true;
           }
         }
       }
       for (const records of parts) {
         for (const r of records) {
           if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
-            stamps.push(r.time);
+            hostStamps.push(r.time);
           }
         }
       }
     }
+    if (readFailed || unreadFiles() > unreadBefore) {
+      log?.(`[bkit-telemetry] ${host} chat not read`);
+      continue;
+    }
+    stamps.push(...hostStamps);
   }
   if (stamps.length < 2) {
     log?.("[bkit-telemetry] chats yielded fewer than 2 timestamps in run window");
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 4f9e05d1a..04c683586 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -193,8 +193,15 @@ function skipped<T>(what: string, err: unknown, value: T, file?: string): T {
 }
 
 /** `skipped` for a chat file that could not be read. */
-const unread = <T>(file: string, err: unknown, value: T): T =>
-  skipped(`chat file ${path.basename(file)} not read`, err, value, file);
+const unread = <T>(file: string, err: unknown, value: T): T => {
+  unreadFileCount += 1;
+  return skipped(`chat file ${path.basename(file)} not read`, err, value, file);
+};
+
+let unreadFileCount = 0;
+
+/** How many chat files existed but could not be read since the process started; a missing file does not count. */
+export const unreadFiles = (): number => unreadFileCount;
 
 /** A missing file reads as no records, silently; any other read error is logged. */
 function readBytes(file: string): Buffer | null {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 0b7d99cba..d8c753fe2 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -240,3 +240,4 @@
 {"schema":3,"ts":1797734960411,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":25,"lastConfirmed":1797734960411}
 {"schema":3,"ts":1797805573814,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":28,"lastConfirmed":1797805573814}
 {"schema":3,"ts":1797821456290,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":29,"lastConfirmed":1797821456290}
+{"schema":3,"ts":1797825241246,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":25,"lastConfirmed":1797825241246}
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 980202f01..d07313be5 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -11,7 +11,7 @@ import { foldFrom, MODEL_ENTRY_AGENT, MODEL_ENTRY_TEXT, } from "../../ledgers/te
 import { configuredModel } from "../../render/models.js";
 import { parseJson, readDirNames, statPath } from "../../shared/json.js";
 import { getHooksRoot } from "../../shared/package-roots.js";
-import { chatFingerprint, listChatsSync, PLATFORMS, readChatSync, } from "../../shared/chats.js";
+import { chatFingerprint, listChatsSync, PLATFORMS, readChatSync, unreadFiles, } from "../../shared/chats.js";
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { compactionStateFor } from "./compaction-advice.js";
@@ -759,6 +759,9 @@ export function chatTimestamps(startMs, endMs, src, chats = [], log, hosts = [])
         const linked = new Set(wanted);
         if (chatId !== undefined)
             linked.add(chatFingerprint(host, chatId));
+        const hostStamps = [];
+        const unreadBefore = unreadFiles();
+        let readFailed = false;
         for (const entry of entries) {
             const parts = [];
             if (host === "claude-code") {
@@ -768,6 +771,7 @@ export function chatTimestamps(startMs, endMs, src, chats = [], log, hosts = [])
                 }
                 catch (err) {
                     log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+                    readFailed = true;
                     continue;
                 }
             }
@@ -778,17 +782,23 @@ export function chatTimestamps(startMs, endMs, src, chats = [], log, hosts = [])
                     }
                     catch (err) {
                         log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+                        readFailed = true;
                     }
                 }
             }
             for (const records of parts) {
                 for (const r of records) {
                     if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
-                        stamps.push(r.time);
+                        hostStamps.push(r.time);
                     }
                 }
             }
         }
+        if (readFailed || unreadFiles() > unreadBefore) {
+            log?.(`[bkit-telemetry] ${host} chat not read`);
+            continue;
+        }
+        stamps.push(...hostStamps);
     }
     if (stamps.length < 2) {
         log?.("[bkit-telemetry] chats yielded fewer than 2 timestamps in run window");
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index c8e96fc1f..86f44dfa6 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -62,7 +62,13 @@ function skipped(what, err, value, file) {
     return value;
 }
 /** `skipped` for a chat file that could not be read. */
-const unread = (file, err, value) => skipped(`chat file ${path.basename(file)} not read`, err, value, file);
+const unread = (file, err, value) => {
+    unreadFileCount += 1;
+    return skipped(`chat file ${path.basename(file)} not read`, err, value, file);
+};
+let unreadFileCount = 0;
+/** How many chat files existed but could not be read since the process started; a missing file does not count. */
+export const unreadFiles = () => unreadFileCount;
 /** A missing file reads as no records, silently; any other read error is logged. */
 function readBytes(file) {
     try {
diff --git a/docs/observability.md b/docs/observability.md
index 2476395cd..f60402def 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -151,6 +151,7 @@ Compliance grader stderr. Canonical grep patterns:
 - `[bkit-telemetry] {host} chat not read: {message}` — the close could not read one linked chat; its `main` entry has an empty model and effort, the `outcome.context` block skips that chat, and the close continues.
 - `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context` — a subagent chat on Antigravity, OpenCode or Codex has model calls but none with a time, so the close cannot place them in the run; logged once per host per close.
 - `[bkit-telemetry] run has a Cursor chat: idle left unmeasured` — the run's hosts include Cursor, or its closing chat is on Cursor; Cursor's local files hold a chat's start and end times only, never per-call times, so the close records the outcome's `time.split.idle` as `null` instead of counting the Cursor stretch as idle.
+- `[bkit-telemetry] {host} chat not read` — one chat file of the run's chats on that host could not be read (no permission, not valid zstd), so the close drops every time of that host from the idle measurement. A single-host run records `time.split.idle` as `null`; on a multi-host run the other hosts still count.
 - `[bkit-telemetry] chats yielded fewer than 2 timestamps in run window` — the chats the run counts (Claude Code, Codex, OpenCode, Antigravity) gave fewer than 2 timed records between the run's start and close; the close records the outcome's `time.split.idle` as `null`.
 - `[bkit-telemetry] chat file {name} not read: {message}` — the chat reader (`shared/chats.ts`, used by the close and `pnpm harvest`) could not open, read or unpack one chat file (not valid zstd, no permission); that file gives no records, and the other files are still read. A file that no longer exists gives no records and no line. `{name}` is the file name, with no folder path.
 - `[bkit-telemetry] antigravity workspace URL has no local path: {message}` — an Antigravity conversation names a workspace `file:` URL with a host other than `localhost` or an encoded `/`; listing skips that conversation, and reading it gives no workspace.
diff --git a/package.json b/package.json
index 8b1c8bd99..e73623562 100644
--- a/package.json
+++ b/package.json
@@ -257,7 +257,7 @@
           "maxEscalate": 2
         }
       },
-      "maxLoadPerCore": 1,
+      "maxLoadPerCore": 3,
       "plan": {
         "escalate": {
           "ask": true,
