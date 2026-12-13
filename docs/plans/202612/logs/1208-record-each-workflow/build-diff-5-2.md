diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 1dddab9e9..2410a9fda 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1275,6 +1275,19 @@ describe("agentContextBlock", () => {
       ),
     ).toBeUndefined();
   });
+
+  it("agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type", () => {
+    // An older or newer Antigravity build: a `steps` table without the columns the reader selects.
+    const appDataDir = tmp();
+    const file = path.join(appDataDir, "conversations", `${SID}.db`);
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const db = new DatabaseSync(file);
+    db.exec("create table steps(idx integer, data blob)");
+    db.prepare("insert into steps values (1, x'00')").run();
+    db.close();
+    // A throw here is the defect: the close appends `workflow-done` before it reads context.
+    expect(agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir })).toBeUndefined();
+  });
 });
 
 describe("claudeTranscripts", () => {
@@ -1526,6 +1539,31 @@ describe("hostChat — host detection", () => {
     ).toEqual({ platform: "codex", id: CX });
   });
 
+  it("a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record", () => {
+    // The outer Claude Code chat's hook record always exists; the inner Codex wrote none.
+    expect(
+      hostChat(
+        { CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX },
+        {
+          ancestry: ["/bin/zsh", "/opt/homebrew/bin/codex", "/bin/zsh", CLAUDE_APP],
+          hooks: [{ host: "claude-code", session: CL }],
+        },
+      ),
+    ).toEqual({ platform: "codex", id: CX });
+  });
+
+  it("a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists", () => {
+    expect(
+      hostChat(
+        { CLAUDE_CODE_SESSION_ID: CL, CURSOR_CONVERSATION_ID: CU },
+        {
+          ancestry: ["/bin/zsh", "/usr/local/bin/cursor-agent", "node", "/bin/zsh", CLAUDE_APP],
+          hooks: [{ host: "claude-code", session: CL }],
+        },
+      ),
+    ).toEqual({ platform: "cursor", id: CU });
+  });
+
   it("no hook record, no host program and no variable gives platform unknown", () => {
     const none = hostChat({}, { ancestry: ["/bin/sh", "/bin/zsh", "/sbin/launchd"], hooks: [] });
     expect(none).toEqual({ platform: "unknown" });
@@ -1786,6 +1824,36 @@ describe("modelsBlock", TIMEOUT, () => {
     expect(named).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
   });
 
+  it("a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build", () => {
+    const home = tmp();
+    const repoDir = tmp();
+    git(repoDir, "init", "-q");
+    git(repoDir, "remote", "add", "origin", "git@github.com:acme/widget.git");
+    const OTHER = "7a7a7a7a-1111-2222-3333-444455556666";
+    claudeChat(
+      home,
+      SID,
+      user(0.5, "hello", repoDir) + assistant(1, "m1", "claude-opus-5-5", "high"),
+    );
+    // Ran /bkit-plan 12 two hours before the build, then got one more reply during it.
+    claudeChat(
+      home,
+      OTHER,
+      user(-120, "/bkit-plan 12", repoDir) + assistant(5, "o1", "claude-sonnet-5-5", "medium"),
+    );
+    const models = modelsBlock({
+      rows: runRows(["claude-code", SID]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+      repo: "acme/widget",
+      issue: 12,
+    });
+    expect(models.filter((m) => m.source === "matched")).toEqual([]);
+    expect(models).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
+  });
+
   it("a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not", () => {
     const home = tmp();
     const root = tmp();
@@ -1967,4 +2035,62 @@ describe("modelsBlock", TIMEOUT, () => {
     });
     expect(unread).toEqual([entry("main", "antigravity", null, null, null, "read")]);
   });
+
+  it("an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort", () => {
+    const home = tmp();
+    claudeChat(
+      home,
+      SID,
+      user(0.5, "/bkit-build 12", "/repo") + assistant(1, "m1", "claude-opus-5-5", "high"),
+    );
+    // The Cursor CLI creates the file before its tables: zero bytes, no `meta`, no `blobs`.
+    write(home, ".cursor/chats/h1/c1/store.db", "");
+    const models = modelsBlock({
+      rows: runRows(["claude-code", SID]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+    });
+    expect(models).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
+  });
+
+  it("a Cursor subagent transcript last written before the run gets no subagent entry", () => {
+    const home = tmp();
+    const P = "c0c0c0c0-1111-2222-3333-444455556666";
+    const STALE = "c1c1c1c1-1111-2222-3333-444455556666";
+    const LIVE = "c2c2c2c2-1111-2222-3333-444455556666";
+    const dir = path.join(home, ".cursor", "projects", "Users-me-repo", "agent-transcripts", P);
+    const transcript = (rel: string, ms: number) => {
+      const file = path.join(dir, rel);
+      fs.mkdirSync(path.dirname(file), { recursive: true });
+      fs.writeFileSync(
+        file,
+        line({ role: "user", message: { content: [{ type: "text", text: "go" }] } }) +
+          line({ role: "assistant", message: { content: [{ type: "text", text: "ok" }] } }),
+      );
+      // A Cursor transcript holds no times: its mtime is its chat's only time.
+      fs.utimesSync(file, ms / 1000, ms / 1000);
+    };
+    transcript(`${P}.jsonl`, mMs(10));
+    // A subagent from an earlier run in the same composer: 30 minutes before this run.
+    transcript(`subagents/${STALE}.jsonl`, mMs(-30));
+    // A subagent this run spawned.
+    transcript(`subagents/${LIVE}.jsonl`, mMs(5));
+    const models = modelsBlock({
+      rows: runRows(["cursor", P]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+    });
+    expect(models).toEqual(
+      expect.arrayContaining([
+        entry("main", "cursor", null, null, null, "read"),
+        entry("subagent", "cursor", null, null, null, "read"),
+      ]),
+    );
+    expect(models.filter((m) => m.role === "subagent")).toHaveLength(1);
+    expect(models).toHaveLength(2);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index e4aea1c85..5bd22f1a3 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -413,7 +413,9 @@ function ownChatId(env: NodeJS.ProcessEnv, platform: Platform): string | undefin
 
 /**
  * The host this command runs in, and its chat when the host names one:
- * 1. One chat-id variable a session-start hook record confirms (same host, same id).
+ * 1. One chat-id variable a session-start hook record confirms (same host, same id), unless
+ *    another host's program sits nearer among the parent processes than the confirmed host's
+ *    own program: the confirmed variable is then inherited from the outer host.
  * 2. Else the nearest host program among the parent processes, with only that host's own
  *    variable read: a host started from another host's shell inherits the other's variable.
  * 3. Else, with no host program found, the one host whose variable is set.
@@ -434,7 +436,13 @@ export function hostChat(
       ? [{ platform, id }]
       : [];
   });
-  if (confirmed.length === 1) return confirmed[0]!;
+  if (confirmed.length === 1) {
+    const own = confirmed[0]!;
+    const hosts = ancestry.map(platformOfProcess);
+    const at = hosts.indexOf(own.platform);
+    const inherited = at > 0 && hosts.slice(0, at).some((p) => p !== undefined);
+    if (!inherited) return own;
+  }
   for (const name of ancestry) {
     const platform = platformOfProcess(name);
     if (platform === undefined) continue;
@@ -505,22 +513,34 @@ function hostContextBlock(
   dir: string | undefined,
   chatId: string | null,
   wanted: ReadonlySet<string>,
+  log: ((m: string) => void) | undefined,
 ): ContextBlock | undefined {
-  const entries = listChatsSync(os.homedir(), {
-    platforms: [host],
-    ...(dir === undefined
-      ? {}
-      : host === "claude-code"
-        ? { claudeDir: dir }
-        : { antigravityDir: dir }),
-    run: {
-      sessions: [...wanted],
-      ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
-    },
-  });
+  let entries: ChatEntry[] = [];
+  try {
+    entries = listChatsSync(os.homedir(), {
+      platforms: [host],
+      ...(dir === undefined
+        ? {}
+        : host === "claude-code"
+          ? { claudeDir: dir }
+          : { antigravityDir: dir }),
+      run: {
+        sessions: [...wanted],
+        ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
+      },
+    });
+  } catch (err) {
+    log?.(`[bkit-telemetry] ${host} chats not listed: ${(err as Error).message}`);
+  }
   const byAgent: ContextBlock["byAgent"] = {};
   for (const entry of entries) {
-    const chat = readChatSync(entry);
+    let chat: ChatContents;
+    try {
+      chat = readChatSync(entry);
+    } catch (err) {
+      log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+      continue;
+    }
     const parts =
       host === "claude-code"
         ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
@@ -545,7 +565,8 @@ function hostContextBlock(
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
  * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
- * folder or transcript that cannot be read counts as absent.
+ * folder or transcript that cannot be read counts as absent, and `log` reports a listing or
+ * reading error.
  *
  * The block covers Claude Code and Antigravity only, because those are the hosts whose chats
  * it reads for context peaks.
@@ -555,31 +576,35 @@ export function agentContextBlock(
   endMs: number,
   src: Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts>,
   chats: readonly string[] = [],
+  log?: (m: string) => void,
 ): ContextBlock | undefined {
   const wanted = new Set(chats);
+  const block = (host: ContextHost, chatId: string | null) =>
+    hostContextBlock(
+      host,
+      startMs,
+      endMs,
+      host === "claude-code" ? src.claudeDir : src.appDataDir,
+      chatId,
+      wanted,
+      log,
+    );
   if (src.sessionId !== undefined && src.sessionId !== "") {
     if (!SESSION_ID.test(src.sessionId)) return undefined;
     return (
-      hostContextBlock("claude-code", startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
-      (wanted.size > 0
-        ? hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted)
-        : undefined)
+      block("claude-code", src.sessionId) ??
+      (wanted.size > 0 ? block("antigravity", null) : undefined)
     );
   }
   if (src.conversationId !== undefined && src.conversationId !== "") {
     if (!SESSION_ID.test(src.conversationId)) return undefined;
     return (
-      hostContextBlock("antigravity", startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
-      (wanted.size > 0
-        ? hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted)
-        : undefined)
+      block("antigravity", src.conversationId) ??
+      (wanted.size > 0 ? block("claude-code", null) : undefined)
     );
   }
   if (wanted.size === 0) return undefined;
-  return (
-    hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted) ??
-    hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted)
-  );
+  return block("claude-code", null) ?? block("antigravity", null);
 }
 
 /** What `modelsBlock` reads the run's hosts, models and efforts from. */
@@ -597,6 +622,8 @@ export interface ModelsInput {
   /** What a chat must name to be linked by time (`matched`): the run's repo and issue. */
   repo?: string;
   issue?: number | null;
+  /** The run's workflow (`build`): a chat linked by time must start it inside the run. */
+  workflow?: string;
   /** Reports a chat that could not be read; the run's entries for it stay empty. */
   log?: (m: string) => void;
 }
@@ -607,11 +634,16 @@ const inRun = (r: ModelCall, startMs: number, endMs: number) =>
 
 /**
  * The model calls of one chat inside the run. A chat whose calls carry no time at all (the host
- * keeps none) counts every call.
+ * keeps none) counts every call when the span of its `time` records overlaps the run, and none
+ * when that span lies wholly before or after it; a chat with no `time` record counts every call.
  */
 function runCalls(records: readonly ChatRecord[], startMs: number, endMs: number): ModelCall[] {
   const calls = records.filter((r): r is ModelCall => r.kind === "model-call");
-  if (calls.every((c) => c.time === null)) return calls;
+  if (calls.every((c) => c.time === null)) {
+    const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
+    if (times.length === 0) return calls;
+    return Math.min(...times) <= endMs && Math.max(...times) >= startMs ? calls : [];
+  }
   return calls.filter((c) => inRun(c, startMs, endMs));
 }
 
@@ -657,7 +689,8 @@ function agentCallsInRun(records: readonly ChatRecord[], startMs: number, endMs:
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
- *   or the closing chat's id (`read`), else by repo, issue and time (`matched`).
+ *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
+ *   its repo, made inside the run (`matched`).
  * - Each linked chat gives one `main` entry, with the model and effort of most of its model
  *   calls inside the run, and one `subagent` entry per subagent chat with a model call inside the
  *   run, with that chat's model, effort and agent.
@@ -676,18 +709,21 @@ export function modelsBlock(o: ModelsInput): ModelEntry[] {
       ? { platform: o.chat.platform, id: o.chat.id }
       : undefined;
   const matchable = o.repo !== undefined && o.repo !== "" && typeof o.issue === "number";
-  let entries: ChatEntry[] = [];
+  const entries: ChatEntry[] = [];
   if (sessions.length > 0 || chatId !== undefined || matchable) {
-    try {
-      entries = listChatsSync(o.home, {
-        run: {
-          sessions,
-          ...(chatId === undefined ? {} : { chat: chatId }),
-          ...(matchable ? { repo: o.repo, issue: o.issue, start: startMs, end: endMs } : {}),
-        },
-      });
-    } catch (err) {
-      o.log?.(`[bkit-telemetry] chats not listed: ${(err as Error).message}`);
+    const run = {
+      sessions,
+      ...(chatId === undefined ? {} : { chat: chatId }),
+      ...(matchable ? { repo: o.repo, issue: o.issue, start: startMs, end: endMs } : {}),
+      ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
+    };
+    // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
+    for (const platform of PLATFORMS) {
+      try {
+        entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
+      } catch (err) {
+        o.log?.(`[bkit-telemetry] ${platform} chats not listed: ${(err as Error).message}`);
+      }
     }
   }
   const out: ModelEntry[] = [];
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3e9815706..10f47a0fe 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2183,6 +2183,34 @@ describe("bkit workflows close", () => {
         }),
       ]);
     });
+
+    it("close writes its outcome row when an Antigravity conversation database cannot be queried", async () => {
+      const appDataDir = fs.realpathSync(
+        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
+      );
+      dirs.push(appDataDir);
+      // An older or newer Antigravity build: a `steps` table without the columns the reader selects.
+      const dbFile = path.join(appDataDir, "conversations", `${SID}.db`);
+      fs.mkdirSync(path.dirname(dbFile), { recursive: true });
+      const db = new DatabaseSync(dbFile);
+      db.exec("create table steps(idx integer, data blob)");
+      db.exec("insert into steps values (1, x'00')");
+      db.close();
+      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
+      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
+      const cwd = closable();
+      const r = await run(cwd, wf("close", "build"));
+      expect(r.code, r.err).toBe(0);
+      const stats = statsOf(cwd);
+      expect(stats.filter((x) => x.kind === "counter")).toHaveLength(1);
+      const outcome = writtenOutcome(cwd);
+      expect(outcome).toBeDefined();
+      expect(validate(outcome)).toEqual({ ok: true });
+      expect(outcome).not.toHaveProperty("context");
+      // One close, one `workflow-done` row.
+      expect(rows(statusOf(cwd)).filter((x) => x.type === "workflow-done")).toHaveLength(1);
+    });
   });
 
   describe("outcome.models", () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 71881a80e..deb71f15d 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1611,6 +1611,7 @@ export function closeWorkflow(
             ...antigravityTranscripts(process.env),
           },
           runChats(runRowsOf),
+          log,
         );
   const issue = issueIdOf(o.fid, "github");
   const models =
@@ -1625,6 +1626,7 @@ export function closeWorkflow(
           home,
           repo: resolveRepoSlug(where.root),
           issue: issue === null ? null : Number(issue),
+          workflow,
           log,
         });
   const outcomeRow = {
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 098e66aea..431e5e62d 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -84,6 +84,8 @@ export type ChatLink = "read" | "matched";
 export interface RunQuery {
   repo?: string;
   issue?: number | null;
+  /** The run's workflow (`build`); a chat matched by time must start this workflow. */
+  workflow?: string;
   start?: number;
   end?: number;
   /** Chat fingerprints the run's `session` rows hold. */
@@ -460,23 +462,39 @@ export function promptStarts(s: string): Array<[string, string | undefined]> {
   return out;
 }
 
-/** The issues the chat's `/bkit-*` workflow starts name. */
-export function chatIssues(records: readonly ChatRecord[]): number[] {
-  const out: number[] = [];
+/** A `/bkit-*` workflow start in a chat: its workflow, the issue it names and when it was made. */
+export interface ChatStart {
+  workflow: string;
+  issue: number | null;
+  time: number | null;
+}
+
+/**
+ * The chat's `/bkit-*` workflow starts, typed or called as a skill, in record order. A start
+ * without its own time takes the time of the record before it.
+ */
+export function chatStarts(records: readonly ChatRecord[]): ChatStart[] {
+  const out: ChatStart[] = [];
+  let at: number | null = null;
   for (const r of records) {
-    if (r.kind === "user-text") {
-      for (const [, args] of promptStarts(r.text)) {
-        const n = issueRef(args);
-        if (n !== null) out.push(n);
-      }
-    } else if (r.kind === "skill-call" && SKILL_NAME.test(r.skill ?? "")) {
-      const n = issueRef(r.args);
-      if (n !== null) out.push(n);
+    if (r.kind === "time") at = r.time;
+    else if (r.kind === "user-text") {
+      for (const [workflow, args] of promptStarts(r.text))
+        out.push({ workflow, issue: issueRef(args), time: r.time ?? at });
+    } else if (r.kind === "skill-call") {
+      const workflow = r.skill?.match(SKILL_NAME)?.[1];
+      if (workflow !== undefined)
+        out.push({ workflow, issue: issueRef(r.args), time: r.time ?? at });
     }
   }
   return out;
 }
 
+/** The issues the chat's `/bkit-*` workflow starts name. */
+export function chatIssues(records: readonly ChatRecord[]): number[] {
+  return chatStarts(records).flatMap((s) => (s.issue === null ? [] : [s.issue]));
+}
+
 /**
  * The runs a chat worked on: one whose `session` rows name the chat, or one of the chat's repo
  * whose issue the chat ran and whose window overlaps the chat.
@@ -1285,7 +1303,10 @@ function listCursor(home: string): ChatEntry[] {
     const id = path.basename(path.dirname(file));
     if (entries.has(id)) continue;
     const store = openDbSync(file);
+    // A store the Cursor CLI is still creating has no `meta` or `blobs` table yet.
     if (!store) continue;
+    const storeTables = tableNames(store);
+    if (!storeTables.has("meta") || !storeTables.has("blobs")) continue;
     const metaHex = store.prepare("select value from meta where key = '0'").get()?.value;
     const meta = metaHex ? jsonOr(Buffer.from(String(metaHex), "hex").toString()) : {};
     const blob = store.prepare("select data from blobs where id = ?");
@@ -1535,29 +1556,41 @@ function listAntigravity(home: string, opts: ListOptions): ChatEntry[] {
       }
     }
   }
-  const raws: Raw[] = [...found.values()].map((e) => {
-    const db = e.file ? openDbSync(e.file) : null;
+  /** A child's step 1 (type 101) names the chat that spawned it and carries its brief. */
+  const headOf = (db: DatabaseSync | null) => {
     const tables = db ? tableNames(db) : new Set<string>();
-    // A child's step 1 (type 101) names the chat that spawned it and carries its brief.
-    const brief =
-      db && tables.has("steps")
-        ? bytesOf(
-            db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
-              ?.step_payload,
-          )
-        : null;
-    const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
+    try {
+      const brief =
+        db && tables.has("steps")
+          ? bytesOf(
+              db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
+                ?.step_payload,
+            )
+          : null;
+      const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
+      return { brief, cwd };
+    } catch {
+      // A schema this reader does not know, or a file URL it cannot map: skip the conversation.
+      return null;
+    }
+  };
+  const raws: Raw[] = [...found.values()].flatMap((e): Raw[] => {
+    const head = headOf(e.file ? openDbSync(e.file) : null);
+    if (head === null) return [];
+    const { brief, cwd } = head;
     const spawner = pbStr(brief, "114.4.3");
     const agent = briefAgent(pbStr(brief, "114.4.4"));
-    return {
-      id: e.id,
-      parent: spawner !== e.id ? spawner : null,
-      agent,
-      size: e.size,
-      mtime: e.mtime,
-      cwd: () => cwd,
-      read: () => agyRecords(e.file, e.rootDir, e.id, agent),
-    };
+    return [
+      {
+        id: e.id,
+        parent: spawner !== e.id ? spawner : null,
+        agent,
+        size: e.size,
+        mtime: e.mtime,
+        cwd: () => cwd,
+        read: () => agyRecords(e.file, e.rootDir, e.id, agent),
+      },
+    ];
   });
   return groupByRoot("antigravity", raws);
 }
@@ -1596,33 +1629,34 @@ function repoSlug(cwd: string | null): string {
   return slug;
 }
 
+/**
+ * How a chat links to the run: `read` when the run's `session` rows or the closing chat name it;
+ * `matched` when it is in the run's repo and starts the run's workflow (when given) for the run's
+ * issue at a time inside the run; else null.
+ */
 function linkOf(e: ChatEntry, run: RunQuery): ChatLink | null {
   if (run.sessions.includes(chatFingerprint(e.platform, e.id))) return "read";
   if (run.chat && run.chat.platform === e.platform && e.ids.includes(run.chat.id)) return "read";
+  const { repo, issue, start, end, workflow } = run;
   if (
-    run.repo === undefined ||
-    run.issue === undefined ||
-    run.issue === null ||
-    run.start === undefined ||
-    run.end === undefined
+    repo === undefined ||
+    issue === undefined ||
+    issue === null ||
+    start === undefined ||
+    end === undefined
   )
     return null;
-  // A chat last written before the run started cannot overlap it: skip reading it.
-  if (e.mtime < run.start) return null;
-  const records = e.members[0].read();
-  const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
-  if (times.length === 0) return null;
-  const hit = chatRuns(
-    {
-      key: `${e.platform}:${e.id}`,
-      repo: repoSlug(e.cwd()),
-      issues: chatIssues(records),
-      start: Math.min(...times),
-      end: Math.max(...times),
-    },
-    [{ sessions: run.sessions, issue: run.issue, repo: run.repo, start: run.start, end: run.end }],
+  // A chat last written before the run started cannot have started it: skip reading it.
+  if (e.mtime < start) return null;
+  const starts = chatStarts(e.members[0].read()).filter(
+    (s) =>
+      s.issue === issue &&
+      (workflow === undefined || s.workflow === workflow) &&
+      s.time !== null &&
+      s.time >= start &&
+      s.time <= end,
   );
-  return hit.length > 0 ? "matched" : null;
+  return starts.length > 0 && repoSlug(e.cwd()) === repo ? "matched" : null;
 }
 
 /** Every chat on the machine, or the chats of one run (each with how it was linked). */
diff --git a/DETAILS.md b/DETAILS.md
index ede032aa1..c4eecf3e9 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,16 +347,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2221 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2220 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>269 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
   n_bkit_core_engine_commands -->|542| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|463| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|467| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 64bd8fff0..8006935e9 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -320,7 +320,9 @@ function ownChatId(env, platform) {
 }
 /**
  * The host this command runs in, and its chat when the host names one:
- * 1. One chat-id variable a session-start hook record confirms (same host, same id).
+ * 1. One chat-id variable a session-start hook record confirms (same host, same id), unless
+ *    another host's program sits nearer among the parent processes than the confirmed host's
+ *    own program: the confirmed variable is then inherited from the outer host.
  * 2. Else the nearest host program among the parent processes, with only that host's own
  *    variable read: a host started from another host's shell inherits the other's variable.
  * 3. Else, with no host program found, the one host whose variable is set.
@@ -338,8 +340,14 @@ export function hostChat(env, evidence) {
             ? [{ platform, id }]
             : [];
     });
-    if (confirmed.length === 1)
-        return confirmed[0];
+    if (confirmed.length === 1) {
+        const own = confirmed[0];
+        const hosts = ancestry.map(platformOfProcess);
+        const at = hosts.indexOf(own.platform);
+        const inherited = at > 0 && hosts.slice(0, at).some((p) => p !== undefined);
+        if (!inherited)
+            return own;
+    }
     for (const name of ancestry) {
         const platform = platformOfProcess(name);
         if (platform === undefined)
@@ -394,22 +402,35 @@ function callsInRun(records, startMs, endMs) {
     return out;
 }
 /** The context block of one host's chats linked to the run, from `listChatsSync` and `readChatSync`. */
-function hostContextBlock(host, startMs, endMs, dir, chatId, wanted) {
-    const entries = listChatsSync(os.homedir(), {
-        platforms: [host],
-        ...(dir === undefined
-            ? {}
-            : host === "claude-code"
-                ? { claudeDir: dir }
-                : { antigravityDir: dir }),
-        run: {
-            sessions: [...wanted],
-            ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
-        },
-    });
+function hostContextBlock(host, startMs, endMs, dir, chatId, wanted, log) {
+    let entries = [];
+    try {
+        entries = listChatsSync(os.homedir(), {
+            platforms: [host],
+            ...(dir === undefined
+                ? {}
+                : host === "claude-code"
+                    ? { claudeDir: dir }
+                    : { antigravityDir: dir }),
+            run: {
+                sessions: [...wanted],
+                ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
+            },
+        });
+    }
+    catch (err) {
+        log?.(`[bkit-telemetry] ${host} chats not listed: ${err.message}`);
+    }
     const byAgent = {};
     for (const entry of entries) {
-        const chat = readChatSync(entry);
+        let chat;
+        try {
+            chat = readChatSync(entry);
+        }
+        catch (err) {
+            log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+            continue;
+        }
         const parts = host === "claude-code"
             ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
             : [{ agent: "orchestrator", records: chat.main }];
@@ -433,44 +454,46 @@ function hostContextBlock(host, startMs, endMs, dir, chatId, wanted) {
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
  * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
- * folder or transcript that cannot be read counts as absent.
+ * folder or transcript that cannot be read counts as absent, and `log` reports a listing or
+ * reading error.
  *
  * The block covers Claude Code and Antigravity only, because those are the hosts whose chats
  * it reads for context peaks.
  */
-export function agentContextBlock(startMs, endMs, src, chats = []) {
+export function agentContextBlock(startMs, endMs, src, chats = [], log) {
     const wanted = new Set(chats);
+    const block = (host, chatId) => hostContextBlock(host, startMs, endMs, host === "claude-code" ? src.claudeDir : src.appDataDir, chatId, wanted, log);
     if (src.sessionId !== undefined && src.sessionId !== "") {
         if (!SESSION_ID.test(src.sessionId))
             return undefined;
-        return (hostContextBlock("claude-code", startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
-            (wanted.size > 0
-                ? hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted)
-                : undefined));
+        return (block("claude-code", src.sessionId) ??
+            (wanted.size > 0 ? block("antigravity", null) : undefined));
     }
     if (src.conversationId !== undefined && src.conversationId !== "") {
         if (!SESSION_ID.test(src.conversationId))
             return undefined;
-        return (hostContextBlock("antigravity", startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
-            (wanted.size > 0
-                ? hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted)
-                : undefined));
+        return (block("antigravity", src.conversationId) ??
+            (wanted.size > 0 ? block("claude-code", null) : undefined));
     }
     if (wanted.size === 0)
         return undefined;
-    return (hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted) ??
-        hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted));
+    return block("claude-code", null) ?? block("antigravity", null);
 }
 /** Whether a model call's time falls inside the run. */
 const inRun = (r, startMs, endMs) => r.time !== null && r.time >= startMs && r.time <= endMs;
 /**
  * The model calls of one chat inside the run. A chat whose calls carry no time at all (the host
- * keeps none) counts every call.
+ * keeps none) counts every call when the span of its `time` records overlaps the run, and none
+ * when that span lies wholly before or after it; a chat with no `time` record counts every call.
  */
 function runCalls(records, startMs, endMs) {
     const calls = records.filter((r) => r.kind === "model-call");
-    if (calls.every((c) => c.time === null))
-        return calls;
+    if (calls.every((c) => c.time === null)) {
+        const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
+        if (times.length === 0)
+            return calls;
+        return Math.min(...times) <= endMs && Math.max(...times) >= startMs ? calls : [];
+    }
     return calls.filter((c) => inRun(c, startMs, endMs));
 }
 /** The model and effort of most calls; a tie goes to the pair called later. */
@@ -515,7 +538,8 @@ function agentCallsInRun(records, startMs, endMs) {
 /**
  * The run's host, model and effort, for the main chat and each subagent prompt:
  * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
- *   or the closing chat's id (`read`), else by repo, issue and time (`matched`).
+ *   or the closing chat's id (`read`), else by a start of the run's workflow for its issue, in
+ *   its repo, made inside the run (`matched`).
  * - Each linked chat gives one `main` entry, with the model and effort of most of its model
  *   calls inside the run, and one `subagent` entry per subagent chat with a model call inside the
  *   run, with that chat's model, effort and agent.
@@ -533,19 +557,22 @@ export function modelsBlock(o) {
         ? { platform: o.chat.platform, id: o.chat.id }
         : undefined;
     const matchable = o.repo !== undefined && o.repo !== "" && typeof o.issue === "number";
-    let entries = [];
+    const entries = [];
     if (sessions.length > 0 || chatId !== undefined || matchable) {
-        try {
-            entries = listChatsSync(o.home, {
-                run: {
-                    sessions,
-                    ...(chatId === undefined ? {} : { chat: chatId }),
-                    ...(matchable ? { repo: o.repo, issue: o.issue, start: startMs, end: endMs } : {}),
-                },
-            });
-        }
-        catch (err) {
-            o.log?.(`[bkit-telemetry] chats not listed: ${err.message}`);
+        const run = {
+            sessions,
+            ...(chatId === undefined ? {} : { chat: chatId }),
+            ...(matchable ? { repo: o.repo, issue: o.issue, start: startMs, end: endMs } : {}),
+            ...(o.workflow === undefined ? {} : { workflow: o.workflow }),
+        };
+        // Each host is listed on its own, so one host's unreadable files leave only its entries empty.
+        for (const platform of PLATFORMS) {
+            try {
+                entries.push(...listChatsSync(o.home, { platforms: [platform], run }));
+            }
+            catch (err) {
+                o.log?.(`[bkit-telemetry] ${platform} chats not listed: ${err.message}`);
+            }
         }
     }
     const out = [];
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index d03968c00..d00616ad2 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1266,7 +1266,7 @@ export function closeWorkflow(cwd, o, log) {
         : agentContextBlock(startKnown, endMs, {
             ...claudeTranscripts(process.env),
             ...antigravityTranscripts(process.env),
-        }, runChats(runRowsOf));
+        }, runChats(runRowsOf), log);
     const issue = issueIdOf(o.fid, "github");
     const models = startKnown === undefined
         ? undefined
@@ -1279,6 +1279,7 @@ export function closeWorkflow(cwd, o, log) {
             home,
             repo: resolveRepoSlug(where.root),
             issue: issue === null ? null : Number(issue),
+            workflow,
             log,
         });
     const outcomeRow = {
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index 38369e851..d350052b5 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -338,25 +338,32 @@ export function promptStarts(s) {
             out.push([m[1], m[2]]);
     return out;
 }
-/** The issues the chat's `/bkit-*` workflow starts name. */
-export function chatIssues(records) {
+/**
+ * The chat's `/bkit-*` workflow starts, typed or called as a skill, in record order. A start
+ * without its own time takes the time of the record before it.
+ */
+export function chatStarts(records) {
     const out = [];
+    let at = null;
     for (const r of records) {
-        if (r.kind === "user-text") {
-            for (const [, args] of promptStarts(r.text)) {
-                const n = issueRef(args);
-                if (n !== null)
-                    out.push(n);
-            }
+        if (r.kind === "time")
+            at = r.time;
+        else if (r.kind === "user-text") {
+            for (const [workflow, args] of promptStarts(r.text))
+                out.push({ workflow, issue: issueRef(args), time: r.time ?? at });
         }
-        else if (r.kind === "skill-call" && SKILL_NAME.test(r.skill ?? "")) {
-            const n = issueRef(r.args);
-            if (n !== null)
-                out.push(n);
+        else if (r.kind === "skill-call") {
+            const workflow = r.skill?.match(SKILL_NAME)?.[1];
+            if (workflow !== undefined)
+                out.push({ workflow, issue: issueRef(r.args), time: r.time ?? at });
         }
     }
     return out;
 }
+/** The issues the chat's `/bkit-*` workflow starts name. */
+export function chatIssues(records) {
+    return chatStarts(records).flatMap((s) => (s.issue === null ? [] : [s.issue]));
+}
 /**
  * The runs a chat worked on: one whose `session` rows name the chat, or one of the chat's repo
  * whose issue the chat ran and whose window overlaps the chat.
@@ -1091,8 +1098,12 @@ function listCursor(home) {
         if (entries.has(id))
             continue;
         const store = openDbSync(file);
+        // A store the Cursor CLI is still creating has no `meta` or `blobs` table yet.
         if (!store)
             continue;
+        const storeTables = tableNames(store);
+        if (!storeTables.has("meta") || !storeTables.has("blobs"))
+            continue;
         const metaHex = store.prepare("select value from meta where key = '0'").get()?.value;
         const meta = metaHex ? jsonOr(Buffer.from(String(metaHex), "hex").toString()) : {};
         const blob = store.prepare("select data from blobs where id = ?");
@@ -1319,26 +1330,40 @@ function listAntigravity(home, opts) {
             }
         }
     }
-    const raws = [...found.values()].map((e) => {
-        const db = e.file ? openDbSync(e.file) : null;
+    /** A child's step 1 (type 101) names the chat that spawned it and carries its brief. */
+    const headOf = (db) => {
         const tables = db ? tableNames(db) : new Set();
-        // A child's step 1 (type 101) names the chat that spawned it and carries its brief.
-        const brief = db && tables.has("steps")
-            ? bytesOf(db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
-                ?.step_payload)
-            : null;
-        const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
+        try {
+            const brief = db && tables.has("steps")
+                ? bytesOf(db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
+                    ?.step_payload)
+                : null;
+            const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
+            return { brief, cwd };
+        }
+        catch {
+            // A schema this reader does not know, or a file URL it cannot map: skip the conversation.
+            return null;
+        }
+    };
+    const raws = [...found.values()].flatMap((e) => {
+        const head = headOf(e.file ? openDbSync(e.file) : null);
+        if (head === null)
+            return [];
+        const { brief, cwd } = head;
         const spawner = pbStr(brief, "114.4.3");
         const agent = briefAgent(pbStr(brief, "114.4.4"));
-        return {
-            id: e.id,
-            parent: spawner !== e.id ? spawner : null,
-            agent,
-            size: e.size,
-            mtime: e.mtime,
-            cwd: () => cwd,
-            read: () => agyRecords(e.file, e.rootDir, e.id, agent),
-        };
+        return [
+            {
+                id: e.id,
+                parent: spawner !== e.id ? spawner : null,
+                agent,
+                size: e.size,
+                mtime: e.mtime,
+                cwd: () => cwd,
+                read: () => agyRecords(e.file, e.rootDir, e.id, agent),
+            },
+        ];
     });
     return groupByRoot("antigravity", raws);
 }
@@ -1374,32 +1399,32 @@ function repoSlug(cwd) {
     slugCache.set(cwd, slug);
     return slug;
 }
+/**
+ * How a chat links to the run: `read` when the run's `session` rows or the closing chat name it;
+ * `matched` when it is in the run's repo and starts the run's workflow (when given) for the run's
+ * issue at a time inside the run; else null.
+ */
 function linkOf(e, run) {
     if (run.sessions.includes(chatFingerprint(e.platform, e.id)))
         return "read";
     if (run.chat && run.chat.platform === e.platform && e.ids.includes(run.chat.id))
         return "read";
-    if (run.repo === undefined ||
-        run.issue === undefined ||
-        run.issue === null ||
-        run.start === undefined ||
-        run.end === undefined)
-        return null;
-    // A chat last written before the run started cannot overlap it: skip reading it.
-    if (e.mtime < run.start)
+    const { repo, issue, start, end, workflow } = run;
+    if (repo === undefined ||
+        issue === undefined ||
+        issue === null ||
+        start === undefined ||
+        end === undefined)
         return null;
-    const records = e.members[0].read();
-    const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
-    if (times.length === 0)
+    // A chat last written before the run started cannot have started it: skip reading it.
+    if (e.mtime < start)
         return null;
-    const hit = chatRuns({
-        key: `${e.platform}:${e.id}`,
-        repo: repoSlug(e.cwd()),
-        issues: chatIssues(records),
-        start: Math.min(...times),
-        end: Math.max(...times),
-    }, [{ sessions: run.sessions, issue: run.issue, repo: run.repo, start: run.start, end: run.end }]);
-    return hit.length > 0 ? "matched" : null;
+    const starts = chatStarts(e.members[0].read()).filter((s) => s.issue === issue &&
+        (workflow === undefined || s.workflow === workflow) &&
+        s.time !== null &&
+        s.time >= start &&
+        s.time <= end);
+    return starts.length > 0 && repoSlug(e.cwd()) === repo ? "matched" : null;
 }
 /** Every chat on the machine, or the chats of one run (each with how it was linked). */
 export function listChatsSync(home, opts = {}) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 557afd44c..0bf4e97dc 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,16 +126,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2221 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2220 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>269 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
   n_bkit_core_engine_commands -->|542| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|463| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|467| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>39 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>46 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>45 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>88 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
@@ -340,7 +340,7 @@ flowchart LR
     end
     subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
       n_bkit_core_engine_shared_branches["branches<br/>4 symbols · 1 files"]
-      n_bkit_core_engine_shared_chats["chats<br/>106 symbols · 1 files"]
+      n_bkit_core_engine_shared_chats["chats<br/>108 symbols · 1 files"]
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
@@ -362,8 +362,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|36| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|32| n_bkit_core_engine_ledgers_telemetry
@@ -414,6 +414,7 @@ flowchart LR
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_ci_ci -->|16| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
@@ -437,7 +438,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
-  n_bkit_core_engine_commands_workflow_run_facts -->|14| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_run_facts -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 4423bf671..71e13b90b 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -202,3 +202,4 @@
 {"schema":3,"ts":1797056929538,"firstTs":1797056929538,"updates":1,"kind":"knowledge","key":"harvest-repo-cache-makes-fixture-report-depend-on-test-order","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-5"},"references":["scripts/harvest/bkit-harvest.mjs","scripts/harvest/bkit-harvest.test.mjs","scripts/harvest/fixture-report.mjs"],"summary":"A fixture report built with the shared bkit-harvest.mjs import in bkit-harvest.test.mjs names repos that earlier tests resolved, so it differs from a report built in a fresh process.","description":"bkit-harvest.mjs keeps a module-level repoCache, and buildLookup names every repo in it. Earlier tests in bkit-harvest.test.mjs resolve acme/widget, so the five-host fixture's Antigravity report shows widget#657 where the committed snapshot shows the fingerprint fp:76ac15c8df95.","rootCause":"repoCache in scripts/harvest/bkit-harvest.mjs is module state shared by every test in the file.","remediation":"Build a fixture report that is compared byte for byte from a fresh module instance: await import(`./bkit-harvest.mjs?<unique-tag>`)."}
 {"schema":3,"ts":1797062076241,"firstTs":1797062076241,"updates":1,"kind":"knowledge","key":"close-reads-every-host-chat-under-home-isolate-home-in-tests","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/commands/workflow/run-facts.ts (modelsBlock)",".bkit/core/engine/commands/workflow/workflows.test.ts",".bkit/core/engine/commands/workflow/progress.integration.test.ts"],"summary":"`bkit workflows close` reads every host's chats under HOME to fill `outcome.models`; a test that closes a run must give it an empty HOME","description":"The close lists Claude, Codex, OpenCode, Cursor and Antigravity chats under HOME to find the run's chats and to match chats by repo, issue and time. A test fixture repo with a real-looking origin and a numeric issue makes every developer chat newer than the run start a match candidate, so a close test opened every file under ~/.codex/archived_sessions and ran for minutes.","rootCause":"Test fixtures dated in the past and the developer's real HOME: the matching pass reads every chat changed after the run start.","remediation":"In a test file that runs `bkit workflows close`, stub HOME to a fresh empty temp dir in `beforeEach` (`vi.stubEnv(\"HOME\", dir)`) and restore it with `vi.unstubAllEnvs()`.","status":"ACTIVE"}
 {"schema":3,"ts":1797062076242,"firstTs":1797062076242,"updates":1,"kind":"knowledge","key":"macos-first-exec-of-a-fresh-script-takes-about-300-ms","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/commands/lib.ts (readAncestry)",".bkit/core/engine/commands/lib.test.ts"],"summary":"On macOS a freshly written executable script takes about 300 ms to start the first time, so a spawn timeout under that fails against a test stub","description":"`readAncestry` spawns `ps`, and its tests replace `ps` with a shell script written to a temp dir just before the call. With a 250 ms spawn timeout the stub timed out on every run (ETIMEDOUT), while the real `ps` answers well within it.","rootCause":"macOS checks a newly written executable on its first run, which adds roughly 280 to 320 ms.","remediation":"Give spawned helpers that tests stub with fresh scripts a timeout of at least 1 s; `readAncestry` uses 1000 ms.","status":"ACTIVE"}
+{"schema":3,"ts":1797128627439,"firstTs":1797128627439,"updates":1,"kind":"knowledge","key":"harvest-script-imports-shared-chats-exports-outside-vitest","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/shared/chats.ts","scripts/harvest/bkit-harvest.mjs"],"summary":"The harvest script imports exports of `shared/chats.ts` (such as `chatRuns`) that no engine file calls, and its tests run under `pnpm test:harvest`, not vitest","description":"An export of `.bkit/core/engine/shared/chats.ts` that no engine file calls can still be live: `scripts/harvest/bkit-harvest.mjs` imports and re-exports it. A `.ts`-only search and the vitest run of the engine's tests both miss that caller, so deleting the export passes the engine's tests and only `pnpm test:harvest` fails.","rootCause":"The harvest is a `.mjs` script tested by `node:test` through `tsx`, outside vitest's include list.","remediation":"Before removing or changing an export of `shared/chats.ts`, run `git grep -l` on it across `scripts/harvest/`, and run `pnpm test:harvest` after the change.","status":"ACTIVE"}
diff --git a/docs/observability.md b/docs/observability.md
index 719f16b1f..4ab7feb39 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -125,8 +125,8 @@ Compliance grader stderr. Canonical grep patterns:
 - `[bkit-telemetry] outcome not restated: {reason}` / `no {workflow} workflow-done row with parentSha — outcome not restated` / `no {workflow} outcome row for {sha} — outcome not restated` — dispatch re-append skipped.
 - `[bkit-telemetry] {kind} row {key} not written: {reason}` — harvest scan row failing its totals check, on stderr; not appended.
 - `[bkit-telemetry] {kind} row not written: {reason}` — a `completeness` row the close could not append (`{kind}` is `completeness`); the close continues.
-- `[bkit-telemetry] chats not listed: {message}` — the close could not list the host chats linked to the run; `outcome.models` gets no chat entries and the close continues.
-- `[bkit-telemetry] {host} chat not read: {message}` — the close could not read one linked chat; its `main` entry has an empty model and effort, and the close continues.
+- `[bkit-telemetry] {host} chats not listed: {message}` — the close could not list one host's chats linked to the run; `outcome.models` gets no chat entries from that host, the `outcome.context` block skips that host, and the close continues. Other hosts' chats are still listed.
+- `[bkit-telemetry] {host} chat not read: {message}` — the close could not read one linked chat; its `main` entry has an empty model and effort, the `outcome.context` block skips that chat, and the close continues.
 - `[bkit-telemetry] journal looks dead at close: no engine-call rows for this run; the completeness verdict cannot be trusted` — `bkit workflows close` found no `engine-call` row for the run; one line per close on stderr, stdout and the exit code unchanged.
 - `[bkit-telemetry] journal write failed: {message}` — the engine-call / friction journal at command dispatch could not write a row; logged once per command run, the command's exit code is unchanged. An invocation-bound call (`--invocation`) writes its `engine-call` row to the issuing run's own `status.jsonl`, never another worktree's, so `bkit completeness check` counts it; `bkit status invocation` records itself as the run's `invocation` event instead, and a runless audit or utility invocation writes no row.
 
