diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 2410a9fda..1ce1c675f 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1288,6 +1288,71 @@ describe("agentContextBlock", () => {
     // A throw here is the defect: the close appends `workflow-done` before it reads context.
     expect(agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir })).toBeUndefined();
   });
+
+  it("agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host", () => {
+    const appDataDir = tmp();
+    /** A length-delimited protobuf field; the fixture strings stay under 128 bytes. */
+    const lenField = (field: number, body: Buffer) =>
+      Buffer.concat([Buffer.from([field * 8 + 2, body.length]), body]);
+    /** A conversation `<id>.db` whose metadata blob column is `column` and workspace (1.1) is `url`. */
+    const conversation = (id: string, column: string, url: string) => {
+      const file = path.join(appDataDir, "conversations", `${id}.db`);
+      fs.mkdirSync(path.dirname(file), { recursive: true });
+      const db = new DatabaseSync(file);
+      db.exec(`create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob);
+        create table gen_metadata (idx integer primary key, data blob, size integer);
+        create table trajectory_metadata_blob (id text primary key, ${column} blob)`);
+      db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
+        lenField(1, lenField(1, Buffer.from(url))),
+      );
+      db.close();
+    };
+    // Other chats on the machine, none of them the closing one.
+    conversation("a1a1a1a1-1111-4111-8111-111111111111", "payload", "file:///Users/me/repo");
+    conversation("b2b2b2b2-2222-4222-8222-222222222222", "data", "file://server/share/repo");
+    conversation("c3c3c3c3-3333-4333-8333-333333333333", "data", "file:///Users/me/a%2Fb");
+    // A throw here is the defect: the close appends `workflow-done` before it reads context.
+    const logged: string[] = [];
+    let block: ReturnType<typeof agentContextBlock> | "threw" = "threw";
+    expect(() => {
+      block = agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir }, [], (m) =>
+        logged.push(m),
+      );
+    }).not.toThrow();
+    expect(block).toBeUndefined();
+  });
+
+  it("agentContextBlock for a Claude Code-only run opens no Antigravity conversation database", () => {
+    const appDataDir = tmp();
+    const file = path.join(appDataDir, "conversations", `${SID}.db`);
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const db = new DatabaseSync(file);
+    db.exec("create table steps(idx integer, step_type integer, step_payload blob)");
+    db.prepare("insert into steps values (1, 101, x'00')").run();
+    db.close();
+    // `openDbSync` copies each database it opens into a `bkit-chats-db-*` folder under TMPDIR.
+    const privateTmp = tmp();
+    vi.stubEnv("TMPDIR", privateTmp);
+    let block: ReturnType<typeof agentContextBlock>;
+    try {
+      block = agentContextBlock(
+        T0,
+        T0 + 60_000,
+        { sessionId: SID, claudeDir: claudeDir([]), appDataDir },
+        [chatFingerprint("claude-code", SID)],
+        undefined,
+        ["claude-code"],
+      );
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    const copies = fs
+      .readdirSync(privateTmp)
+      .filter((name) => name.startsWith("bkit-chats-db-"))
+      .flatMap((name) => fs.readdirSync(path.join(privateTmp, name)));
+    expect(copies).not.toContain(`${SID}.db`);
+    expect(block).toBeUndefined();
+  });
 });
 
 describe("claudeTranscripts", () => {
@@ -2093,4 +2158,41 @@ describe("modelsBlock", TIMEOUT, () => {
     expect(models.filter((m) => m.role === "subagent")).toHaveLength(1);
     expect(models).toHaveLength(2);
   });
+
+  it("a Claude Code run's models block copies no other host's chat database", () => {
+    const home = tmp();
+    const root = tmp();
+    claudeChat(
+      home,
+      SID,
+      user(0.5, "/bkit-build 12", "/repo") + assistant(1, "m1", "claude-opus-5-5", "high"),
+    );
+    // Another host's database on the same machine: the close must not open or copy it.
+    const opencode = path.join(home, ".local", "share", "opencode", "opencode.db");
+    fs.mkdirSync(path.dirname(opencode), { recursive: true });
+    const db = new DatabaseSync(opencode);
+    db.exec("create table session_v2 (id text primary key)");
+    db.close();
+    // `openDbSync` copies each database it opens into a `bkit-chats-db-*` folder under TMPDIR.
+    const privateTmp = tmp();
+    vi.stubEnv("TMPDIR", privateTmp);
+    let models: ReturnType<typeof modelsBlock>;
+    try {
+      models = modelsBlock({
+        rows: runRows(["claude-code", SID]),
+        startMs: mMs(0),
+        endMs: mMs(60),
+        root,
+        home,
+      });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    const copies = fs
+      .readdirSync(privateTmp)
+      .filter((name) => name.startsWith("bkit-chats-db-"))
+      .flatMap((name) => fs.readdirSync(path.join(privateTmp, name)));
+    expect(copies).not.toContain("opencode.db");
+    expect(models).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 5bd22f1a3..d58cc24d1 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -488,6 +488,14 @@ export function runChats(rows: Row[]): string[] {
   return out;
 }
 
+/** The hosts the run's `session` rows name, in `PLATFORMS` order; `unknown` is left out. */
+export function runHosts(rows: Row[]): Platform[] {
+  const named = (rows as Array<Record<string, unknown>>)
+    .filter((r) => r.type === "session")
+    .map((r) => r.platform);
+  return PLATFORMS.filter((p) => named.includes(p));
+}
+
 /** The run's model calls of one chat's records: `[ms, context]` each, context = input + cache tokens. */
 function callsInRun(
   records: readonly ChatRecord[],
@@ -570,6 +578,10 @@ function hostContextBlock(
  *
  * The block covers Claude Code and Antigravity only, because those are the hosts whose chats
  * it reads for context peaks.
+ *
+ * A host other than the closing chat's is opened only when `hosts` (the hosts the run's `session`
+ * rows name, `runHosts`) names it, or when `hosts` is absent or empty; so a Claude Code-only run
+ * opens no Antigravity conversation database.
  */
 export function agentContextBlock(
   startMs: number,
@@ -577,8 +589,10 @@ export function agentContextBlock(
   src: Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts>,
   chats: readonly string[] = [],
   log?: (m: string) => void,
+  hosts: readonly string[] = [],
 ): ContextBlock | undefined {
   const wanted = new Set(chats);
+  const named = (host: ContextHost) => hosts.length === 0 || hosts.includes(host);
   const block = (host: ContextHost, chatId: string | null) =>
     hostContextBlock(
       host,
@@ -593,18 +607,21 @@ export function agentContextBlock(
     if (!SESSION_ID.test(src.sessionId)) return undefined;
     return (
       block("claude-code", src.sessionId) ??
-      (wanted.size > 0 ? block("antigravity", null) : undefined)
+      (wanted.size > 0 && named("antigravity") ? block("antigravity", null) : undefined)
     );
   }
   if (src.conversationId !== undefined && src.conversationId !== "") {
     if (!SESSION_ID.test(src.conversationId)) return undefined;
     return (
       block("antigravity", src.conversationId) ??
-      (wanted.size > 0 ? block("claude-code", null) : undefined)
+      (wanted.size > 0 && named("claude-code") ? block("claude-code", null) : undefined)
     );
   }
   if (wanted.size === 0) return undefined;
-  return block("claude-code", null) ?? block("antigravity", null);
+  return (
+    (named("claude-code") ? block("claude-code", null) : undefined) ??
+    (named("antigravity") ? block("antigravity", null) : undefined)
+  );
 }
 
 /** What `modelsBlock` reads the run's hosts, models and efforts from. */
@@ -688,6 +705,8 @@ function agentCallsInRun(records: readonly ChatRecord[], startMs: number, endMs:
 
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
+ * - Only the hosts the run's `session` rows or the closing chat name are listed, or every host
+ *   when they name none, so no other host's chat store is opened or copied.
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
  *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
  *   its repo, made inside the run (`matched`).
@@ -709,6 +728,20 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
       ? { platform: o.chat.platform, id: o.chat.id }
       : undefined;
   const matchable = o.repo !== undefined && o.repo !== "" && typeof o.issue === "number";
+  const named = [
+    ...(o.rows as Array<Record<string, unknown>>)
+      .filter((r) => r.type === "session")
+      .map((r) => ({ host: str(r.platform), session: str(r.session) })),
+    ...(o.chat === undefined
+      ? []
+      : [
+          {
+            host: o.chat.platform,
+            session: chatId === undefined ? null : chatFingerprint(chatId.platform, chatId.id),
+          },
+        ]),
+  ];
+  const namedHosts = PLATFORMS.filter((p) => named.some((n) => n.host === p));
   const entries: ChatEntry[] = [];
   if (sessions.length > 0 || chatId !== undefined || matchable) {
     const run = {
@@ -718,7 +751,8 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
       ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
     };
     // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
-    for (const platform of PLATFORMS) {
+    // Only the hosts the run names are opened; every host only when the run names none.
+    for (const platform of namedHosts.length > 0 ? namedHosts : PLATFORMS) {
       try {
         entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
       } catch (err) {
@@ -770,19 +804,6 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
       });
     }
   }
-  const named = [
-    ...(o.rows as Array<Record<string, unknown>>)
-      .filter((r) => r.type === "session")
-      .map((r) => ({ host: str(r.platform), session: str(r.session) })),
-    ...(o.chat === undefined
-      ? []
-      : [
-          {
-            host: o.chat.platform,
-            session: chatId === undefined ? null : chatFingerprint(chatId.platform, chatId.id),
-          },
-        ]),
-  ];
   for (const { host, session } of named) {
     if (host === null || host === "unknown") continue;
     const key = session ?? host;
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index deb71f15d..574ddabb5 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -123,6 +123,7 @@ import {
   planBlock,
   planFiles,
   runChats,
+  runHosts,
   runLines,
   runStatusRows,
   stepsBlock,
@@ -1612,6 +1613,7 @@ export function closeWorkflow(
           },
           runChats(runRowsOf),
           log,
+          runHosts(runRowsOf),
         );
   const issue = issueIdOf(o.fid, "github");
   const models =
diff --git a/.bkit/core/engine/shared/chats.test.ts b/.bkit/core/engine/shared/chats.test.ts
index 791618cff..88d83c645 100644
--- a/.bkit/core/engine/shared/chats.test.ts
+++ b/.bkit/core/engine/shared/chats.test.ts
@@ -37,6 +37,7 @@ interface Rec {
   shell?: string;
   readPath?: string;
   isError?: boolean;
+  cwd?: string | null;
 }
 
 const T0 = Date.parse("2026-10-19T01:00:00Z");
@@ -1126,6 +1127,79 @@ describe("shared/chats: Antigravity", () => {
     expect(got[1].model).toBe("gemini-3.5-flash-lite");
     expect(empty(got[1].effort)).toBeNull();
   });
+
+  it("listChats skips an Antigravity conversation whose workspace file URL cannot be turned into a path and still lists the others", async () => {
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
+    agyDb(agyFile("antigravity", "ag-good"), { steps, gens: [plain] });
+    // Workspace URLs `fileURLToPath` rejects: a host other than localhost, and an encoded `/`.
+    const badUrl = (id: string, url: string) => {
+      agyDb(agyFile("antigravity", id), { steps, gens: [plain] });
+      const db = new DatabaseSync(agyFile("antigravity", id));
+      db.prepare("update trajectory_metadata_blob set data = ?").run(
+        pb([1, pb([1, url])], [2, pbTime(ms(0))], [6, id]),
+      );
+      db.close();
+    };
+    badUrl("ag-host", "file://server/share/widget");
+    badUrl("ag-slash", "file:///tmp/a%2Fwidget");
+
+    const entries = await list("antigravity");
+    expect(entries.map((e) => e.id)).toEqual(["ag-good"]);
+    expect(calls((await read(entries[0])).main)).toHaveLength(1);
+  });
+
+  it("readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace", async () => {
+    const steps: Step[] = [
+      { idx: 0, type: 14 },
+      { idx: 1, type: 15 },
+    ];
+    const file = agyFile("antigravity", "ag-late-url");
+    agyDb(file, {
+      steps,
+      gens: [{ model: "gemini-3.5-flash", input: 10, output: 1, cacheRead: 1, steps: [1] }],
+    });
+    const entries = await list("antigravity");
+    expect(entries.map((e) => e.id)).toEqual(["ag-late-url"]);
+    // The host rewrites the conversation between the listing and the read.
+    const db = new DatabaseSync(file);
+    db.prepare("update trajectory_metadata_blob set data = ?").run(
+      pb([1, pb([1, "file://server/share/widget"])], [2, pbTime(ms(0))], [6, "ag-late-url"]),
+    );
+    db.close();
+
+    const chat = await read(entries[0]);
+    expect(calls(chat.main)).toHaveLength(1);
+    expect(chat.main.filter((r) => r.kind === "meta").map((r) => r.cwd)).toEqual([null]);
+  });
+
+  it("readChat reads an Antigravity conversation whose metadata table lost its data column after it was listed", async () => {
+    const steps: Step[] = [
+      { idx: 0, type: 14 },
+      { idx: 1, type: 15 },
+    ];
+    const file = agyFile("antigravity", "ag-late-col");
+    agyDb(file, {
+      steps,
+      gens: [{ model: "gemini-3.5-flash", input: 10, output: 1, cacheRead: 1, steps: [1] }],
+    });
+    const entries = await list("antigravity");
+    expect(entries.map((e) => e.id)).toEqual(["ag-late-col"]);
+    const db = new DatabaseSync(file);
+    db.exec("alter table trajectory_metadata_blob rename column data to payload");
+    db.close();
+
+    expect(calls((await read(entries[0])).main)).toHaveLength(1);
+  });
 });
 
 // One place for every host's chat-file location ------------------------------------------------
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 431e5e62d..75979ec8a 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -379,9 +379,15 @@ const pbTime = (buf: Buffer | null, p: string): number => {
   const s = pbNum(buf, `${p}.1`);
   return s === null ? NaN : s * 1000 + Math.floor((pbNum(buf, `${p}.2`) ?? 0) / 1e6);
 };
+/** The path of a workspace URI; null for a `file:` URL `fileURLToPath` rejects. Never throws. */
 const fileOf = (uri: string | null): string | null => {
-  if (uri === null) return null;
-  return uri.startsWith("file:") ? fileURLToPath(uri) : uri;
+  if (uri === null || !uri.startsWith("file:")) return uri;
+  try {
+    return fileURLToPath(uri);
+  } catch {
+    // A host other than localhost, or an encoded `/`: no local path.
+    return null;
+  }
 };
 
 // Workflow starts ---------------------------------------------------------------------------------
@@ -1420,14 +1426,29 @@ function agyTranscriptRecords(rootDir: string, id: string): ChatRecord[] {
 }
 
 interface AgyMeta {
+  /** The workspace URI as stored; `cwd` is its path, null when the URI maps to none. */
+  uri: string | null;
   cwd: string | null;
   slug: string | null;
   created: number;
 }
 
+/** The conversation's metadata row. Throws on a `trajectory_metadata_blob` schema it does not know. */
 function agyMeta(db: DatabaseSync): AgyMeta | null {
   const b = bytesOf(db.prepare("select data from trajectory_metadata_blob limit 1").get()?.data);
-  return b && { cwd: fileOf(pbStr(b, "1.1")), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
+  if (!b) return null;
+  const uri = pbStr(b, "1.1");
+  return { uri, cwd: fileOf(uri), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
+}
+
+/** `agyMeta`, with a schema it does not know read as no metadata. */
+function agyMetaOrNull(db: DatabaseSync): AgyMeta | null {
+  try {
+    return agyMeta(db);
+  } catch {
+    // The model calls stay readable without the workspace, slug and start time.
+    return null;
+  }
 }
 
 function agyRecords(
@@ -1442,7 +1463,7 @@ function agyRecords(
     return agyTranscriptRecords(rootDir, id);
   }
   const o = new Out();
-  const meta = tables.has("trajectory_metadata_blob") ? agyMeta(db) : null;
+  const meta = tables.has("trajectory_metadata_blob") ? agyMetaOrNull(db) : null;
   o.meta({ cwd: meta?.cwd, entrypoint: path.basename(rootDir), slugHint: meta?.slug });
   o.at(meta?.created ?? NaN);
   const steps = db
@@ -1567,10 +1588,12 @@ function listAntigravity(home: string, opts: ListOptions): ChatEntry[] {
                 ?.step_payload,
             )
           : null;
-      const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
-      return { brief, cwd };
+      const meta = db && tables.has("trajectory_metadata_blob") ? agyMeta(db) : null;
+      // A workspace URL with no local path: skip the conversation.
+      if (meta !== null && meta.uri !== null && meta.cwd === null) return null;
+      return { brief, cwd: meta?.cwd ?? null };
     } catch {
-      // A schema this reader does not know, or a file URL it cannot map: skip the conversation.
+      // A schema this reader does not know: skip the conversation.
       return null;
     }
   };
diff --git a/DETAILS.md b/DETAILS.md
index c4eecf3e9..ad150c28c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>269 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>270 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 8006935e9..257a07c7a 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -390,6 +390,13 @@ export function runChats(rows) {
             out.push(r.session);
     return out;
 }
+/** The hosts the run's `session` rows name, in `PLATFORMS` order; `unknown` is left out. */
+export function runHosts(rows) {
+    const named = rows
+        .filter((r) => r.type === "session")
+        .map((r) => r.platform);
+    return PLATFORMS.filter((p) => named.includes(p));
+}
 /** The run's model calls of one chat's records: `[ms, context]` each, context = input + cache tokens. */
 function callsInRun(records, startMs, endMs) {
     const out = [];
@@ -459,25 +466,31 @@ function hostContextBlock(host, startMs, endMs, dir, chatId, wanted, log) {
  *
  * The block covers Claude Code and Antigravity only, because those are the hosts whose chats
  * it reads for context peaks.
+ *
+ * A host other than the closing chat's is opened only when `hosts` (the hosts the run's `session`
+ * rows name, `runHosts`) names it, or when `hosts` is absent or empty; so a Claude Code-only run
+ * opens no Antigravity conversation database.
  */
-export function agentContextBlock(startMs, endMs, src, chats = [], log) {
+export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts = []) {
     const wanted = new Set(chats);
+    const named = (host) => hosts.length === 0 || hosts.includes(host);
     const block = (host, chatId) => hostContextBlock(host, startMs, endMs, host === "claude-code" ? src.claudeDir : src.appDataDir, chatId, wanted, log);
     if (src.sessionId !== undefined && src.sessionId !== "") {
         if (!SESSION_ID.test(src.sessionId))
             return undefined;
         return (block("claude-code", src.sessionId) ??
-            (wanted.size > 0 ? block("antigravity", null) : undefined));
+            (wanted.size > 0 && named("antigravity") ? block("antigravity", null) : undefined));
     }
     if (src.conversationId !== undefined && src.conversationId !== "") {
         if (!SESSION_ID.test(src.conversationId))
             return undefined;
         return (block("antigravity", src.conversationId) ??
-            (wanted.size > 0 ? block("claude-code", null) : undefined));
+            (wanted.size > 0 && named("claude-code") ? block("claude-code", null) : undefined));
     }
     if (wanted.size === 0)
         return undefined;
-    return block("claude-code", null) ?? block("antigravity", null);
+    return ((named("claude-code") ? block("claude-code", null) : undefined) ??
+        (named("antigravity") ? block("antigravity", null) : undefined));
 }
 /** Whether a model call's time falls inside the run. */
 const inRun = (r, startMs, endMs) => r.time !== null && r.time >= startMs && r.time <= endMs;
@@ -537,6 +550,8 @@ function agentCallsInRun(records, startMs, endMs) {
 }
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
+ * - Only the hosts the run's `session` rows or the closing chat name are listed, or every host
+ *   when they name none, so no other host's chat store is opened or copied.
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
  *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
  *   its repo, made inside the run (`matched`).
@@ -557,6 +572,20 @@ export function modelsBlock(o) {
         ? { platform: o.chat.platform, id: o.chat.id }
         : undefined;
     const matchable = o.repo !== undefined && o.repo !== "" && typeof o.issue === "number";
+    const named = [
+        ...o.rows
+            .filter((r) => r.type === "session")
+            .map((r) => ({ host: str(r.platform), session: str(r.session) })),
+        ...(o.chat === undefined
+            ? []
+            : [
+                {
+                    host: o.chat.platform,
+                    session: chatId === undefined ? null : chatFingerprint(chatId.platform, chatId.id),
+                },
+            ]),
+    ];
+    const namedHosts = PLATFORMS.filter((p) => named.some((n) => n.host === p));
     const entries = [];
     if (sessions.length > 0 || chatId !== undefined || matchable) {
         const run = {
@@ -566,7 +595,8 @@ export function modelsBlock(o) {
             ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
         };
         // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
-        for (const platform of PLATFORMS) {
+        // Only the hosts the run names are opened; every host only when the run names none.
+        for (const platform of namedHosts.length > 0 ? namedHosts : PLATFORMS) {
             try {
                 entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
             }
@@ -622,19 +652,6 @@ export function modelsBlock(o) {
             });
         }
     }
-    const named = [
-        ...o.rows
-            .filter((r) => r.type === "session")
-            .map((r) => ({ host: str(r.platform), session: str(r.session) })),
-        ...(o.chat === undefined
-            ? []
-            : [
-                {
-                    host: o.chat.platform,
-                    session: chatId === undefined ? null : chatFingerprint(chatId.platform, chatId.id),
-                },
-            ]),
-    ];
     for (const { host, session } of named) {
         if (host === null || host === "unknown")
             continue;
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index d00616ad2..8990dfefd 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -37,7 +37,7 @@ import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAncho
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
 import { issueIdOf, readIssueTracker } from "./fids.js";
-import { agentContextBlock, antigravityTranscripts, buildBlock, chatFingerprint, ciList, claudeTranscripts, hostChat, modelsBlock, planBlock, planFiles, runChats, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
+import { agentContextBlock, antigravityTranscripts, buildBlock, chatFingerprint, ciList, claudeTranscripts, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
@@ -1266,7 +1266,7 @@ export function closeWorkflow(cwd, o, log) {
         : agentContextBlock(startKnown, endMs, {
             ...claudeTranscripts(process.env),
             ...antigravityTranscripts(process.env),
-        }, runChats(runRowsOf), log);
+        }, runChats(runRowsOf), log, runHosts(runRowsOf));
     const issue = issueIdOf(o.fid, "github");
     const models = startKnown === undefined
         ? undefined
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index d350052b5..79b94d416 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -264,10 +264,17 @@ const pbTime = (buf, p) => {
     const s = pbNum(buf, `${p}.1`);
     return s === null ? NaN : s * 1000 + Math.floor((pbNum(buf, `${p}.2`) ?? 0) / 1e6);
 };
+/** The path of a workspace URI; null for a `file:` URL `fileURLToPath` rejects. Never throws. */
 const fileOf = (uri) => {
-    if (uri === null)
+    if (uri === null || !uri.startsWith("file:"))
+        return uri;
+    try {
+        return fileURLToPath(uri);
+    }
+    catch {
+        // A host other than localhost, or an encoded `/`: no local path.
         return null;
-    return uri.startsWith("file:") ? fileURLToPath(uri) : uri;
+    }
 };
 // Workflow starts ---------------------------------------------------------------------------------
 /** A workflow's name after `bkit-`; `bkit-build-plan-tasks` (an agent) is not one. */
@@ -1206,9 +1213,23 @@ function agyTranscriptRecords(rootDir, id) {
     });
     return o.records;
 }
+/** The conversation's metadata row. Throws on a `trajectory_metadata_blob` schema it does not know. */
 function agyMeta(db) {
     const b = bytesOf(db.prepare("select data from trajectory_metadata_blob limit 1").get()?.data);
-    return b && { cwd: fileOf(pbStr(b, "1.1")), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
+    if (!b)
+        return null;
+    const uri = pbStr(b, "1.1");
+    return { uri, cwd: fileOf(uri), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
+}
+/** `agyMeta`, with a schema it does not know read as no metadata. */
+function agyMetaOrNull(db) {
+    try {
+        return agyMeta(db);
+    }
+    catch {
+        // The model calls stay readable without the workspace, slug and start time.
+        return null;
+    }
 }
 function agyRecords(file, rootDir, id, agent) {
     const db = file ? openDbSync(file) : null;
@@ -1217,7 +1238,7 @@ function agyRecords(file, rootDir, id, agent) {
         return agyTranscriptRecords(rootDir, id);
     }
     const o = new Out();
-    const meta = tables.has("trajectory_metadata_blob") ? agyMeta(db) : null;
+    const meta = tables.has("trajectory_metadata_blob") ? agyMetaOrNull(db) : null;
     o.meta({ cwd: meta?.cwd, entrypoint: path.basename(rootDir), slugHint: meta?.slug });
     o.at(meta?.created ?? NaN);
     const steps = db
@@ -1338,11 +1359,14 @@ function listAntigravity(home, opts) {
                 ? bytesOf(db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
                     ?.step_payload)
                 : null;
-            const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
-            return { brief, cwd };
+            const meta = db && tables.has("trajectory_metadata_blob") ? agyMeta(db) : null;
+            // A workspace URL with no local path: skip the conversation.
+            if (meta !== null && meta.uri !== null && meta.cwd === null)
+                return null;
+            return { brief, cwd: meta?.cwd ?? null };
         }
         catch {
-            // A schema this reader does not know, or a file URL it cannot map: skip the conversation.
+            // A schema this reader does not know: skip the conversation.
             return null;
         }
     };
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0bf4e97dc..50cae8071 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -130,7 +130,7 @@ flowchart LR
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>269 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>270 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
@@ -340,7 +340,7 @@ flowchart LR
     end
     subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
       n_bkit_core_engine_shared_branches["branches<br/>4 symbols · 1 files"]
-      n_bkit_core_engine_shared_chats["chats<br/>108 symbols · 1 files"]
+      n_bkit_core_engine_shared_chats["chats<br/>109 symbols · 1 files"]
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
