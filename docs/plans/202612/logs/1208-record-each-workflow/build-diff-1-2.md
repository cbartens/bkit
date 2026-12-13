diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 3841e29a4..3a413be1b 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1268,14 +1268,9 @@ describe("agentContextBlock", () => {
 });
 
 describe("claudeTranscripts", () => {
-  it("reads the session id from CLAUDE_CODE_SESSION_ID and the dir from CLAUDE_CONFIG_DIR", () => {
-    expect(
-      claudeTranscripts({ CLAUDE_CODE_SESSION_ID: "abc", CLAUDE_CONFIG_DIR: "/c" }, "/home/u"),
-    ).toEqual({ sessionId: "abc", claudeDir: "/c" });
-    expect(claudeTranscripts({}, "/home/u")).toEqual({
-      sessionId: undefined,
-      claudeDir: path.join("/home/u", ".claude"),
-    });
+  it("reads the session id from CLAUDE_CODE_SESSION_ID", () => {
+    expect(claudeTranscripts({ CLAUDE_CODE_SESSION_ID: "abc" })).toEqual({ sessionId: "abc" });
+    expect(claudeTranscripts({})).toEqual({ sessionId: undefined });
   });
 });
 
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index c83a1402b..189818a8d 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -5,6 +5,7 @@
 
 import { createHash } from "node:crypto";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 
 import type { StatusEvent } from "../../ledgers/status.js";
@@ -21,7 +22,7 @@ import {
   type TelemetryEvent,
   type TimeBlock,
 } from "../../ledgers/telemetry.js";
-import { parseJson, readDirNames, readJsonFile, readTextFile } from "../../shared/json.js";
+import { listChatsSync, readChatSync, type ChatRecord } from "../../shared/chats.js";
 import { git } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
@@ -294,8 +295,8 @@ export function buildBlock(
 export interface ClaudeTranscripts {
   /** The running chat's id; undefined outside Claude Code. */
   sessionId: string | undefined;
-  /** Claude Code's config dir: `CLAUDE_CONFIG_DIR`, else `~/.claude`. */
-  claudeDir: string;
+  /** Overrides the Claude Code folder `shared/chats.ts` reads; unset outside tests. */
+  claudeDir?: string;
 }
 
 /**
@@ -303,11 +304,8 @@ export interface ClaudeTranscripts {
  * session runs, so `bkit workflows close` (run by the workflow's own session) knows whose
  * transcripts hold the run's subagents.
  */
-export function claudeTranscripts(env: NodeJS.ProcessEnv, home: string): ClaudeTranscripts {
-  return {
-    sessionId: env.CLAUDE_CODE_SESSION_ID,
-    claudeDir: env.CLAUDE_CONFIG_DIR || path.join(home, ".claude"),
-  };
+export function claudeTranscripts(env: NodeJS.ProcessEnv): ClaudeTranscripts {
+  return { sessionId: env.CLAUDE_CODE_SESSION_ID };
 }
 
 /** Where Antigravity 2.0 keeps the transcripts of the conversations that ran a workflow. */
@@ -389,136 +387,76 @@ export function runChats(rows: Row[]): string[] {
   return out;
 }
 
-/** One Claude Code subagent transcript's model calls: `[ms, context]` each, or null when unreadable. */
-function subagentCalls(file: string): Array<[number, number]> | null {
-  const read = readTextFile(file);
-  if (!read.ok) return null;
-  const calls: Array<[number, number]> = [];
-  for (const line of read.text.split("\n")) {
-    const parsed = line.trim() === "" ? null : parseJson(line);
-    if (parsed === null || !parsed.ok) continue;
-    const d = parsed.value as Record<string, unknown> | null;
-    if (d === null || typeof d !== "object") continue;
-    const m = d.message as Record<string, unknown> | undefined;
-    // `<synthetic>`: a message Claude Code wrote itself (an API error notice), not a model call.
-    if (d.type !== "assistant" || typeof m !== "object" || m === null) continue;
-    if (m.model === "<synthetic>") continue;
-    const at = msOf(d.timestamp);
-    if (!Number.isFinite(at)) continue;
-    const u = (m.usage ?? {}) as Record<string, unknown>;
-    const n = (k: string) => (typeof u[k] === "number" ? (u[k] as number) : 0);
-    calls.push([
-      at,
-      n("input_tokens") + n("cache_creation_input_tokens") + n("cache_read_input_tokens"),
-    ]);
-  }
-  return calls;
-}
-
-/** One Antigravity 2.0 conversation transcript's model calls: `[ms, context]` each, or null when unreadable. */
-function plannerCalls(file: string): Array<[number, number]> | null {
-  const read = readTextFile(file);
-  if (!read.ok) return null;
-  const calls: Array<[number, number]> = [];
-  for (const line of read.text.split("\n")) {
-    const parsed = line.trim() === "" ? null : parseJson(line);
-    if (parsed === null || !parsed.ok) continue;
-    const d = parsed.value as Record<string, unknown> | null;
-    if (d === null || typeof d !== "object") continue;
-    if (d.type !== "PLANNER_RESPONSE") continue;
-    const at = msOf(d.created_at);
-    if (!Number.isFinite(at)) continue;
-    const n = (k: string) => (typeof d[k] === "number" ? (d[k] as number) : 0);
-    calls.push([at, n("input_tokens") + n("cache_read_tokens")]);
-  }
-  return calls;
-}
-
-function claudeContextBlock(
+/** The run's model calls of one chat's records: `[ms, context]` each, context = input + cache tokens. */
+function callsInRun(
+  records: readonly ChatRecord[],
   startMs: number,
   endMs: number,
-  claudeDir: string | undefined,
-  sid: string | null,
-  wanted: ReadonlySet<string>,
-): ContextBlock | undefined {
-  if (!claudeDir) return undefined;
-  const projects = path.join(claudeDir, "projects");
-  const top = readDirNames(projects);
-  if (!top.ok) return undefined;
-  const files: string[] = [];
-  for (const p of top.names.sort()) {
-    const names = readDirNames(path.join(projects, p));
-    for (const name of names.ok ? names.names.sort() : []) {
-      if (!SESSION_ID.test(name)) continue;
-      if (name !== sid && !wanted.has(chatFingerprint("claude-code", name))) continue;
-      const dir = path.join(projects, p, name, "subagents");
-      const subs = readDirNames(dir);
-      for (const f of subs.ok ? subs.names.sort() : [])
-        if (f.endsWith(".jsonl")) files.push(path.join(dir, f));
-    }
+): Array<[number, number]> {
+  const out: Array<[number, number]> = [];
+  for (const r of records) {
+    if (r.kind !== "model-call" || r.time === null || r.time < startMs || r.time > endMs) continue;
+    const t = r.tokens;
+    out.push([r.time, (t?.input ?? 0) + (t?.cacheWrite ?? 0) + (t?.cacheRead ?? 0)]);
   }
-  const byAgent: ContextBlock["byAgent"] = {};
-  for (const file of files) {
-    const inRun = (subagentCalls(file) ?? []).filter(([at]) => at >= startMs && at <= endMs);
-    if (inRun.length === 0) continue;
-    const meta = readJsonFile(file.slice(0, -".jsonl".length) + ".meta.json");
-    const type = meta.ok ? (meta.value as Record<string, unknown> | null)?.agentType : undefined;
-    const a = (byAgent[typeof type === "string" && type !== "" ? type : "unknown"] ??= {
-      peak: 0,
-      runs: 0,
-    });
-    a.runs++;
-    a.peak = Math.max(a.peak, ...inRun.map(([, c]) => c));
-  }
-  return Object.keys(byAgent).length === 0 ? undefined : { host: "claude-code", byAgent };
+  return out;
 }
 
-function antigravityContextBlock(
+type ContextHost = "claude-code" | "antigravity";
+
+/** The context block of one host's chats linked to the run, from `listChatsSync` and `readChatSync`. */
+function hostContextBlock(
+  host: ContextHost,
   startMs: number,
   endMs: number,
-  appDataDir: string | undefined,
-  cid: string | null,
+  dir: string | undefined,
+  chatId: string | null,
   wanted: ReadonlySet<string>,
 ): ContextBlock | undefined {
-  if (!appDataDir) return undefined;
-  const brain = path.join(appDataDir, "brain");
-  const names = readDirNames(brain);
-  if (!names.ok) return undefined;
-  let peak = 0;
-  let runs = 0;
-  for (const name of names.names.sort()) {
-    if (!SESSION_ID.test(name)) continue;
-    if (name !== cid && !wanted.has(chatFingerprint("antigravity", name))) continue;
-    const file = path.join(brain, name, ".system_generated", "logs", "transcript.jsonl");
-    const inRun = (plannerCalls(file) ?? []).filter(([at]) => at >= startMs && at <= endMs);
-    if (inRun.length === 0) continue;
-    runs++;
-    for (const [, c] of inRun) if (c > peak) peak = c;
+  const entries = listChatsSync(os.homedir(), {
+    platforms: [host],
+    ...(dir === undefined
+      ? {}
+      : host === "claude-code"
+        ? { claudeDir: dir }
+        : { antigravityDir: dir }),
+    run: {
+      sessions: [...wanted],
+      ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
+    },
+  });
+  const byAgent: ContextBlock["byAgent"] = {};
+  for (const entry of entries) {
+    const chat = readChatSync(entry);
+    const parts =
+      host === "claude-code"
+        ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
+        : [{ agent: "orchestrator", records: chat.main }];
+    for (const part of parts) {
+      const inRun = callsInRun(part.records, startMs, endMs);
+      if (inRun.length === 0) continue;
+      const a = (byAgent[part.agent] ??= { peak: 0, runs: 0 });
+      a.runs++;
+      a.peak = Math.max(a.peak, ...inRun.map(([, c]) => c));
+    }
   }
-  return runs === 0
-    ? undefined
-    : { host: "antigravity", byAgent: { orchestrator: { peak, runs } } };
+  return Object.keys(byAgent).length === 0 ? undefined : { host, byAgent };
 }
 
 /**
- * The run's context peaks per agent type, from Claude Code or Antigravity 2.0 transcripts:
- * - Claude Code: `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl`, each with
- *   `agent-*.meta.json` naming the agent type (`unknown` without one); context = `input_tokens +
- *   cache_creation_input_tokens + cache_read_input_tokens`.
- * - Antigravity 2.0: `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`,
- *   reading `PLANNER_RESPONSE` entries under `byAgent.orchestrator`; context = `input_tokens +
- *   cache_read_tokens`.
+ * The run's context peaks per agent type, from the chats `shared/chats.ts` reads:
+ * - Claude Code: each subagent chat of a linked chat, under its agent type (`unknown` without
+ *   one); context = input + cache-write + cache-read tokens.
+ * - Antigravity 2.0: each linked conversation's model calls under `byAgent.orchestrator`;
+ *   context = input + cache-read tokens.
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
  * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
  * folder or transcript that cannot be read counts as absent.
  *
- * The other hosts bkit renders for record nothing here:
- * - Cursor keeps no token counts in its local chats (the harvest reads them and finds none).
- * - Codex (`~/.codex/sessions/.../rollout-*.jsonl`, `token_count` events) and opencode
- *   (`~/.local/share/opencode/opencode.db`) keep token counts, but nothing in this repo
- *   confirms an environment variable naming the running session, so a close cannot tell its
- *   own run's transcripts from another chat's.
+ * The other hosts bkit renders for record nothing here: nothing in this repo confirms an
+ * environment variable naming the running session on Codex, opencode or Cursor, so a close
+ * cannot tell its own run's chats from another chat's.
  */
 export function agentContextBlock(
   startMs: number,
@@ -530,25 +468,25 @@ export function agentContextBlock(
   if (src.sessionId !== undefined && src.sessionId !== "") {
     if (!SESSION_ID.test(src.sessionId)) return undefined;
     return (
-      claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
+      hostContextBlock("claude-code", startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
       (wanted.size > 0
-        ? antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)
+        ? hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted)
         : undefined)
     );
   }
   if (src.conversationId !== undefined && src.conversationId !== "") {
     if (!SESSION_ID.test(src.conversationId)) return undefined;
     return (
-      antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
+      hostContextBlock("antigravity", startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
       (wanted.size > 0
-        ? claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted)
+        ? hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted)
         : undefined)
     );
   }
   if (wanted.size === 0) return undefined;
   return (
-    claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted) ??
-    antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)
+    hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted) ??
+    hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted)
   );
 }
 
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 923b1250e..c5eb7487e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1606,7 +1606,7 @@ export function closeWorkflow(
           startKnown,
           endMs,
           {
-            ...claudeTranscripts(process.env, home),
+            ...claudeTranscripts(process.env),
             ...antigravityTranscripts(process.env, home),
           },
           runChats(runRowsOf),
diff --git a/.bkit/core/engine/shared/chats.test.ts b/.bkit/core/engine/shared/chats.test.ts
new file mode 100644
index 000000000..791618cff
--- /dev/null
+++ b/.bkit/core/engine/shared/chats.test.ts
@@ -0,0 +1,1149 @@
+// The shared chat reader: fixture chats of every host under a temp home folder.
+//
+// Contract these tests pin (the code step builds to it):
+//   listChats(home, {platforms?, run?}) -> Promise<entry[]>; an entry has `platform`, `id` (the main
+//     chat's id) and, when a run was given, `link`: "read" | "matched".
+//   run = {repo: "owner/name", issue: number|null, start, end, sessions: string[] (chat
+//     fingerprints), chat?: {platform, id} (the host's own chat id; a subagent's id leads to its main chat)}.
+//   readChat(entry) -> {main: records | {records}, subs: [{agent, records}]}.
+//   A record has `kind`: "model-call" | "tool-call" | "tool-result" | (the Tally's other events).
+//     model-call: id, time, model, effort, agent, tokens {input, cacheWrite, cacheRead, output, thinking}
+//     tool-call: id, name, shell, readPath; tool-result: id, isError.
+
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import * as fs from "node:fs";
+import { DatabaseSync } from "node:sqlite";
+import * as os from "node:os";
+import * as path from "node:path";
+import { fileURLToPath } from "node:url";
+import { zstdCompressSync } from "node:zlib";
+
+import { afterEach, beforeEach, describe, expect, it } from "vitest";
+
+import { chatIssues, listChats, openDb, readChat } from "./chats";
+
+type Entry = Awaited<ReturnType<typeof listChats>>[number];
+
+interface Rec {
+  kind: string;
+  id?: string | null;
+  time?: number | null;
+  model?: string | null;
+  effort?: string | null;
+  agent?: string | null;
+  tokens?: Record<string, number | null> | null;
+  name?: string;
+  shell?: string;
+  readPath?: string;
+  isError?: boolean;
+}
+
+const T0 = Date.parse("2026-10-19T01:00:00Z");
+const at = (min: number) => new Date(T0 + min * 60_000).toISOString();
+const ms = (min: number) => T0 + min * 60_000;
+const line = (o: unknown) => JSON.stringify(o) + "\n";
+const fp = (platform: string, id: string) =>
+  `fp:${createHash("sha256").update(`${platform}:${id}`).digest("hex").slice(0, 12)}`;
+
+let tmp = "";
+let home = "";
+beforeEach(() => {
+  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-chats-"));
+  home = path.join(tmp, "home");
+  fs.mkdirSync(home, { recursive: true });
+});
+afterEach(() => {
+  fs.rmSync(tmp, { recursive: true, force: true });
+});
+
+// Helpers keep conditionals out of the test bodies.
+const empty = (x: unknown) => x ?? null;
+const ctxOf = (r: Rec) => (r.tokens?.input ?? 0) + (r.tokens?.cacheRead ?? 0);
+const noTokens = (r: Rec) =>
+  Object.values(r.tokens ?? {}).every((v) => v === null || v === undefined);
+const callById = (rs: Rec[], id: string) => rs.find((r) => r.kind === "tool-call" && r.id === id);
+const git = (repo: string, args: string[]) => {
+  const r = spawnSync("git", ["-C", repo, ...args], { encoding: "utf8" });
+  return r.status === 0 ? "" : r.stderr;
+};
+async function withEnv<T>(name: string, value: string, fn: () => Promise<T>): Promise<T> {
+  const saved = process.env[name];
+  process.env[name] = value;
+  try {
+    return await fn();
+  } finally {
+    if (saved === undefined) delete process.env[name];
+    else process.env[name] = saved;
+  }
+}
+/** `file:line` of every non-comment source line under `dirs` that names a host's chat-file location. */
+function chatLocationHits(root: string, dirs: string[], patterns: RegExp[]): string[] {
+  const files: string[] = [];
+  const walk = (dir: string) => {
+    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
+      const p = path.join(dir, e.name);
+      if (e.isDirectory() && e.name !== "node_modules") walk(p);
+      else if (/\.(ts|mjs|js)$/.test(e.name) && !/\.test\./.test(e.name)) files.push(p);
+    }
+  };
+  for (const d of dirs) walk(path.join(root, d));
+  const hits: string[] = [];
+  for (const file of files) {
+    const own =
+      path.basename(file) === "chats.ts" && path.basename(path.dirname(file)) === "shared";
+    const lines = own ? [] : fs.readFileSync(file, "utf8").split("\n");
+    for (const [i, text] of lines.entries()) {
+      const t = text.trim();
+      const comment = t.startsWith("//") || t.startsWith("*") || t.startsWith("/*");
+      if (!comment && patterns.some((re) => re.test(text)))
+        hits.push(`${path.relative(root, file)}:${i + 1}`);
+    }
+  }
+  return hits;
+}
+
+const recordsOf = (s: { records: Rec[] } | undefined) => s?.records ?? [];
+const recs = (x: readonly unknown[]): Rec[] => x as Rec[];
+const calls = (r: Rec[]) => r.filter((x) => x.kind === "model-call");
+
+async function read(entry: Entry) {
+  const c = await readChat(entry);
+  const m: unknown = c.main;
+  const main = recs(Array.isArray(m) ? m : (m as { records: unknown[] }).records);
+  const subs = c.subs.map((s) => ({ agent: s.agent as string | null, records: recs(s.records) }));
+  return { main, subs };
+}
+const list = async (platform: string, opts: Record<string, unknown> = {}) =>
+  (await listChats(home, { platforms: [platform], ...opts } as never)) as Array<
+    Entry & { platform: string; id: string; link?: string }
+  >;
+
+// Protobuf encoder for fixtures: [[field, number | string | Buffer], ...] --------------------------
+
+const varint = (n: number) => {
+  const out: number[] = [];
+  do {
+    let b = n % 128;
+    n = Math.floor(n / 128);
+    if (n) b |= 128;
+    out.push(b);
+  } while (n);
+  return Buffer.from(out);
+};
+type Field = [number, number | string | Buffer];
+const pb = (...fields: Field[]) =>
+  Buffer.concat(
+    fields.map(([f, v]) => {
+      if (typeof v === "number") return Buffer.concat([varint(f * 8), varint(v)]);
+      const b = Buffer.isBuffer(v) ? v : Buffer.from(String(v));
+      return Buffer.concat([varint(f * 8 + 2), varint(b.length), b]);
+    }),
+  );
+const pbTime = (t: number): Buffer => pb([1, Math.floor(t / 1000)], [2, (t % 1000) * 1e6]);
+
+// Claude Code ----------------------------------------------------------------------------------
+
+const usage = (ctx: number, output = 5) => ({
+  input_tokens: 10,
+  cache_creation_input_tokens: 0,
+  cache_read_input_tokens: ctx - 10,
+  output_tokens: output,
+});
+
+function writeClaude(
+  sid: string,
+  main: string,
+  subs: Array<{ name: string; body: string; agentType?: string }> = [],
+) {
+  const proj = path.join(home, ".claude", "projects", "-tmp-widget");
+  const subDir = path.join(proj, sid, "subagents");
+  fs.mkdirSync(proj, { recursive: true });
+  fs.writeFileSync(path.join(proj, `${sid}.jsonl`), main);
+  for (const s of subs) {
+    fs.mkdirSync(subDir, { recursive: true });
+    fs.writeFileSync(path.join(subDir, `${s.name}.jsonl`), s.body);
+    if (s.agentType)
+      fs.writeFileSync(
+        path.join(subDir, `${s.name}.meta.json`),
+        JSON.stringify({ agentType: s.agentType, description: "x" }),
+      );
+  }
+}
+
+const claudeUser = (min: number, text: string, cwd = "/tmp/widget") =>
+  line({ type: "user", timestamp: at(min), cwd, message: { role: "user", content: text } });
+const claudeAssistant = (
+  min: number,
+  id: string,
+  model: string,
+  u: ReturnType<typeof usage> | undefined,
+  content: unknown[] = [{ type: "text", text: "ok" }],
+  effort?: string,
+) =>
+  line({
+    type: "assistant",
+    timestamp: at(min),
+    effort,
+    message: { id, model, usage: u, content },
+  });
+
+describe("shared/chats: Claude Code", () => {
+  it("listChats lists every Claude Code chat with its subagents, and only the named chat for one run", async () => {
+    const s1 = "11111111-2222-3333-4444-555555555555";
+    const s2 = "66666666-7777-8888-9999-000000000000";
+    writeClaude(
+      s1,
+      claudeUser(0, "hello") + claudeAssistant(1, "m1", "claude-opus-5-5", usage(1000)),
+      [
+        { name: "agent-a", body: claudeAssistant(2, "a1", "claude-sonnet-5-5", usage(2000)) },
+        { name: "agent-b", body: claudeAssistant(3, "b1", "claude-sonnet-5-5", usage(2000)) },
+      ],
+    );
+    writeClaude(
+      s2,
+      claudeUser(0, "other") + claudeAssistant(1, "m9", "claude-opus-5-5", usage(500)),
+    );
+
+    const all = await list("claude-code");
+    expect(all.map((e) => e.id).sort()).toEqual([s1, s2].sort());
+    const first = all.find((e) => e.id === s1);
+    expect(first).toBeDefined();
+    expect((await read(first as Entry)).subs).toHaveLength(2);
+    expect((await read(all.find((e) => e.id === s2) as Entry)).subs).toHaveLength(0);
+
+    const one = await list("claude-code", {
+      run: {
+        repo: "acme/widget",
+        issue: null,
+        start: ms(0),
+        end: ms(60),
+        sessions: [fp("claude-code", s2)],
+      },
+    });
+    expect(one.map((e) => e.id)).toEqual([s2]);
+    expect(one[0].link).toBe("read");
+  });
+
+  it("readChat returns one model-call record per Claude Code message.id with the last usage, model, effort and time", async () => {
+    const sid = "11111111-2222-3333-4444-555555555555";
+    writeClaude(
+      sid,
+      claudeUser(0, "go") +
+        claudeAssistant(2, "m1", "claude-opus-5-5", usage(1000, 1), [], "high") +
+        claudeAssistant(2, "m1", "claude-opus-5-5", usage(1000, 50), [], "high") +
+        claudeAssistant(4, "m2", "claude-sonnet-5-5", usage(3000, 7), [], "low") +
+        claudeAssistant(5, "x1", "<synthetic>", undefined),
+    );
+    const [entry] = await list("claude-code");
+    const got = calls((await read(entry)).main);
+    expect(got).toHaveLength(2);
+    expect(got[0]).toMatchObject({
+      id: "m1",
+      model: "claude-opus-5-5",
+      effort: "high",
+      time: ms(2),
+    });
+    expect(got[0].tokens).toMatchObject({ input: 10, cacheRead: 990, output: 50 });
+    expect(got[1]).toMatchObject({
+      id: "m2",
+      model: "claude-sonnet-5-5",
+      effort: "low",
+      time: ms(4),
+    });
+    expect(got[1].tokens).toMatchObject({ input: 10, cacheRead: 2990, output: 7 });
+  });
+
+  it("readChat names a Claude Code subagent's agent from its .meta.json agentType", async () => {
+    const sid = "11111111-2222-3333-4444-555555555555";
+    writeClaude(
+      sid,
+      claudeUser(0, "go") + claudeAssistant(1, "m1", "claude-opus-5-5", usage(1000)),
+      [
+        {
+          name: "agent-a",
+          body: claudeAssistant(2, "s1", "claude-sonnet-5-5", usage(2000)),
+          agentType: "bkit-plan-generate",
+        },
+        { name: "agent-b", body: claudeAssistant(3, "s2", "claude-sonnet-5-5", usage(2000)) },
+      ],
+    );
+    const [entry] = await list("claude-code");
+    const { subs } = await read(entry);
+    expect(subs.map((s) => s.agent).filter((a) => a === "bkit-plan-generate")).toHaveLength(1);
+    const named = subs.find((s) => s.agent === "bkit-plan-generate");
+    expect(calls(recordsOf(named))[0]).toMatchObject({ id: "s1", model: "claude-sonnet-5-5" });
+  });
+
+  it("readChat returns tool-call and tool-result records with the shell command, read path and error flag", async () => {
+    const sid = "11111111-2222-3333-4444-555555555555";
+    const main =
+      claudeUser(0, "go") +
+      claudeAssistant(2, "m1", "claude-opus-5-5", usage(1000), [
+        { type: "tool_use", id: "t1", name: "Bash", input: { command: "pnpm test --run" } },
+        { type: "tool_use", id: "t2", name: "mcp__github__issue_read", input: {} },
+      ]) +
+      line({
+        type: "user",
+        timestamp: at(3),
+        message: {
+          role: "user",
+          content: [
+            { type: "tool_result", tool_use_id: "t1", content: "ok" },
+            { type: "tool_result", tool_use_id: "t2", is_error: true, content: "boom" },
+          ],
+        },
+      });
+    const sub = claudeAssistant(3, "s1", "claude-sonnet-5-5", usage(2000), [
+      { type: "tool_use", id: "u1", name: "Read", input: { file_path: "/repo/docs/a.md" } },
+    ]);
+    writeClaude(sid, main, [{ name: "agent-a", body: sub }]);
+    const [entry] = await list("claude-code");
+    const { main: m, subs } = await read(entry);
+    const all = [...m, ...subs.flatMap((s) => s.records)];
+
+    const bash = callById(all, "t1");
+    expect(bash).toMatchObject({ name: "Bash", shell: "pnpm test --run" });
+    const readCall = callById(all, "u1");
+    expect(readCall).toMatchObject({ name: "Read", readPath: "/repo/docs/a.md" });
+    const results = all.filter((r) => r.kind === "tool-result");
+    expect(results.find((r) => r.id === "t1")?.isError).toBeFalsy();
+    expect(results.find((r) => r.id === "t2")?.isError).toBe(true);
+  });
+});
+
+// Codex ----------------------------------------------------------------------------------------
+
+const CODEX_ID = "0199a1b2-0000-7000-8000-000000000001";
+const codexEv = (min: number, type: string, payload: unknown) =>
+  line({ timestamp: at(min), type, payload });
+const tokenCount = (total: number, input: number, cached: number, output: number) => ({
+  type: "token_count",
+  info: {
+    total_token_usage: { total_tokens: total },
+    last_token_usage: {
+      input_tokens: input,
+      cached_input_tokens: cached,
+      output_tokens: output,
+      total_tokens: input + output,
+    },
+  },
+});
+
+function codexMain(cwd = "/tmp/widget"): string {
+  return [
+    codexEv(0, "session_meta", { id: CODEX_ID, cwd, cli_version: "0.146.0", source: "cli" }),
+    codexEv(0, "turn_context", { turn_id: "t1", cwd, model: "gpt-5.5-codex", effort: "high" }),
+    codexEv(1, "event_msg", { type: "user_message", message: "$bkit-build 652" }),
+    codexEv(2, "response_item", {
+      type: "function_call",
+      name: "exec_command",
+      call_id: "c1",
+      arguments: JSON.stringify({ cmd: "pnpm test" }),
+    }),
+    codexEv(3, "response_item", {
+      type: "function_call_output",
+      call_id: "c1",
+      output: "Process exited with code 0\nOutput:\nok",
+    }),
+    codexEv(3, "event_msg", tokenCount(11500, 11000, 9000, 500)),
+    codexEv(3, "event_msg", tokenCount(11500, 11000, 9000, 500)),
+    codexEv(4, "turn_context", {
+      turn_id: "t2",
+      cwd,
+      model: "gpt-5.5-codex-mini",
+      effort: "low",
+    }),
+    codexEv(5, "event_msg", tokenCount(23500, 11500, 10000, 500)),
+  ].join("");
+}
+
+function codexChild(cwd = "/tmp/widget"): string {
+  return [
+    codexEv(2, "session_meta", {
+      id: "child-1",
+      cwd,
+      cli_version: "0.146.0",
+      parent_thread_id: CODEX_ID,
+      source: {
+        subagent: {
+          thread_spawn: { parent_thread_id: CODEX_ID, depth: 1, agent_role: "explorer" },
+        },
+      },
+    }),
+    codexEv(2, "turn_context", { turn_id: "t1", cwd, model: "gpt-5.5-codex-mini", effort: "low" }),
+    codexEv(3, "event_msg", tokenCount(2000, 2000, 0, 100)),
+  ].join("");
+}
+
+const codexDir = (...p: string[]) => path.join(home, ".codex", ...p);
+
+describe("shared/chats: Codex", () => {
+  it("readChat reads a Codex rollout and its .zst copy to the same records, with model and effort per turn from turn_context.payload", async () => {
+    const plain = path.join(codexDir("sessions", "2026", "10", "19"));
+    fs.mkdirSync(plain, { recursive: true });
+    fs.writeFileSync(
+      path.join(plain, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`),
+      codexMain(),
+    );
+    const [a] = await list("codex");
+    const fromPlain = await read(a);
+
+    fs.rmSync(codexDir("sessions"), { recursive: true });
+    const archived = codexDir("archived_sessions");
+    fs.mkdirSync(archived, { recursive: true });
+    fs.writeFileSync(
+      path.join(archived, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl.zst`),
+      zstdCompressSync(Buffer.from(codexMain())),
+    );
+    const [b] = await list("codex");
+    const fromZst = await read(b);
+
+    expect(fromZst.main).toEqual(fromPlain.main);
+    const got = calls(fromPlain.main);
+    expect(got).toHaveLength(2);
+    expect(got[0]).toMatchObject({ model: "gpt-5.5-codex", effort: "high", time: ms(3) });
+    expect(got[0].tokens).toMatchObject({ input: 2000, cacheRead: 9000, output: 500 });
+    expect(got[1]).toMatchObject({ model: "gpt-5.5-codex-mini", effort: "low", time: ms(5) });
+    expect(got[1].tokens).toMatchObject({ input: 1500, cacheRead: 10000, output: 500 });
+  });
+
+  it("readChat skips the copied parent history before subagent_history_start_ordinal in a Codex subagent rollout", async () => {
+    const dir = codexDir("sessions", "2026", "10", "19");
+    fs.mkdirSync(dir, { recursive: true });
+    fs.writeFileSync(path.join(dir, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`), codexMain());
+    const cwd = "/tmp/widget";
+    fs.writeFileSync(
+      path.join(dir, "rollout-2026-10-19T01-02-00-sub-1.jsonl"),
+      [
+        codexEv(2, "session_meta", {
+          id: "sub-1",
+          cwd,
+          cli_version: "0.146.0",
+          parent_thread_id: CODEX_ID,
+          subagent_history_start_ordinal: 4,
+          source: {
+            subagent: {
+              thread_spawn: { parent_thread_id: CODEX_ID, depth: 1, agent_role: "worker" },
+            },
+          },
+        }),
+        // The copied parent history: its model and its last token_count.
+        codexEv(1, "turn_context", { turn_id: "p1", cwd, model: "gpt-5.5-codex", effort: "high" }),
+        codexEv(1, "event_msg", tokenCount(99999, 50000, 40000, 777)),
+        codexEv(1, "event_msg", { type: "agent_message", message: "parent history" }),
+        // The subagent's own lines start here.
+        codexEv(2, "event_msg", { type: "agent_message", message: "subagent starts" }),
+        codexEv(2, "turn_context", {
+          turn_id: "s1",
+          cwd,
+          model: "gpt-5.5-codex-mini",
+          effort: "low",
+        }),
+        codexEv(3, "event_msg", tokenCount(2000, 2000, 0, 100)),
+      ].join(""),
+    );
+    const [entry] = await list("codex");
+    const { subs } = await read(entry);
+    expect(subs).toHaveLength(1);
+    const got = calls(subs[0].records);
+    expect(got).toHaveLength(1);
+    expect(got[0]).toMatchObject({ model: "gpt-5.5-codex-mini", effort: "low" });
+    expect(got[0].tokens).toMatchObject({ input: 2000, output: 100 });
+  });
+
+  it("listChats keys a Codex chat by session_meta.payload.id, folds subagents into it by parent_thread_id with agent from agent_role, and leads a subagent's id to its main chat", async () => {
+    const dir = codexDir("sessions", "2026", "10", "19");
+    fs.mkdirSync(dir, { recursive: true });
+    fs.writeFileSync(path.join(dir, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`), codexMain());
+    // The file name does not hold the id: the session_meta does.
+    fs.writeFileSync(path.join(dir, "rollout-2026-10-19T01-02-00-child.jsonl"), codexChild());
+
+    const entries = await list("codex");
+    expect(entries.map((e) => e.id)).toEqual([CODEX_ID]);
+    const { subs } = await read(entries[0]);
+    expect(subs).toHaveLength(1);
+    expect(subs[0].agent).toBe("explorer");
+
+    const viaChild = await list("codex", {
+      run: { sessions: [], chat: { platform: "codex", id: "child-1" } },
+    });
+    expect(viaChild.map((e) => e.id)).toEqual([CODEX_ID]);
+    expect(viaChild[0].link).toBe("read");
+  });
+});
+
+// openDb ---------------------------------------------------------------------------------------
+
+describe("shared/chats: openDb", () => {
+  it("openDb reads a host database without creating -wal or -shm files beside it and sees rows still in its -wal", async () => {
+    const src = path.join(tmp, "src");
+    fs.mkdirSync(src);
+    const writer = new DatabaseSync(path.join(src, "host.db"));
+    try {
+      writer.exec(
+        "pragma journal_mode = wal; pragma wal_autocheckpoint = 0; create table t (x text); insert into t values ('in-wal')",
+      );
+      // The host still has the database open: copy what is on disk, the -wal included, no -shm.
+      const dir = path.join(tmp, "host");
+      fs.mkdirSync(dir);
+      const file = path.join(dir, "host.db");
+      fs.copyFileSync(path.join(src, "host.db"), file);
+      fs.copyFileSync(path.join(src, "host.db-wal"), `${file}-wal`);
+      expect(fs.statSync(`${file}-wal`).size).toBeGreaterThan(0);
+      const before = fs.readdirSync(dir).sort();
+      const walBefore = fs.statSync(`${file}-wal`).size;
+
+      const db = await openDb(file);
+      expect(db).not.toBeNull();
+      expect(
+        db
+          ?.prepare("select x from t")
+          .all()
+          .map((r) => (r as { x: string }).x),
+      ).toEqual(["in-wal"]);
+      db?.close();
+
+      expect(fs.readdirSync(dir).sort()).toEqual(before);
+      expect(fs.statSync(`${file}-wal`).size).toBe(walBefore);
+      expect(await openDb(path.join(dir, "missing.db"))).toBeNull();
+    } finally {
+      writer.close();
+    }
+  });
+});
+
+// OpenCode -------------------------------------------------------------------------------------
+
+describe("shared/chats: OpenCode", () => {
+  it("readChat reads OpenCode model, effort from model.variant and agent per message, with tokens, and folds subagents by session_v2.parent_id", async () => {
+    const dir = path.join(home, ".local", "share", "opencode");
+    fs.mkdirSync(dir, { recursive: true });
+    const db = new DatabaseSync(path.join(dir, "opencode.db"));
+    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
+      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
+      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
+      time_updated integer, data text)`);
+    const ses = db.prepare(
+      "insert into session_v2 values (?, 'p', ?, ?, 't', '2.1.2', ?, ?, ?, ?, 'succeeded')",
+    );
+    const msg = db.prepare("insert into session_message values (?, ?, ?, ?, ?, ?, ?)");
+    ses.run("ses_root", null, "/tmp/widget", "plan", ms(0), ms(10), ms(10));
+    ses.run("ses_child", "ses_root", "/tmp/widget", "bkit-design-generate", ms(2), ms(4), ms(4));
+    const asst = (
+      id: string,
+      model: string,
+      variant: string,
+      agent: string,
+      input: number,
+      read: number,
+      output: number,
+    ) =>
+      JSON.stringify({
+        id,
+        agent,
+        model: { id: model, providerID: "openrouter", variant },
+        tokens: { input, output, reasoning: 0, cache: { read, write: 0 } },
+        content: [],
+      });
+    msg.run("m0", "ses_root", "user", 0, ms(0), ms(0), JSON.stringify({ text: "go" }));
+    msg.run(
+      "m1",
+      "ses_root",
+      "assistant",
+      1,
+      ms(1),
+      ms(1),
+      asst("a1", "anthropic/claude-opus-5.5", "high", "build", 1000, 9000, 50),
+    );
+    msg.run(
+      "m2",
+      "ses_root",
+      "assistant",
+      2,
+      ms(5),
+      ms(5),
+      asst("a2", "anthropic/claude-sonnet-5.5", "max", "plan", 400, 100, 20),
+    );
+    msg.run(
+      "m3",
+      "ses_child",
+      "assistant",
+      3,
+      ms(3),
+      ms(3),
+      asst("c1", "deepseek/deepseek-v4.1-flash", "low", "bkit-design-generate", 500, 0, 5),
+    );
+    db.close();
+
+    const entries = await list("opencode");
+    expect(entries.map((e) => e.id)).toEqual(["ses_root"]);
+    const { main, subs } = await read(entries[0]);
+    const got = calls(main);
+    expect(got).toHaveLength(2);
+    expect(got[0]).toMatchObject({
+      model: "anthropic/claude-opus-5.5",
+      effort: "high",
+      agent: "build",
+      time: ms(1),
+    });
+    expect(got[0].tokens).toMatchObject({ input: 1000, cacheRead: 9000, output: 50 });
+    expect(got[1]).toMatchObject({
+      model: "anthropic/claude-sonnet-5.5",
+      effort: "max",
+      agent: "plan",
+      time: ms(5),
+    });
+    expect(subs).toHaveLength(1);
+    expect(subs[0].agent).toBe("bkit-design-generate");
+    expect(calls(subs[0].records)[0]).toMatchObject({
+      model: "deepseek/deepseek-v4.1-flash",
+      effort: "low",
+    });
+  });
+});
+
+// Cursor ---------------------------------------------------------------------------------------
+
+const asstMsg = (modelName: string | null, text = "work") => ({
+  role: "assistant",
+  content: [
+    {
+      type: "text",
+      text,
+      ...(modelName ? { providerOptions: { cursor: { modelName } } } : {}),
+    },
+  ],
+});
+
+function cursorIde(cwd = "/tmp/widget") {
+  const dir = path.join(home, "Library", "Application Support", "Cursor", "User", "globalStorage");
+  fs.mkdirSync(dir, { recursive: true });
+  const db = new DatabaseSync(path.join(dir, "state.vscdb"));
+  db.exec(`create table composerHeaders (composerId text primary key, workspaceId text, createdAt integer, lastUpdatedAt integer,
+    isArchived integer, isSubagent integer, subagentTypeName text, value text);
+    create table cursorDiskKV (key text primary key, value blob)`);
+  const kv = db.prepare("insert into cursorDiskKV values (?, ?)");
+  const head = db.prepare("insert into composerHeaders values (?, 'w', ?, ?, 0, ?, ?, ?)");
+  let h = 0;
+  const blob = (m: unknown) => {
+    const hex = (++h).toString(16).padStart(64, "0");
+    kv.run(`agentKv:blob:${hex}`, Buffer.from(JSON.stringify(m)));
+    return Buffer.from(hex, "hex");
+  };
+  return {
+    data(id: string, msgs: unknown[], modelConfig: Record<string, unknown> = {}) {
+      const state = pb(
+        ...msgs.map((m): Field => [1, blob(m)]),
+        [21, pb([1, cwd], [2, "dev"])],
+        [22, "ide"],
+        [26, ms(0)],
+      );
+      kv.run(
+        `composerData:${id}`,
+        Buffer.from(
+          JSON.stringify({
+            conversationState: "~" + state.toString("base64"),
+            generatingBubbleIds: [],
+            modelConfig,
+          }),
+        ),
+      );
+    },
+    header(id: string, sub?: { type: string; parent: string }) {
+      head.run(
+        id,
+        ms(0),
+        ms(10),
+        sub ? 1 : 0,
+        sub?.type ?? null,
+        JSON.stringify(
+          sub
+            ? {
+                subagentInfo: {
+                  parentComposerId: sub.parent,
+                  rootParentConversationId: sub.parent,
+                },
+              }
+            : { workspaceIdentifier: { uri: { fsPath: cwd } } },
+        ),
+      );
+    },
+    close: () => db.close(),
+  };
+}
+
+function cursorCli(
+  id: string,
+  msgs: unknown[],
+  info?: { parentAgentId: string; typeName: string },
+  cwd = "/tmp/widget",
+) {
+  const dir = path.join(home, ".cursor", "chats", "h1", id);
+  fs.mkdirSync(dir, { recursive: true });
+  const db = new DatabaseSync(path.join(dir, "store.db"));
+  db.exec(
+    "create table meta (key text primary key, value text); create table blobs (id text primary key, data blob)",
+  );
+  const put = db.prepare("insert into blobs values (?, ?)");
+  const store = (buf: Buffer) => {
+    const hex = createHash("sha256").update(buf).digest("hex");
+    put.run(hex, buf);
+    return hex;
+  };
+  const hashes = msgs.map((m) => store(Buffer.from(JSON.stringify(m))));
+  const root = pb(
+    ...hashes.map((x): Field => [1, Buffer.from(x, "hex")]),
+    [21, pb([1, cwd], [2, "dev"])],
+    [22, "cli"],
+  );
+  const rootId = store(root);
+  const metaJson = JSON.stringify({
+    latestRootBlobId: rootId,
+    ...(info ? { subagentInfo: info } : {}),
+  });
+  db.prepare("insert into meta values ('0', ?)").run(Buffer.from(metaJson).toString("hex"));
+  db.close();
+}
+
+describe("shared/chats: Cursor", () => {
+  it("listChats folds a Cursor CLI subagent under the chat its store.db meta subagentInfo.parentAgentId names, with agent from typeName", async () => {
+    cursorCli("cli-root", [asstMsg("composer-2.5")]);
+    cursorCli("cli-sub", [asstMsg("composer-2.5", "sub work")], {
+      parentAgentId: "cli-root",
+      typeName: "explore",
+    });
+    const entries = await list("cursor");
+    expect(entries.map((e) => e.id)).toEqual(["cli-root"]);
+    const { subs } = await read(entries[0]);
+    expect(subs).toHaveLength(1);
+    expect(subs[0].agent).toBe("explore");
+    expect(calls(subs[0].records)).toHaveLength(1);
+  });
+
+  it("listChats finds the Cursor CLI chat whose store.db folder is the CURSOR_CONVERSATION_ID value", async () => {
+    cursorCli("cli-other", [asstMsg("composer-2.5")]);
+    cursorCli("conv-123", [asstMsg("composer-2.5")]);
+    const found = await list("cursor", {
+      run: { sessions: [], chat: { platform: "cursor", id: "conv-123" } },
+    });
+    expect(found.map((e) => e.id)).toEqual(["conv-123"]);
+    expect(found[0].link).toBe("read");
+  });
+
+  it("listChats finds a Cursor IDE chat by its composer id and folds subagents by subagentInfo.parentComposerId, with agent from subagentTypeName", async () => {
+    const ide = cursorIde();
+    ide.data("cur-root", [asstMsg("composer-2.5")]);
+    ide.header("cur-root");
+    ide.data("cur-sub", [asstMsg("composer-2.5", "sub work")]);
+    ide.header("cur-sub", { type: "explore", parent: "cur-root" });
+    ide.close();
+
+    const entries = await list("cursor");
+    expect(entries.map((e) => e.id)).toEqual(["cur-root"]);
+    expect((await read(entries[0])).subs.map((s) => s.agent)).toEqual(["explore"]);
+
+    for (const id of ["cur-root", "cur-sub"]) {
+      const found = await list("cursor", {
+        run: { sessions: [], chat: { platform: "cursor", id } },
+      });
+      expect(found.map((e) => e.id)).toEqual(["cur-root"]);
+      expect(found[0].link).toBe("read");
+    }
+  });
+
+  it("readChat takes Cursor effort from the model name, else from the chat's selectedModels parameters, and never from -fast", async () => {
+    const ide = cursorIde();
+    ide.data("cur-a", [asstMsg("claude-opus-5-5-high-fast"), asstMsg("composer-2.5")], {
+      modelName: "composer-2.5",
+      selectedModels: [
+        { modelId: "composer-2.5", parameters: [{ id: "reasoning_effort", value: "medium" }] },
+      ],
+    });
+    ide.header("cur-a");
+    ide.data("cur-b", [asstMsg("composer-2.5-fast")], { modelName: "composer-2.5-fast" });
+    ide.header("cur-b");
+    ide.close();
+
+    const entries = await list("cursor");
+    const a = calls((await read(entries.find((e) => e.id === "cur-a") as Entry)).main);
+    expect(a).toHaveLength(2);
+    expect(a[0]).toMatchObject({ model: "claude-opus-5-5-high-fast", effort: "high" });
+    expect(a[1]).toMatchObject({ model: "composer-2.5", effort: "medium" });
+    const b = calls((await read(entries.find((e) => e.id === "cur-b") as Entry)).main);
+    expect(b).toHaveLength(1);
+    expect(empty(b[0].effort)).toBeNull();
+  });
+
+  it("readChat gives Cursor records no tokens, and an archived IDE parent with no composerData an empty model and effort", async () => {
+    const ide = cursorIde();
+    // The archived parent: a header and a transcript, no composerData.
+    ide.header("cur-arch");
+    ide.data("cur-arch-sub", [asstMsg("composer-2.5", "sub work")]);
+    ide.header("cur-arch-sub", { type: "explore", parent: "cur-arch" });
+    ide.close();
+    const tdir = path.join(
+      home,
+      ".cursor",
+      "projects",
+      "Users-x-widget",
+      "agent-transcripts",
+      "cur-arch",
+    );
+    fs.mkdirSync(tdir, { recursive: true });
+    fs.writeFileSync(
+      path.join(tdir, "cur-arch.jsonl"),
+      line({
+        role: "user",
+        message: { content: [{ type: "text", text: "<user_query>\nfix\n</user_query>" }] },
+      }) + line({ role: "assistant", message: { content: [{ type: "text", text: "on it" }] } }),
+    );
+
+    const entries = await list("cursor");
+    expect(entries.map((e) => e.id)).toEqual(["cur-arch"]);
+    const { main, subs } = await read(entries[0]);
+    const parent = calls(main);
+    expect(parent.length).toBeGreaterThan(0);
+    for (const r of parent) {
+      expect(r.model).toBeFalsy();
+      expect(r.effort).toBeFalsy();
+    }
+    expect(subs).toHaveLength(1);
+    const sub = calls(subs[0].records);
+    expect(sub[0].model).toBe("composer-2.5");
+    for (const r of [...parent, ...sub]) expect(noTokens(r)).toBe(true);
+  });
+});
+
+// Linking a chat to a run ----------------------------------------------------------------------
+
+describe("shared/chats: run links", () => {
+  it("listChats links a run's chat by fingerprint as read, and otherwise by repo, issue and time as matched", async () => {
+    const repo = path.join(tmp, "widget");
+    fs.mkdirSync(repo);
+    expect(git(repo, ["init", "-q"])).toBe("");
+    expect(git(repo, ["remote", "add", "origin", "git@github.com:acme/widget.git"])).toBe("");
+    const start = (min: number) =>
+      line({
+        type: "user",
+        timestamp: at(min),
+        cwd: repo,
+        message: {
+          role: "user",
+          content: "<command-name>/bkit-plan</command-name>\n<command-args>650</command-args>",
+        },
+      });
+    const sA = "aaaaaaaa-0000-0000-0000-000000000001";
+    const sB = "bbbbbbbb-0000-0000-0000-000000000002";
+    const sC = "cccccccc-0000-0000-0000-000000000003";
+    writeClaude(
+      sA,
+      claudeUser(1, "named by fingerprint", repo) +
+        claudeAssistant(2, "a1", "claude-opus-5-5", usage(100)),
+    );
+    writeClaude(sB, start(5) + claudeAssistant(6, "b1", "claude-opus-5-5", usage(100)));
+    // Same workflow, but at a time outside the run.
+    writeClaude(sC, start(500) + claudeAssistant(501, "c1", "claude-opus-5-5", usage(100)));
+
+    const found = await list("claude-code", {
+      run: {
+        repo: "acme/widget",
+        issue: 650,
+        start: ms(0),
+        end: ms(60),
+        sessions: [fp("claude-code", sA)],
+      },
+    });
+    const byId = Object.fromEntries(found.map((e) => [e.id, e.link]));
+    expect(byId).toEqual({ [sA]: "read", [sB]: "matched" });
+  });
+
+  it("chatIssues names the issues the chat's /bkit-* workflow starts name", async () => {
+    const sid = "11111111-2222-3333-4444-555555555555";
+    writeClaude(
+      sid,
+      claudeUser(0, "<command-name>/bkit-plan</command-name>\n<command-args>650</command-args>") +
+        claudeUser(1, "/bkit-build #651") +
+        claudeUser(2, "also see #999 please") +
+        claudeAssistant(3, "m1", "claude-opus-5-5", usage(100), [
+          { type: "tool_use", id: "k1", name: "Skill", input: { skill: "bkit-ship", args: "652" } },
+        ]),
+    );
+    const [entry] = await list("claude-code");
+    const { main } = await read(entry);
+    const issues = [...new Set(chatIssues(main as never))].sort();
+    expect(issues).toEqual([650, 651, 652]);
+  });
+});
+
+// Antigravity ----------------------------------------------------------------------------------
+
+type Step = { idx: number; type: number; time?: number; pay?: Buffer };
+type Gen = {
+  model: string;
+  label?: string;
+  input: number;
+  output: number;
+  cacheRead: number;
+  thinking?: number;
+  steps: number[];
+};
+
+function agyDb(
+  file: string,
+  { steps = [] as Step[], gens = [] as Gen[], parentSummary = "" } = {},
+) {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  const db = new DatabaseSync(file);
+  db.exec(`create table steps (idx integer primary key, step_type integer, status integer, has_subtrajectory numeric, metadata blob,
+      error_details blob, permissions blob, task_details blob, render_info blob, step_payload blob, step_format integer);
+    create table gen_metadata (idx integer primary key, data blob, size integer);
+    create table trajectory_metadata_blob (id text primary key, data blob);
+    create table conversation_summaries (conversation_id text, parent_conversation_id text, nesting_depth integer)`);
+  db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
+    pb([2, pbTime(ms(0))], [6, path.basename(file, ".db")]),
+  );
+  if (parentSummary)
+    db.prepare("insert into conversation_summaries values (?, ?, 1)").run(
+      path.basename(file, ".db"),
+      parentSummary,
+    );
+  const ins = db.prepare(
+    "insert into steps (idx, step_type, status, metadata, step_payload) values (?, ?, 3, ?, ?)",
+  );
+  for (const s of steps)
+    ins.run(s.idx, s.type, pb([1, pbTime(ms(s.time ?? s.idx))]), s.pay ?? pb([19, pb([2, "hi"])]));
+  const gen = db.prepare("insert into gen_metadata values (?, ?, 0)");
+  gens.forEach((g, i) => {
+    const usageFields: Field[] = [
+      [2, g.input],
+      [3, g.output],
+      [5, g.cacheRead],
+    ];
+    if (g.thinking !== undefined) usageFields.push([9, g.thinking]);
+    const inner: Field[] = [
+      [19, g.model],
+      ...(g.label ? ([[21, g.label]] as Field[]) : []),
+      [4, pb(...usageFields)],
+      ...g.steps.map((s): Field => [2, s]),
+    ];
+    gen.run(i, pb([1, pb(...inner)], ...g.steps.map((s): Field => [2, s])));
+  });
+  db.close();
+}
+const agyFile = (root: string, id: string) =>
+  path.join(home, ".gemini", root, "conversations", `${id}.db`);
+
+describe("shared/chats: Antigravity", () => {
+  it("readChat reads an Antigravity model from 1.19 without its effort suffix, and effort from the 1.21 suffix, else the 1.19 suffix", async () => {
+    agyDb(agyFile("antigravity-ide", "ag-1"), {
+      steps: [
+        { idx: 0, type: 14 },
+        { idx: 1, type: 15 },
+        { idx: 2, type: 15 },
+        { idx: 3, type: 15 },
+      ],
+      gens: [
+        {
+          model: "gemini-3.5-pro",
+          label: "Gemini 3.5 Pro (High)",
+          input: 10,
+          output: 1,
+          cacheRead: 1,
+          steps: [1],
+        },
+        { model: "gemini-3.5-flash-medium", input: 10, output: 1, cacheRead: 1, steps: [2] },
+        { model: "gemini-3.5-flash-lite", input: 10, output: 1, cacheRead: 1, steps: [3] },
+      ],
+    });
+    const [entry] = await list("antigravity");
+    const got = calls((await read(entry)).main);
+    expect(got).toHaveLength(3);
+    expect(got[0].model).toBe("gemini-3.5-pro");
+    expect(got[0].effort?.toLowerCase()).toBe("high");
+    expect(got[1].model).toBe("gemini-3.5-flash");
+    expect(got[1].effort?.toLowerCase()).toBe("medium");
+    expect(got[2].model).toBe("gemini-3.5-flash-lite");
+    expect(empty(got[2].effort)).toBeNull();
+  });
+
+  it("readChat reads Antigravity tokens, context and call times from the .db, with cache-write empty and thinking from 1.4.9", async () => {
+    agyDb(agyFile("antigravity", "ag-2"), {
+      steps: [
+        { idx: 0, type: 14 },
+        { idx: 1, type: 15, time: 1 },
+        { idx: 2, type: 15, time: 4 },
+      ],
+      gens: [
+        {
+          model: "gemini-3.8-flash",
+          input: 1000,
+          output: 40,
+          cacheRead: 4000,
+          thinking: 7,
+          steps: [1],
+        },
+        { model: "gemini-3.8-flash", input: 200, output: 60, cacheRead: 5000, steps: [2] },
+      ],
+    });
+    const [entry] = await list("antigravity");
+    const got = calls((await read(entry)).main);
+    expect(got).toHaveLength(2);
+    expect(got[0].tokens).toMatchObject({ input: 1000, output: 40, cacheRead: 4000, thinking: 7 });
+    expect(empty(got[0].tokens?.cacheWrite)).toBeNull();
+    expect(got[1].tokens).toMatchObject({ input: 200, output: 60, cacheRead: 5000 });
+    expect(empty(got[1].tokens?.cacheWrite)).toBeNull();
+    // Context is input + cache-read.
+    expect(got.map(ctxOf)).toEqual([5000, 5200]);
+    expect(got.map((r) => r.time)).toEqual([ms(1), ms(4)]);
+  });
+
+  const brief = (text: string) => pb([114, pb([4, pb([3, "ag-spawner"], [4, text])])]);
+  const childSteps = (text: string): Step[] => [
+    { idx: 0, type: 14 },
+    { idx: 1, type: 101, pay: brief(text) },
+    { idx: 2, type: 15 },
+  ];
+  const oneGen: Gen = { model: "gemini-3.5-flash", input: 10, output: 1, cacheRead: 1, steps: [2] };
+
+  function makeSpawnerTree() {
+    agyDb(agyFile("antigravity", "ag-manager"), {
+      steps: [
+        { idx: 0, type: 14 },
+        { idx: 1, type: 15 },
+      ],
+      gens: [{ ...oneGen, steps: [1] }],
+    });
+    agyDb(agyFile("antigravity", "ag-spawner"), {
+      steps: [
+        { idx: 0, type: 14 },
+        { idx: 1, type: 15 },
+      ],
+      gens: [{ ...oneGen, steps: [1] }],
+    });
+    const agent = (n: string) => `/repo/.agents/plugins/bkit/agents/${n}.md`;
+    const briefs: Record<string, string> = {
+      "ag-c1": `Read ${agent("bkit-build-tests")} and write the tests.`,
+      "ag-c2": "Do the thing, no agent file named.",
+      "ag-c3": `Read ${agent("bkit-plan-generate")} then ${agent("bkit-plan-review")}.`,
+    };
+    for (const [id, text] of Object.entries(briefs))
+      agyDb(agyFile("antigravity", id), {
+        steps: childSteps(text),
+        gens: [oneGen],
+        // The summaries point at the manager chat; they are not the spawner.
+        parentSummary: "ag-manager",
+      });
+  }
+
+  it("readChat names an Antigravity subagent's agent from the one bkit agent path in its brief, and none when the brief names none or several", async () => {
+    makeSpawnerTree();
+    const entries = await list("antigravity");
+    const spawner = entries.find((e) => e.id === "ag-spawner") as Entry;
+    const { subs } = await read(spawner);
+    expect(subs).toHaveLength(3);
+    const agents = subs.map((s) => s.agent);
+    expect(agents.filter((a) => a === "bkit-build-tests")).toHaveLength(1);
+    expect(agents.filter((a) => a === null)).toHaveLength(2);
+  });
+
+  it("listChats folds an Antigravity subagent under the chat its step 1 sender 114.4.3 names, not under the manager chat", async () => {
+    makeSpawnerTree();
+    const entries = await list("antigravity");
+    expect(entries.map((e) => e.id).sort()).toEqual(["ag-manager", "ag-spawner"]);
+    expect((await read(entries.find((e) => e.id === "ag-manager") as Entry)).subs).toHaveLength(0);
+    expect((await read(entries.find((e) => e.id === "ag-spawner") as Entry)).subs).toHaveLength(3);
+  });
+
+  it("listChats lists Antigravity chats under all three roots once each and skips .pb files", async () => {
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
+    agyDb(agyFile("antigravity", "ag-a"), { steps, gens: [plain] });
+    agyDb(agyFile("antigravity-cli", "ag-b"), { steps, gens: [plain] });
+    agyDb(agyFile("antigravity-ide", "ag-c"), { steps, gens: [plain] });
+    // The same chat under two roots.
+    agyDb(agyFile("antigravity", "ag-c"), { steps, gens: [plain] });
+    fs.writeFileSync(
+      path.join(home, ".gemini", "antigravity", "conversations", "ag-old.pb"),
+      Buffer.from([1, 2, 3]),
+    );
+    const appData = path.join(tmp, "app-data");
+    agyDb(path.join(appData, "conversations", "ag-e.db"), { steps, gens: [plain] });
+
+    const entries = await withEnv("ANTIGRAVITY_APP_DATA_DIR", appData, () => list("antigravity"));
+    expect(entries.map((e) => e.id).sort()).toEqual(["ag-a", "ag-b", "ag-c", "ag-e"]);
+  });
+
+  it("readChat falls back to the Antigravity transcript's PLANNER_RESPONSE.model for model and effort when the .db cannot be read", async () => {
+    const id = "ag-t";
+    fs.mkdirSync(path.dirname(agyFile("antigravity", id)), { recursive: true });
+    fs.writeFileSync(agyFile("antigravity", id), "this is not a database");
+    const logs = path.join(
+      home,
+      ".gemini",
+      "antigravity",
+      "brain",
+      id,
+      ".system_generated",
+      "logs",
+    );
+    fs.mkdirSync(logs, { recursive: true });
+    fs.writeFileSync(
+      path.join(logs, "transcript.jsonl"),
+      line({ type: "SYSTEM_MESSAGE", created_at: at(0), content: "system" }) +
+        line({
+          type: "PLANNER_RESPONSE",
+          created_at: at(1),
+          model: "gemini-3.5-pro-high",
+          input_tokens: 300,
+          cache_read_tokens: 700,
+        }) +
+        line({
+          type: "PLANNER_RESPONSE",
+          created_at: at(2),
+          model: "gemini-3.5-flash-lite",
+          input_tokens: 10,
+          cache_read_tokens: 20,
+        }),
+    );
+    const entries = await list("antigravity");
+    expect(entries.map((e) => e.id)).toEqual([id]);
+    const got = calls((await read(entries[0])).main);
+    expect(got).toHaveLength(2);
+    expect(got[0].model).toBe("gemini-3.5-pro");
+    expect(got[0].effort?.toLowerCase()).toBe("high");
+    expect(got[0].time).toBe(ms(1));
+    expect(ctxOf(got[0])).toBe(1000);
+    expect(got[1].model).toBe("gemini-3.5-flash-lite");
+    expect(empty(got[1].effort)).toBeNull();
+  });
+});
+
+// One place for every host's chat-file location ------------------------------------------------
+
+describe("shared/chats: the only reader", () => {
+  it("no engine or harvest file outside shared/chats.ts names a host's chat-file location", () => {
+    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
+    const LOCATIONS = [
+      /system_generated/,
+      /rollout-/,
+      /opencode\.db/,
+      /state\.vscdb/,
+      /agent-transcripts/,
+      /"subagents"\s*\)/,
+      /"brain"/,
+      /"conversations"/,
+    ];
+    const hits = chatLocationHits(root, [".bkit/core/engine", "scripts/harvest"], LOCATIONS);
+    expect(hits).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
new file mode 100644
index 000000000..697a6ac37
--- /dev/null
+++ b/.bkit/core/engine/shared/chats.ts
@@ -0,0 +1,1638 @@
+// shared/chats.ts — the one reader of every host's chat files.
+//
+// `listChats` finds the chats on the machine (or the chats of one run) and `readChat` turns one
+// chat into records: model calls with model, effort, agent, time and tokens, tool calls and
+// results, and the events the harvest counts. Claude Code, Codex, OpenCode, Cursor and
+// Antigravity are read from the files each keeps. A value a host's files do not hold is null.
+// Everything reads synchronously; `listChats`, `readChat` and `openDb` wrap the synchronous
+// readers in promises for async callers.
+
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { fileURLToPath, pathToFileURL } from "node:url";
+import { zstdDecompressSync } from "node:zlib";
+import type { DatabaseSync } from "node:sqlite";
+
+import { parseJson, readDirNames, readJsonFile, statPath } from "./json.js";
+
+// Records -----------------------------------------------------------------------------------------
+
+export type Platform = "claude-code" | "codex" | "opencode" | "cursor" | "antigravity";
+export const PLATFORMS: readonly Platform[] = [
+  "claude-code",
+  "codex",
+  "opencode",
+  "cursor",
+  "antigravity",
+];
+
+/** Token counts of one model call; each is null when the host does not keep it. */
+export interface Tokens {
+  input: number | null;
+  cacheWrite: number | null;
+  cacheRead: number | null;
+  output: number | null;
+  thinking: number | null;
+}
+
+export interface ModelCall {
+  kind: "model-call";
+  id: string;
+  /** Unix ms the model was called; null when the host does not record it. */
+  time: number | null;
+  model: string | null;
+  effort: string | null;
+  agent: string | null;
+  /** Null when the host keeps no counts for the call. */
+  tokens: Tokens | null;
+}
+
+export type ChatRecord =
+  | {
+      kind: "meta";
+      cwd: string | null;
+      hostVersion: string | null;
+      entrypoint: string | null;
+      slugHint: string | null;
+    }
+  | { kind: "time"; time: number }
+  | ModelCall
+  | { kind: "text"; id: string | null; chars: number }
+  | {
+      kind: "tool-call";
+      id: string | null;
+      name: string;
+      shell: string | null;
+      readPath: string | null;
+      partial: boolean;
+    }
+  | { kind: "tool-result"; id: string | null; isError: boolean; output: unknown }
+  | { kind: "close-output"; text: string }
+  | { kind: "user-text"; text: string; time: number | null }
+  | { kind: "skill-call"; skill: string | null; args: string | null; time: number | null }
+  | { kind: "summary-text"; text: string }
+  | { kind: "compaction" };
+
+export type ChatLink = "read" | "matched";
+
+/** The run a caller wants the chats of. */
+export interface RunQuery {
+  repo?: string;
+  issue?: number | null;
+  start?: number;
+  end?: number;
+  /** Chat fingerprints the run's `session` rows hold. */
+  sessions: readonly string[];
+  /** The host's own chat id; a subagent's id leads to its main chat. */
+  chat?: { platform: string; id: string };
+}
+
+export interface ListOptions {
+  platforms?: readonly string[];
+  run?: RunQuery;
+  /** Claude Code's config folder, instead of `CLAUDE_CONFIG_DIR` or `~/.claude`. */
+  claudeDir?: string;
+  /** The one Antigravity app-data folder to read, instead of the default roots. */
+  antigravityDir?: string;
+}
+
+interface Member {
+  id: string;
+  agent: string | null;
+  read: () => ChatRecord[];
+}
+
+export interface ChatEntry {
+  platform: Platform;
+  /** The main chat's id. */
+  id: string;
+  files: number;
+  bytes: number;
+  /** Newest write to the chat's files (Infinity while the host still writes it). */
+  mtime: number;
+  cwd: () => string | null;
+  link?: ChatLink;
+  /** The ids of the main chat and each subagent chat. */
+  ids: readonly string[];
+  /** The main chat first, then its subagents. */
+  members: readonly Member[];
+}
+
+export interface ChatContents {
+  main: ChatRecord[];
+  subs: Array<{ agent: string | null; records: ChatRecord[] }>;
+}
+
+// Small helpers -----------------------------------------------------------------------------------
+
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const str = (v: unknown): string | null => (typeof v === "string" ? v : null);
+const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
+const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
+const msOf = (v: unknown): number => (typeof v === "string" ? Date.parse(v) : NaN);
+const finite = (n: number): number | null => (Number.isFinite(n) ? n : null);
+const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
+
+export const chatFingerprint = (platform: string, id: string): string =>
+  `fp:${createHash("sha256").update(`${platform}:${id}`).digest("hex").slice(0, 12)}`;
+
+function textOf(content: unknown): string {
+  if (typeof content === "string") return content;
+  return arr(content)
+    .filter((b): b is Obj => isObj(b) && b.type === "text")
+    .map((b) => str(b.text) ?? "")
+    .join(" ");
+}
+
+const partsText = (content: unknown): string =>
+  arr(content)
+    .map((c) => (typeof c === "string" ? c : (str(isObj(c) ? c.text : null) ?? "")))
+    .join(" ");
+
+const jsonOr = (s: string, fallback: Obj = {}): Obj => {
+  const r = parseJson(s);
+  return r.ok && isObj(r.value) ? r.value : fallback;
+};
+
+function readBytes(file: string): Buffer | null {
+  try {
+    return fs.readFileSync(file);
+  } catch {
+    // Missing or unreadable: the caller reads no records.
+    return null;
+  }
+}
+
+function textBytes(buf: Buffer, compressed: boolean): string | null {
+  try {
+    return (compressed ? zstdDecompressSync(buf) : buf).toString("utf8");
+  } catch {
+    // Not valid zstd: the caller reads no records.
+    return null;
+  }
+}
+
+function parseLines(text: string): Obj[] {
+  const out: Obj[] = [];
+  for (const line of text.split("\n")) {
+    if (line.trim() === "") continue;
+    const r = parseJson(line);
+    if (r.ok && isObj(r.value)) out.push(r.value);
+  }
+  return out;
+}
+
+/** Every line of a JSONL file, plain or zstd-compressed (`.zst`), that parses to an object. */
+export function jsonLines(file: string): Obj[] {
+  const buf = readBytes(file);
+  const text = buf === null ? null : textBytes(buf, file.endsWith(".zst"));
+  return text === null ? [] : parseLines(text);
+}
+
+/** The first `max` objects of a JSONL file; a plain file is read only as far as they need. */
+function headLines(file: string, max: number): Obj[] {
+  if (file.endsWith(".zst")) return jsonLines(file).slice(0, max);
+  let fd: number;
+  try {
+    fd = fs.openSync(file, "r");
+  } catch {
+    // Missing or unreadable: no lines.
+    return [];
+  }
+  try {
+    const buf = Buffer.alloc(1 << 20);
+    const n = fs.readSync(fd, buf, 0, buf.length, 0);
+    return parseLines(buf.subarray(0, n).toString("utf8")).slice(0, max);
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+/** Every file under `dir` whose name passes `test`. */
+function walkFiles(dir: string, test: (name: string) => boolean, out: string[] = []): string[] {
+  const names = readDirNames(dir);
+  if (!names.ok) return out;
+  for (const name of names.names) {
+    const p = path.join(dir, name);
+    const st = statPath(p, true);
+    if (!st.ok) continue;
+    if (st.stats.isDirectory()) walkFiles(p, test, out);
+    else if (test(name)) out.push(p);
+  }
+  return out;
+}
+
+const sizeOf = (file: string) => {
+  const st = statPath(file, true);
+  return st.ok ? { size: st.stats.size, mtime: st.stats.mtimeMs } : null;
+};
+
+// SQLite ------------------------------------------------------------------------------------------
+
+type SqliteModule = typeof import("node:sqlite");
+let sqliteModule: SqliteModule | null | undefined;
+function sqlite(): SqliteModule | null {
+  if (sqliteModule === undefined) {
+    sqliteModule = process.getBuiltinModule("node:sqlite") ?? null;
+  }
+  return sqliteModule;
+}
+
+const dbCopies = new Map<string, string>();
+const dbTempDirs: string[] = [];
+let cleanupArmed = false;
+
+/**
+ * Opens a copy of a host's SQLite file read-only; null when it cannot be opened. The database and
+ * its `-wal` are copied into a temp folder first, so the host's folder stays as it was and rows
+ * still in the `-wal` are read.
+ */
+export function openDbSync(file: string): DatabaseSync | null {
+  const mod = sqlite();
+  if (mod === null) return null;
+  const st = statPath(file, true);
+  if (!st.ok || !st.stats.isFile()) return null;
+  const wal = statPath(`${file}-wal`, true);
+  const walSize = wal.ok ? wal.stats.size : 0;
+  const key = [file, st.stats.size, st.stats.mtimeMs, walSize, wal.ok ? wal.stats.mtimeMs : 0].join(
+    "|",
+  );
+  let copy = dbCopies.get(key);
+  if (copy === undefined || !fs.existsSync(copy)) {
+    try {
+      const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-chats-db-"));
+      dbTempDirs.push(dir);
+      copy = path.join(dir, path.basename(file));
+      fs.copyFileSync(file, copy);
+      if (walSize > 0) fs.copyFileSync(`${file}-wal`, `${copy}-wal`);
+    } catch {
+      // The copy failed (disk, permissions): the database counts as unreadable.
+      return null;
+    }
+    dbCopies.set(key, copy);
+    if (!cleanupArmed) {
+      cleanupArmed = true;
+      process.once("exit", () => {
+        for (const d of dbTempDirs) fs.rmSync(d, { recursive: true, force: true });
+      });
+    }
+  }
+  try {
+    const url = pathToFileURL(copy);
+    url.search = "mode=ro";
+    const db = new mod.DatabaseSync(url, { readOnly: true });
+    db.prepare("select 1 from sqlite_master limit 1").all();
+    return db;
+  } catch {
+    // Not a database, or one SQLite cannot read: the host counts as having no chat here.
+    return null;
+  }
+}
+
+export function openDb(file: string): Promise<DatabaseSync | null> {
+  return Promise.resolve(openDbSync(file));
+}
+
+const tableNames = (db: DatabaseSync): Set<string> =>
+  new Set(
+    db
+      .prepare("select name from sqlite_master where type = 'table'")
+      .all()
+      .map((r) => String(r.name)),
+  );
+
+const bytesOf = (v: unknown): Buffer | null => (v instanceof Uint8Array ? Buffer.from(v) : null);
+
+// Protobuf ----------------------------------------------------------------------------------------
+
+/** Wire fields of one protobuf message as [field, value] (Buffer or number); null if `buf` is not one. */
+export function pbFields(buf: Buffer): Array<[number, Buffer | number]> | null {
+  const out: Array<[number, Buffer | number]> = [];
+  let i = 0;
+  const varint = (): number => {
+    let r = 0;
+    let s = 1;
+    let x: number;
+    do {
+      if (i >= buf.length) return -1;
+      x = buf[i++];
+      r += (x & 0x7f) * s;
+      s *= 128;
+    } while (x & 0x80);
+    return r;
+  };
+  while (i < buf.length) {
+    const k = varint();
+    if (k < 0) return null;
+    const f = Math.floor(k / 8);
+    const w = k % 8;
+    if (f === 0) return null;
+    if (w === 0) {
+      const v = varint();
+      if (v < 0) return null;
+      out.push([f, v]);
+    } else if (w === 2) {
+      const l = varint();
+      if (l < 0 || i + l > buf.length) return null;
+      out.push([f, buf.subarray(i, i + l)]);
+      i += l;
+    } else if (w === 1) i += 8;
+    else if (w === 5) i += 4;
+    else return null;
+    if (i > buf.length) return null;
+  }
+  return out;
+}
+
+/** Every value at a dotted field path (`"28.21.1"`), descending into nested messages. */
+export function pbAll(buf: Buffer, p: string): Array<Buffer | number> {
+  let cur: Array<Buffer | number> = [Buffer.from(buf)];
+  for (const f of p.split(".").map(Number)) {
+    cur = cur.flatMap((b) =>
+      Buffer.isBuffer(b) ? (pbFields(b) ?? []).filter(([g]) => g === f).map(([, v]) => v) : [],
+    );
+  }
+  return cur;
+}
+const pbStr = (buf: Buffer | null, p: string): string | null => {
+  const v = buf && pbAll(buf, p)[0];
+  return Buffer.isBuffer(v) ? v.toString("utf8") : null;
+};
+const pbNum = (buf: Buffer | null, p: string): number | null => {
+  const v = buf && pbAll(buf, p)[0];
+  return typeof v === "number" ? v : null;
+};
+/** {1: seconds, 2: nanoseconds} → ms. */
+const pbTime = (buf: Buffer | null, p: string): number => {
+  const s = pbNum(buf, `${p}.1`);
+  return s === null ? NaN : s * 1000 + Math.floor((pbNum(buf, `${p}.2`) ?? 0) / 1e6);
+};
+const fileOf = (uri: string | null): string | null => {
+  if (uri === null) return null;
+  return uri.startsWith("file:") ? fileURLToPath(uri) : uri;
+};
+
+// Workflow starts ---------------------------------------------------------------------------------
+
+/** A workflow's name after `bkit-`; `bkit-build-plan-tasks` (an agent) is not one. */
+const WF_NAME = String.raw`(design|plan|build|debug|ship|auto)(?![\w-])`;
+/** The rest of the line, up to the next workflow start on it. */
+const UNTIL_NEXT = String.raw`((?:(?!\[?[/$]bkit-)[^\n])*)`;
+/** Claude Code's slash command, anywhere in the message; `<command-args>` is optional. */
+export const CMD_BLOCK = new RegExp(
+  String.raw`<command-name>/bkit-${WF_NAME}</command-name>(?:\s*<command-args>([\s\S]*?)</command-args>)?`,
+  "g",
+);
+/** Codex's skill link, anywhere in the prompt: `[$bkit-build](…/SKILL.md) #1301`. */
+export const SKILL_LINK = new RegExp(String.raw`\[\$bkit-${WF_NAME}\]\([^)]*\)${UNTIL_NEXT}`, "g");
+/**
+ * A typed `/bkit-debug #826` or `$bkit-plan 650`, anywhere in the prompt: after whitespace or `(`
+ * (not inside backticks or a path), followed by a reference or ending its line. Prose such as
+ * "the /bkit-ship workflow" is neither.
+ */
+export const TYPED_CMD = new RegExp(
+  String.raw`(?<![^\s(])[/$]bkit-${WF_NAME}(?:[ \t]+((?:#?\d|https?://|[\w.-]+/[\w.-])${UNTIL_NEXT.slice(1, -1)})|[ \t]*(?=\n|$))`,
+  "g",
+);
+/** `bkit-build` or `<plugin>:bkit-build`, as a Skill tool call names it. */
+export const SKILL_NAME = new RegExp(String.raw`^(?:[\w-]+:)?bkit-${WF_NAME}$`);
+const SESSION_PROMPT = /\*\*Session prompt:\*\*\s*([^\n]*)/;
+const WORKFLOW_HEADING =
+  /^# (?:(Design|Plan|Build|Debug|Ship) Feature \(Workflow \d\/\d\)|(Auto))\s*$/m;
+const CURSOR_CMD = /--- Cursor Command: bkit-([a-z-]+) ---/;
+const MANAGED_MARKER = /<!-- bkit:managed v(\d+\.\d+\.\d+[\w.-]*)/;
+const ISSUE_REFS = [
+  /^[\s`]*#?(\d+)\b/,
+  /(?:^|[\s(`])#(\d+)\b/,
+  /\/issues\/(\d+)\b/,
+  /(?:^|\s)[\w.-]+\/(\d+)-[\w.-]/,
+];
+
+/**
+ * The issue a workflow start's arguments name: a leading `#N` or `N`, a later `#N`, an issue URL,
+ * or a `type/N-slug` branch. A PR or CI run link names none: null.
+ */
+export function issueRef(args: string | null | undefined): number | null {
+  for (const re of ISSUE_REFS) {
+    const m = (args ?? "").match(re);
+    if (m) return Number(m[1]);
+  }
+  return null;
+}
+
+/**
+ * `{text: "/bkit-<workflow> <n>", version}` for a prompt that is an expanded workflow command,
+ * else null. `version` is the bkit version stamped in the command's managed marker.
+ */
+export function expandedCommand(s: string): { text: string; version: string | null } | null {
+  let wf = s.match(CURSOR_CMD)?.[1] ?? null;
+  let args = s.match(/<user_query>\s*([\s\S]*?)<\/user_query>/)?.[1] ?? "";
+  if (!wf) {
+    const h = s.match(WORKFLOW_HEADING);
+    const sp = s.match(SESSION_PROMPT);
+    if (!h || !sp) return null;
+    wf = (h[1] ?? h[2]).toLowerCase();
+    args = sp[1];
+  }
+  const n = args.match(/#?(\d+)/)?.[1];
+  return {
+    text: n ? `/bkit-${wf} ${n}` : `/bkit-${wf}`,
+    version: s.match(MANAGED_MARKER)?.[1] ?? null,
+  };
+}
+
+/** Each workflow a typed or expanded prompt starts, as `[workflow, arguments]`. */
+export function promptStarts(s: string): Array<[string, string | undefined]> {
+  const text = expandedCommand(s)?.text ?? s;
+  const out: Array<[string, string | undefined]> = [];
+  for (const re of [CMD_BLOCK, SKILL_LINK, TYPED_CMD])
+    for (const m of text.matchAll(re)) out.push([m[1], m[2]]);
+  return out;
+}
+
+/** The issues the chat's `/bkit-*` workflow starts name. */
+export function chatIssues(records: readonly ChatRecord[]): number[] {
+  const out: number[] = [];
+  for (const r of records) {
+    if (r.kind === "user-text") {
+      for (const [, args] of promptStarts(r.text)) {
+        const n = issueRef(args);
+        if (n !== null) out.push(n);
+      }
+    } else if (r.kind === "skill-call" && SKILL_NAME.test(r.skill ?? "")) {
+      const n = issueRef(r.args);
+      if (n !== null) out.push(n);
+    }
+  }
+  return out;
+}
+
+/**
+ * The runs a chat worked on: one whose `session` rows name the chat, or one of the chat's repo
+ * whose issue the chat ran and whose window overlaps the chat.
+ */
+export function chatRuns<I extends string | number, R extends string>(
+  chat: { key: string; repo: R; issues: readonly I[]; start: number; end: number },
+  runs: ReadonlyArray<{
+    sessions: readonly string[];
+    issue: I | null;
+    repo: R;
+    start: number;
+    end: number;
+  }>,
+) {
+  const fp = `fp:${createHash("sha256").update(chat.key).digest("hex").slice(0, 12)}`;
+  return runs.filter(
+    (r) =>
+      r.sessions.includes(fp) ||
+      (r.issue !== null &&
+        r.repo === chat.repo &&
+        chat.issues.includes(r.issue) &&
+        chat.start <= r.end &&
+        chat.end >= r.start),
+  );
+}
+
+// Record builder ----------------------------------------------------------------------------------
+
+class Out {
+  readonly records: ChatRecord[] = [];
+  private seen = { cwd: false, hostVersion: false, entrypoint: false };
+
+  at(ms: number): void {
+    if (Number.isFinite(ms)) this.records.push({ kind: "time", time: ms });
+  }
+
+  /** A meta record for each field not seen yet. */
+  meta(m: {
+    cwd?: string | null;
+    hostVersion?: string | null;
+    entrypoint?: string | null;
+    slugHint?: string | null;
+  }): void {
+    const fresh = {
+      cwd: this.seen.cwd ? null : (m.cwd ?? null),
+      hostVersion: this.seen.hostVersion ? null : (m.hostVersion ?? null),
+      entrypoint: this.seen.entrypoint ? null : (m.entrypoint ?? null),
+      slugHint: m.slugHint ?? null,
+    };
+    if (fresh.cwd !== null) this.seen.cwd = true;
+    if (fresh.hostVersion !== null) this.seen.hostVersion = true;
+    if (fresh.entrypoint !== null) this.seen.entrypoint = true;
+    if (Object.values(fresh).some((v) => v !== null)) this.records.push({ kind: "meta", ...fresh });
+  }
+
+  call(c: Partial<ModelCall> & { id: string }): ModelCall {
+    const rec: ModelCall = {
+      kind: "model-call",
+      time: null,
+      model: null,
+      effort: null,
+      agent: null,
+      tokens: null,
+      ...c,
+    };
+    this.records.push(rec);
+    return rec;
+  }
+
+  text(id: string | null, chars: number): void {
+    this.records.push({ kind: "text", id, chars });
+  }
+
+  tool(
+    id: string | null,
+    name: string,
+    o: { shell?: string | null; readPath?: string | null; partial?: boolean } = {},
+  ): void {
+    this.records.push({
+      kind: "tool-call",
+      id,
+      name,
+      shell: o.shell ?? null,
+      readPath: o.readPath ?? null,
+      partial: o.partial ?? false,
+    });
+  }
+
+  result(id: string | null, isError: boolean, output?: unknown): void {
+    this.records.push({ kind: "tool-result", id, isError, output });
+  }
+
+  user(text: string, time: number | null = null): void {
+    this.records.push({ kind: "user-text", text, time });
+  }
+
+  skill(skill: string | null, args: string | null, time: number | null): void {
+    this.records.push({ kind: "skill-call", skill, args, time });
+  }
+
+  summary(text: string): void {
+    this.records.push({ kind: "summary-text", text });
+  }
+
+  compaction(): void {
+    this.records.push({ kind: "compaction" });
+  }
+}
+
+// Grouping ----------------------------------------------------------------------------------------
+
+interface Raw {
+  id: string;
+  parent: string | null;
+  agent: string | null;
+  size: number;
+  mtime: number;
+  cwd: () => string | null;
+  read: () => ChatRecord[];
+}
+
+/** Chats from host entries: a subagent folds into the main chat its parent chain leads to. */
+function groupByRoot(platform: Platform, raws: Raw[]): ChatEntry[] {
+  const byId = new Map(raws.map((e) => [e.id, e]));
+  const rootOf = (e: Raw): Raw => {
+    const seen = new Set<string>();
+    while (e.parent !== null && byId.has(e.parent) && !seen.has(e.id)) {
+      seen.add(e.id);
+      e = byId.get(e.parent) as Raw;
+    }
+    return e;
+  };
+  const groups = new Map<string, { root: Raw; kids: Raw[] }>();
+  for (const e of raws) {
+    const root = rootOf(e);
+    const g = groups.get(root.id) ?? { root, kids: [] };
+    groups.set(root.id, g);
+    if (e !== root) g.kids.push(e);
+  }
+  return [...groups.values()].map(({ root, kids }) => {
+    const all = [root, ...kids];
+    return {
+      platform,
+      id: root.id,
+      files: all.length,
+      bytes: all.reduce((a, e) => a + e.size, 0),
+      mtime: Math.max(...all.map((e) => e.mtime)),
+      cwd: root.cwd,
+      ids: all.map((e) => e.id),
+      members: all.map((e) => ({
+        id: e.id,
+        agent: e === root ? null : e.agent,
+        read: e.read,
+      })),
+    };
+  });
+}
+
+// Claude Code: <config>/projects/<project>/<session>.jsonl + <session>/subagents/*.jsonl ---------
+
+function claudeRecords(file: string): ChatRecord[] {
+  const o = new Out();
+  const calls = new Map<string, ModelCall>();
+  for (const d of jsonLines(file)) {
+    const ts = msOf(d.timestamp);
+    o.at(ts);
+    o.meta({ cwd: str(d.cwd), hostVersion: str(d.version), entrypoint: str(d.entrypoint) });
+    if (d.type === "system" && d.subtype === "compact_boundary") {
+      o.compaction();
+      continue;
+    }
+    const m = d.message;
+    if (!isObj(m)) continue;
+    const content = arr(m.content);
+    if (d.type === "assistant") {
+      const id = str(m.id);
+      // `<synthetic>`: a message Claude Code wrote itself (an API error notice), not a model call.
+      if (id === null || id === "" || m.model === "<synthetic>") continue;
+      const u = isObj(m.usage) ? m.usage : null;
+      const tokens: Tokens | null = u && {
+        input: num(u.input_tokens),
+        cacheWrite: num(u.cache_creation_input_tokens),
+        cacheRead: num(u.cache_read_input_tokens),
+        output: num(u.output_tokens),
+        thinking: null,
+      };
+      const seen = calls.get(id);
+      if (seen) {
+        if (tokens) seen.tokens = tokens;
+      } else {
+        calls.set(
+          id,
+          o.call({
+            id,
+            time: finite(ts),
+            model: str(m.model) ?? str(d.requestedModel),
+            effort: str(d.effort),
+            tokens,
+          }),
+        );
+      }
+      for (const b of content) {
+        if (!isObj(b)) continue;
+        if (b.type === "text") o.text(id, (str(b.text) ?? "").length);
+        else if (b.type === "thinking") o.text(id, (str(b.thinking) ?? "").length);
+        else if (b.type === "tool_use") {
+          const input = isObj(b.input) ? b.input : {};
+          o.text(id, JSON.stringify(input).length);
+          const name = str(b.name) ?? "?";
+          o.tool(str(b.id), name, {
+            shell: name === "Bash" ? (str(input.command) ?? "") : null,
+            readPath: name === "Read" ? (str(input.file_path) ?? "") : null,
+            partial: input.offset !== undefined || input.limit !== undefined,
+          });
+          if (name === "Skill") o.skill(str(input.skill), str(input.args), finite(ts));
+        }
+      }
+    } else if (d.type === "user") {
+      if (d.isCompactSummary) {
+        o.summary(textOf(m.content));
+        continue;
+      }
+      let hadResult = false;
+      for (const b of content) {
+        if (!isObj(b) || b.type !== "tool_result") continue;
+        hadResult = true;
+        o.result(str(b.tool_use_id), Boolean(b.is_error), b.content);
+      }
+      if (hadResult || d.isMeta) continue;
+      o.user(textOf(m.content), finite(ts));
+    }
+  }
+  return o.records;
+}
+
+/** The agent type a Claude Code subagent's `.meta.json` names. */
+function claudeAgent(file: string): string | null {
+  const meta = readJsonFile(file.slice(0, -".jsonl".length) + ".meta.json");
+  return meta.ok && isObj(meta.value) ? str(meta.value.agentType) : null;
+}
+
+function listClaude(home: string, opts: ListOptions): ChatEntry[] {
+  const config =
+    opts.claudeDir ??
+    (process.env.CLAUDE_CONFIG_DIR && home === os.homedir()
+      ? process.env.CLAUDE_CONFIG_DIR
+      : path.join(home, ".claude"));
+  const projects = path.join(config, "projects");
+  const top = readDirNames(projects);
+  if (!top.ok) return [];
+  const chats: ChatEntry[] = [];
+  for (const proj of top.names.sort()) {
+    const dir = path.join(projects, proj);
+    const names = readDirNames(dir);
+    if (!names.ok) continue;
+    const ids = new Set(
+      names.names.filter((n) => n.endsWith(".jsonl")).map((n) => n.slice(0, -".jsonl".length)),
+    );
+    // A run's chat can have subagent files and no main file.
+    if (opts.run)
+      for (const n of names.names)
+        if (SESSION_ID.test(n) && statPath(path.join(dir, n), true).ok) ids.add(n);
+    for (const sessionId of [...ids].sort()) {
+      const mainFile = path.join(dir, `${sessionId}.jsonl`);
+      const subDir = path.join(dir, sessionId, "subagents");
+      const subNames = readDirNames(subDir);
+      const subFiles = (subNames.ok ? subNames.names : [])
+        .filter((s) => s.endsWith(".jsonl"))
+        .sort()
+        .map((s) => path.join(subDir, s));
+      let bytes = 0;
+      let mtime = 0;
+      for (const p of [mainFile, ...subFiles]) {
+        const st = sizeOf(p);
+        if (!st) continue;
+        bytes += st.size;
+        mtime = Math.max(mtime, st.mtime);
+      }
+      if (!fs.existsSync(mainFile) && subFiles.length === 0) continue;
+      chats.push({
+        platform: "claude-code",
+        id: sessionId,
+        files: 1 + subFiles.length,
+        bytes,
+        mtime,
+        cwd: () => str(headLines(mainFile, 200).find((d) => str(d.cwd))?.cwd),
+        ids: [sessionId],
+        members: [
+          { id: sessionId, agent: null, read: () => claudeRecords(mainFile) },
+          ...subFiles.map((file) => ({
+            id: `${sessionId}/${path.basename(file, ".jsonl")}`,
+            agent: claudeAgent(file),
+            read: () => claudeRecords(file),
+          })),
+        ],
+      });
+    }
+  }
+  return chats;
+}
+
+// Codex: $CODEX_HOME/sessions/YYYY/MM/DD/rollout-*.jsonl, subagents in their own files -----------
+
+const isRollout = (name: string) =>
+  name.startsWith("rollout-") && (name.endsWith(".jsonl") || name.endsWith(".jsonl.zst"));
+const SHELL_TOOLS = new Set([
+  "exec_command",
+  "shell",
+  "shell_command",
+  "local_shell",
+  "run_command",
+  "run_terminal_cmd",
+  "Shell",
+  "bash",
+]);
+const codexFailed = (out: string) =>
+  /Process exited with code [1-9]/.test(out) || /^Exit code: [1-9]/m.test(out);
+
+/** One Codex rollout file → records. One API response = one `token_count` event = one model call. */
+function codexRecords(file: string): ChatRecord[] {
+  const o = new Out();
+  const lines = jsonLines(file);
+  const first = lines[0];
+  const firstPayload = first && isObj(first.payload) ? first.payload : {};
+  // A subagent's file starts with a copy of its parent's history, up to this line.
+  const ordinal =
+    first?.type === "session_meta" ? (num(firstPayload.subagent_history_start_ordinal) ?? 0) : 0;
+  let model: string | null = null;
+  let effort: string | null = null;
+  let n = 0;
+  let lastTotal: unknown = null;
+  let assistantMsgs = 0;
+  let compacted = 0;
+  let contextCompacted = 0;
+  const prompts: Array<[string, number]> = [];
+  const userItems: Array<[string, number]> = [];
+  const id = () => `r${n}`;
+  for (const [i, d] of lines.entries()) {
+    if (i > 0 && i < ordinal) continue;
+    const ms = msOf(d.timestamp);
+    o.at(ms);
+    const p = isObj(d.payload) ? d.payload : {};
+    if (d.type === "session_meta")
+      o.meta({ cwd: str(p.cwd), hostVersion: str(p.cli_version), entrypoint: str(p.originator) });
+    else if (d.type === "turn_context") {
+      model = str(p.model) ?? model;
+      effort = str(p.effort) ?? effort;
+    } else if (d.type === "compacted") {
+      compacted++;
+      if (typeof p.message === "string") o.summary(p.message);
+    } else if (d.type === "event_msg") {
+      const info = isObj(p.info) ? p.info : null;
+      const u = info && isObj(info.last_token_usage) ? info.last_token_usage : null;
+      if (p.type === "token_count" && info && u) {
+        const total = isObj(info.total_token_usage)
+          ? info.total_token_usage.total_tokens
+          : undefined;
+        // The same response is sometimes reported twice in a row.
+        if (total !== undefined && total === lastTotal) continue;
+        lastTotal = total;
+        const cached = num(u.cached_input_tokens) ?? 0;
+        o.call({
+          id: id(),
+          time: finite(ms),
+          model,
+          effort,
+          tokens: {
+            input: Math.max(0, (num(u.input_tokens) ?? 0) - cached),
+            cacheWrite: num(u.cache_write_input_tokens),
+            cacheRead: cached,
+            output: num(u.output_tokens),
+            thinking: null,
+          },
+        });
+        n++;
+      } else if (p.type === "user_message" && typeof p.message === "string")
+        prompts.push([p.message, ms]);
+      else if (p.type === "context_compacted") contextCompacted++;
+    } else if (d.type === "response_item") {
+      if (p.type === "function_call" || p.type === "custom_tool_call") {
+        const raw = p.type === "function_call" ? (str(p.arguments) ?? "") : String(p.input ?? "");
+        const args = p.type === "function_call" ? jsonOr(raw) : {};
+        const cmd = args.cmd ?? args.command;
+        const name = str(p.name) ?? "?";
+        o.text(id(), raw.length);
+        o.tool(str(p.call_id), name, {
+          shell: SHELL_TOOLS.has(name) ? ([] as unknown[]).concat(cmd ?? []).join(" ") : null,
+        });
+      } else if (p.type === "local_shell_call") {
+        const action = isObj(p.action) ? p.action : {};
+        o.tool(str(p.call_id) ?? str(p.id) ?? `ls${n}`, "local_shell", {
+          shell: ([] as unknown[]).concat(action.command ?? []).join(" "),
+        });
+      } else if (p.type === "web_search_call") o.tool(str(p.id) ?? `ws${n}:${ms}`, "web_search");
+      else if (p.type === "function_call_output" || p.type === "custom_tool_call_output") {
+        const out = typeof p.output === "string" ? p.output : JSON.stringify(p.output ?? "");
+        o.result(str(p.call_id), codexFailed(out), out);
+      } else if (p.type === "message" && p.role === "assistant") {
+        assistantMsgs++;
+        o.text(id(), partsText(p.content).length);
+      } else if (p.type === "reasoning") o.text(id(), partsText(p.summary).length);
+      else if (p.type === "message" && p.role === "user") {
+        const s = partsText(p.content);
+        if (!s.trimStart().startsWith("<")) userItems.push([s, ms]);
+      }
+    }
+  }
+  // A rollout written before token counts were recorded: one model call per assistant message.
+  for (let i = 0; n === 0 && i < assistantMsgs; i++) o.call({ id: `a${i}`, model, effort });
+  // Chats saved without user_message events keep the prompts only as user items.
+  for (const [s, ms] of prompts.length ? prompts : userItems) o.user(s, finite(ms));
+  for (let i = 0; i < Math.max(compacted, contextCompacted); i++) o.compaction();
+  return o.records;
+}
+
+function listCodex(home: string): ChatEntry[] {
+  const codexHome =
+    process.env.CODEX_HOME && home === os.homedir()
+      ? process.env.CODEX_HOME
+      : path.join(home, ".codex");
+  const entries = new Map<string, Raw>();
+  for (const file of ["sessions", "archived_sessions"].flatMap((d) =>
+    walkFiles(path.join(codexHome, d), isRollout),
+  )) {
+    const head = headLines(file, 1)[0];
+    const meta = head?.type === "session_meta" && isObj(head.payload) ? head.payload : null;
+    const id = str(meta?.id);
+    if (!meta || !id) continue;
+    const st = sizeOf(file);
+    if (!st) continue;
+    // An archived copy of a chat still in sessions/: keep the bigger one.
+    if ((entries.get(id)?.size ?? -1) >= st.size) continue;
+    const sub = isObj(meta.source) ? meta.source.subagent : null;
+    const spawn = isObj(sub) && isObj(sub.thread_spawn) ? sub.thread_spawn : null;
+    const cwd = str(meta.cwd);
+    entries.set(id, {
+      id,
+      parent: str(meta.parent_thread_id) ?? str(spawn?.parent_thread_id),
+      agent:
+        str(spawn?.agent_role) ??
+        str(spawn?.agent_nickname) ??
+        (typeof sub === "string"
+          ? `codex-${sub}`
+          : isObj(sub) && typeof sub.other === "string"
+            ? `codex-${sub.other}`
+            : null),
+      size: st.size,
+      mtime: st.mtime,
+      cwd: () => cwd,
+      read: () => codexRecords(file),
+    });
+  }
+  return groupByRoot("codex", [...entries.values()]);
+}
+
+// OpenCode: ~/.local/share/opencode/opencode.db, tables session_v2 + session_message ------------
+
+const OPENCODE_SHELL = new Set(["bash", "shell"]);
+
+function opencodeRecords(
+  session: { cwd: string | null; version: string | null },
+  messages: Array<Record<string, unknown>>,
+): ChatRecord[] {
+  const o = new Out();
+  o.meta({ cwd: session.cwd, hostVersion: session.version, entrypoint: "opencode" });
+  for (const row of messages) {
+    const at = num(row.time_created) ?? NaN;
+    o.at(at);
+    const d = jsonOr(String(row.data ?? ""), {});
+    if (Object.keys(d).length === 0) continue;
+    if (row.type === "assistant") {
+      const id = str(d.id) ?? `m${String(row.seq)}`;
+      const tk = isObj(d.tokens) ? d.tokens : {};
+      const cache = isObj(tk.cache) ? tk.cache : {};
+      const model = isObj(d.model) ? d.model : {};
+      o.call({
+        id,
+        time: finite(at),
+        model: str(model.id),
+        effort: str(model.variant),
+        agent: str(d.agent),
+        tokens: {
+          input: num(tk.input),
+          cacheWrite: num(cache.write),
+          cacheRead: num(cache.read),
+          output: num(tk.output),
+          thinking: num(tk.reasoning),
+        },
+      });
+      for (const c of arr(d.content)) {
+        if (!isObj(c)) continue;
+        if (c.type === "text" || c.type === "reasoning") o.text(id, (str(c.text) ?? "").length);
+        if (c.type !== "tool") continue;
+        const st = isObj(c.state) ? c.state : {};
+        const input = isObj(st.input) ? st.input : {};
+        o.text(id, JSON.stringify(input).length);
+        const name = str(c.name) ?? "?";
+        const shell = OPENCODE_SHELL.has(name)
+          ? input.command
+          : name === "execute"
+            ? input.code
+            : undefined;
+        o.tool(str(c.id), name, {
+          shell: typeof shell === "string" ? shell : null,
+          readPath: name === "read" ? str(input.filePath) : null,
+          partial: input.offset !== undefined || input.limit !== undefined,
+        });
+        const exit = isObj(st.metadata) ? st.metadata.exit : undefined;
+        o.result(
+          str(c.id),
+          st.status === "error" || (shell !== undefined && typeof exit === "number" && exit !== 0),
+          partsText(st.content),
+        );
+      }
+    } else if (row.type === "user" && typeof d.text === "string") o.user(d.text, finite(at));
+    else if (row.type === "compaction") {
+      o.compaction();
+      if (typeof d.summary === "string") o.summary(d.summary);
+    }
+  }
+  return o.records;
+}
+
+function listOpencode(home: string): ChatEntry[] {
+  const db = openDbSync(path.join(home, ".local", "share", "opencode", "opencode.db"));
+  if (!db) return [];
+  const tables = tableNames(db);
+  if (!tables.has("session_v2") || !tables.has("session_message")) return [];
+  const msgStats = new Map(
+    db
+      .prepare(
+        "select session_id, min(time_created) first, max(time_updated) last, sum(length(data)) size from session_message group by session_id",
+      )
+      .all()
+      .map((r) => [String(r.session_id), r]),
+  );
+  const messages = db.prepare(
+    "select type, seq, time_created, data from session_message where session_id = ? and time_created >= ? order by seq",
+  );
+  const raws: Raw[] = [];
+  for (const s of db
+    .prepare(
+      "select id, parent_id, agent, directory, version, time_created, time_updated, time_idle from session_v2",
+    )
+    .all()) {
+    const id = String(s.id);
+    const m = msgStats.get(id);
+    if (!m) continue;
+    const created = num(s.time_created) ?? 0;
+    // A fork starts with a copy of the original's messages: read only the ones after the fork.
+    const since = (num(m.first) ?? 0) < created ? created : 0;
+    const cwd = str(s.directory);
+    raws.push({
+      id,
+      parent: str(s.parent_id),
+      agent: str(s.agent),
+      size: num(m.size) ?? 0,
+      mtime: Math.max(num(s.time_updated) ?? 0, num(s.time_idle) ?? 0, num(m.last) ?? 0),
+      cwd: () => cwd,
+      read: () => opencodeRecords({ cwd, version: str(s.version) }, messages.all(id, since)),
+    });
+  }
+  return groupByRoot("opencode", raws);
+}
+
+// Cursor: composer chats in globalStorage/state.vscdb, CLI chats in ~/.cursor/chats/*/*/store.db,
+// and plain transcripts in ~/.cursor/projects/*/agent-transcripts for chats whose state is gone --
+
+const CURSOR_SHELL = new Set(["Shell", "run_terminal_cmd"]);
+const userQuery = (s: string) => s.match(/<user_query>\s*([\s\S]*?)\s*<\/user_query>/)?.[1] ?? null;
+const EFFORT_SUFFIX = /-(minimal|low|medium|high|xhigh|max)(?:-fast)?$/;
+
+/** The 32-byte message hashes of a conversation-state protobuf, as hex. */
+const stateHashes = (buf: Buffer): string[] =>
+  (pbFields(buf) ?? [])
+    .filter(([f, v]) => f === 1 && Buffer.isBuffer(v) && v.length === 32)
+    .map(([, v]) => (v as Buffer).toString("hex"));
+
+/** Cursor tool name: MCP calls through CallDynamicTool get the `mcp__server` key other hosts use. */
+function cursorTool(name: unknown, args: Obj): string {
+  return name === "CallDynamicTool" && args.namespace
+    ? `mcp__${String(args.namespace)}__${str(args.toolName) ?? "?"}`
+    : (str(name) ?? "?");
+}
+
+/** Effort from the model name's suffix (`-fast` is not effort), else from the chat's model setting. */
+function cursorEffort(model: string | null, config: Obj): string | null {
+  const m = EFFORT_SUFFIX.exec(model ?? "");
+  if (m) return m[1];
+  const selected = arr(config.selectedModels).filter(isObj);
+  const hit =
+    selected.find((s) => s.modelId === model) ?? (selected.length === 1 ? selected[0] : null);
+  for (const p of arr(hit?.parameters))
+    if (isObj(p) && (p.id === "effort" || p.id === "reasoning_effort")) return str(p.value);
+  return null;
+}
+
+interface CursorChat {
+  cwd: string | null;
+  entrypoint: string | null;
+  model: string | null;
+  modelConfig: Obj;
+  start: number | null;
+  end: number | null;
+  load: (() => unknown[]) | null;
+  transcript: string | null;
+}
+
+/** One Cursor chat → records. Cursor records no token counts; times are the chat's first and last. */
+function cursorRecords(e: CursorChat): ChatRecord[] {
+  const o = new Out();
+  o.meta({ cwd: e.cwd, entrypoint: e.entrypoint });
+  o.at(e.start ?? NaN);
+  o.at(e.end ?? NaN);
+  let model = e.model;
+  let n = 0;
+  const call = (id: string) => o.call({ id, model, effort: cursorEffort(model, e.modelConfig) });
+  const user = (s: string) => {
+    if (s.includes("Your conversation was summarized")) {
+      o.compaction();
+      o.summary(s);
+    } else if (s.includes("<cursor_commands>")) o.user(s);
+    else {
+      const q = userQuery(s);
+      if (q) o.user(q);
+    }
+  };
+  if (e.load) {
+    for (const m of e.load()) {
+      if (!isObj(m)) continue;
+      const parts: unknown[] = Array.isArray(m.content)
+        ? m.content
+        : [{ type: "text", text: String(m.content ?? "") }];
+      const cursorOpts = (x: unknown) => {
+        const po = isObj(x) && isObj(x.providerOptions) ? x.providerOptions : {};
+        return isObj(po.cursor) ? po.cursor : {};
+      };
+      if (m.role === "assistant") {
+        const id = `a${n++}`;
+        model = str(parts.map((p) => cursorOpts(p).modelName).find((v) => v)) ?? model;
+        call(id);
+        for (const p of parts) {
+          if (!isObj(p)) continue;
+          if (p.type === "text" || p.type === "reasoning") o.text(id, (str(p.text) ?? "").length);
+          else if (p.type === "tool-call") {
+            const args = isObj(p.args) ? p.args : {};
+            o.text(id, JSON.stringify(args).length);
+            o.tool(str(p.toolCallId), cursorTool(p.toolName, args), {
+              shell: CURSOR_SHELL.has(String(p.toolName)) ? str(args.command) : null,
+              readPath: p.toolName === "Read" ? str(args.path) : null,
+              partial: args.offset !== undefined || args.limit !== undefined,
+            });
+          }
+        }
+      } else if (m.role === "tool") {
+        const hl = cursorOpts(m).highLevelToolCallResult;
+        const h = isObj(hl) ? hl : {};
+        const failed = Boolean(h.isError) || Boolean(isObj(h.output) && !("success" in h.output));
+        for (const p of parts)
+          if (isObj(p) && p.type === "tool-result") o.result(str(p.toolCallId), failed, p.result);
+      } else if (m.role === "user") {
+        if (cursorOpts(m).isSummary) {
+          o.compaction();
+          o.summary(partsText(parts));
+        } else user(partsText(parts));
+      }
+    }
+  } else if (e.transcript) {
+    // Transcripts keep only the messages: no model, no tool results, no times.
+    let u = 0;
+    for (const d of jsonLines(e.transcript)) {
+      const msg = isObj(d.message) ? d.message : {};
+      const parts = arr(msg.content);
+      if (d.role === "assistant") {
+        const id = `a${n++}`;
+        call(id);
+        for (const p of parts) {
+          if (!isObj(p)) continue;
+          if (p.type === "text") o.text(id, (str(p.text) ?? "").length);
+          else if (p.type === "tool_use") {
+            const args = isObj(p.input) ? p.input : {};
+            o.text(id, JSON.stringify(args).length);
+            o.tool(`${id}:${u++}`, cursorTool(p.name, args), {
+              shell: CURSOR_SHELL.has(String(p.name)) ? str(args.command) : null,
+              readPath: p.name === "Read" ? str(args.path) : null,
+              partial: args.offset !== undefined || args.limit !== undefined,
+            });
+          }
+        }
+      } else if (d.role === "user") user(partsText(parts));
+    }
+  }
+  return o.records;
+}
+
+interface CursorRaw extends Raw {
+  generating: boolean;
+}
+
+function listCursor(home: string): ChatEntry[] {
+  const transcripts = new Map<string, string>();
+  for (const file of walkFiles(path.join(home, ".cursor", "projects"), (n) =>
+    n.endsWith(".jsonl"),
+  )) {
+    if (file.includes(`${path.sep}agent-transcripts${path.sep}`))
+      transcripts.set(path.basename(file, ".jsonl"), file);
+  }
+  const entries = new Map<string, CursorRaw>();
+  const add = (
+    e: {
+      id: string;
+      parent: string | null;
+      agent: string | null;
+      size: number;
+      mtime: number;
+      generating?: boolean;
+    } & Omit<CursorChat, "transcript">,
+  ) => {
+    const t = transcripts.get(e.id) ?? null;
+    if (!e.load && !t) return;
+    const st = t ? sizeOf(t) : null;
+    const chat: CursorChat = { ...e, transcript: t };
+    entries.set(e.id, {
+      id: e.id,
+      parent: e.parent,
+      agent: e.agent,
+      size: e.size + (st?.size ?? 0),
+      mtime: e.generating ? Infinity : Math.max(e.mtime, st?.mtime ?? 0),
+      cwd: () => e.cwd,
+      read: () => cursorRecords(chat),
+      generating: Boolean(e.generating),
+    });
+  };
+
+  const db = openDbSync(
+    path.join(
+      home,
+      "Library",
+      "Application Support",
+      "Cursor",
+      "User",
+      "globalStorage",
+      "state.vscdb",
+    ),
+  );
+  if (db && tableNames(db).has("composerHeaders")) {
+    const kv = db.prepare("select value from cursorDiskKV where key = ?");
+    const value = (key: string): Buffer | null => bytesOf(kv.get(key)?.value);
+    for (const h of db
+      .prepare(
+        "select composerId, createdAt, lastUpdatedAt, isSubagent, subagentTypeName, value from composerHeaders",
+      )
+      .all()) {
+      const id = String(h.composerId);
+      const head = jsonOr(String(h.value ?? ""));
+      const data = jsonOr(value(`composerData:${id}`)?.toString() ?? "", {});
+      const conv = str(data.conversationState);
+      const state =
+        conv !== null && conv.startsWith("~") ? Buffer.from(conv.slice(1), "base64") : null;
+      const hashes = state ? stateHashes(state) : [];
+      const info = isObj(head.subagentInfo) ? head.subagentInfo : {};
+      const created = num(h.createdAt) ?? 0;
+      const updated = Math.max(
+        num(h.lastUpdatedAt) ?? 0,
+        num(head.conversationCheckpointLastUpdatedAt) ?? 0,
+        created,
+      );
+      const config = isObj(data.modelConfig) ? data.modelConfig : {};
+      const wsUri =
+        isObj(head.workspaceIdentifier) && isObj(head.workspaceIdentifier.uri)
+          ? head.workspaceIdentifier.uri
+          : {};
+      add({
+        id,
+        parent: h.isSubagent
+          ? (str(info.parentComposerId) ?? str(info.rootParentConversationId))
+          : null,
+        agent: str(h.subagentTypeName) ?? str(info.subagentTypeName),
+        cwd: pbStr(state, "21.1") ?? str(wsUri.fsPath),
+        entrypoint: pbStr(state, "22") ?? "ide",
+        model: str(config.modelName),
+        modelConfig: config,
+        start: pbNum(state, "26") ?? num(h.createdAt) ?? num(head.createdAt),
+        end: updated,
+        size: conv?.length ?? 0,
+        mtime: updated,
+        generating: arr(data.generatingBubbleIds).length > 0,
+        load: hashes.length
+          ? () =>
+              hashes
+                .map((x) => jsonOr(value(`agentKv:blob:${x}`)?.toString() ?? "", {}))
+                .filter((m) => Object.keys(m).length > 0)
+          : null,
+      });
+    }
+  }
+
+  for (const file of walkFiles(path.join(home, ".cursor", "chats"), (n) => n === "store.db")) {
+    const id = path.basename(path.dirname(file));
+    if (entries.has(id)) continue;
+    const store = openDbSync(file);
+    if (!store) continue;
+    const metaHex = store.prepare("select value from meta where key = '0'").get()?.value;
+    const meta = metaHex ? jsonOr(Buffer.from(String(metaHex), "hex").toString()) : {};
+    const blob = store.prepare("select data from blobs where id = ?");
+    const get = (x: string): Buffer | null => bytesOf(blob.get(x)?.data);
+    const root = str(meta.latestRootBlobId) ? get(String(meta.latestRootBlobId)) : null;
+    const hashes = root ? stateHashes(root) : [];
+    const sidecar = readJsonFile(path.join(path.dirname(file), "meta.json"));
+    const side = sidecar.ok && isObj(sidecar.value) ? sidecar.value : {};
+    const st = sizeOf(file);
+    const info = isObj(meta.subagentInfo) ? meta.subagentInfo : {};
+    add({
+      id,
+      parent: str(info.parentAgentId),
+      agent: str(info.typeName),
+      cwd: pbStr(root, "21.1") ?? str(side.cwd),
+      entrypoint: pbStr(root, "22") ?? "cli",
+      model: null,
+      modelConfig: {},
+      start: num(side.createdAtMs) ?? num(meta.createdAt) ?? null,
+      end: num(side.updatedAtMs) ?? st?.mtime ?? null,
+      size: st?.size ?? 0,
+      mtime: st?.mtime ?? 0,
+      load: hashes.length
+        ? () =>
+            hashes
+              .map((x) => jsonOr(get(x)?.toString() ?? "", {}))
+              .filter((m) => Object.keys(m).length > 0)
+        : null,
+    });
+  }
+
+  // Chats whose state is gone (archived) survive only as transcripts; subagents sit beside them.
+  for (const [id, file] of transcripts) {
+    if (entries.has(id)) continue;
+    const st = sizeOf(file);
+    const parentDir = path.dirname(path.dirname(file));
+    const isSub = path.basename(path.dirname(file)) === "subagents";
+    add({
+      id,
+      parent: isSub ? path.basename(parentDir) : null,
+      agent: null,
+      cwd: null,
+      entrypoint: "ide",
+      model: null,
+      modelConfig: {},
+      start: st?.mtime ?? null,
+      end: st?.mtime ?? null,
+      size: 0,
+      mtime: st?.mtime ?? 0,
+      load: null,
+    });
+  }
+  return groupByRoot("cursor", [...entries.values()]);
+}
+
+// Antigravity: ~/.gemini/antigravity*/conversations/<id>.db (SQLite holding protobuf) -------------
+
+const AGY_ROOTS = ["antigravity", "antigravity-cli", "antigravity-ide"];
+const EFFORT_NAME = /-(minimal|low|medium|high|xhigh)$/i;
+const EFFORT_LABEL = /\((minimal|low|medium|high|xhigh)\)\s*$/i;
+const BKIT_AGENT_PATH = /\.agents\/plugins\/bkit\/agents\/([\w.-]+?)\.md/g;
+
+/** `gemini-3.5-flash-medium` → model `gemini-3.5-flash`, effort `medium`; `-lite` is not effort. */
+function splitModel(
+  name: string | null,
+  label: string | null,
+): { model: string | null; effort: string | null } {
+  if (name === null) return { model: null, effort: null };
+  const suffix = EFFORT_NAME.exec(name);
+  const model = suffix ? name.slice(0, suffix.index) : name;
+  const effort = EFFORT_LABEL.exec(label ?? "")?.[1] ?? suffix?.[1] ?? null;
+  return { model, effort: effort === null ? null : effort.toLowerCase() };
+}
+
+/** The one bkit agent a brief names by its agent file path; none or several → null. */
+function briefAgent(text: string | null): string | null {
+  const names = new Set([...(text ?? "").matchAll(BKIT_AGENT_PATH)].map((m) => m[1]));
+  return names.size === 1 ? [...names][0] : null;
+}
+
+const transcriptFile = (rootDir: string, id: string) =>
+  path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
+
+/** The conversation's records from its transcript, for when its `.db` cannot be read. */
+function agyTranscriptRecords(rootDir: string, id: string): ChatRecord[] {
+  const o = new Out();
+  const lines = jsonLines(transcriptFile(rootDir, id));
+  const system = lines.find((d) => d.type === "SYSTEM_MESSAGE");
+  const agent = briefAgent(system ? JSON.stringify(system) : null);
+  lines.forEach((d, i) => {
+    const at = msOf(d.created_at);
+    o.at(at);
+    if (d.type !== "PLANNER_RESPONSE") return;
+    const { model, effort } = splitModel(str(d.model), null);
+    o.call({
+      id: `t${i}`,
+      time: finite(at),
+      model,
+      effort: effort ?? EFFORT_NAME.exec(str(d.model) ?? "")?.[1]?.toLowerCase() ?? null,
+      agent,
+      tokens: {
+        input: num(d.input_tokens),
+        cacheWrite: null,
+        cacheRead: num(d.cache_read_tokens),
+        output: num(d.output_tokens),
+        thinking: null,
+      },
+    });
+  });
+  return o.records;
+}
+
+interface AgyMeta {
+  cwd: string | null;
+  slug: string | null;
+  created: number;
+}
+
+function agyMeta(db: DatabaseSync): AgyMeta | null {
+  const b = bytesOf(db.prepare("select data from trajectory_metadata_blob limit 1").get()?.data);
+  return b && { cwd: fileOf(pbStr(b, "1.1")), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
+}
+
+function agyRecords(
+  file: string | null,
+  rootDir: string,
+  id: string,
+  agent: string | null,
+): ChatRecord[] {
+  const db = file ? openDbSync(file) : null;
+  const tables = db ? tableNames(db) : new Set<string>();
+  if (!db || !tables.has("steps") || !tables.has("gen_metadata")) {
+    return agyTranscriptRecords(rootDir, id);
+  }
+  const o = new Out();
+  const meta = tables.has("trajectory_metadata_blob") ? agyMeta(db) : null;
+  o.meta({ cwd: meta?.cwd, entrypoint: path.basename(rootDir), slugHint: meta?.slug });
+  o.at(meta?.created ?? NaN);
+  const steps = db
+    .prepare("select idx, step_type, status, metadata, step_payload from steps order by idx")
+    .all();
+  const stepTime = new Map<number, number>();
+  for (const s of steps) stepTime.set(Number(s.idx), pbTime(bytesOf(s.metadata), "1"));
+  for (const g of db.prepare("select idx, data from gen_metadata order by idx").all()) {
+    const b = bytesOf(g.data);
+    if (!b) continue;
+    const { model, effort } = splitModel(pbStr(b, "1.19"), pbStr(b, "1.21"));
+    const time = pbAll(b, "2")
+      .filter((v): v is number => typeof v === "number")
+      .map((idx) => stepTime.get(idx))
+      .find((t) => t !== undefined && Number.isFinite(t));
+    o.call({
+      id: `g${String(g.idx)}`,
+      time: time ?? null,
+      model,
+      effort,
+      agent,
+      tokens: {
+        input: pbNum(b, "1.4.2"),
+        cacheWrite: null,
+        cacheRead: pbNum(b, "1.4.5"),
+        output: pbNum(b, "1.4.3"),
+        thinking: pbNum(b, "1.4.9"),
+      },
+    });
+  }
+  for (const s of steps) {
+    const md = bytesOf(s.metadata);
+    const pay = bytesOf(s.step_payload);
+    const ms = pbTime(md, "1");
+    o.at(ms);
+    if (s.step_type === 14) {
+      const text = pbStr(pay, "19.2");
+      if (text) o.user(text, finite(ms));
+    } else if (s.step_type === 15) {
+      o.text(null, (pbStr(pay, "20.3") ?? "").length);
+      for (const call of pay ? pbAll(pay, "20.7") : []) {
+        if (!Buffer.isBuffer(call)) continue;
+        const name = pbStr(call, "2") ?? "?";
+        const raw = pbStr(call, "3") ?? "";
+        const args = jsonOr(raw);
+        o.text(null, raw.length);
+        o.tool(pbStr(call, "1"), name, {
+          shell: name === "run_command" ? str(args.CommandLine) : null,
+          readPath: name === "view_file" ? str(args.AbsolutePath) : null,
+          partial: args.StartLine !== undefined || args.EndLine !== undefined,
+        });
+      }
+    } else if (s.step_type === 101)
+      o.records.push({ kind: "close-output", text: pbStr(pay, "114.2.2") ?? "" });
+    else {
+      const useId = pbStr(md, "4.1");
+      if (!useId) continue;
+      const exit = s.step_type === 21 ? pbNum(pay, "28.6") : null;
+      o.result(
+        useId,
+        s.status === 7 || (exit !== null && exit !== 0),
+        s.step_type === 21 ? pbStr(pay, "28.21.1") : undefined,
+      );
+    }
+  }
+  return o.records;
+}
+
+function listAntigravity(home: string, opts: ListOptions): ChatEntry[] {
+  const roots =
+    opts.antigravityDir !== undefined
+      ? [opts.antigravityDir]
+      : [
+          ...AGY_ROOTS.map((r) => path.join(home, ".gemini", r)),
+          ...(process.env.ANTIGRAVITY_APP_DATA_DIR ? [process.env.ANTIGRAVITY_APP_DATA_DIR] : []),
+        ];
+  interface Found {
+    id: string;
+    rootDir: string;
+    file: string | null;
+    size: number;
+    mtime: number;
+  }
+  const found = new Map<string, Found>();
+  for (const rootDir of roots) {
+    const dir = path.join(rootDir, "conversations");
+    const names = readDirNames(dir);
+    for (const name of names.ok ? names.names.sort() : []) {
+      if (!name.endsWith(".db")) continue;
+      const file = path.join(dir, name);
+      const id = name.slice(0, -".db".length);
+      const parts = [file, `${file}-wal`].map(sizeOf).filter((s) => s !== null && s.size > 0);
+      if (parts.length === 0 || !sizeOf(file)) continue;
+      const size = parts.reduce((a, s) => a + (s?.size ?? 0), 0);
+      if ((found.get(id)?.size ?? -1) >= size) continue;
+      found.set(id, {
+        id,
+        rootDir,
+        file,
+        size,
+        mtime: Math.max(...parts.map((s) => s?.mtime ?? 0)),
+      });
+    }
+    // A run's conversation can be known by its transcript alone.
+    if (opts.run) {
+      const brain = readDirNames(path.join(rootDir, "brain"));
+      for (const id of brain.ok ? brain.names.sort() : []) {
+        if (found.has(id) || !SESSION_ID.test(id)) continue;
+        const st = sizeOf(transcriptFile(rootDir, id));
+        if (st) found.set(id, { id, rootDir, file: null, size: st.size, mtime: st.mtime });
+      }
+    }
+  }
+  const raws: Raw[] = [...found.values()].map((e) => {
+    const db = e.file ? openDbSync(e.file) : null;
+    const tables = db ? tableNames(db) : new Set<string>();
+    // A child's step 1 (type 101) names the chat that spawned it and carries its brief.
+    const brief =
+      db && tables.has("steps")
+        ? bytesOf(
+            db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
+              ?.step_payload,
+          )
+        : null;
+    const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
+    const spawner = pbStr(brief, "114.4.3");
+    const agent = briefAgent(pbStr(brief, "114.4.4"));
+    return {
+      id: e.id,
+      parent: spawner !== e.id ? spawner : null,
+      agent,
+      size: e.size,
+      mtime: e.mtime,
+      cwd: () => cwd,
+      read: () => agyRecords(e.file, e.rootDir, e.id, agent),
+    };
+  });
+  return groupByRoot("antigravity", raws);
+}
+
+// Entry points ------------------------------------------------------------------------------------
+
+const LISTERS: Record<Platform, (home: string, opts: ListOptions) => ChatEntry[]> = {
+  "claude-code": listClaude,
+  codex: listCodex,
+  opencode: listOpencode,
+  cursor: listCursor,
+  antigravity: listAntigravity,
+};
+
+const slugCache = new Map<string, string>();
+
+/** `owner/repo` of the git repo `cwd` is in (its `origin` remote); "" when there is none. */
+function repoSlug(cwd: string | null): string {
+  if (!cwd) return "";
+  const cached = slugCache.get(cwd);
+  if (cached !== undefined) return cached;
+  let dir = cwd;
+  while (dir !== path.dirname(dir) && !fs.existsSync(dir)) dir = path.dirname(dir);
+  const r = spawnSync("git", ["-C", dir, "config", "--get", "remote.origin.url"], {
+    encoding: "utf8",
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  const slug =
+    r.status === 0
+      ? (r.stdout
+          .trim()
+          .replace(/\.git$/, "")
+          .match(/[/:]([^/:]+\/[^/:]+)$/)?.[1] ?? "")
+      : "";
+  slugCache.set(cwd, slug);
+  return slug;
+}
+
+function linkOf(e: ChatEntry, run: RunQuery): ChatLink | null {
+  if (run.sessions.includes(chatFingerprint(e.platform, e.id))) return "read";
+  if (run.chat && run.chat.platform === e.platform && e.ids.includes(run.chat.id)) return "read";
+  if (
+    run.repo === undefined ||
+    run.issue === undefined ||
+    run.issue === null ||
+    run.start === undefined ||
+    run.end === undefined
+  )
+    return null;
+  const records = e.members[0].read();
+  const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
+  if (times.length === 0) return null;
+  const hit = chatRuns(
+    {
+      key: `${e.platform}:${e.id}`,
+      repo: repoSlug(e.cwd()),
+      issues: chatIssues(records),
+      start: Math.min(...times),
+      end: Math.max(...times),
+    },
+    [{ sessions: run.sessions, issue: run.issue, repo: run.repo, start: run.start, end: run.end }],
+  );
+  return hit.length > 0 ? "matched" : null;
+}
+
+/** Every chat on the machine, or the chats of one run (each with how it was linked). */
+export function listChatsSync(home: string, opts: ListOptions = {}): ChatEntry[] {
+  const want = opts.platforms ?? PLATFORMS;
+  const all = PLATFORMS.filter((p) => want.includes(p)).flatMap((p) => LISTERS[p](home, opts));
+  const run = opts.run;
+  if (!run) return all;
+  return all.flatMap((e) => {
+    const link = linkOf(e, run);
+    return link === null ? [] : [{ ...e, link }];
+  });
+}
+
+/** One chat's records: the main chat and each subagent chat with its agent name. */
+export function readChatSync(entry: ChatEntry): ChatContents {
+  const [main, ...subs] = entry.members;
+  return {
+    main: main.read(),
+    subs: subs.map((s) => ({ agent: s.agent, records: s.read() })),
+  };
+}
+
+export const listChats = (home: string, opts: ListOptions = {}): Promise<ChatEntry[]> =>
+  Promise.resolve(listChatsSync(home, opts));
+
+export const readChat = (entry: ChatEntry): Promise<ChatContents> =>
+  Promise.resolve(readChatSync(entry));
diff --git a/DETAILS.md b/DETAILS.md
index 369137eb9..5f57fe313 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,16 +347,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>173 symbols · 2 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -367,6 +367,7 @@ flowchart LR
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
+  nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
@@ -417,6 +418,7 @@ flowchart LR
   linkStyle 23 stroke:#59636e80,stroke-width:2px
   linkStyle 24 stroke:#59636e80,stroke-width:2px
   linkStyle 25 stroke:#59636e80,stroke-width:2px
+  linkStyle 26 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graph:packages:end -->
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index e3d5b59a6..7984e7d15 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -4,9 +4,10 @@
 // (`scripts/harvest/bkit-harvest.mjs`) computes the same blocks for its `run` rows, with the same rules.
 import { createHash } from "node:crypto";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 import { foldFrom, } from "../../ledgers/telemetry.js";
-import { parseJson, readDirNames, readJsonFile, readTextFile } from "../../shared/json.js";
+import { listChatsSync, readChatSync } from "../../shared/chats.js";
 import { git } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
@@ -246,11 +247,8 @@ export function buildBlock(rows, plans, deferrals) {
  * session runs, so `bkit workflows close` (run by the workflow's own session) knows whose
  * transcripts hold the run's subagents.
  */
-export function claudeTranscripts(env, home) {
-    return {
-        sessionId: env.CLAUDE_CODE_SESSION_ID,
-        claudeDir: env.CLAUDE_CONFIG_DIR || path.join(home, ".claude"),
-    };
+export function claudeTranscripts(env) {
+    return { sessionId: env.CLAUDE_CODE_SESSION_ID };
 }
 /**
  * Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` in the
@@ -311,167 +309,85 @@ export function runChats(rows) {
             out.push(r.session);
     return out;
 }
-/** One Claude Code subagent transcript's model calls: `[ms, context]` each, or null when unreadable. */
-function subagentCalls(file) {
-    const read = readTextFile(file);
-    if (!read.ok)
-        return null;
-    const calls = [];
-    for (const line of read.text.split("\n")) {
-        const parsed = line.trim() === "" ? null : parseJson(line);
-        if (parsed === null || !parsed.ok)
-            continue;
-        const d = parsed.value;
-        if (d === null || typeof d !== "object")
-            continue;
-        const m = d.message;
-        // `<synthetic>`: a message Claude Code wrote itself (an API error notice), not a model call.
-        if (d.type !== "assistant" || typeof m !== "object" || m === null)
-            continue;
-        if (m.model === "<synthetic>")
-            continue;
-        const at = msOf(d.timestamp);
-        if (!Number.isFinite(at))
-            continue;
-        const u = (m.usage ?? {});
-        const n = (k) => (typeof u[k] === "number" ? u[k] : 0);
-        calls.push([
-            at,
-            n("input_tokens") + n("cache_creation_input_tokens") + n("cache_read_input_tokens"),
-        ]);
-    }
-    return calls;
-}
-/** One Antigravity 2.0 conversation transcript's model calls: `[ms, context]` each, or null when unreadable. */
-function plannerCalls(file) {
-    const read = readTextFile(file);
-    if (!read.ok)
-        return null;
-    const calls = [];
-    for (const line of read.text.split("\n")) {
-        const parsed = line.trim() === "" ? null : parseJson(line);
-        if (parsed === null || !parsed.ok)
-            continue;
-        const d = parsed.value;
-        if (d === null || typeof d !== "object")
-            continue;
-        if (d.type !== "PLANNER_RESPONSE")
-            continue;
-        const at = msOf(d.created_at);
-        if (!Number.isFinite(at))
+/** The run's model calls of one chat's records: `[ms, context]` each, context = input + cache tokens. */
+function callsInRun(records, startMs, endMs) {
+    const out = [];
+    for (const r of records) {
+        if (r.kind !== "model-call" || r.time === null || r.time < startMs || r.time > endMs)
             continue;
-        const n = (k) => (typeof d[k] === "number" ? d[k] : 0);
-        calls.push([at, n("input_tokens") + n("cache_read_tokens")]);
+        const t = r.tokens;
+        out.push([r.time, (t?.input ?? 0) + (t?.cacheWrite ?? 0) + (t?.cacheRead ?? 0)]);
     }
-    return calls;
+    return out;
 }
-function claudeContextBlock(startMs, endMs, claudeDir, sid, wanted) {
-    if (!claudeDir)
-        return undefined;
-    const projects = path.join(claudeDir, "projects");
-    const top = readDirNames(projects);
-    if (!top.ok)
-        return undefined;
-    const files = [];
-    for (const p of top.names.sort()) {
-        const names = readDirNames(path.join(projects, p));
-        for (const name of names.ok ? names.names.sort() : []) {
-            if (!SESSION_ID.test(name))
-                continue;
-            if (name !== sid && !wanted.has(chatFingerprint("claude-code", name)))
+/** The context block of one host's chats linked to the run, from `listChatsSync` and `readChatSync`. */
+function hostContextBlock(host, startMs, endMs, dir, chatId, wanted) {
+    const entries = listChatsSync(os.homedir(), {
+        platforms: [host],
+        ...(dir === undefined
+            ? {}
+            : host === "claude-code"
+                ? { claudeDir: dir }
+                : { antigravityDir: dir }),
+        run: {
+            sessions: [...wanted],
+            ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
+        },
+    });
+    const byAgent = {};
+    for (const entry of entries) {
+        const chat = readChatSync(entry);
+        const parts = host === "claude-code"
+            ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
+            : [{ agent: "orchestrator", records: chat.main }];
+        for (const part of parts) {
+            const inRun = callsInRun(part.records, startMs, endMs);
+            if (inRun.length === 0)
                 continue;
-            const dir = path.join(projects, p, name, "subagents");
-            const subs = readDirNames(dir);
-            for (const f of subs.ok ? subs.names.sort() : [])
-                if (f.endsWith(".jsonl"))
-                    files.push(path.join(dir, f));
+            const a = (byAgent[part.agent] ??= { peak: 0, runs: 0 });
+            a.runs++;
+            a.peak = Math.max(a.peak, ...inRun.map(([, c]) => c));
         }
     }
-    const byAgent = {};
-    for (const file of files) {
-        const inRun = (subagentCalls(file) ?? []).filter(([at]) => at >= startMs && at <= endMs);
-        if (inRun.length === 0)
-            continue;
-        const meta = readJsonFile(file.slice(0, -".jsonl".length) + ".meta.json");
-        const type = meta.ok ? meta.value?.agentType : undefined;
-        const a = (byAgent[typeof type === "string" && type !== "" ? type : "unknown"] ??= {
-            peak: 0,
-            runs: 0,
-        });
-        a.runs++;
-        a.peak = Math.max(a.peak, ...inRun.map(([, c]) => c));
-    }
-    return Object.keys(byAgent).length === 0 ? undefined : { host: "claude-code", byAgent };
-}
-function antigravityContextBlock(startMs, endMs, appDataDir, cid, wanted) {
-    if (!appDataDir)
-        return undefined;
-    const brain = path.join(appDataDir, "brain");
-    const names = readDirNames(brain);
-    if (!names.ok)
-        return undefined;
-    let peak = 0;
-    let runs = 0;
-    for (const name of names.names.sort()) {
-        if (!SESSION_ID.test(name))
-            continue;
-        if (name !== cid && !wanted.has(chatFingerprint("antigravity", name)))
-            continue;
-        const file = path.join(brain, name, ".system_generated", "logs", "transcript.jsonl");
-        const inRun = (plannerCalls(file) ?? []).filter(([at]) => at >= startMs && at <= endMs);
-        if (inRun.length === 0)
-            continue;
-        runs++;
-        for (const [, c] of inRun)
-            if (c > peak)
-                peak = c;
-    }
-    return runs === 0
-        ? undefined
-        : { host: "antigravity", byAgent: { orchestrator: { peak, runs } } };
+    return Object.keys(byAgent).length === 0 ? undefined : { host, byAgent };
 }
 /**
- * The run's context peaks per agent type, from Claude Code or Antigravity 2.0 transcripts:
- * - Claude Code: `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl`, each with
- *   `agent-*.meta.json` naming the agent type (`unknown` without one); context = `input_tokens +
- *   cache_creation_input_tokens + cache_read_input_tokens`.
- * - Antigravity 2.0: `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl`,
- *   reading `PLANNER_RESPONSE` entries under `byAgent.orchestrator`; context = `input_tokens +
- *   cache_read_tokens`.
+ * The run's context peaks per agent type, from the chats `shared/chats.ts` reads:
+ * - Claude Code: each subagent chat of a linked chat, under its agent type (`unknown` without
+ *   one); context = input + cache-write + cache-read tokens.
+ * - Antigravity 2.0: each linked conversation's model calls under `byAgent.orchestrator`;
+ *   context = input + cache-read tokens.
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
  * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
  * folder or transcript that cannot be read counts as absent.
  *
- * The other hosts bkit renders for record nothing here:
- * - Cursor keeps no token counts in its local chats (the harvest reads them and finds none).
- * - Codex (`~/.codex/sessions/.../rollout-*.jsonl`, `token_count` events) and opencode
- *   (`~/.local/share/opencode/opencode.db`) keep token counts, but nothing in this repo
- *   confirms an environment variable naming the running session, so a close cannot tell its
- *   own run's transcripts from another chat's.
+ * The other hosts bkit renders for record nothing here: nothing in this repo confirms an
+ * environment variable naming the running session on Codex, opencode or Cursor, so a close
+ * cannot tell its own run's chats from another chat's.
  */
 export function agentContextBlock(startMs, endMs, src, chats = []) {
     const wanted = new Set(chats);
     if (src.sessionId !== undefined && src.sessionId !== "") {
         if (!SESSION_ID.test(src.sessionId))
             return undefined;
-        return (claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
+        return (hostContextBlock("claude-code", startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
             (wanted.size > 0
-                ? antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)
+                ? hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted)
                 : undefined));
     }
     if (src.conversationId !== undefined && src.conversationId !== "") {
         if (!SESSION_ID.test(src.conversationId))
             return undefined;
-        return (antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
+        return (hostContextBlock("antigravity", startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
             (wanted.size > 0
-                ? claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted)
+                ? hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted)
                 : undefined));
     }
     if (wanted.size === 0)
         return undefined;
-    return (claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted) ??
-        antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted));
+    return (hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted) ??
+        hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted));
 }
 /**
  * After the close's CI dispatch: append the run's `outcome` row again with the
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 1ceb31739..87e2c6a9c 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1265,7 +1265,7 @@ export function closeWorkflow(cwd, o, log) {
     const context = startKnown === undefined
         ? undefined
         : agentContextBlock(startKnown, endMs, {
-            ...claudeTranscripts(process.env, home),
+            ...claudeTranscripts(process.env),
             ...antigravityTranscripts(process.env, home),
         }, runChats(runRowsOf));
     const outcomeRow = {
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
new file mode 100644
index 000000000..d60939f6a
--- /dev/null
+++ b/dist/shared/chats.js
@@ -0,0 +1,1416 @@
+// shared/chats.ts — the one reader of every host's chat files.
+//
+// `listChats` finds the chats on the machine (or the chats of one run) and `readChat` turns one
+// chat into records: model calls with model, effort, agent, time and tokens, tool calls and
+// results, and the events the harvest counts. Claude Code, Codex, OpenCode, Cursor and
+// Antigravity are read from the files each keeps. A value a host's files do not hold is null.
+// Everything reads synchronously; `listChats`, `readChat` and `openDb` wrap the synchronous
+// readers in promises for async callers.
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { fileURLToPath, pathToFileURL } from "node:url";
+import { zstdDecompressSync } from "node:zlib";
+import { parseJson, readDirNames, readJsonFile, statPath } from "./json.js";
+export const PLATFORMS = [
+    "claude-code",
+    "codex",
+    "opencode",
+    "cursor",
+    "antigravity",
+];
+const isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
+const str = (v) => (typeof v === "string" ? v : null);
+const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
+const arr = (v) => (Array.isArray(v) ? v : []);
+const msOf = (v) => (typeof v === "string" ? Date.parse(v) : NaN);
+const finite = (n) => (Number.isFinite(n) ? n : null);
+const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
+export const chatFingerprint = (platform, id) => `fp:${createHash("sha256").update(`${platform}:${id}`).digest("hex").slice(0, 12)}`;
+function textOf(content) {
+    if (typeof content === "string")
+        return content;
+    return arr(content)
+        .filter((b) => isObj(b) && b.type === "text")
+        .map((b) => str(b.text) ?? "")
+        .join(" ");
+}
+const partsText = (content) => arr(content)
+    .map((c) => (typeof c === "string" ? c : (str(isObj(c) ? c.text : null) ?? "")))
+    .join(" ");
+const jsonOr = (s, fallback = {}) => {
+    const r = parseJson(s);
+    return r.ok && isObj(r.value) ? r.value : fallback;
+};
+function readBytes(file) {
+    try {
+        return fs.readFileSync(file);
+    }
+    catch {
+        // Missing or unreadable: the caller reads no records.
+        return null;
+    }
+}
+function textBytes(buf, compressed) {
+    try {
+        return (compressed ? zstdDecompressSync(buf) : buf).toString("utf8");
+    }
+    catch {
+        // Not valid zstd: the caller reads no records.
+        return null;
+    }
+}
+function parseLines(text) {
+    const out = [];
+    for (const line of text.split("\n")) {
+        if (line.trim() === "")
+            continue;
+        const r = parseJson(line);
+        if (r.ok && isObj(r.value))
+            out.push(r.value);
+    }
+    return out;
+}
+/** Every line of a JSONL file, plain or zstd-compressed (`.zst`), that parses to an object. */
+export function jsonLines(file) {
+    const buf = readBytes(file);
+    const text = buf === null ? null : textBytes(buf, file.endsWith(".zst"));
+    return text === null ? [] : parseLines(text);
+}
+/** The first `max` objects of a JSONL file; a plain file is read only as far as they need. */
+function headLines(file, max) {
+    if (file.endsWith(".zst"))
+        return jsonLines(file).slice(0, max);
+    let fd;
+    try {
+        fd = fs.openSync(file, "r");
+    }
+    catch {
+        // Missing or unreadable: no lines.
+        return [];
+    }
+    try {
+        const buf = Buffer.alloc(1 << 20);
+        const n = fs.readSync(fd, buf, 0, buf.length, 0);
+        return parseLines(buf.subarray(0, n).toString("utf8")).slice(0, max);
+    }
+    finally {
+        fs.closeSync(fd);
+    }
+}
+/** Every file under `dir` whose name passes `test`. */
+function walkFiles(dir, test, out = []) {
+    const names = readDirNames(dir);
+    if (!names.ok)
+        return out;
+    for (const name of names.names) {
+        const p = path.join(dir, name);
+        const st = statPath(p, true);
+        if (!st.ok)
+            continue;
+        if (st.stats.isDirectory())
+            walkFiles(p, test, out);
+        else if (test(name))
+            out.push(p);
+    }
+    return out;
+}
+const sizeOf = (file) => {
+    const st = statPath(file, true);
+    return st.ok ? { size: st.stats.size, mtime: st.stats.mtimeMs } : null;
+};
+let sqliteModule;
+function sqlite() {
+    if (sqliteModule === undefined) {
+        sqliteModule = process.getBuiltinModule("node:sqlite") ?? null;
+    }
+    return sqliteModule;
+}
+const dbCopies = new Map();
+const dbTempDirs = [];
+let cleanupArmed = false;
+/**
+ * Opens a copy of a host's SQLite file read-only; null when it cannot be opened. The database and
+ * its `-wal` are copied into a temp folder first, so the host's folder stays as it was and rows
+ * still in the `-wal` are read.
+ */
+export function openDbSync(file) {
+    const mod = sqlite();
+    if (mod === null)
+        return null;
+    const st = statPath(file, true);
+    if (!st.ok || !st.stats.isFile())
+        return null;
+    const wal = statPath(`${file}-wal`, true);
+    const walSize = wal.ok ? wal.stats.size : 0;
+    const key = [file, st.stats.size, st.stats.mtimeMs, walSize, wal.ok ? wal.stats.mtimeMs : 0].join("|");
+    let copy = dbCopies.get(key);
+    if (copy === undefined || !fs.existsSync(copy)) {
+        try {
+            const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-chats-db-"));
+            dbTempDirs.push(dir);
+            copy = path.join(dir, path.basename(file));
+            fs.copyFileSync(file, copy);
+            if (walSize > 0)
+                fs.copyFileSync(`${file}-wal`, `${copy}-wal`);
+        }
+        catch {
+            // The copy failed (disk, permissions): the database counts as unreadable.
+            return null;
+        }
+        dbCopies.set(key, copy);
+        if (!cleanupArmed) {
+            cleanupArmed = true;
+            process.once("exit", () => {
+                for (const d of dbTempDirs)
+                    fs.rmSync(d, { recursive: true, force: true });
+            });
+        }
+    }
+    try {
+        const url = pathToFileURL(copy);
+        url.search = "mode=ro";
+        const db = new mod.DatabaseSync(url, { readOnly: true });
+        db.prepare("select 1 from sqlite_master limit 1").all();
+        return db;
+    }
+    catch {
+        // Not a database, or one SQLite cannot read: the host counts as having no chat here.
+        return null;
+    }
+}
+export function openDb(file) {
+    return Promise.resolve(openDbSync(file));
+}
+const tableNames = (db) => new Set(db
+    .prepare("select name from sqlite_master where type = 'table'")
+    .all()
+    .map((r) => String(r.name)));
+const bytesOf = (v) => (v instanceof Uint8Array ? Buffer.from(v) : null);
+// Protobuf ----------------------------------------------------------------------------------------
+/** Wire fields of one protobuf message as [field, value] (Buffer or number); null if `buf` is not one. */
+export function pbFields(buf) {
+    const out = [];
+    let i = 0;
+    const varint = () => {
+        let r = 0;
+        let s = 1;
+        let x;
+        do {
+            if (i >= buf.length)
+                return -1;
+            x = buf[i++];
+            r += (x & 0x7f) * s;
+            s *= 128;
+        } while (x & 0x80);
+        return r;
+    };
+    while (i < buf.length) {
+        const k = varint();
+        if (k < 0)
+            return null;
+        const f = Math.floor(k / 8);
+        const w = k % 8;
+        if (f === 0)
+            return null;
+        if (w === 0) {
+            const v = varint();
+            if (v < 0)
+                return null;
+            out.push([f, v]);
+        }
+        else if (w === 2) {
+            const l = varint();
+            if (l < 0 || i + l > buf.length)
+                return null;
+            out.push([f, buf.subarray(i, i + l)]);
+            i += l;
+        }
+        else if (w === 1)
+            i += 8;
+        else if (w === 5)
+            i += 4;
+        else
+            return null;
+        if (i > buf.length)
+            return null;
+    }
+    return out;
+}
+/** Every value at a dotted field path (`"28.21.1"`), descending into nested messages. */
+export function pbAll(buf, p) {
+    let cur = [Buffer.from(buf)];
+    for (const f of p.split(".").map(Number)) {
+        cur = cur.flatMap((b) => Buffer.isBuffer(b) ? (pbFields(b) ?? []).filter(([g]) => g === f).map(([, v]) => v) : []);
+    }
+    return cur;
+}
+const pbStr = (buf, p) => {
+    const v = buf && pbAll(buf, p)[0];
+    return Buffer.isBuffer(v) ? v.toString("utf8") : null;
+};
+const pbNum = (buf, p) => {
+    const v = buf && pbAll(buf, p)[0];
+    return typeof v === "number" ? v : null;
+};
+/** {1: seconds, 2: nanoseconds} → ms. */
+const pbTime = (buf, p) => {
+    const s = pbNum(buf, `${p}.1`);
+    return s === null ? NaN : s * 1000 + Math.floor((pbNum(buf, `${p}.2`) ?? 0) / 1e6);
+};
+const fileOf = (uri) => {
+    if (uri === null)
+        return null;
+    return uri.startsWith("file:") ? fileURLToPath(uri) : uri;
+};
+// Workflow starts ---------------------------------------------------------------------------------
+/** A workflow's name after `bkit-`; `bkit-build-plan-tasks` (an agent) is not one. */
+const WF_NAME = String.raw `(design|plan|build|debug|ship|auto)(?![\w-])`;
+/** The rest of the line, up to the next workflow start on it. */
+const UNTIL_NEXT = String.raw `((?:(?!\[?[/$]bkit-)[^\n])*)`;
+/** Claude Code's slash command, anywhere in the message; `<command-args>` is optional. */
+export const CMD_BLOCK = new RegExp(String.raw `<command-name>/bkit-${WF_NAME}</command-name>(?:\s*<command-args>([\s\S]*?)</command-args>)?`, "g");
+/** Codex's skill link, anywhere in the prompt: `[$bkit-build](…/SKILL.md) #1301`. */
+export const SKILL_LINK = new RegExp(String.raw `\[\$bkit-${WF_NAME}\]\([^)]*\)${UNTIL_NEXT}`, "g");
+/**
+ * A typed `/bkit-debug #826` or `$bkit-plan 650`, anywhere in the prompt: after whitespace or `(`
+ * (not inside backticks or a path), followed by a reference or ending its line. Prose such as
+ * "the /bkit-ship workflow" is neither.
+ */
+export const TYPED_CMD = new RegExp(String.raw `(?<![^\s(])[/$]bkit-${WF_NAME}(?:[ \t]+((?:#?\d|https?://|[\w.-]+/[\w.-])${UNTIL_NEXT.slice(1, -1)})|[ \t]*(?=\n|$))`, "g");
+/** `bkit-build` or `<plugin>:bkit-build`, as a Skill tool call names it. */
+export const SKILL_NAME = new RegExp(String.raw `^(?:[\w-]+:)?bkit-${WF_NAME}$`);
+const SESSION_PROMPT = /\*\*Session prompt:\*\*\s*([^\n]*)/;
+const WORKFLOW_HEADING = /^# (?:(Design|Plan|Build|Debug|Ship) Feature \(Workflow \d\/\d\)|(Auto))\s*$/m;
+const CURSOR_CMD = /--- Cursor Command: bkit-([a-z-]+) ---/;
+const MANAGED_MARKER = /<!-- bkit:managed v(\d+\.\d+\.\d+[\w.-]*)/;
+const ISSUE_REFS = [
+    /^[\s`]*#?(\d+)\b/,
+    /(?:^|[\s(`])#(\d+)\b/,
+    /\/issues\/(\d+)\b/,
+    /(?:^|\s)[\w.-]+\/(\d+)-[\w.-]/,
+];
+/**
+ * The issue a workflow start's arguments name: a leading `#N` or `N`, a later `#N`, an issue URL,
+ * or a `type/N-slug` branch. A PR or CI run link names none: null.
+ */
+export function issueRef(args) {
+    for (const re of ISSUE_REFS) {
+        const m = (args ?? "").match(re);
+        if (m)
+            return Number(m[1]);
+    }
+    return null;
+}
+/**
+ * `{text: "/bkit-<workflow> <n>", version}` for a prompt that is an expanded workflow command,
+ * else null. `version` is the bkit version stamped in the command's managed marker.
+ */
+export function expandedCommand(s) {
+    let wf = s.match(CURSOR_CMD)?.[1] ?? null;
+    let args = s.match(/<user_query>\s*([\s\S]*?)<\/user_query>/)?.[1] ?? "";
+    if (!wf) {
+        const h = s.match(WORKFLOW_HEADING);
+        const sp = s.match(SESSION_PROMPT);
+        if (!h || !sp)
+            return null;
+        wf = (h[1] ?? h[2]).toLowerCase();
+        args = sp[1];
+    }
+    const n = args.match(/#?(\d+)/)?.[1];
+    return {
+        text: n ? `/bkit-${wf} ${n}` : `/bkit-${wf}`,
+        version: s.match(MANAGED_MARKER)?.[1] ?? null,
+    };
+}
+/** Each workflow a typed or expanded prompt starts, as `[workflow, arguments]`. */
+export function promptStarts(s) {
+    const text = expandedCommand(s)?.text ?? s;
+    const out = [];
+    for (const re of [CMD_BLOCK, SKILL_LINK, TYPED_CMD])
+        for (const m of text.matchAll(re))
+            out.push([m[1], m[2]]);
+    return out;
+}
+/** The issues the chat's `/bkit-*` workflow starts name. */
+export function chatIssues(records) {
+    const out = [];
+    for (const r of records) {
+        if (r.kind === "user-text") {
+            for (const [, args] of promptStarts(r.text)) {
+                const n = issueRef(args);
+                if (n !== null)
+                    out.push(n);
+            }
+        }
+        else if (r.kind === "skill-call" && SKILL_NAME.test(r.skill ?? "")) {
+            const n = issueRef(r.args);
+            if (n !== null)
+                out.push(n);
+        }
+    }
+    return out;
+}
+/**
+ * The runs a chat worked on: one whose `session` rows name the chat, or one of the chat's repo
+ * whose issue the chat ran and whose window overlaps the chat.
+ */
+export function chatRuns(chat, runs) {
+    const fp = `fp:${createHash("sha256").update(chat.key).digest("hex").slice(0, 12)}`;
+    return runs.filter((r) => r.sessions.includes(fp) ||
+        (r.issue !== null &&
+            r.repo === chat.repo &&
+            chat.issues.includes(r.issue) &&
+            chat.start <= r.end &&
+            chat.end >= r.start));
+}
+// Record builder ----------------------------------------------------------------------------------
+class Out {
+    records = [];
+    seen = { cwd: false, hostVersion: false, entrypoint: false };
+    at(ms) {
+        if (Number.isFinite(ms))
+            this.records.push({ kind: "time", time: ms });
+    }
+    /** A meta record for each field not seen yet. */
+    meta(m) {
+        const fresh = {
+            cwd: this.seen.cwd ? null : (m.cwd ?? null),
+            hostVersion: this.seen.hostVersion ? null : (m.hostVersion ?? null),
+            entrypoint: this.seen.entrypoint ? null : (m.entrypoint ?? null),
+            slugHint: m.slugHint ?? null,
+        };
+        if (fresh.cwd !== null)
+            this.seen.cwd = true;
+        if (fresh.hostVersion !== null)
+            this.seen.hostVersion = true;
+        if (fresh.entrypoint !== null)
+            this.seen.entrypoint = true;
+        if (Object.values(fresh).some((v) => v !== null))
+            this.records.push({ kind: "meta", ...fresh });
+    }
+    call(c) {
+        const rec = {
+            kind: "model-call",
+            time: null,
+            model: null,
+            effort: null,
+            agent: null,
+            tokens: null,
+            ...c,
+        };
+        this.records.push(rec);
+        return rec;
+    }
+    text(id, chars) {
+        this.records.push({ kind: "text", id, chars });
+    }
+    tool(id, name, o = {}) {
+        this.records.push({
+            kind: "tool-call",
+            id,
+            name,
+            shell: o.shell ?? null,
+            readPath: o.readPath ?? null,
+            partial: o.partial ?? false,
+        });
+    }
+    result(id, isError, output) {
+        this.records.push({ kind: "tool-result", id, isError, output });
+    }
+    user(text, time = null) {
+        this.records.push({ kind: "user-text", text, time });
+    }
+    skill(skill, args, time) {
+        this.records.push({ kind: "skill-call", skill, args, time });
+    }
+    summary(text) {
+        this.records.push({ kind: "summary-text", text });
+    }
+    compaction() {
+        this.records.push({ kind: "compaction" });
+    }
+}
+/** Chats from host entries: a subagent folds into the main chat its parent chain leads to. */
+function groupByRoot(platform, raws) {
+    const byId = new Map(raws.map((e) => [e.id, e]));
+    const rootOf = (e) => {
+        const seen = new Set();
+        while (e.parent !== null && byId.has(e.parent) && !seen.has(e.id)) {
+            seen.add(e.id);
+            e = byId.get(e.parent);
+        }
+        return e;
+    };
+    const groups = new Map();
+    for (const e of raws) {
+        const root = rootOf(e);
+        const g = groups.get(root.id) ?? { root, kids: [] };
+        groups.set(root.id, g);
+        if (e !== root)
+            g.kids.push(e);
+    }
+    return [...groups.values()].map(({ root, kids }) => {
+        const all = [root, ...kids];
+        return {
+            platform,
+            id: root.id,
+            files: all.length,
+            bytes: all.reduce((a, e) => a + e.size, 0),
+            mtime: Math.max(...all.map((e) => e.mtime)),
+            cwd: root.cwd,
+            ids: all.map((e) => e.id),
+            members: all.map((e) => ({
+                id: e.id,
+                agent: e === root ? null : e.agent,
+                read: e.read,
+            })),
+        };
+    });
+}
+// Claude Code: <config>/projects/<project>/<session>.jsonl + <session>/subagents/*.jsonl ---------
+function claudeRecords(file) {
+    const o = new Out();
+    const calls = new Map();
+    for (const d of jsonLines(file)) {
+        const ts = msOf(d.timestamp);
+        o.at(ts);
+        o.meta({ cwd: str(d.cwd), hostVersion: str(d.version), entrypoint: str(d.entrypoint) });
+        if (d.type === "system" && d.subtype === "compact_boundary") {
+            o.compaction();
+            continue;
+        }
+        const m = d.message;
+        if (!isObj(m))
+            continue;
+        const content = arr(m.content);
+        if (d.type === "assistant") {
+            const id = str(m.id);
+            // `<synthetic>`: a message Claude Code wrote itself (an API error notice), not a model call.
+            if (id === null || id === "" || m.model === "<synthetic>")
+                continue;
+            const u = isObj(m.usage) ? m.usage : null;
+            const tokens = u && {
+                input: num(u.input_tokens),
+                cacheWrite: num(u.cache_creation_input_tokens),
+                cacheRead: num(u.cache_read_input_tokens),
+                output: num(u.output_tokens),
+                thinking: null,
+            };
+            const seen = calls.get(id);
+            if (seen) {
+                if (tokens)
+                    seen.tokens = tokens;
+            }
+            else {
+                calls.set(id, o.call({
+                    id,
+                    time: finite(ts),
+                    model: str(m.model) ?? str(d.requestedModel),
+                    effort: str(d.effort),
+                    tokens,
+                }));
+            }
+            for (const b of content) {
+                if (!isObj(b))
+                    continue;
+                if (b.type === "text")
+                    o.text(id, (str(b.text) ?? "").length);
+                else if (b.type === "thinking")
+                    o.text(id, (str(b.thinking) ?? "").length);
+                else if (b.type === "tool_use") {
+                    const input = isObj(b.input) ? b.input : {};
+                    o.text(id, JSON.stringify(input).length);
+                    const name = str(b.name) ?? "?";
+                    o.tool(str(b.id), name, {
+                        shell: name === "Bash" ? (str(input.command) ?? "") : null,
+                        readPath: name === "Read" ? (str(input.file_path) ?? "") : null,
+                        partial: input.offset !== undefined || input.limit !== undefined,
+                    });
+                    if (name === "Skill")
+                        o.skill(str(input.skill), str(input.args), finite(ts));
+                }
+            }
+        }
+        else if (d.type === "user") {
+            if (d.isCompactSummary) {
+                o.summary(textOf(m.content));
+                continue;
+            }
+            let hadResult = false;
+            for (const b of content) {
+                if (!isObj(b) || b.type !== "tool_result")
+                    continue;
+                hadResult = true;
+                o.result(str(b.tool_use_id), Boolean(b.is_error), b.content);
+            }
+            if (hadResult || d.isMeta)
+                continue;
+            o.user(textOf(m.content), finite(ts));
+        }
+    }
+    return o.records;
+}
+/** The agent type a Claude Code subagent's `.meta.json` names. */
+function claudeAgent(file) {
+    const meta = readJsonFile(file.slice(0, -".jsonl".length) + ".meta.json");
+    return meta.ok && isObj(meta.value) ? str(meta.value.agentType) : null;
+}
+function listClaude(home, opts) {
+    const config = opts.claudeDir ??
+        (process.env.CLAUDE_CONFIG_DIR && home === os.homedir()
+            ? process.env.CLAUDE_CONFIG_DIR
+            : path.join(home, ".claude"));
+    const projects = path.join(config, "projects");
+    const top = readDirNames(projects);
+    if (!top.ok)
+        return [];
+    const chats = [];
+    for (const proj of top.names.sort()) {
+        const dir = path.join(projects, proj);
+        const names = readDirNames(dir);
+        if (!names.ok)
+            continue;
+        const ids = new Set(names.names.filter((n) => n.endsWith(".jsonl")).map((n) => n.slice(0, -".jsonl".length)));
+        // A run's chat can have subagent files and no main file.
+        if (opts.run)
+            for (const n of names.names)
+                if (SESSION_ID.test(n) && statPath(path.join(dir, n), true).ok)
+                    ids.add(n);
+        for (const sessionId of [...ids].sort()) {
+            const mainFile = path.join(dir, `${sessionId}.jsonl`);
+            const subDir = path.join(dir, sessionId, "subagents");
+            const subNames = readDirNames(subDir);
+            const subFiles = (subNames.ok ? subNames.names : [])
+                .filter((s) => s.endsWith(".jsonl"))
+                .sort()
+                .map((s) => path.join(subDir, s));
+            let bytes = 0;
+            let mtime = 0;
+            for (const p of [mainFile, ...subFiles]) {
+                const st = sizeOf(p);
+                if (!st)
+                    continue;
+                bytes += st.size;
+                mtime = Math.max(mtime, st.mtime);
+            }
+            if (!fs.existsSync(mainFile) && subFiles.length === 0)
+                continue;
+            chats.push({
+                platform: "claude-code",
+                id: sessionId,
+                files: 1 + subFiles.length,
+                bytes,
+                mtime,
+                cwd: () => str(headLines(mainFile, 200).find((d) => str(d.cwd))?.cwd),
+                ids: [sessionId],
+                members: [
+                    { id: sessionId, agent: null, read: () => claudeRecords(mainFile) },
+                    ...subFiles.map((file) => ({
+                        id: `${sessionId}/${path.basename(file, ".jsonl")}`,
+                        agent: claudeAgent(file),
+                        read: () => claudeRecords(file),
+                    })),
+                ],
+            });
+        }
+    }
+    return chats;
+}
+// Codex: $CODEX_HOME/sessions/YYYY/MM/DD/rollout-*.jsonl, subagents in their own files -----------
+const isRollout = (name) => name.startsWith("rollout-") && (name.endsWith(".jsonl") || name.endsWith(".jsonl.zst"));
+const SHELL_TOOLS = new Set([
+    "exec_command",
+    "shell",
+    "shell_command",
+    "local_shell",
+    "run_command",
+    "run_terminal_cmd",
+    "Shell",
+    "bash",
+]);
+const codexFailed = (out) => /Process exited with code [1-9]/.test(out) || /^Exit code: [1-9]/m.test(out);
+/** One Codex rollout file → records. One API response = one `token_count` event = one model call. */
+function codexRecords(file) {
+    const o = new Out();
+    const lines = jsonLines(file);
+    const first = lines[0];
+    const firstPayload = first && isObj(first.payload) ? first.payload : {};
+    // A subagent's file starts with a copy of its parent's history, up to this line.
+    const ordinal = first?.type === "session_meta" ? (num(firstPayload.subagent_history_start_ordinal) ?? 0) : 0;
+    let model = null;
+    let effort = null;
+    let n = 0;
+    let lastTotal = null;
+    let assistantMsgs = 0;
+    let compacted = 0;
+    let contextCompacted = 0;
+    const prompts = [];
+    const userItems = [];
+    const id = () => `r${n}`;
+    for (const [i, d] of lines.entries()) {
+        if (i > 0 && i < ordinal)
+            continue;
+        const ms = msOf(d.timestamp);
+        o.at(ms);
+        const p = isObj(d.payload) ? d.payload : {};
+        if (d.type === "session_meta")
+            o.meta({ cwd: str(p.cwd), hostVersion: str(p.cli_version), entrypoint: str(p.originator) });
+        else if (d.type === "turn_context") {
+            model = str(p.model) ?? model;
+            effort = str(p.effort) ?? effort;
+        }
+        else if (d.type === "compacted") {
+            compacted++;
+            if (typeof p.message === "string")
+                o.summary(p.message);
+        }
+        else if (d.type === "event_msg") {
+            const info = isObj(p.info) ? p.info : null;
+            const u = info && isObj(info.last_token_usage) ? info.last_token_usage : null;
+            if (p.type === "token_count" && info && u) {
+                const total = isObj(info.total_token_usage)
+                    ? info.total_token_usage.total_tokens
+                    : undefined;
+                // The same response is sometimes reported twice in a row.
+                if (total !== undefined && total === lastTotal)
+                    continue;
+                lastTotal = total;
+                const cached = num(u.cached_input_tokens) ?? 0;
+                o.call({
+                    id: id(),
+                    time: finite(ms),
+                    model,
+                    effort,
+                    tokens: {
+                        input: Math.max(0, (num(u.input_tokens) ?? 0) - cached),
+                        cacheWrite: num(u.cache_write_input_tokens),
+                        cacheRead: cached,
+                        output: num(u.output_tokens),
+                        thinking: null,
+                    },
+                });
+                n++;
+            }
+            else if (p.type === "user_message" && typeof p.message === "string")
+                prompts.push([p.message, ms]);
+            else if (p.type === "context_compacted")
+                contextCompacted++;
+        }
+        else if (d.type === "response_item") {
+            if (p.type === "function_call" || p.type === "custom_tool_call") {
+                const raw = p.type === "function_call" ? (str(p.arguments) ?? "") : String(p.input ?? "");
+                const args = p.type === "function_call" ? jsonOr(raw) : {};
+                const cmd = args.cmd ?? args.command;
+                const name = str(p.name) ?? "?";
+                o.text(id(), raw.length);
+                o.tool(str(p.call_id), name, {
+                    shell: SHELL_TOOLS.has(name) ? [].concat(cmd ?? []).join(" ") : null,
+                });
+            }
+            else if (p.type === "local_shell_call") {
+                const action = isObj(p.action) ? p.action : {};
+                o.tool(str(p.call_id) ?? str(p.id) ?? `ls${n}`, "local_shell", {
+                    shell: [].concat(action.command ?? []).join(" "),
+                });
+            }
+            else if (p.type === "web_search_call")
+                o.tool(str(p.id) ?? `ws${n}:${ms}`, "web_search");
+            else if (p.type === "function_call_output" || p.type === "custom_tool_call_output") {
+                const out = typeof p.output === "string" ? p.output : JSON.stringify(p.output ?? "");
+                o.result(str(p.call_id), codexFailed(out), out);
+            }
+            else if (p.type === "message" && p.role === "assistant") {
+                assistantMsgs++;
+                o.text(id(), partsText(p.content).length);
+            }
+            else if (p.type === "reasoning")
+                o.text(id(), partsText(p.summary).length);
+            else if (p.type === "message" && p.role === "user") {
+                const s = partsText(p.content);
+                if (!s.trimStart().startsWith("<"))
+                    userItems.push([s, ms]);
+            }
+        }
+    }
+    // A rollout written before token counts were recorded: one model call per assistant message.
+    for (let i = 0; n === 0 && i < assistantMsgs; i++)
+        o.call({ id: `a${i}`, model, effort });
+    // Chats saved without user_message events keep the prompts only as user items.
+    for (const [s, ms] of prompts.length ? prompts : userItems)
+        o.user(s, finite(ms));
+    for (let i = 0; i < Math.max(compacted, contextCompacted); i++)
+        o.compaction();
+    return o.records;
+}
+function listCodex(home) {
+    const codexHome = process.env.CODEX_HOME && home === os.homedir()
+        ? process.env.CODEX_HOME
+        : path.join(home, ".codex");
+    const entries = new Map();
+    for (const file of ["sessions", "archived_sessions"].flatMap((d) => walkFiles(path.join(codexHome, d), isRollout))) {
+        const head = headLines(file, 1)[0];
+        const meta = head?.type === "session_meta" && isObj(head.payload) ? head.payload : null;
+        const id = str(meta?.id);
+        if (!meta || !id)
+            continue;
+        const st = sizeOf(file);
+        if (!st)
+            continue;
+        // An archived copy of a chat still in sessions/: keep the bigger one.
+        if ((entries.get(id)?.size ?? -1) >= st.size)
+            continue;
+        const sub = isObj(meta.source) ? meta.source.subagent : null;
+        const spawn = isObj(sub) && isObj(sub.thread_spawn) ? sub.thread_spawn : null;
+        const cwd = str(meta.cwd);
+        entries.set(id, {
+            id,
+            parent: str(meta.parent_thread_id) ?? str(spawn?.parent_thread_id),
+            agent: str(spawn?.agent_role) ??
+                str(spawn?.agent_nickname) ??
+                (typeof sub === "string"
+                    ? `codex-${sub}`
+                    : isObj(sub) && typeof sub.other === "string"
+                        ? `codex-${sub.other}`
+                        : null),
+            size: st.size,
+            mtime: st.mtime,
+            cwd: () => cwd,
+            read: () => codexRecords(file),
+        });
+    }
+    return groupByRoot("codex", [...entries.values()]);
+}
+// OpenCode: ~/.local/share/opencode/opencode.db, tables session_v2 + session_message ------------
+const OPENCODE_SHELL = new Set(["bash", "shell"]);
+function opencodeRecords(session, messages) {
+    const o = new Out();
+    o.meta({ cwd: session.cwd, hostVersion: session.version, entrypoint: "opencode" });
+    for (const row of messages) {
+        const at = num(row.time_created) ?? NaN;
+        o.at(at);
+        const d = jsonOr(String(row.data ?? ""), {});
+        if (Object.keys(d).length === 0)
+            continue;
+        if (row.type === "assistant") {
+            const id = str(d.id) ?? `m${String(row.seq)}`;
+            const tk = isObj(d.tokens) ? d.tokens : {};
+            const cache = isObj(tk.cache) ? tk.cache : {};
+            const model = isObj(d.model) ? d.model : {};
+            o.call({
+                id,
+                time: finite(at),
+                model: str(model.id),
+                effort: str(model.variant),
+                agent: str(d.agent),
+                tokens: {
+                    input: num(tk.input),
+                    cacheWrite: num(cache.write),
+                    cacheRead: num(cache.read),
+                    output: num(tk.output),
+                    thinking: num(tk.reasoning),
+                },
+            });
+            for (const c of arr(d.content)) {
+                if (!isObj(c))
+                    continue;
+                if (c.type === "text" || c.type === "reasoning")
+                    o.text(id, (str(c.text) ?? "").length);
+                if (c.type !== "tool")
+                    continue;
+                const st = isObj(c.state) ? c.state : {};
+                const input = isObj(st.input) ? st.input : {};
+                o.text(id, JSON.stringify(input).length);
+                const name = str(c.name) ?? "?";
+                const shell = OPENCODE_SHELL.has(name)
+                    ? input.command
+                    : name === "execute"
+                        ? input.code
+                        : undefined;
+                o.tool(str(c.id), name, {
+                    shell: typeof shell === "string" ? shell : null,
+                    readPath: name === "read" ? str(input.filePath) : null,
+                    partial: input.offset !== undefined || input.limit !== undefined,
+                });
+                const exit = isObj(st.metadata) ? st.metadata.exit : undefined;
+                o.result(str(c.id), st.status === "error" || (shell !== undefined && typeof exit === "number" && exit !== 0), partsText(st.content));
+            }
+        }
+        else if (row.type === "user" && typeof d.text === "string")
+            o.user(d.text, finite(at));
+        else if (row.type === "compaction") {
+            o.compaction();
+            if (typeof d.summary === "string")
+                o.summary(d.summary);
+        }
+    }
+    return o.records;
+}
+function listOpencode(home) {
+    const db = openDbSync(path.join(home, ".local", "share", "opencode", "opencode.db"));
+    if (!db)
+        return [];
+    const tables = tableNames(db);
+    if (!tables.has("session_v2") || !tables.has("session_message"))
+        return [];
+    const msgStats = new Map(db
+        .prepare("select session_id, min(time_created) first, max(time_updated) last, sum(length(data)) size from session_message group by session_id")
+        .all()
+        .map((r) => [String(r.session_id), r]));
+    const messages = db.prepare("select type, seq, time_created, data from session_message where session_id = ? and time_created >= ? order by seq");
+    const raws = [];
+    for (const s of db
+        .prepare("select id, parent_id, agent, directory, version, time_created, time_updated, time_idle from session_v2")
+        .all()) {
+        const id = String(s.id);
+        const m = msgStats.get(id);
+        if (!m)
+            continue;
+        const created = num(s.time_created) ?? 0;
+        // A fork starts with a copy of the original's messages: read only the ones after the fork.
+        const since = (num(m.first) ?? 0) < created ? created : 0;
+        const cwd = str(s.directory);
+        raws.push({
+            id,
+            parent: str(s.parent_id),
+            agent: str(s.agent),
+            size: num(m.size) ?? 0,
+            mtime: Math.max(num(s.time_updated) ?? 0, num(s.time_idle) ?? 0, num(m.last) ?? 0),
+            cwd: () => cwd,
+            read: () => opencodeRecords({ cwd, version: str(s.version) }, messages.all(id, since)),
+        });
+    }
+    return groupByRoot("opencode", raws);
+}
+// Cursor: composer chats in globalStorage/state.vscdb, CLI chats in ~/.cursor/chats/*/*/store.db,
+// and plain transcripts in ~/.cursor/projects/*/agent-transcripts for chats whose state is gone --
+const CURSOR_SHELL = new Set(["Shell", "run_terminal_cmd"]);
+const userQuery = (s) => s.match(/<user_query>\s*([\s\S]*?)\s*<\/user_query>/)?.[1] ?? null;
+const EFFORT_SUFFIX = /-(minimal|low|medium|high|xhigh|max)(?:-fast)?$/;
+/** The 32-byte message hashes of a conversation-state protobuf, as hex. */
+const stateHashes = (buf) => (pbFields(buf) ?? [])
+    .filter(([f, v]) => f === 1 && Buffer.isBuffer(v) && v.length === 32)
+    .map(([, v]) => v.toString("hex"));
+/** Cursor tool name: MCP calls through CallDynamicTool get the `mcp__server` key other hosts use. */
+function cursorTool(name, args) {
+    return name === "CallDynamicTool" && args.namespace
+        ? `mcp__${String(args.namespace)}__${str(args.toolName) ?? "?"}`
+        : (str(name) ?? "?");
+}
+/** Effort from the model name's suffix (`-fast` is not effort), else from the chat's model setting. */
+function cursorEffort(model, config) {
+    const m = EFFORT_SUFFIX.exec(model ?? "");
+    if (m)
+        return m[1];
+    const selected = arr(config.selectedModels).filter(isObj);
+    const hit = selected.find((s) => s.modelId === model) ?? (selected.length === 1 ? selected[0] : null);
+    for (const p of arr(hit?.parameters))
+        if (isObj(p) && (p.id === "effort" || p.id === "reasoning_effort"))
+            return str(p.value);
+    return null;
+}
+/** One Cursor chat → records. Cursor records no token counts; times are the chat's first and last. */
+function cursorRecords(e) {
+    const o = new Out();
+    o.meta({ cwd: e.cwd, entrypoint: e.entrypoint });
+    o.at(e.start ?? NaN);
+    o.at(e.end ?? NaN);
+    let model = e.model;
+    let n = 0;
+    const call = (id) => o.call({ id, model, effort: cursorEffort(model, e.modelConfig) });
+    const user = (s) => {
+        if (s.includes("Your conversation was summarized")) {
+            o.compaction();
+            o.summary(s);
+        }
+        else if (s.includes("<cursor_commands>"))
+            o.user(s);
+        else {
+            const q = userQuery(s);
+            if (q)
+                o.user(q);
+        }
+    };
+    if (e.load) {
+        for (const m of e.load()) {
+            if (!isObj(m))
+                continue;
+            const parts = Array.isArray(m.content)
+                ? m.content
+                : [{ type: "text", text: String(m.content ?? "") }];
+            const cursorOpts = (x) => {
+                const po = isObj(x) && isObj(x.providerOptions) ? x.providerOptions : {};
+                return isObj(po.cursor) ? po.cursor : {};
+            };
+            if (m.role === "assistant") {
+                const id = `a${n++}`;
+                model = str(parts.map((p) => cursorOpts(p).modelName).find((v) => v)) ?? model;
+                call(id);
+                for (const p of parts) {
+                    if (!isObj(p))
+                        continue;
+                    if (p.type === "text" || p.type === "reasoning")
+                        o.text(id, (str(p.text) ?? "").length);
+                    else if (p.type === "tool-call") {
+                        const args = isObj(p.args) ? p.args : {};
+                        o.text(id, JSON.stringify(args).length);
+                        o.tool(str(p.toolCallId), cursorTool(p.toolName, args), {
+                            shell: CURSOR_SHELL.has(String(p.toolName)) ? str(args.command) : null,
+                            readPath: p.toolName === "Read" ? str(args.path) : null,
+                            partial: args.offset !== undefined || args.limit !== undefined,
+                        });
+                    }
+                }
+            }
+            else if (m.role === "tool") {
+                const hl = cursorOpts(m).highLevelToolCallResult;
+                const h = isObj(hl) ? hl : {};
+                const failed = Boolean(h.isError) || Boolean(isObj(h.output) && !("success" in h.output));
+                for (const p of parts)
+                    if (isObj(p) && p.type === "tool-result")
+                        o.result(str(p.toolCallId), failed, p.result);
+            }
+            else if (m.role === "user") {
+                if (cursorOpts(m).isSummary) {
+                    o.compaction();
+                    o.summary(partsText(parts));
+                }
+                else
+                    user(partsText(parts));
+            }
+        }
+    }
+    else if (e.transcript) {
+        // Transcripts keep only the messages: no model, no tool results, no times.
+        let u = 0;
+        for (const d of jsonLines(e.transcript)) {
+            const msg = isObj(d.message) ? d.message : {};
+            const parts = arr(msg.content);
+            if (d.role === "assistant") {
+                const id = `a${n++}`;
+                call(id);
+                for (const p of parts) {
+                    if (!isObj(p))
+                        continue;
+                    if (p.type === "text")
+                        o.text(id, (str(p.text) ?? "").length);
+                    else if (p.type === "tool_use") {
+                        const args = isObj(p.input) ? p.input : {};
+                        o.text(id, JSON.stringify(args).length);
+                        o.tool(`${id}:${u++}`, cursorTool(p.name, args), {
+                            shell: CURSOR_SHELL.has(String(p.name)) ? str(args.command) : null,
+                            readPath: p.name === "Read" ? str(args.path) : null,
+                            partial: args.offset !== undefined || args.limit !== undefined,
+                        });
+                    }
+                }
+            }
+            else if (d.role === "user")
+                user(partsText(parts));
+        }
+    }
+    return o.records;
+}
+function listCursor(home) {
+    const transcripts = new Map();
+    for (const file of walkFiles(path.join(home, ".cursor", "projects"), (n) => n.endsWith(".jsonl"))) {
+        if (file.includes(`${path.sep}agent-transcripts${path.sep}`))
+            transcripts.set(path.basename(file, ".jsonl"), file);
+    }
+    const entries = new Map();
+    const add = (e) => {
+        const t = transcripts.get(e.id) ?? null;
+        if (!e.load && !t)
+            return;
+        const st = t ? sizeOf(t) : null;
+        const chat = { ...e, transcript: t };
+        entries.set(e.id, {
+            id: e.id,
+            parent: e.parent,
+            agent: e.agent,
+            size: e.size + (st?.size ?? 0),
+            mtime: e.generating ? Infinity : Math.max(e.mtime, st?.mtime ?? 0),
+            cwd: () => e.cwd,
+            read: () => cursorRecords(chat),
+            generating: Boolean(e.generating),
+        });
+    };
+    const db = openDbSync(path.join(home, "Library", "Application Support", "Cursor", "User", "globalStorage", "state.vscdb"));
+    if (db && tableNames(db).has("composerHeaders")) {
+        const kv = db.prepare("select value from cursorDiskKV where key = ?");
+        const value = (key) => bytesOf(kv.get(key)?.value);
+        for (const h of db
+            .prepare("select composerId, createdAt, lastUpdatedAt, isSubagent, subagentTypeName, value from composerHeaders")
+            .all()) {
+            const id = String(h.composerId);
+            const head = jsonOr(String(h.value ?? ""));
+            const data = jsonOr(value(`composerData:${id}`)?.toString() ?? "", {});
+            const conv = str(data.conversationState);
+            const state = conv !== null && conv.startsWith("~") ? Buffer.from(conv.slice(1), "base64") : null;
+            const hashes = state ? stateHashes(state) : [];
+            const info = isObj(head.subagentInfo) ? head.subagentInfo : {};
+            const created = num(h.createdAt) ?? 0;
+            const updated = Math.max(num(h.lastUpdatedAt) ?? 0, num(head.conversationCheckpointLastUpdatedAt) ?? 0, created);
+            const config = isObj(data.modelConfig) ? data.modelConfig : {};
+            const wsUri = isObj(head.workspaceIdentifier) && isObj(head.workspaceIdentifier.uri)
+                ? head.workspaceIdentifier.uri
+                : {};
+            add({
+                id,
+                parent: h.isSubagent
+                    ? (str(info.parentComposerId) ?? str(info.rootParentConversationId))
+                    : null,
+                agent: str(h.subagentTypeName) ?? str(info.subagentTypeName),
+                cwd: pbStr(state, "21.1") ?? str(wsUri.fsPath),
+                entrypoint: pbStr(state, "22") ?? "ide",
+                model: str(config.modelName),
+                modelConfig: config,
+                start: pbNum(state, "26") ?? num(h.createdAt) ?? num(head.createdAt),
+                end: updated,
+                size: conv?.length ?? 0,
+                mtime: updated,
+                generating: arr(data.generatingBubbleIds).length > 0,
+                load: hashes.length
+                    ? () => hashes
+                        .map((x) => jsonOr(value(`agentKv:blob:${x}`)?.toString() ?? "", {}))
+                        .filter((m) => Object.keys(m).length > 0)
+                    : null,
+            });
+        }
+    }
+    for (const file of walkFiles(path.join(home, ".cursor", "chats"), (n) => n === "store.db")) {
+        const id = path.basename(path.dirname(file));
+        if (entries.has(id))
+            continue;
+        const store = openDbSync(file);
+        if (!store)
+            continue;
+        const metaHex = store.prepare("select value from meta where key = '0'").get()?.value;
+        const meta = metaHex ? jsonOr(Buffer.from(String(metaHex), "hex").toString()) : {};
+        const blob = store.prepare("select data from blobs where id = ?");
+        const get = (x) => bytesOf(blob.get(x)?.data);
+        const root = str(meta.latestRootBlobId) ? get(String(meta.latestRootBlobId)) : null;
+        const hashes = root ? stateHashes(root) : [];
+        const sidecar = readJsonFile(path.join(path.dirname(file), "meta.json"));
+        const side = sidecar.ok && isObj(sidecar.value) ? sidecar.value : {};
+        const st = sizeOf(file);
+        const info = isObj(meta.subagentInfo) ? meta.subagentInfo : {};
+        add({
+            id,
+            parent: str(info.parentAgentId),
+            agent: str(info.typeName),
+            cwd: pbStr(root, "21.1") ?? str(side.cwd),
+            entrypoint: pbStr(root, "22") ?? "cli",
+            model: null,
+            modelConfig: {},
+            start: num(side.createdAtMs) ?? num(meta.createdAt) ?? null,
+            end: num(side.updatedAtMs) ?? st?.mtime ?? null,
+            size: st?.size ?? 0,
+            mtime: st?.mtime ?? 0,
+            load: hashes.length
+                ? () => hashes
+                    .map((x) => jsonOr(get(x)?.toString() ?? "", {}))
+                    .filter((m) => Object.keys(m).length > 0)
+                : null,
+        });
+    }
+    // Chats whose state is gone (archived) survive only as transcripts; subagents sit beside them.
+    for (const [id, file] of transcripts) {
+        if (entries.has(id))
+            continue;
+        const st = sizeOf(file);
+        const parentDir = path.dirname(path.dirname(file));
+        const isSub = path.basename(path.dirname(file)) === "subagents";
+        add({
+            id,
+            parent: isSub ? path.basename(parentDir) : null,
+            agent: null,
+            cwd: null,
+            entrypoint: "ide",
+            model: null,
+            modelConfig: {},
+            start: st?.mtime ?? null,
+            end: st?.mtime ?? null,
+            size: 0,
+            mtime: st?.mtime ?? 0,
+            load: null,
+        });
+    }
+    return groupByRoot("cursor", [...entries.values()]);
+}
+// Antigravity: ~/.gemini/antigravity*/conversations/<id>.db (SQLite holding protobuf) -------------
+const AGY_ROOTS = ["antigravity", "antigravity-cli", "antigravity-ide"];
+const EFFORT_NAME = /-(minimal|low|medium|high|xhigh)$/i;
+const EFFORT_LABEL = /\((minimal|low|medium|high|xhigh)\)\s*$/i;
+const BKIT_AGENT_PATH = /\.agents\/plugins\/bkit\/agents\/([\w.-]+?)\.md/g;
+/** `gemini-3.5-flash-medium` → model `gemini-3.5-flash`, effort `medium`; `-lite` is not effort. */
+function splitModel(name, label) {
+    if (name === null)
+        return { model: null, effort: null };
+    const suffix = EFFORT_NAME.exec(name);
+    const model = suffix ? name.slice(0, suffix.index) : name;
+    const effort = EFFORT_LABEL.exec(label ?? "")?.[1] ?? suffix?.[1] ?? null;
+    return { model, effort: effort === null ? null : effort.toLowerCase() };
+}
+/** The one bkit agent a brief names by its agent file path; none or several → null. */
+function briefAgent(text) {
+    const names = new Set([...(text ?? "").matchAll(BKIT_AGENT_PATH)].map((m) => m[1]));
+    return names.size === 1 ? [...names][0] : null;
+}
+const transcriptFile = (rootDir, id) => path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
+/** The conversation's records from its transcript, for when its `.db` cannot be read. */
+function agyTranscriptRecords(rootDir, id) {
+    const o = new Out();
+    const lines = jsonLines(transcriptFile(rootDir, id));
+    const system = lines.find((d) => d.type === "SYSTEM_MESSAGE");
+    const agent = briefAgent(system ? JSON.stringify(system) : null);
+    lines.forEach((d, i) => {
+        const at = msOf(d.created_at);
+        o.at(at);
+        if (d.type !== "PLANNER_RESPONSE")
+            return;
+        const { model, effort } = splitModel(str(d.model), null);
+        o.call({
+            id: `t${i}`,
+            time: finite(at),
+            model,
+            effort: effort ?? EFFORT_NAME.exec(str(d.model) ?? "")?.[1]?.toLowerCase() ?? null,
+            agent,
+            tokens: {
+                input: num(d.input_tokens),
+                cacheWrite: null,
+                cacheRead: num(d.cache_read_tokens),
+                output: num(d.output_tokens),
+                thinking: null,
+            },
+        });
+    });
+    return o.records;
+}
+function agyMeta(db) {
+    const b = bytesOf(db.prepare("select data from trajectory_metadata_blob limit 1").get()?.data);
+    return b && { cwd: fileOf(pbStr(b, "1.1")), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
+}
+function agyRecords(file, rootDir, id, agent) {
+    const db = file ? openDbSync(file) : null;
+    const tables = db ? tableNames(db) : new Set();
+    if (!db || !tables.has("steps") || !tables.has("gen_metadata")) {
+        return agyTranscriptRecords(rootDir, id);
+    }
+    const o = new Out();
+    const meta = tables.has("trajectory_metadata_blob") ? agyMeta(db) : null;
+    o.meta({ cwd: meta?.cwd, entrypoint: path.basename(rootDir), slugHint: meta?.slug });
+    o.at(meta?.created ?? NaN);
+    const steps = db
+        .prepare("select idx, step_type, status, metadata, step_payload from steps order by idx")
+        .all();
+    const stepTime = new Map();
+    for (const s of steps)
+        stepTime.set(Number(s.idx), pbTime(bytesOf(s.metadata), "1"));
+    for (const g of db.prepare("select idx, data from gen_metadata order by idx").all()) {
+        const b = bytesOf(g.data);
+        if (!b)
+            continue;
+        const { model, effort } = splitModel(pbStr(b, "1.19"), pbStr(b, "1.21"));
+        const time = pbAll(b, "2")
+            .filter((v) => typeof v === "number")
+            .map((idx) => stepTime.get(idx))
+            .find((t) => t !== undefined && Number.isFinite(t));
+        o.call({
+            id: `g${String(g.idx)}`,
+            time: time ?? null,
+            model,
+            effort,
+            agent,
+            tokens: {
+                input: pbNum(b, "1.4.2"),
+                cacheWrite: null,
+                cacheRead: pbNum(b, "1.4.5"),
+                output: pbNum(b, "1.4.3"),
+                thinking: pbNum(b, "1.4.9"),
+            },
+        });
+    }
+    for (const s of steps) {
+        const md = bytesOf(s.metadata);
+        const pay = bytesOf(s.step_payload);
+        const ms = pbTime(md, "1");
+        o.at(ms);
+        if (s.step_type === 14) {
+            const text = pbStr(pay, "19.2");
+            if (text)
+                o.user(text, finite(ms));
+        }
+        else if (s.step_type === 15) {
+            o.text(null, (pbStr(pay, "20.3") ?? "").length);
+            for (const call of pay ? pbAll(pay, "20.7") : []) {
+                if (!Buffer.isBuffer(call))
+                    continue;
+                const name = pbStr(call, "2") ?? "?";
+                const raw = pbStr(call, "3") ?? "";
+                const args = jsonOr(raw);
+                o.text(null, raw.length);
+                o.tool(pbStr(call, "1"), name, {
+                    shell: name === "run_command" ? str(args.CommandLine) : null,
+                    readPath: name === "view_file" ? str(args.AbsolutePath) : null,
+                    partial: args.StartLine !== undefined || args.EndLine !== undefined,
+                });
+            }
+        }
+        else if (s.step_type === 101)
+            o.records.push({ kind: "close-output", text: pbStr(pay, "114.2.2") ?? "" });
+        else {
+            const useId = pbStr(md, "4.1");
+            if (!useId)
+                continue;
+            const exit = s.step_type === 21 ? pbNum(pay, "28.6") : null;
+            o.result(useId, s.status === 7 || (exit !== null && exit !== 0), s.step_type === 21 ? pbStr(pay, "28.21.1") : undefined);
+        }
+    }
+    return o.records;
+}
+function listAntigravity(home, opts) {
+    const roots = opts.antigravityDir !== undefined
+        ? [opts.antigravityDir]
+        : [
+            ...AGY_ROOTS.map((r) => path.join(home, ".gemini", r)),
+            ...(process.env.ANTIGRAVITY_APP_DATA_DIR ? [process.env.ANTIGRAVITY_APP_DATA_DIR] : []),
+        ];
+    const found = new Map();
+    for (const rootDir of roots) {
+        const dir = path.join(rootDir, "conversations");
+        const names = readDirNames(dir);
+        for (const name of names.ok ? names.names.sort() : []) {
+            if (!name.endsWith(".db"))
+                continue;
+            const file = path.join(dir, name);
+            const id = name.slice(0, -".db".length);
+            const parts = [file, `${file}-wal`].map(sizeOf).filter((s) => s !== null && s.size > 0);
+            if (parts.length === 0 || !sizeOf(file))
+                continue;
+            const size = parts.reduce((a, s) => a + (s?.size ?? 0), 0);
+            if ((found.get(id)?.size ?? -1) >= size)
+                continue;
+            found.set(id, {
+                id,
+                rootDir,
+                file,
+                size,
+                mtime: Math.max(...parts.map((s) => s?.mtime ?? 0)),
+            });
+        }
+        // A run's conversation can be known by its transcript alone.
+        if (opts.run) {
+            const brain = readDirNames(path.join(rootDir, "brain"));
+            for (const id of brain.ok ? brain.names.sort() : []) {
+                if (found.has(id) || !SESSION_ID.test(id))
+                    continue;
+                const st = sizeOf(transcriptFile(rootDir, id));
+                if (st)
+                    found.set(id, { id, rootDir, file: null, size: st.size, mtime: st.mtime });
+            }
+        }
+    }
+    const raws = [...found.values()].map((e) => {
+        const db = e.file ? openDbSync(e.file) : null;
+        const tables = db ? tableNames(db) : new Set();
+        // A child's step 1 (type 101) names the chat that spawned it and carries its brief.
+        const brief = db && tables.has("steps")
+            ? bytesOf(db.prepare("select step_payload from steps where idx = 1 and step_type = 101").get()
+                ?.step_payload)
+            : null;
+        const cwd = db && tables.has("trajectory_metadata_blob") ? (agyMeta(db)?.cwd ?? null) : null;
+        const spawner = pbStr(brief, "114.4.3");
+        const agent = briefAgent(pbStr(brief, "114.4.4"));
+        return {
+            id: e.id,
+            parent: spawner !== e.id ? spawner : null,
+            agent,
+            size: e.size,
+            mtime: e.mtime,
+            cwd: () => cwd,
+            read: () => agyRecords(e.file, e.rootDir, e.id, agent),
+        };
+    });
+    return groupByRoot("antigravity", raws);
+}
+// Entry points ------------------------------------------------------------------------------------
+const LISTERS = {
+    "claude-code": listClaude,
+    codex: listCodex,
+    opencode: listOpencode,
+    cursor: listCursor,
+    antigravity: listAntigravity,
+};
+const slugCache = new Map();
+/** `owner/repo` of the git repo `cwd` is in (its `origin` remote); "" when there is none. */
+function repoSlug(cwd) {
+    if (!cwd)
+        return "";
+    const cached = slugCache.get(cwd);
+    if (cached !== undefined)
+        return cached;
+    let dir = cwd;
+    while (dir !== path.dirname(dir) && !fs.existsSync(dir))
+        dir = path.dirname(dir);
+    const r = spawnSync("git", ["-C", dir, "config", "--get", "remote.origin.url"], {
+        encoding: "utf8",
+        stdio: ["ignore", "pipe", "ignore"],
+    });
+    const slug = r.status === 0
+        ? (r.stdout
+            .trim()
+            .replace(/\.git$/, "")
+            .match(/[/:]([^/:]+\/[^/:]+)$/)?.[1] ?? "")
+        : "";
+    slugCache.set(cwd, slug);
+    return slug;
+}
+function linkOf(e, run) {
+    if (run.sessions.includes(chatFingerprint(e.platform, e.id)))
+        return "read";
+    if (run.chat && run.chat.platform === e.platform && e.ids.includes(run.chat.id))
+        return "read";
+    if (run.repo === undefined ||
+        run.issue === undefined ||
+        run.issue === null ||
+        run.start === undefined ||
+        run.end === undefined)
+        return null;
+    const records = e.members[0].read();
+    const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
+    if (times.length === 0)
+        return null;
+    const hit = chatRuns({
+        key: `${e.platform}:${e.id}`,
+        repo: repoSlug(e.cwd()),
+        issues: chatIssues(records),
+        start: Math.min(...times),
+        end: Math.max(...times),
+    }, [{ sessions: run.sessions, issue: run.issue, repo: run.repo, start: run.start, end: run.end }]);
+    return hit.length > 0 ? "matched" : null;
+}
+/** Every chat on the machine, or the chats of one run (each with how it was linked). */
+export function listChatsSync(home, opts = {}) {
+    const want = opts.platforms ?? PLATFORMS;
+    const all = PLATFORMS.filter((p) => want.includes(p)).flatMap((p) => LISTERS[p](home, opts));
+    const run = opts.run;
+    if (!run)
+        return all;
+    return all.flatMap((e) => {
+        const link = linkOf(e, run);
+        return link === null ? [] : [{ ...e, link }];
+    });
+}
+/** One chat's records: the main chat and each subagent chat with its agent name. */
+export function readChatSync(entry) {
+    const [main, ...subs] = entry.members;
+    return {
+        main: main.read(),
+        subs: subs.map((s) => ({ agent: s.agent, records: s.read() })),
+    };
+}
+export const listChats = (home, opts = {}) => Promise.resolve(listChatsSync(home, opts));
+export const readChat = (entry) => Promise.resolve(readChatSync(entry));
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ef9dfc461..25e3c0839 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,7 +89,7 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-15 module-scope side effects in 6 of 131 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+15 module-scope side effects in 6 of 132 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
@@ -126,16 +126,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>173 symbols · 2 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -146,6 +146,7 @@ flowchart LR
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
+  nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
@@ -196,6 +197,7 @@ flowchart LR
   linkStyle 23 stroke:#59636e80,stroke-width:2px
   linkStyle 24 stroke:#59636e80,stroke-width:2px
   linkStyle 25 stroke:#59636e80,stroke-width:2px
+  linkStyle 26 stroke:#59636e80,stroke-width:2px
 ```
 
 ## Architecture — modules
@@ -294,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>39 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>34 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>33 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>88 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
@@ -338,6 +340,7 @@ flowchart LR
     end
     subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
       n_bkit_core_engine_shared_branches["branches<br/>4 symbols · 1 files"]
+      n_bkit_core_engine_shared_chats["chats<br/>106 symbols · 1 files"]
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
@@ -348,7 +351,7 @@ flowchart LR
       n_bkit_core_engine_tools_instructions_sources["instructions-sources<br/>51 symbols · 1 files"]
     end
   end
-  nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>173 symbols · 2 files"]
   n_bkit_core_engine_commands_workflow_branches -->|129| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|81| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|76| n_bkit_core_engine_commands_lib
@@ -416,6 +419,8 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_ledgers_compact -->|16| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_shared_chats -->|16| n_bkit_core_engine_shared_json
+  nscripts_harvest -->|16| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_checks_after_index -->|15| n_bkit_core_engine_checks_after_github
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_land -->|15| n_bkit_core_engine_commands_lib
@@ -451,7 +456,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tests -->|12| n_bkit_core_engine_commands_workflow_tests_changed
@@ -512,6 +516,7 @@ flowchart LR
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_run_facts -->|8| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_commands_workflow_worktrees
@@ -708,6 +713,7 @@ flowchart LR
   style n_bkit_core_engine_render_hosts stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_render_models stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_branches stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_shared_chats stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_package_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_package_manager stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -801,8 +807,8 @@ flowchart LR
   linkStyle 83 stroke:#59636e,stroke-width:6px
   linkStyle 84 stroke:#59636e,stroke-width:6px
   linkStyle 85 stroke:#59636e,stroke-width:6px
-  linkStyle 86 stroke:#59636eb3,stroke-width:3px
-  linkStyle 87 stroke:#59636eb3,stroke-width:3px
+  linkStyle 86 stroke:#59636e,stroke-width:6px
+  linkStyle 87 stroke:#59636e,stroke-width:6px
   linkStyle 88 stroke:#59636eb3,stroke-width:3px
   linkStyle 89 stroke:#59636eb3,stroke-width:3px
   linkStyle 90 stroke:#59636eb3,stroke-width:3px
@@ -885,8 +891,8 @@ flowchart LR
   linkStyle 167 stroke:#59636eb3,stroke-width:3px
   linkStyle 168 stroke:#59636eb3,stroke-width:3px
   linkStyle 169 stroke:#59636eb3,stroke-width:3px
-  linkStyle 170 stroke:#59636e80,stroke-width:2px
-  linkStyle 171 stroke:#59636e80,stroke-width:2px
+  linkStyle 170 stroke:#59636eb3,stroke-width:3px
+  linkStyle 171 stroke:#59636eb3,stroke-width:3px
   linkStyle 172 stroke:#59636e80,stroke-width:2px
   linkStyle 173 stroke:#59636e80,stroke-width:2px
   linkStyle 174 stroke:#59636e80,stroke-width:2px
@@ -965,6 +971,8 @@ flowchart LR
   linkStyle 247 stroke:#59636e80,stroke-width:2px
   linkStyle 248 stroke:#59636e80,stroke-width:2px
   linkStyle 249 stroke:#59636e80,stroke-width:2px
+  linkStyle 250 stroke:#59636e80,stroke-width:2px
+  linkStyle 251 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 3679d6cce..fa8aa1986 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -383,3 +383,4 @@
 {"schema":3,"ts":1796910217682,"firstTs":1796904157777,"updates":2,"kind":"failure","key":"tracker-header-asserts-labels-nonempty-vs-null-fallback","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["#1135",".bkit/core/workflows/bkit-auto.md",".bkit/core/workflows/bkit-build.md","1135-keep-next-labels","fadcc6095","89d81fe1f"],"summary":"Linear and Jira tracker headers assert STATE and LABELS non-empty before tool calls, but auto never holds STATE and a failed label read now holds LABELS as null before the MCP fallback.","description":"Every workflow's Linear and Jira **Tracker** header says to assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls. `/bkit-auto` never holds `STATE`, and its Failure Path step 2 holds the printed `labels` as `LABELS` after a failed engine read prints `labels: null`; the phase-workflow Failure Paths do the same on exit 0 or 5. Read literally, the assertion blocks the one MCP read and the fallback write that the `workflow-labels-transition` clause and the auto step 2 text require, so `bkit:failed` may not land on Linear or Jira after a failed engine read. Found during holistic plan verification of 1135; not part of any plan task.","severity":"LOW","status":"CLOSED"}
 {"schema":3,"ts":1796935689605,"firstTs":1796904157777,"updates":3,"kind":"failure","key":"tracker-header-asserts-labels-nonempty-vs-null-fallback","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manual","step":"manager-landing"},"references":["#1135",".bkit/instructions.md",".bkit/core/workflows/bkit-build.md","8d5e309b6"],"summary":"Outside /bkit-auto, a Linear or Jira issue with no labels at Step 1 leaves LABELS empty after a failed label read, so the header's non-empty assertion blocks the MCP label fallback.","description":"The 1135 fix exempts only the /bkit-auto failure fallback from the Linear and Jira header rule that STATE and LABELS are non-empty before tool calls. In design, plan, build, debug and ship, a failed label read holds the Step 1 `--label` snapshot as `LABELS`; when the issue had no labels at Step 1 that snapshot is empty, and the header assertion then stops the fallback write. Found by the manager's fresh review of 1135 at landing.","severity":"LOW","status":"OPEN"}
 {"schema":3,"ts":1796935689606,"firstTs":1796935689606,"updates":1,"kind":"failure","key":"transition-labels-empty-snapshot-keeps-old-phase","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manual","step":"manager-landing"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts"],"summary":"transitionLabels computes the labels to remove from the passed snapshot, so an empty snapshot leaves the old workflow and next:* labels on the issue at a phase start.","description":"`transitionLabels` (`.bkit/core/engine/commands/workflow/issues.ts:236`) derives `remove` from the label snapshot it is given. When that snapshot is empty (a failed or skipped read), nothing is removed, so a phase start adds the new `bkit:*` label beside the previous workflow label and any `next:*` label. Pre-existing; found by the manager's fresh review of 1135 at landing.","severity":"MEDIUM","status":"OPEN"}
+{"schema":3,"ts":1797050668836,"firstTs":1797050668836,"updates":1,"kind":"failure","key":"change-form-test-reads-removed-bkit-change-yml","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/tests.test.ts","5f7dde0ec"],"severity":"LOW","status":"OPEN","summary":"Two `shipped task examples` tests in tests.test.ts read `.github/ISSUE_TEMPLATE/bkit-change.yml`, which commit 5f7dde0ec removed, so they fail with ENOENT on every run.","description":"`this repo's change form shows every plan cap with its settings default` and `this repo's change form shows the caps this repo's package.json sets` (tests.test.ts around line 3119) open `.github/ISSUE_TEMPLATE/bkit-change.yml`. The folder holds bkit-bug.yml, bkit-feature.yml and bkit-task.yml only. Seen in `bkit tests changed` on the 1208 branch; unrelated to that change."}
diff --git a/package.json b/package.json
index b7c115a9c..c4458a3ab 100644
--- a/package.json
+++ b/package.json
@@ -81,7 +81,7 @@
     "bkit:lint:workflows": "bash -c 'if command -v actionlint >/dev/null 2>&1; then actionlint; else echo \"[bkit] actionlint missing — skipping workflow lint (install actionlint to enable)\"; fi'",
     "test": "node scripts/ci/bkit-test-awake.mjs vitest run",
     "harvest": "tsx scripts/harvest/bkit-harvest.mjs",
-    "test:harvest": "node scripts/ci/bkit-test-awake.mjs node scripts/harvest/bkit-harvest.test.mjs",
+    "test:harvest": "node scripts/ci/bkit-test-awake.mjs tsx scripts/harvest/bkit-harvest.test.mjs",
     "test:integration": "node scripts/ci/bkit-test-awake.mjs vitest run integration.test",
     "test:coverage:unit": "node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'",
     "bkit:test:bats": "node scripts/ci/bkit-test-awake.mjs --shell 'pnpm exec bats ${BKIT_TEST_REPORT_DIR:+--report-formatter junit --output \"$BKIT_TEST_REPORT_DIR\"} tests/shell/*.bats'",
diff --git a/scripts/ci/bkit-test-file.mjs b/scripts/ci/bkit-test-file.mjs
index 9cd324133..b5711c94a 100644
--- a/scripts/ci/bkit-test-file.mjs
+++ b/scripts/ci/bkit-test-file.mjs
@@ -56,6 +56,7 @@ export function runnerCommand(kind, files, { report = "", passWithNoTests = fals
       cmd: process.execPath,
       args: [
         "--test",
+        "--import=tsx",
         ...nodeTestLimitArgs(),
         ...(report
           ? [
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 98eada6c6..d49f8aaeb 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -150,9 +150,23 @@ import { createHash } from "node:crypto";
 import fs from "node:fs";
 import os from "node:os";
 import path from "node:path";
-import readline from "node:readline";
-import { fileURLToPath, pathToFileURL } from "node:url";
-import { createZstdDecompress } from "node:zlib";
+import { fileURLToPath } from "node:url";
+
+// The engine's TypeScript: `pnpm harvest` and `pnpm test:harvest` run this file under tsx.
+import {
+  chatRuns,
+  CMD_BLOCK,
+  expandedCommand,
+  issueRef,
+  listChatsSync,
+  PLATFORMS,
+  readChatSync,
+  SKILL_LINK,
+  SKILL_NAME,
+  TYPED_CMD,
+} from "../../.bkit/core/engine/shared/chats.ts";
+
+export { chatRuns, expandedCommand, issueRef };
 
 export const DEFAULT_SETTLE_HOURS = 24;
 /** Platform of rows written before rows carried one. */
@@ -166,47 +180,6 @@ const TIME_LINK_GRACE_MS = 15 * 60 * 1000;
 const HOUR_MS = 60 * 60 * 1000;
 const DAY_MS = 24 * HOUR_MS;
 
-/** A workflow's name after `bkit-`; `bkit-build-plan-tasks` (an agent) is not one. */
-const WF_NAME = String.raw`(design|plan|build|debug|ship|auto)(?![\w-])`;
-/** The rest of the line, up to the next workflow start on it. */
-const UNTIL_NEXT = String.raw`((?:(?!\[?[/$]bkit-)[^\n])*)`;
-/** Claude Code's slash command, anywhere in the message; `<command-args>` is optional. */
-const CMD_BLOCK = new RegExp(
-  String.raw`<command-name>/bkit-${WF_NAME}</command-name>(?:\s*<command-args>([\s\S]*?)</command-args>)?`,
-  "g",
-);
-/** Codex's skill link, anywhere in the prompt: `[$bkit-build](…/SKILL.md) #1301`. */
-const SKILL_LINK = new RegExp(String.raw`\[\$bkit-${WF_NAME}\]\([^)]*\)${UNTIL_NEXT}`, "g");
-/**
- * A typed `/bkit-debug #826` or `$bkit-plan 650`, anywhere in the prompt: after whitespace or `(`
- * (not inside backticks or a path), followed by a reference or ending its line. Prose such as
- * "the /bkit-ship workflow" is neither.
- */
-const TYPED_CMD = new RegExp(
-  String.raw`(?<![^\s(])[/$]bkit-${WF_NAME}(?:[ \t]+((?:#?\d|https?://|[\w.-]+/[\w.-])${UNTIL_NEXT.slice(1, -1)})|[ \t]*(?=\n|$))`,
-  "g",
-);
-const ISSUE_REFS = [
-  /^[\s`]*#?(\d+)\b/,
-  /(?:^|[\s(`])#(\d+)\b/,
-  /\/issues\/(\d+)\b/,
-  /(?:^|\s)[\w.-]+\/(\d+)-[\w.-]/,
-];
-
-/**
- * The issue a workflow start's arguments name: a leading `#N` or `N`, a later `#N`, an issue URL,
- * or a `type/N-slug` branch. A PR or CI run link names none: null.
- */
-export function issueRef(args) {
-  for (const re of ISSUE_REFS) {
-    const m = (args ?? "").match(re);
-    if (m) return Number(m[1]);
-  }
-  return null;
-}
-
-/** `bkit-build` or `<plugin>:bkit-build`, as a Skill tool call names it. */
-const SKILL_NAME = new RegExp(String.raw`^(?:[\w-]+:)?bkit-${WF_NAME}$`);
 const SUMMARY_CMD = /\/bkit-([a-z-]+)\s+#?(\d+)\b/g;
 const MENTION = /(?:#|issues\/)(\d{2,6})\b/g;
 const BKIT_CLI = /(?:^|[\s;&|(])(?:[\w./-]*\/)?bkit\s+([a-z][a-z-]*)(?:\s+([a-z][a-z-]*))?/g;
@@ -267,12 +240,6 @@ const BKIT_VAR = /\b([A-Za-z_]\w*)=["']?[^\s;"']*\/bkit["']?(?=[\s;]|$)/g;
 const CLOSE_CMD = /\bworkflows\s+(?:close|promote)\b/;
 /** `parentSha: <sha>` in text output, `"parentSha":"<sha>"` under `--json` (escaped inside a JSON string). */
 const PARENT_SHA = /\bparentSha(?:\\?")?\s*:\s*(?:\\?")?([0-9a-f]{40})\b/g;
-/** A workflow command a host pasted in expanded: bkit's opencode anchor + workflow heading, or Cursor's command block. */
-const SESSION_PROMPT = /\*\*Session prompt:\*\*\s*([^\n]*)/;
-const WORKFLOW_HEADING =
-  /^# (?:(Design|Plan|Build|Debug|Ship) Feature \(Workflow \d\/\d\)|(Auto))\s*$/m;
-const CURSOR_CMD = /--- Cursor Command: bkit-([a-z-]+) ---/;
-const MANAGED_MARKER = /<!-- bkit:managed v(\d+\.\d+\.\d+[\w.-]*)/;
 const WORKFLOWS = new Set(["design", "plan", "build", "debug", "ship", "auto"]);
 
 const BASH_CLASSES = [
@@ -488,14 +455,6 @@ export function shellPlanReads(cmd) {
 const toolKey = (name) =>
   name.startsWith("mcp__") ? name.split("__").slice(0, 2).join("__") : name;
 
-function textOf(content) {
-  if (typeof content === "string") return content;
-  return (content ?? [])
-    .filter((b) => b && typeof b === "object" && b.type === "text")
-    .map((b) => b.text ?? "")
-    .join(" ");
-}
-
 /** Add one model's counts into `{model: {turns, read, input, cacheWrite, cacheRead, output, outputEst}}`. */
 export function addModel(models, model, c) {
   const m = (models[model] ??= {
@@ -513,27 +472,6 @@ export function addModel(models, model, c) {
 const resultText = (c) => (typeof c === "string" ? c : JSON.stringify(c ?? ""));
 const bump = (obj, k, n = 1) => (obj[k] = (obj[k] ?? 0) + n);
 
-/**
- * `{text: "/bkit-<workflow> <n>", version}` for a prompt that is an expanded workflow command,
- * else null. `version` is the bkit version stamped in the command's managed marker.
- */
-export function expandedCommand(s) {
-  let wf = s.match(CURSOR_CMD)?.[1] ?? null;
-  let args = s.match(/<user_query>\s*([\s\S]*?)<\/user_query>/)?.[1] ?? "";
-  if (!wf) {
-    const h = s.match(WORKFLOW_HEADING);
-    const sp = s.match(SESSION_PROMPT);
-    if (!h || !sp) return null;
-    wf = (h[1] ?? h[2]).toLowerCase();
-    args = sp[1];
-  }
-  const n = args.match(/#?(\d+)/)?.[1];
-  return {
-    text: n ? `/bkit-${wf} ${n}` : `/bkit-${wf}`,
-    version: s.match(MANAGED_MARKER)?.[1] ?? null,
-  };
-}
-
 /**
  * Counts for one transcript, fed event by event by a host reader. Every host's reader turns its
  * own format into these calls, so every row has the same shape whatever host wrote it.
@@ -776,88 +714,6 @@ export class Tally {
   }
 }
 
-/** Every line of a JSONL file, plain or zstd-compressed (`.zst`), that parses to an object. */
-async function* jsonLines(file) {
-  const raw = fs.createReadStream(file);
-  const input = file.endsWith(".zst") ? raw.pipe(createZstdDecompress()) : raw;
-  const rl = readline.createInterface({ input, crlfDelay: Infinity });
-  for await (const line of rl) {
-    try {
-      const d = JSON.parse(line);
-      if (d && typeof d === "object") yield d;
-    } catch {
-      // skip a malformed or half-written line
-    }
-  }
-}
-
-// ---------------------------------------------------------------------------
-// Claude Code: ~/.claude/projects/<project>/<session>.jsonl + <session>/subagents/*.jsonl
-// ---------------------------------------------------------------------------
-
-/** One Claude Code transcript → counts, or null when it has no assistant message. */
-export async function scanTranscript(file) {
-  const t = new Tally();
-  for await (const d of jsonLines(file)) {
-    const ts = d.timestamp ? Date.parse(d.timestamp) : NaN;
-    t.at(ts);
-    t.meta({ cwd: d.cwd, hostVersion: d.version, entrypoint: d.entrypoint });
-    if (d.type === "system" && d.subtype === "compact_boundary") {
-      t.compaction();
-      continue;
-    }
-    const m = d.message;
-    if (!m || typeof m !== "object") continue;
-    const content = Array.isArray(m.content) ? m.content : [];
-
-    if (d.type === "assistant") {
-      const id = m.id;
-      // `<synthetic>`: a message Claude Code wrote itself (an API error notice), not a model call.
-      if (!id || m.model === "<synthetic>") continue;
-      const u = m.usage;
-      t.turn(id, {
-        model: m.model ?? d.requestedModel,
-        effort: d.effort,
-        at: ts,
-        usage: u && {
-          input: u.input_tokens ?? 0,
-          cacheWrite: u.cache_creation_input_tokens ?? 0,
-          cacheRead: u.cache_read_input_tokens ?? 0,
-          output: u.output_tokens ?? 0,
-        },
-      });
-      for (const b of content) {
-        if (!b || typeof b !== "object") continue;
-        if (b.type === "text") t.text(id, (b.text ?? "").length);
-        else if (b.type === "thinking") t.text(id, (b.thinking ?? "").length);
-        else if (b.type === "tool_use") {
-          const input = b.input ?? {};
-          t.text(id, JSON.stringify(input).length);
-          t.toolUse(b.id, b.name ?? "?", {
-            shell: b.name === "Bash" ? (input.command ?? "") : undefined,
-            readPath: b.name === "Read" ? (input.file_path ?? "") : undefined,
-            partial: input.offset !== undefined || input.limit !== undefined,
-          });
-          if (b.name === "Skill") t.skillCall(input.skill, input.args, ts);
-        }
-      }
-    } else if (d.type === "user") {
-      if (d.isCompactSummary) {
-        t.summaryText(textOf(m.content));
-        continue;
-      }
-      let hadResult = false;
-      for (const b of content) {
-        if (!b || typeof b !== "object" || b.type !== "tool_result") continue;
-        hadResult = true;
-        t.toolResult(b.tool_use_id, { isError: Boolean(b.is_error), output: b.content });
-      }
-      if (hadResult || d.isMeta) continue;
-      t.userText(textOf(m.content), ts);
-    }
-  }
-  return t.done();
-}
 
 // ---------------------------------------------------------------------------
 // One chat (session + subagents) → one `chat` row
@@ -907,25 +763,6 @@ export function toolMix(c) {
   return out;
 }
 
-/**
- * The runs a chat worked on: one whose `session` rows name the chat, or one of the chat's repo
- * whose issue the chat ran (`issue.all`) and whose window overlaps the chat.
- * @param {{key: string, repo: string, issues: string[], start: number, end: number}} chat
- * @param {object[]} runs  runWindows()
- */
-export function chatRuns(chat, runs) {
-  const fp = fingerprint(chat.key);
-  return runs.filter(
-    (r) =>
-      r.sessions.includes(fp) ||
-      (r.issue !== null &&
-        r.repo === chat.repo &&
-        chat.issues.includes(r.issue) &&
-        chat.start <= r.end &&
-        chat.end >= r.start),
-  );
-}
-
 /**
  * A chat's model calls split by run: `{<run key>: {main: {turns, tokens}, agents: {turns,
  * tokens}}}`. Each call counts for the run whose window holds its time; when two windows do,
@@ -2611,864 +2448,93 @@ function appendRows(file, rows) {
 }
 
 // ---------------------------------------------------------------------------
-// Hosts. Each lists its chats as
+// Hosts. shared/chats.ts lists and reads every host's chats; each chat the scan sees is
 //   {sessionId, files, bytes, mtime, cwd(), load()}
 // `bytes` changes whenever the chat does; `mtime` is its newest write (Infinity while the host
 // is still writing it); `load()` → {main, subs: [{agentType, counts}]}, counts from a Tally.
 // ---------------------------------------------------------------------------
 
-/** Every file under `dir` whose name passes `test`. */
-function walkFiles(dir, test, out = []) {
-  if (!fs.existsSync(dir)) return out;
-  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
-    const p = path.join(dir, e.name);
-    if (e.isDirectory()) walkFiles(p, test, out);
-    else if (test(e.name)) out.push(p);
-  }
-  return out;
-}
-
-/** Chats from host entries `{id, parent, agentType, size, mtime, …}`: subagents fold into their root. */
-function groupByRoot(entries, toChat) {
-  const byId = new Map(entries.map((e) => [e.id, e]));
-  const rootOf = (e) => {
-    const seen = new Set();
-    while (e.parent && byId.has(e.parent) && !seen.has(e.id)) {
-      seen.add(e.id);
-      e = byId.get(e.parent);
-    }
-    return e;
-  };
-  const groups = new Map();
-  for (const e of entries) {
-    const root = rootOf(e);
-    const g = groups.get(root.id) ?? groups.set(root.id, { root, kids: [] }).get(root.id);
-    if (e !== root) g.kids.push(e);
-  }
-  return [...groups.values()].map(({ root, kids }) => {
-    const all = [root, ...kids];
-    return {
-      sessionId: root.id,
-      files: all.length,
-      bytes: all.reduce((a, e) => a + e.size, 0),
-      mtime: Math.max(...all.map((e) => e.mtime)),
-      ...toChat(root, kids),
-    };
-  });
-}
-
-let sqliteModule;
-const walSize = (file) => (fs.existsSync(`${file}-wal`) ? fs.statSync(`${file}-wal`).size : 0);
-
-/**
- * Opens a host's SQLite file read-only and leaves the host's folder exactly as it was; null when
- * it cannot be opened or Node is older than 22.5. A plain read-only open of a WAL-mode database
- * creates `-wal` and `-shm` files beside it, so:
- *   no WAL pages        → `immutable=1`, which reads the file alone and creates nothing;
- *   WAL pages + `-shm`  → read-only through the files the host already has open;
- *   WAL pages, no `-shm` → a copy of the database and its WAL in a temp folder.
- */
-async function openDb(file) {
-  if (sqliteModule === undefined) {
-    try {
-      sqliteModule = await import("node:sqlite");
-    } catch {
-      sqliteModule = null;
-    }
-  }
-  if (!sqliteModule || !fs.existsSync(file)) return null;
-  const open = (f, q) => {
-    try {
-      const u = pathToFileURL(f);
-      u.search = q;
-      const db = new sqliteModule.DatabaseSync(u, { readOnly: true });
-      db.prepare("select 1 from sqlite_master limit 1").all();
-      return db;
-    } catch {
-      return null;
-    }
-  };
-  if (walSize(file) === 0) return open(file, "mode=ro&immutable=1");
-  if (fs.existsSync(`${file}-shm`)) return open(file, "mode=ro");
-  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-chat-stats-db-"));
-  const copy = path.join(dir, path.basename(file));
-  fs.copyFileSync(file, copy);
-  fs.copyFileSync(`${file}-wal`, `${copy}-wal`);
-  process.once("exit", () => fs.rmSync(dir, { recursive: true, force: true }));
-  return open(copy, "mode=ro");
-}
-
-/** Wire fields of one protobuf message as [field, value] (Buffer or number); null if `buf` is not one. */
-export function pbFields(buf) {
-  const out = [];
-  let i = 0;
-  const varint = () => {
-    let r = 0;
-    let s = 1;
-    let x;
-    do {
-      if (i >= buf.length) throw new Error("eof");
-      x = buf[i++];
-      r += (x & 0x7f) * s;
-      s *= 128;
-    } while (x & 0x80);
-    return r;
-  };
-  try {
-    while (i < buf.length) {
-      const k = varint();
-      const f = Math.floor(k / 8);
-      const w = k % 8;
-      if (f === 0) return null;
-      if (w === 0) out.push([f, varint()]);
-      else if (w === 2) {
-        const l = varint();
-        if (i + l > buf.length) return null;
-        out.push([f, buf.subarray(i, i + l)]);
-        i += l;
-      } else if (w === 1) i += 8;
-      else if (w === 5) i += 4;
-      else return null;
-      if (i > buf.length) return null;
-    }
-  } catch {
-    return null;
-  }
-  return out;
-}
-
-/** Every value at a dotted field path (`"28.21.1"`), descending into nested messages. */
-export function pbAll(buf, p) {
-  let cur = [Buffer.from(buf)];
-  for (const f of String(p).split(".").map(Number)) {
-    cur = cur.flatMap((b) =>
-      Buffer.isBuffer(b) ? (pbFields(b) ?? []).filter(([g]) => g === f).map(([, v]) => v) : [],
-    );
-  }
-  return cur;
-}
-const pbStr = (buf, p) => {
-  const v = buf && pbAll(buf, p)[0];
-  return Buffer.isBuffer(v) ? v.toString("utf8") : null;
-};
-const pbNum = (buf, p) => {
-  const v = buf && pbAll(buf, p)[0];
-  return typeof v === "number" ? v : null;
-};
-/** {1: seconds, 2: nanoseconds} → ms. */
-const pbTime = (buf, p) => {
-  const s = pbNum(buf, `${p}.1`);
-  return s === null ? NaN : s * 1000 + Math.floor((pbNum(buf, `${p}.2`) ?? 0) / 1e6);
-};
-const jsonOr = (s, fallback = {}) => {
-  try {
-    return JSON.parse(s);
-  } catch {
-    return fallback;
-  }
-};
-const fileOf = (uri) => {
-  try {
-    return uri?.startsWith("file:") ? fileURLToPath(uri) : (uri ?? null);
-  } catch {
-    return null;
-  }
-};
-
-// Claude Code ---------------------------------------------------------------
-
-export function listClaude(home) {
-  const projectsDir = path.join(home, ".claude", "projects");
-  const chats = [];
-  if (!fs.existsSync(projectsDir)) return chats;
-  for (const proj of fs.readdirSync(projectsDir, { withFileTypes: true })) {
-    if (!proj.isDirectory()) continue;
-    const dir = path.join(projectsDir, proj.name);
-    for (const f of fs.readdirSync(dir)) {
-      if (!f.endsWith(".jsonl")) continue;
-      const sessionId = f.slice(0, -6);
-      const mainFile = path.join(dir, f);
-      const subDir = path.join(dir, sessionId, "subagents");
-      const subFiles = fs.existsSync(subDir)
-        ? fs
-            .readdirSync(subDir)
-            .filter((s) => s.endsWith(".jsonl"))
-            .map((s) => path.join(subDir, s))
-        : [];
-      let bytes = 0;
-      let mtime = 0;
-      for (const p of [mainFile, ...subFiles]) {
-        const st = fs.statSync(p);
-        bytes += st.size;
-        mtime = Math.max(mtime, st.mtimeMs);
-      }
-      chats.push({
-        sessionId,
-        files: 1 + subFiles.length,
-        bytes,
-        mtime,
-        cwd: () => firstCwd(mainFile),
-        load: async () => {
-          const subs = [];
-          for (const file of subFiles) {
-            const counts = await scanTranscript(file);
-            if (!counts) continue;
-            const meta = jsonOr(
-              fs.existsSync(file.slice(0, -6) + ".meta.json")
-                ? fs.readFileSync(file.slice(0, -6) + ".meta.json", "utf8")
-                : "",
-            );
-            subs.push({ agentType: meta.agentType ?? null, counts });
-          }
-          return { main: await scanTranscript(mainFile), subs };
-        },
-      });
-    }
-  }
-  return chats;
-}
-
-async function firstCwd(file) {
-  let n = 0;
-  for await (const d of jsonLines(file)) {
-    if (d.cwd) return d.cwd;
-    if (++n > 200) break;
-  }
-  return null;
-}
-
-// Codex: $CODEX_HOME/sessions/YYYY/MM/DD/rollout-*.jsonl, subagents in their own files ---------
-
-const isRollout = (name) =>
-  name.startsWith("rollout-") && (name.endsWith(".jsonl") || name.endsWith(".jsonl.zst"));
-const SHELL_TOOLS = new Set([
-  "exec_command",
-  "shell",
-  "shell_command",
-  "local_shell",
-  "run_command",
-  "run_terminal_cmd",
-  "Shell",
-  "bash",
-]);
-
-export async function listCodex(home) {
-  const codexHome =
-    process.env.CODEX_HOME && home === os.homedir()
-      ? process.env.CODEX_HOME
-      : path.join(home, ".codex");
-  const entries = new Map();
-  for (const file of ["sessions", "archived_sessions"].flatMap((d) =>
-    walkFiles(path.join(codexHome, d), isRollout),
-  )) {
-    let meta = null;
-    for await (const d of jsonLines(file)) {
-      meta = d.type === "session_meta" ? (d.payload ?? null) : null;
-      break;
-    }
-    if (!meta?.id) continue;
-    const st = fs.statSync(file);
-    // An archived copy of a chat still in sessions/: keep the bigger one.
-    if ((entries.get(meta.id)?.size ?? -1) >= st.size) continue;
-    const sub = meta.source && typeof meta.source === "object" ? meta.source.subagent : null;
-    const spawn = sub && typeof sub === "object" ? sub.thread_spawn : null;
-    entries.set(meta.id, {
-      id: meta.id,
-      file,
-      size: st.size,
-      mtime: st.mtimeMs,
-      cwd: meta.cwd ?? null,
-      parent: meta.parent_thread_id ?? spawn?.parent_thread_id ?? null,
-      agentType:
-        spawn?.agent_role ??
-        spawn?.agent_nickname ??
-        (typeof sub === "string"
-          ? `codex-${sub}`
-          : typeof sub?.other === "string"
-            ? `codex-${sub.other}`
-            : null),
-    });
-  }
-  return groupByRoot([...entries.values()], (root, kids) => ({
-    cwd: async () => root.cwd,
-    load: async () => {
-      const subs = [];
-      for (const k of kids) {
-        const counts = await scanCodex(k.file);
-        if (counts) subs.push({ agentType: k.agentType, counts });
-      }
-      return { main: await scanCodex(root.file), subs };
-    },
-  }));
-}
-
-const codexFailed = (out) =>
-  /Process exited with code [1-9]/.test(out) || /^Exit code: [1-9]/m.test(out);
-const partsText = (content) =>
-  (Array.isArray(content) ? content : [])
-    .map((c) => (typeof c === "string" ? c : (c?.text ?? "")))
-    .join(" ");
-
-/** One Codex rollout file → counts. One API response = one `token_count` event = one turn. */
-export async function scanCodex(file) {
+/** Counts from the records `readChat` returns for one chat (or one subagent of it). */
+export function tallyOf(records) {
   const t = new Tally();
-  let model = null;
-  let effort = null;
-  let n = 0;
-  let lastTotal = null;
-  let assistantMsgs = 0;
-  let compacted = 0;
-  let contextCompacted = 0;
-  const prompts = [];
-  const userItems = [];
-  const id = () => `r${n}`;
-  for await (const d of jsonLines(file)) {
-    const ms = d.timestamp ? Date.parse(d.timestamp) : NaN;
-    t.at(ms);
-    const p = d.payload ?? {};
-    if (d.type === "session_meta")
-      t.meta({ cwd: p.cwd, hostVersion: p.cli_version, entrypoint: p.originator });
-    else if (d.type === "turn_context") {
-      model = p.model ?? model;
-      effort = p.effort ?? effort;
-    } else if (d.type === "compacted") {
-      compacted++;
-      if (typeof p.message === "string") t.summaryText(p.message);
-    } else if (d.type === "event_msg") {
-      if (p.type === "token_count" && p.info?.last_token_usage) {
-        const total = p.info.total_token_usage?.total_tokens;
-        // The same response is sometimes reported twice in a row.
-        if (total !== undefined && total === lastTotal) continue;
-        lastTotal = total;
-        const u = p.info.last_token_usage;
-        const cached = u.cached_input_tokens ?? 0;
-        t.turn(id(), {
-          model,
-          effort,
-          at: ms,
-          usage: {
-            input: Math.max(0, (u.input_tokens ?? 0) - cached),
-            cacheWrite: u.cache_write_input_tokens ?? 0,
-            cacheRead: cached,
-            output: u.output_tokens ?? 0,
+  for (const r of records) {
+    switch (r.kind) {
+      case "meta":
+        t.meta(r);
+        t.slugHint ??= r.slugHint;
+        break;
+      case "time":
+        t.at(r.time);
+        break;
+      case "model-call":
+        t.turn(r.id, {
+          model: r.model,
+          effort: r.effort,
+          at: r.time ?? undefined,
+          usage: r.tokens && {
+            input: r.tokens.input ?? 0,
+            cacheWrite: r.tokens.cacheWrite ?? 0,
+            cacheRead: r.tokens.cacheRead ?? 0,
+            output: r.tokens.output ?? 0,
           },
         });
-        n++;
-      } else if (p.type === "user_message" && typeof p.message === "string")
-        prompts.push([p.message, ms]);
-      else if (p.type === "context_compacted") contextCompacted++;
-    } else if (d.type === "response_item") {
-      if (p.type === "function_call" || p.type === "custom_tool_call") {
-        const raw = p.type === "function_call" ? (p.arguments ?? "") : String(p.input ?? "");
-        const args = p.type === "function_call" ? jsonOr(raw) : {};
-        const cmd = args.cmd ?? args.command;
-        t.text(id(), raw.length);
-        t.toolUse(p.call_id, p.name ?? "?", {
-          shell: SHELL_TOOLS.has(p.name) ? [].concat(cmd ?? []).join(" ") : undefined,
-        });
-      } else if (p.type === "local_shell_call") {
-        t.toolUse(p.call_id ?? p.id ?? `ls${n}`, "local_shell", {
-          shell: [].concat(p.action?.command ?? []).join(" "),
-        });
-      } else if (p.type === "web_search_call") t.toolUse(p.id ?? `ws${n}:${ms}`, "web_search");
-      else if (p.type === "function_call_output" || p.type === "custom_tool_call_output") {
-        const out = typeof p.output === "string" ? p.output : JSON.stringify(p.output ?? "");
-        t.toolResult(p.call_id, { isError: codexFailed(out), output: out });
-      } else if (p.type === "message" && p.role === "assistant") {
-        assistantMsgs++;
-        t.text(id(), partsText(p.content).length);
-      } else if (p.type === "reasoning") t.text(id(), partsText(p.summary).length);
-      else if (p.type === "message" && p.role === "user") {
-        const s = partsText(p.content);
-        if (!s.trimStart().startsWith("<")) userItems.push([s, ms]);
-      }
-    }
-  }
-  // A rollout written before token counts were recorded: one turn per assistant message.
-  for (let i = 0; n === 0 && i < assistantMsgs; i++) t.turn(`a${i}`, { model, effort });
-  // Chats saved without user_message events keep the prompts only as user items.
-  for (const [s, ms] of prompts.length ? prompts : userItems) t.userText(s, ms);
-  for (let i = 0; i < Math.max(compacted, contextCompacted); i++) t.compaction();
-  return t.done();
-}
-
-// opencode: ~/.local/share/opencode/opencode.db, tables session_v2 + session_message ---------
-
-export async function listOpencode(home) {
-  const db = await openDb(path.join(home, ".local", "share", "opencode", "opencode.db"));
-  if (!db) return [];
-  const has = db
-    .prepare(
-      "select name from sqlite_master where type = 'table' and name in ('session_v2', 'session_message')",
-    )
-    .all();
-  if (has.length < 2) return [];
-  const msgStats = new Map(
-    db
-      .prepare(
-        "select session_id, min(time_created) first, max(time_updated) last, sum(length(data)) size from session_message group by session_id",
-      )
-      .all()
-      .map((r) => [r.session_id, r]),
-  );
-  const entries = [];
-  for (const s of db
-    .prepare(
-      "select id, parent_id, agent, directory, version, time_created, time_updated, time_idle from session_v2",
-    )
-    .all()) {
-    const m = msgStats.get(s.id);
-    if (!m) continue;
-    entries.push({
-      id: s.id,
-      parent: s.parent_id ?? null,
-      agentType: s.agent ?? null,
-      cwd: s.directory,
-      version: s.version,
-      // A fork starts with a copy of the original's messages: count only the ones after the fork.
-      since: m.first < s.time_created ? s.time_created : 0,
-      size: m.size ?? 0,
-      mtime: Math.max(s.time_updated ?? 0, s.time_idle ?? 0, m.last ?? 0),
-    });
-  }
-  const messages = db.prepare(
-    "select type, seq, time_created, data from session_message where session_id = ? and time_created >= ? order by seq",
-  );
-  return groupByRoot(entries, (root, kids) => ({
-    cwd: async () => root.cwd,
-    load: async () => ({
-      main: scanOpencode(root, messages.all(root.id, root.since)),
-      subs: kids
-        .map((k) => ({
-          agentType: k.agentType,
-          counts: scanOpencode(k, messages.all(k.id, k.since)),
-        }))
-        .filter((s) => s.counts),
-    }),
-  }));
-}
-
-const OPENCODE_SHELL = new Set(["bash", "shell"]);
-
-export function scanOpencode(session, messages) {
-  const t = new Tally();
-  t.meta({ cwd: session.cwd, hostVersion: session.version, entrypoint: "opencode" });
-  for (const row of messages) {
-    t.at(row.time_created);
-    const d = jsonOr(row.data, null);
-    if (!d) continue;
-    if (row.type === "assistant") {
-      const id = d.id ?? `m${row.seq}`;
-      const tk = d.tokens ?? {};
-      t.turn(id, {
-        model: d.model?.id,
-        effort: d.model?.variant,
-        at: row.time_created,
-        usage: {
-          input: tk.input ?? 0,
-          cacheWrite: tk.cache?.write ?? 0,
-          cacheRead: tk.cache?.read ?? 0,
-          output: tk.output ?? 0,
-        },
-      });
-      for (const c of Array.isArray(d.content) ? d.content : []) {
-        if (c?.type === "text" || c?.type === "reasoning") t.text(id, (c.text ?? "").length);
-        if (c?.type !== "tool") continue;
-        const st = c.state ?? {};
-        const input = st.input ?? {};
-        t.text(id, JSON.stringify(input).length);
-        const shell = OPENCODE_SHELL.has(c.name)
-          ? input.command
-          : c.name === "execute"
-            ? input.code
-            : undefined;
-        t.toolUse(c.id, c.name ?? "?", {
-          shell: typeof shell === "string" ? shell : undefined,
-          readPath: c.name === "read" ? input.filePath : undefined,
-          partial: input.offset !== undefined || input.limit !== undefined,
-        });
-        const exit = st.metadata?.exit;
-        t.toolResult(c.id, {
-          isError:
-            st.status === "error" ||
-            (shell !== undefined && typeof exit === "number" && exit !== 0),
-          output: partsText(st.content),
+        break;
+      case "text":
+        t.text(r.id, r.chars);
+        break;
+      case "tool-call":
+        t.toolUse(r.id, r.name, {
+          shell: r.shell ?? undefined,
+          readPath: r.readPath ?? undefined,
+          partial: r.partial,
         });
-      }
-    } else if (row.type === "user" && typeof d.text === "string")
-      t.userText(d.text, row.time_created);
-    else if (row.type === "compaction") {
-      t.compaction();
-      if (typeof d.summary === "string") t.summaryText(d.summary);
-    }
-  }
-  return t.done();
-}
-
-// Cursor: composer chats in globalStorage/state.vscdb, CLI chats in ~/.cursor/chats/*/*/store.db,
-// and plain transcripts in ~/.cursor/projects/*/agent-transcripts for chats whose state is gone ---
-
-/** The 32-byte message hashes of a conversation-state protobuf, as hex. */
-const stateHashes = (buf) =>
-  (pbFields(buf) ?? [])
-    .filter(([f, v]) => f === 1 && Buffer.isBuffer(v) && v.length === 32)
-    .map(([, v]) => v.toString("hex"));
-
-export async function listCursor(home) {
-  const transcripts = new Map();
-  for (const file of walkFiles(path.join(home, ".cursor", "projects"), (n) =>
-    n.endsWith(".jsonl"),
-  )) {
-    if (file.includes(`${path.sep}agent-transcripts${path.sep}`))
-      transcripts.set(path.basename(file, ".jsonl"), file);
-  }
-  const entries = new Map();
-  const add = (e) => {
-    const t = transcripts.get(e.id);
-    if (!e.load && !t) return;
-    const st = t ? fs.statSync(t) : null;
-    entries.set(e.id, {
-      ...e,
-      transcript: t ?? null,
-      size: (e.size ?? 0) + (st?.size ?? 0),
-      mtime: e.generating ? Infinity : Math.max(e.mtime ?? 0, st?.mtimeMs ?? 0),
-    });
-  };
-
-  const db = await openDb(
-    path.join(
-      home,
-      "Library",
-      "Application Support",
-      "Cursor",
-      "User",
-      "globalStorage",
-      "state.vscdb",
-    ),
-  );
-  const hasHeaders = db
-    ?.prepare("select name from sqlite_master where type = 'table' and name = 'composerHeaders'")
-    .all().length;
-  if (hasHeaders) {
-    const kv = db.prepare("select value from cursorDiskKV where key = ?");
-    const value = (key) => {
-      const r = kv.get(key);
-      return r ? Buffer.from(r.value) : null;
-    };
-    for (const h of db
-      .prepare(
-        "select composerId, createdAt, lastUpdatedAt, isSubagent, subagentTypeName, value from composerHeaders",
-      )
-      .all()) {
-      const head = jsonOr(String(h.value ?? ""));
-      const data = jsonOr(value(`composerData:${h.composerId}`)?.toString() ?? "", null);
-      const state =
-        typeof data?.conversationState === "string" && data.conversationState.startsWith("~")
-          ? Buffer.from(data.conversationState.slice(1), "base64")
-          : null;
-      const hashes = state ? stateHashes(state) : [];
-      const info = head.subagentInfo ?? {};
-      add({
-        id: h.composerId,
-        parent: h.isSubagent
-          ? (info.rootParentConversationId ?? info.parentComposerId ?? null)
-          : null,
-        agentType: h.subagentTypeName ?? info.subagentTypeName ?? null,
-        cwd: pbStr(state, "21.1") ?? head.workspaceIdentifier?.uri?.fsPath ?? null,
-        entrypoint: pbStr(state, "22") ?? "ide",
-        model: data?.modelConfig?.modelName ?? null,
-        start: pbNum(state, "26") ?? h.createdAt ?? head.createdAt,
-        end: Math.max(
-          h.lastUpdatedAt ?? 0,
-          head.conversationCheckpointLastUpdatedAt ?? 0,
-          h.createdAt ?? 0,
-        ),
-        size: data?.conversationState?.length ?? 0,
-        mtime: Math.max(
-          h.lastUpdatedAt ?? 0,
-          head.conversationCheckpointLastUpdatedAt ?? 0,
-          h.createdAt ?? 0,
-        ),
-        generating: (data?.generatingBubbleIds?.length ?? 0) > 0,
-        load: hashes.length
-          ? () =>
-              hashes
-                .map((x) => jsonOr(value(`agentKv:blob:${x}`)?.toString() ?? "", null))
-                .filter(Boolean)
-          : null,
-      });
-    }
-  }
-
-  for (const file of walkFiles(path.join(home, ".cursor", "chats"), (n) => n === "store.db")) {
-    const id = path.basename(path.dirname(file));
-    if (entries.has(id)) continue;
-    const store = await openDb(file);
-    if (!store) continue;
-    const metaHex = store.prepare("select value from meta where key = '0'").get()?.value;
-    const meta = metaHex ? jsonOr(Buffer.from(String(metaHex), "hex").toString()) : {};
-    const blob = store.prepare("select data from blobs where id = ?");
-    const get = (x) => {
-      const r = blob.get(x);
-      return r ? Buffer.from(r.data) : null;
-    };
-    const root = meta.latestRootBlobId ? get(meta.latestRootBlobId) : null;
-    const hashes = root ? stateHashes(root) : [];
-    const side = jsonOr(
-      fs.existsSync(path.join(path.dirname(file), "meta.json"))
-        ? fs.readFileSync(path.join(path.dirname(file), "meta.json"), "utf8")
-        : "",
-    );
-    const st = fs.statSync(file);
-    add({
-      id,
-      parent: null,
-      agentType: null,
-      cwd: pbStr(root, "21.1") ?? side.cwd ?? null,
-      entrypoint: pbStr(root, "22") ?? "cli",
-      model: null,
-      start: side.createdAtMs ?? meta.createdAt ?? st.birthtimeMs,
-      end: side.updatedAtMs ?? st.mtimeMs,
-      size: st.size,
-      mtime: st.mtimeMs,
-      load: hashes.length
-        ? () => hashes.map((x) => jsonOr(get(x)?.toString() ?? "", null)).filter(Boolean)
-        : null,
-    });
-  }
-
-  // Chats whose state is gone (archived) survive only as transcripts; subagents sit beside them.
-  for (const [id, file] of transcripts) {
-    if (entries.has(id)) continue;
-    const st = fs.statSync(file);
-    const parentDir = path.dirname(path.dirname(file));
-    const isSub = path.basename(path.dirname(file)) === "subagents";
-    add({
-      id,
-      parent: isSub ? path.basename(parentDir) : null,
-      agentType: null,
-      cwd: null,
-      entrypoint: "ide",
-      start: st.birthtimeMs,
-      end: st.mtimeMs,
-      size: 0,
-      mtime: st.mtimeMs,
-      load: null,
-    });
-  }
-
-  return groupByRoot([...entries.values()], (root, kids) => ({
-    cwd: async () => root.cwd,
-    load: async () => ({
-      main: await scanCursor(root),
-      subs: (
-        await Promise.all(
-          kids.map(async (k) => ({ agentType: k.agentType, counts: await scanCursor(k) })),
-        )
-      ).filter((s) => s.counts),
-    }),
-  }));
-}
-
-const CURSOR_SHELL = new Set(["Shell", "run_terminal_cmd"]);
-const userQuery = (s) => s.match(/<user_query>\s*([\s\S]*?)\s*<\/user_query>/)?.[1] ?? null;
-
-/** Cursor tool name: MCP calls through CallDynamicTool get the `mcp__server` key other hosts use. */
-function cursorTool(name, args) {
-  return name === "CallDynamicTool" && args?.namespace
-    ? `mcp__${args.namespace}__${args.toolName ?? "?"}`
-    : (name ?? "?");
-}
-
-/** One Cursor chat → counts. Cursor records no token counts; times are the chat's first and last. */
-export async function scanCursor(e) {
-  const t = new Tally();
-  t.meta({ cwd: e.cwd, entrypoint: e.entrypoint });
-  t.at(e.start);
-  t.at(e.end);
-  let model = e.model;
-  let n = 0;
-  const user = (s) => {
-    if (s.includes("Your conversation was summarized")) {
-      t.compaction();
-      t.summaryText(s);
-    } else if (s.includes("<cursor_commands>")) t.userText(s);
-    else {
-      const q = userQuery(s);
-      if (q) t.userText(q);
-    }
-  };
-  if (e.load) {
-    for (const m of e.load()) {
-      const parts = Array.isArray(m.content)
-        ? m.content
-        : [{ type: "text", text: String(m.content ?? "") }];
-      if (m.role === "assistant") {
-        const id = `a${n++}`;
-        model =
-          parts.find((p) => p?.providerOptions?.cursor?.modelName)?.providerOptions.cursor
-            .modelName ?? model;
-        t.turn(id, { model });
-        for (const p of parts) {
-          if (p?.type === "text" || p?.type === "reasoning") t.text(id, (p.text ?? "").length);
-          else if (p?.type === "tool-call") {
-            const args = p.args ?? {};
-            t.text(id, JSON.stringify(args).length);
-            t.toolUse(p.toolCallId, cursorTool(p.toolName, args), {
-              shell: CURSOR_SHELL.has(p.toolName) ? args.command : undefined,
-              readPath: p.toolName === "Read" ? args.path : undefined,
-              partial: args.offset !== undefined || args.limit !== undefined,
-            });
-          }
-        }
-      } else if (m.role === "tool") {
-        const hl = m.providerOptions?.cursor?.highLevelToolCallResult;
-        const failed = Boolean(hl?.isError) || Boolean(hl?.output && !("success" in hl.output));
-        for (const p of parts)
-          if (p?.type === "tool-result")
-            t.toolResult(p.toolCallId, { isError: failed, output: p.result });
-      } else if (m.role === "user") {
-        if (m.providerOptions?.cursor?.isSummary) {
-          t.compaction();
-          t.summaryText(partsText(parts));
-        } else user(partsText(parts));
-      }
-    }
-  } else if (e.transcript) {
-    // Transcripts keep only the messages: no model, no tool results, no times.
-    let u = 0;
-    for await (const d of jsonLines(e.transcript)) {
-      const parts = d.message?.content ?? [];
-      if (d.role === "assistant") {
-        const id = `a${n++}`;
-        t.turn(id, { model });
-        for (const p of parts) {
-          if (p?.type === "text") t.text(id, (p.text ?? "").length);
-          else if (p?.type === "tool_use") {
-            const args = p.input ?? {};
-            t.text(id, JSON.stringify(args).length);
-            t.toolUse(`${id}:${u++}`, cursorTool(p.name, args), {
-              shell: CURSOR_SHELL.has(p.name) ? args.command : undefined,
-              readPath: p.name === "Read" ? args.path : undefined,
-              partial: args.offset !== undefined || args.limit !== undefined,
-            });
-          }
-        }
-      } else if (d.role === "user") user(partsText(parts));
-    }
-  }
-  return t.done();
-}
-
-// Google Antigravity: ~/.gemini/antigravity*/conversations/<id>.db (SQLite holding protobuf) ----
-
-const ANTIGRAVITY_ROOTS = ["antigravity", "antigravity-ide", "antigravity-cli"];
-
-export function listAntigravity(home) {
-  const entries = new Map();
-  for (const root of ANTIGRAVITY_ROOTS) {
-    const dir = path.join(home, ".gemini", root, "conversations");
-    for (const file of walkFiles(dir, (n) => n.endsWith(".db"))) {
-      if (path.dirname(file) !== dir) continue;
-      const id = path.basename(file, ".db");
-      // An empty -wal is not a change: SQLite leaves one behind after a clean close.
-      const sts = [file, ...(walSize(file) ? [`${file}-wal`] : [])].map((f) => fs.statSync(f));
-      const size = sts.reduce((a, s) => a + s.size, 0);
-      if ((entries.get(id)?.size ?? -1) >= size) continue;
-      entries.set(id, { id, file, root, size, mtime: Math.max(...sts.map((s) => s.mtimeMs)) });
+        break;
+      case "tool-result":
+        t.toolResult(r.id, { isError: r.isError, output: r.output });
+        break;
+      case "close-output":
+        t.closeOutput(r.text);
+        break;
+      case "user-text":
+        t.userText(r.text, r.time ?? undefined);
+        break;
+      case "skill-call":
+        t.skillCall(r.skill, r.args, r.time ?? undefined);
+        break;
+      case "summary-text":
+        t.summaryText(r.text);
+        break;
+      case "compaction":
+        t.compaction();
+        break;
     }
   }
-  return [...entries.values()].map((e) => ({
-    sessionId: e.id,
-    files: 1,
-    bytes: e.size,
-    mtime: e.mtime,
-    cwd: async () => (await antigravityMeta(e.file))?.cwd ?? null,
-    load: async () => ({ main: await scanAntigravity(e.file, e.root), subs: [] }),
-  }));
-}
-
-async function antigravityMeta(file) {
-  const db = await openDb(file);
-  const row = db?.prepare("select data from trajectory_metadata_blob limit 1").get();
-  if (!row) return null;
-  const b = Buffer.from(row.data);
-  return { cwd: fileOf(pbStr(b, "1.1")), slug: pbStr(b, "1.3.1"), created: pbTime(b, "2") };
+  return t;
 }
 
-/** One Antigravity chat → counts. Turns and tokens come from gen_metadata, one row per model call. */
-export async function scanAntigravity(file, root) {
-  const db = await openDb(file);
-  if (!db) return null;
-  const tables = new Set(
-    db
-      .prepare("select name from sqlite_master where type = 'table'")
-      .all()
-      .map((r) => r.name),
-  );
-  if (!tables.has("steps") || !tables.has("gen_metadata")) return null;
-  const t = new Tally();
-  const meta = await antigravityMeta(file);
-  t.meta({ cwd: meta?.cwd, entrypoint: root });
-  t.slugHint = meta?.slug ?? null;
-  t.at(meta?.created);
-  for (const g of db.prepare("select idx, data from gen_metadata order by idx").all()) {
-    const b = Buffer.from(g.data);
-    t.turn(`g${g.idx}`, {
-      model: pbStr(b, "1.19"),
-      usage: {
-        input: pbNum(b, "1.4.2") ?? 0,
-        cacheWrite: pbNum(b, "1.4.4") ?? 0,
-        cacheRead: pbNum(b, "1.4.5") ?? 0,
-        output: pbNum(b, "1.4.3") ?? 0,
+/** The chats of one host, as the scan reads them. */
+function listHost(platform) {
+  return (home) =>
+    listChatsSync(home, { platforms: [platform] }).map((entry) => ({
+      sessionId: entry.id,
+      files: entry.files,
+      bytes: entry.bytes,
+      mtime: entry.mtime,
+      cwd: async () => entry.cwd(),
+      load: async () => {
+        const { main, subs } = readChatSync(entry);
+        return {
+          main: tallyOf(main).done(),
+          subs: subs
+            .map((s) => ({ agentType: s.agent, counts: tallyOf(s.records).done() }))
+            .filter((s) => s.counts),
+        };
       },
-    });
-  }
-  for (const s of db
-    .prepare("select idx, step_type, status, metadata, step_payload from steps order by idx")
-    .all()) {
-    const md = s.metadata ? Buffer.from(s.metadata) : null;
-    const pay = s.step_payload ? Buffer.from(s.step_payload) : null;
-    const ms = pbTime(md, "1");
-    t.at(ms);
-    if (s.step_type === 14) {
-      const text = pbStr(pay, "19.2");
-      if (text) t.userText(text, ms);
-    } else if (s.step_type === 15) {
-      t.text(null, (pbStr(pay, "20.3") ?? "").length);
-      for (const call of pbAll(pay ?? Buffer.alloc(0), "20.7")) {
-        const name = pbStr(call, "2") ?? "?";
-        const raw = pbStr(call, "3") ?? "";
-        const args = jsonOr(raw);
-        t.text(null, raw.length);
-        t.toolUse(pbStr(call, "1"), name, {
-          shell: name === "run_command" ? args.CommandLine : undefined,
-          readPath: name === "view_file" ? args.AbsolutePath : undefined,
-          partial: args.StartLine !== undefined || args.EndLine !== undefined,
-        });
-      }
-    } else if (s.step_type === 101) t.closeOutput(pbStr(pay, "114.2.2") ?? "");
-    else {
-      const useId = pbStr(md, "4.1");
-      if (!useId) continue;
-      const exit = s.step_type === 21 ? pbNum(pay, "28.6") : null;
-      t.toolResult(useId, {
-        isError: s.status === 7 || (exit !== null && exit !== 0),
-        output: s.step_type === 21 ? pbStr(pay, "28.21.1") : undefined,
-      });
-    }
-  }
-  return t.done();
+    }));
 }
 
 /** Every host the script reads, by the `platform` its rows carry. */
-export const HOSTS = {
-  "claude-code": listClaude,
-  codex: listCodex,
-  opencode: listOpencode,
-  cursor: listCursor,
-  antigravity: listAntigravity,
-};
+export const HOSTS = Object.fromEntries(PLATFORMS.map((p) => [p, listHost(p)]));
 
 // ---------------------------------------------------------------------------
 // Scan
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index 2ea41585b..e5d6dd0ba 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -12,6 +12,7 @@
 
 import assert from "node:assert/strict";
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import { test as nodeTest } from "node:test";
 import fs from "node:fs";
 import os from "node:os";
@@ -3489,5 +3490,108 @@ await test("ignores non-read shell commands mentioning .agents/rules.md after co
   assert.equal(finalCounts.compactionRulesRereads, 1);
 });
 
+// The harvest reads every host through shared/chats.ts (loaded as TypeScript source) ---------------
+
+const loadChats = async () => {
+  const { tsImport } = await import("tsx/esm/api");
+  return tsImport("../../.bkit/core/engine/shared/chats.ts", import.meta.url);
+};
+
+await test("tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave", async () => {
+  const harvest = await import("./bkit-harvest.mjs");
+  const chats = await loadChats();
+  const h = fs.mkdtempSync(path.join(tmp, "tally-home-"));
+  makeClaude(h, repoDir, sid);
+  makeCodex(h, repoDir);
+  makeOpencode(h, repoDir);
+  const tally = async (platform) => {
+    const [entry] = await chats.listChats(h, { platforms: [platform] });
+    const { main, subs } = await chats.readChat(entry);
+    const recs = (x) => (Array.isArray(x) ? x : x.records);
+    return { main: harvest.tallyOf(recs(main)).done(), subs: subs.map((s) => harvest.tallyOf(recs(s.records)).done()) };
+  };
+
+  const claude = await tally("claude-code");
+  assert.equal(claude.main.turns, 2, "the <synthetic> message is not a turn");
+  assert.equal(claude.main.tokens.read, 4000);
+  assert.equal(claude.main.tokens.contextPeak, 3000);
+  assert.equal(claude.main.compactions, 1);
+  assert.deepEqual(claude.main.tools.Bash, { calls: 1, errors: 0 });
+  assert.deepEqual(claude.main.tools.mcp__github, { calls: 1, errors: 1 });
+  assert.equal(claude.subs.length, 1);
+  assert.equal(claude.subs[0].turns, 1);
+  assert.equal(claude.subs[0].tokens.read, 2000);
+
+  const codex = await tally("codex");
+  assert.equal(codex.main.turns, 2, "the repeated token_count is one turn");
+  assert.equal(codex.main.tokens.read, 22500);
+  assert.equal(codex.main.tokens.cacheRead, 19000);
+  assert.equal(codex.main.compactions, 1);
+  assert.equal(codex.main.tools.exec_command.errors, 1);
+  assert.equal(codex.subs[0].tokens.read, 2000);
+
+  const opencode = await tally("opencode");
+  assert.equal(opencode.main.turns, 1);
+  assert.equal(opencode.main.tokens.read, 10000);
+  assert.equal(opencode.main.tools.shell.errors, 1);
+  assert.equal(opencode.subs[0].tokens.read, 500);
+}, { needsSqlite: true });
+
+await test("the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them", async () => {
+  const h = fs.mkdtempSync(path.join(tmp, "subs-home-"));
+  // Antigravity: a spawner chat and a child whose step 1 (type 101) names the spawner at 114.4.3.
+  const agy = path.join(h, ".gemini", "antigravity", "conversations");
+  fs.mkdirSync(agy, { recursive: true });
+  const agyChat = (id, steps) => {
+    const db = new sqlite.DatabaseSync(path.join(agy, `${id}.db`));
+    db.exec(`create table steps (idx integer primary key, step_type integer, status integer, has_subtrajectory numeric, metadata blob,
+      error_details blob, permissions blob, task_details blob, render_info blob, step_payload blob, step_format integer);
+      create table gen_metadata (idx integer primary key, data blob, size integer);
+      create table trajectory_metadata_blob (id text primary key, data blob)`);
+    db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
+      pb([2, pbTime(ms(0))], [6, id]),
+    );
+    const ins = db.prepare("insert into steps (idx, step_type, status, metadata, step_payload) values (?, ?, 3, ?, ?)");
+    for (const [idx, type, pay] of steps) ins.run(idx, type, pb([1, pbTime(ms(idx))]), pay);
+    db.prepare("insert into gen_metadata values (0, ?, 0)").run(
+      pb([1, pb([19, "gemini-3.5-flash"], [4, pb([2, 10], [3, 1], [5, 1])])]),
+    );
+    db.close();
+  };
+  agyChat("ag-spawner", [[0, 14, pb([19, pb([2, "/bkit-debug 657"])])]]);
+  agyChat("ag-child", [
+    [0, 14, pb([19, pb([2, "go"])])],
+    [1, 101, pb([114, pb([4, pb([3, "ag-spawner"], [4, "read .agents/plugins/bkit/agents/bkit-debug-x.md"])])])],
+  ]);
+  // Cursor CLI: a chat and a subagent chat naming it in the store.db meta.
+  const cliChat = (id, info) => {
+    const dir = path.join(h, ".cursor", "chats", "h1", id);
+    fs.mkdirSync(dir, { recursive: true });
+    const db = new sqlite.DatabaseSync(path.join(dir, "store.db"));
+    db.exec("create table meta (key text primary key, value text); create table blobs (id text primary key, data blob)");
+    const msg = Buffer.from(JSON.stringify({ role: "assistant", content: [{ type: "text", text: "work" }] }));
+    const hash = (buf) => createHash("sha256").update(buf).digest("hex");
+    const mid = hash(msg);
+    const root = pb([1, Buffer.from(mid, "hex")], [21, pb([1, repoDir], [2, "dev"])], [22, "cli"]);
+    const rid = hash(root);
+    const put = db.prepare("insert into blobs values (?, ?)");
+    put.run(mid, msg);
+    put.run(rid, root);
+    db.prepare("insert into meta values ('0', ?)").run(
+      Buffer.from(JSON.stringify({ latestRootBlobId: rid, ...(info ? { subagentInfo: info } : {}) })).toString("hex"),
+    );
+    db.close();
+  };
+  cliChat("cli-root");
+  cliChat("cli-sub", { parentAgentId: "cli-root", typeName: "explore" });
+
+  const res = await scan({ hosts: hostsFor(h, ["antigravity", "cursor"]), statsFile: path.join(tmp, "subs.jsonl"), settleHours: 24 });
+  assert.equal(res.byPlatform.antigravity.found, 1, "the child is not a main chat");
+  assert.equal(res.byPlatform.cursor.found, 1, "the CLI subagent is not a main chat");
+  const rows = readLedger(path.join(tmp, "subs.jsonl"));
+  assert.ok(rows.some((r) => r.key === "antigravity:ag-spawner" && r.agents.total.n === 1));
+  assert.ok(rows.some((r) => r.key === "cursor:cli-root" && r.agents.byAgent.explore?.n === 1));
+}, { needsSqlite: true });
+
 fs.rmSync(tmp, { recursive: true, force: true });
 endRoot();
