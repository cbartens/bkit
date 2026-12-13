diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 2410a9fda..9b8b05ff8 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1288,6 +1288,39 @@ describe("agentContextBlock", () => {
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
 });
 
 describe("claudeTranscripts", () => {
@@ -2093,4 +2126,41 @@ describe("modelsBlock", TIMEOUT, () => {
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
index 5bd22f1a3..d5ad73664 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -688,6 +688,8 @@ function agentCallsInRun(records: readonly ChatRecord[], startMs: number, endMs:
 
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
+ * - Only the hosts the run's `session` rows or the closing chat name are listed, or every host
+ *   when they name none, so no other host's chat store is opened or copied.
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
  *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
  *   its repo, made inside the run (`matched`).
@@ -709,6 +711,20 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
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
@@ -718,7 +734,8 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
       ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
     };
     // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
-    for (const platform of PLATFORMS) {
+    // Only the hosts the run names are opened; every host only when the run names none.
+    for (const platform of namedHosts.length > 0 ? namedHosts : PLATFORMS) {
       try {
         entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
       } catch (err) {
@@ -770,19 +787,6 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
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
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 8006935e9..321474f06 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -537,6 +537,8 @@ function agentCallsInRun(records, startMs, endMs) {
 }
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
+ * - Only the hosts the run's `session` rows or the closing chat name are listed, or every host
+ *   when they name none, so no other host's chat store is opened or copied.
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
  *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
  *   its repo, made inside the run (`matched`).
@@ -557,6 +559,20 @@ export function modelsBlock(o) {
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
@@ -566,7 +582,8 @@ export function modelsBlock(o) {
             ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
         };
         // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
-        for (const platform of PLATFORMS) {
+        // Only the hosts the run names are opened; every host only when the run names none.
+        for (const platform of namedHosts.length > 0 ? namedHosts : PLATFORMS) {
             try {
                 entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
             }
@@ -622,19 +639,6 @@ export function modelsBlock(o) {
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
