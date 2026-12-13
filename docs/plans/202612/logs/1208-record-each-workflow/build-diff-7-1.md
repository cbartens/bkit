diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index da838cad5..ff2d36409 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2230,4 +2230,81 @@ describe("modelsBlock", TIMEOUT, () => {
     expect(copies).not.toContain("opencode.db");
     expect(models).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
   });
+
+  it("a run naming no host copies no host's chat database at close", () => {
+    const home = tmp();
+    // An OpenCode database on the same machine: a run that names no host must not open or copy it.
+    const opencode = path.join(home, ".local", "share", "opencode", "opencode.db");
+    fs.mkdirSync(path.dirname(opencode), { recursive: true });
+    const db = new DatabaseSync(opencode);
+    db.exec("create table session_v2 (id text primary key)");
+    db.close();
+    // `openDbSync` copies each database it opens into a `bkit-chats-db-*` folder under TMPDIR.
+    const privateTmp = tmp();
+    vi.stubEnv("TMPDIR", privateTmp);
+    try {
+      modelsBlock({
+        rows: runRows(["unknown", "d0d0d0d0-1111-2222-3333-444455556666"]),
+        startMs: mMs(0),
+        endMs: mMs(60),
+        root: tmp(),
+        home,
+        repo: "acme/widget",
+        issue: 12,
+      });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    const copies = fs
+      .readdirSync(privateTmp)
+      .filter((name) => name.startsWith("bkit-chats-db-"))
+      .flatMap((name) => fs.readdirSync(path.join(privateTmp, name)));
+    expect(copies).not.toContain("opencode.db");
+  });
+
+  it("a run naming no host still reports its Codex chat as matched at close", () => {
+    const home = tmp();
+    const repoDir = tmp();
+    git(repoDir, "init", "-q");
+    git(repoDir, "remote", "add", "origin", "git@github.com:acme/widget.git");
+    const CODEX = "0199a1b2-0000-7000-8000-0000000000aa";
+    const ev = (min: number, type: string, payload: unknown) =>
+      line({ timestamp: mAt(min), type, payload });
+    // Named by nothing, but started $bkit-build 12 in acme/widget inside the run: matched.
+    write(
+      home,
+      ".codex/sessions/2026/10/24/rollout-2026-10-24T10-00-00-codex.jsonl",
+      ev(0.5, "session_meta", { id: CODEX, cwd: repoDir, cli_version: "0.146.0", source: "cli" }) +
+        ev(0.5, "turn_context", {
+          turn_id: "t1",
+          cwd: repoDir,
+          model: "gpt-5.5-codex",
+          effort: "high",
+        }) +
+        ev(1, "event_msg", { type: "user_message", message: "$bkit-build 12" }) +
+        ev(2, "event_msg", {
+          type: "token_count",
+          info: {
+            total_token_usage: { total_tokens: 1100 },
+            last_token_usage: {
+              input_tokens: 1000,
+              cached_input_tokens: 500,
+              output_tokens: 100,
+              total_tokens: 1100,
+            },
+          },
+        }),
+    );
+    const models = modelsBlock({
+      rows: runRows(["unknown", "d1d1d1d1-1111-2222-3333-444455556666"]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+      repo: "acme/widget",
+      issue: 12,
+      workflow: "build",
+    });
+    expect(models).toEqual([entry("main", "codex", "gpt-5.5-codex", "high", null, "matched")]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 756e8ff6e..188d215ef 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -551,6 +551,7 @@ function hostContextBlock(
           : { antigravityDir: dir }),
       run: {
         sessions: [...wanted],
+        start: startMs,
         ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
       },
     });
@@ -662,6 +663,9 @@ export interface ModelsInput {
   log?: (m: string) => void;
 }
 
+/** The hosts whose chat store is read without copying a database. */
+const COPYLESS_HOSTS: readonly Platform[] = ["claude-code", "codex"];
+
 /** Whether a model call's time falls inside the run. */
 const inRun = (r: ModelCall, startMs: number, endMs: number) =>
   r.time !== null && r.time >= startMs && r.time <= endMs;
@@ -722,8 +726,9 @@ function agentCallsInRun(records: readonly ChatRecord[], startMs: number, endMs:
 
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
- * - Only the hosts the run's `session` rows or the closing chat name are listed, or every host
- *   when they name none, so no other host's chat store is opened or copied.
+ * - Only the hosts the run's `session` rows or the closing chat name are listed; when they name
+ *   none, only Claude Code and Codex, whose chat files are read without copying a database. No
+ *   other host's chat store is opened or copied.
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
  *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
  *   its repo, made inside the run (`matched`).
@@ -768,8 +773,9 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
       ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
     };
     // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
-    // Only the hosts the run names are opened; every host only when the run names none.
-    for (const platform of namedHosts.length > 0 ? namedHosts : PLATFORMS) {
+    // Only the hosts the run names are opened. A run naming none opens only the hosts whose chat
+    // store is read without copying a database.
+    for (const platform of namedHosts.length > 0 ? namedHosts : COPYLESS_HOSTS) {
       try {
         entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
       } catch (err) {
diff --git a/.bkit/core/engine/shared/chats.test.ts b/.bkit/core/engine/shared/chats.test.ts
index 88d83c645..5993c4451 100644
--- a/.bkit/core/engine/shared/chats.test.ts
+++ b/.bkit/core/engine/shared/chats.test.ts
@@ -19,9 +19,9 @@ import * as path from "node:path";
 import { fileURLToPath } from "node:url";
 import { zstdCompressSync } from "node:zlib";
 
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
-import { chatIssues, listChats, openDb, readChat } from "./chats";
+import { chatIssues, listChats, listChatsSync, openDb, readChat } from "./chats";
 
 type Entry = Awaited<ReturnType<typeof listChats>>[number];
 
@@ -1200,6 +1200,55 @@ describe("shared/chats: Antigravity", () => {
 
     expect(calls((await read(entries[0])).main)).toHaveLength(1);
   });
+
+  it("an Antigravity run listing copies no conversation database last written before the run started", () => {
+    const antigravityDir = path.join(tmp, "agy-app-data");
+    const plain: Gen = {
+      model: "gemini-3.5-flash",
+      input: 10,
+      output: 1,
+      cacheRead: 1,
+      steps: [1],
+    };
+    const steps: Step[] = [
+      { idx: 0, type: 14 },
+      { idx: 1, type: 15 },
+    ];
+    // Last written two hours before the run: it cannot belong to the run.
+    const stale = path.join(antigravityDir, "conversations", "ag-stale.db");
+    agyDb(stale, { steps, gens: [plain] });
+    fs.utimesSync(stale, ms(-120) / 1000, ms(-120) / 1000);
+    // Also old, but the run's session row names it: still listed.
+    const named = path.join(antigravityDir, "conversations", "ag-named.db");
+    agyDb(named, { steps, gens: [plain] });
+    fs.utimesSync(named, ms(-120) / 1000, ms(-120) / 1000);
+    // `openDbSync` copies each database it opens into a `bkit-chats-db-*` folder under TMPDIR.
+    const privateTmp = path.join(tmp, "private-tmp");
+    fs.mkdirSync(privateTmp);
+    vi.stubEnv("TMPDIR", privateTmp);
+    let entries: ReturnType<typeof listChatsSync>;
+    try {
+      entries = listChatsSync(home, {
+        platforms: ["antigravity"],
+        antigravityDir,
+        run: {
+          sessions: [fp("antigravity", "ag-named")],
+          repo: "acme/widget",
+          issue: 12,
+          start: ms(0),
+          end: ms(60),
+        },
+      });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    const copies = fs
+      .readdirSync(privateTmp)
+      .filter((name) => name.startsWith("bkit-chats-db-"))
+      .flatMap((name) => fs.readdirSync(path.join(privateTmp, name)));
+    expect(copies).not.toContain("ag-stale.db");
+    expect(entries.map((e) => [e.id, e.link])).toEqual([["ag-named", "read"]]);
+  });
 });
 
 // One place for every host's chat-file location ------------------------------------------------
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 75979ec8a..bd220eac1 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -1597,7 +1597,15 @@ function listAntigravity(home: string, opts: ListOptions): ChatEntry[] {
       return null;
     }
   };
-  const raws: Raw[] = [...found.values()].flatMap((e): Raw[] => {
+  const run = opts.run;
+  // A conversation last written before the run started cannot link to it unless the run names
+  // it: skip it before its database is copied and opened.
+  const canLink = (e: Found) =>
+    run?.start === undefined ||
+    e.mtime >= run.start ||
+    run.sessions.includes(chatFingerprint("antigravity", e.id)) ||
+    (run.chat?.platform === "antigravity" && run.chat.id === e.id);
+  const raws: Raw[] = [...found.values()].filter(canLink).flatMap((e): Raw[] => {
     const head = headOf(e.file ? openDbSync(e.file) : null);
     if (head === null) return [];
     const { brief, cwd } = head;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 6c1937e56..97b981765 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -96,3 +96,4 @@
 {"schema":3,"ts":1797063415184,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":12,"lastConfirmed":1797063415184}
 {"schema":3,"ts":1797132432164,"kind":"friction","key":"subagent-source-edit-by-script/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"A fix subagent edited engine source with a Python string-replace script instead of the edit tool","description":"In run 1208-record-each-workflow, group 6 fix round 1, @bkit-build-plan-gaps-remediate changed .bkit/core/engine/commands/workflow/run-facts.ts through a Python script, so the pre-edit gates did not see the change. The agent reported it itself; typecheck, lint and the changed tests passed afterwards.","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1797140075501,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":20,"lastConfirmed":1797140075501}
+{"schema":3,"ts":1797142503333,"kind":"friction","key":"subagent-source-edit-by-script/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"A build subagent edited engine source with a Python string-replace script instead of the edit tool","description":"In run 1208-record-each-workflow, @bkit-build-plan-gaps-remediate (group 6 fix round 1) and @bkit-build-plan-tasks (group 7) each changed .bkit/core/engine/commands/workflow/run-facts.ts through a Python script, so the pre-edit gates did not see those changes. Both agents reported it themselves; typecheck, lint and the changed tests passed afterwards.","source":"orchestrator","status":"OPEN"}
diff --git a/DETAILS.md b/DETAILS.md
index 39d4e3ce9..0ca59bb13 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2221 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2222 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index ffdc59a06..476359a94 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -434,6 +434,7 @@ function hostContextBlock(host, startMs, endMs, dir, chatId, wanted, log) {
                     : { antigravityDir: dir }),
             run: {
                 sessions: [...wanted],
+                start: startMs,
                 ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
             },
         });
@@ -505,6 +506,8 @@ export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts =
     return ((named("claude-code") ? block("claude-code", null) : undefined) ??
         (named("antigravity") ? block("antigravity", null) : undefined));
 }
+/** The hosts whose chat store is read without copying a database. */
+const COPYLESS_HOSTS = ["claude-code", "codex"];
 /** Whether a model call's time falls inside the run. */
 const inRun = (r, startMs, endMs) => r.time !== null && r.time >= startMs && r.time <= endMs;
 /**
@@ -563,8 +566,9 @@ function agentCallsInRun(records, startMs, endMs) {
 }
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
- * - Only the hosts the run's `session` rows or the closing chat name are listed, or every host
- *   when they name none, so no other host's chat store is opened or copied.
+ * - Only the hosts the run's `session` rows or the closing chat name are listed; when they name
+ *   none, only Claude Code and Codex, whose chat files are read without copying a database. No
+ *   other host's chat store is opened or copied.
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
  *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
  *   its repo, made inside the run (`matched`).
@@ -608,8 +612,9 @@ export function modelsBlock(o) {
             ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
         };
         // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
-        // Only the hosts the run names are opened; every host only when the run names none.
-        for (const platform of namedHosts.length > 0 ? namedHosts : PLATFORMS) {
+        // Only the hosts the run names are opened. A run naming none opens only the hosts whose chat
+        // store is read without copying a database.
+        for (const platform of namedHosts.length > 0 ? namedHosts : COPYLESS_HOSTS) {
             try {
                 entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
             }
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index 79b94d416..63542ca60 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -1370,7 +1370,14 @@ function listAntigravity(home, opts) {
             return null;
         }
     };
-    const raws = [...found.values()].flatMap((e) => {
+    const run = opts.run;
+    // A conversation last written before the run started cannot link to it unless the run names
+    // it: skip it before its database is copied and opened.
+    const canLink = (e) => run?.start === undefined ||
+        e.mtime >= run.start ||
+        run.sessions.includes(chatFingerprint("antigravity", e.id)) ||
+        (run.chat?.platform === "antigravity" && run.chat.id === e.id);
+    const raws = [...found.values()].filter(canLink).flatMap((e) => {
         const head = headOf(e.file ? openDbSync(e.file) : null);
         if (head === null)
             return [];
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f031b3622..1253e6a1f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2221 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2222 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>39 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>46 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>47 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>88 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
@@ -362,13 +362,13 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|36| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|32| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|32| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|28| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
