// The shared chat reader: fixture chats of every host under a temp home folder.
//
// Contract these tests pin (the code step builds to it):
//   listChats(home, {platforms?, run?}) -> Promise<entry[]>; an entry has `platform`, `id` (the main
//     chat's id) and, when a run was given, `link`: "read" | "matched".
//   run = {repo: "owner/name", issue: number|null, start, end, sessions: string[] (chat
//     fingerprints), chat?: {platform, id} (the host's own chat id; a subagent's id leads to its main chat)}.
//   readChat(entry) -> {main: records | {records}, subs: [{agent, records}]}.
//   A record has `kind`: "model-call" | "tool-call" | "tool-result" | (the Tally's other events).
//     model-call: id, time, model, effort, agent, tokens {input, cacheWrite, cacheRead, output, thinking}
//     tool-call: id, name, shell, readPath; tool-result: id, isError.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { zstdCompressSync } from "node:zlib";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  TAIL_READ_BUDGET,
  chatIssues,
  listChats,
  listChatsSync,
  openDb,
  readAntigravityContextSize,
  readChat,
  readOpencodeContextSize,
} from "./chats";

type Entry = Awaited<ReturnType<typeof listChats>>[number];

interface Rec {
  kind: string;
  id?: string | null;
  time?: number | null;
  model?: string | null;
  effort?: string | null;
  agent?: string | null;
  tokens?: Record<string, number | null> | null;
  name?: string;
  shell?: string;
  readPath?: string;
  isError?: boolean;
  cwd?: string | null;
}

const T0 = Date.parse("2026-10-19T01:00:00Z");
const at = (min: number) => new Date(T0 + min * 60_000).toISOString();
const ms = (min: number) => T0 + min * 60_000;
const line = (o: unknown) => JSON.stringify(o) + "\n";
const fp = (platform: string, id: string) =>
  `fp:${createHash("sha256").update(`${platform}:${id}`).digest("hex").slice(0, 12)}`;

let tmp = "";
let home = "";
beforeEach(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-chats-"));
  home = path.join(tmp, "home");
  fs.mkdirSync(home, { recursive: true });
});
afterEach(() => {
  fs.rmSync(tmp, { recursive: true, force: true });
});

// Helpers keep conditionals out of the test bodies.
const empty = (x: unknown) => x ?? null;
const ctxOf = (r: Rec) => (r.tokens?.input ?? 0) + (r.tokens?.cacheRead ?? 0);
const noTokens = (r: Rec) =>
  Object.values(r.tokens ?? {}).every((v) => v === null || v === undefined);
const callById = (rs: Rec[], id: string) => rs.find((r) => r.kind === "tool-call" && r.id === id);
const git = (repo: string, args: string[]) => {
  const r = spawnSync("git", ["-C", repo, ...args], { encoding: "utf8" });
  return r.status === 0 ? "" : r.stderr;
};
async function withEnv<T>(name: string, value: string, fn: () => Promise<T>): Promise<T> {
  const saved = process.env[name];
  process.env[name] = value;
  try {
    return await fn();
  } finally {
    if (saved === undefined) delete process.env[name];
    else process.env[name] = saved;
  }
}
/** `file:line` of every non-comment source line under `dirs` that names a host's chat-file location. */
function chatLocationHits(root: string, dirs: string[], patterns: RegExp[]): string[] {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory() && e.name !== "node_modules") walk(p);
      else if (/\.(ts|mjs|js)$/.test(e.name) && !/\.test\./.test(e.name)) files.push(p);
    }
  };
  for (const d of dirs) walk(path.join(root, d));
  const hits: string[] = [];
  for (const file of files) {
    const own =
      path.basename(file) === "chats.ts" && path.basename(path.dirname(file)) === "shared";
    const lines = own ? [] : fs.readFileSync(file, "utf8").split("\n");
    for (const [i, text] of lines.entries()) {
      const t = text.trim();
      const comment = t.startsWith("//") || t.startsWith("*") || t.startsWith("/*");
      if (!comment && patterns.some((re) => re.test(text)))
        hits.push(`${path.relative(root, file)}:${i + 1}`);
    }
  }
  return hits;
}

const recordsOf = (s: { records: Rec[] } | undefined) => s?.records ?? [];
const recs = (x: readonly unknown[]): Rec[] => x as Rec[];
const calls = (r: Rec[]) => r.filter((x) => x.kind === "model-call");

async function read(entry: Entry) {
  const c = await readChat(entry);
  const m: unknown = c.main;
  const main = recs(Array.isArray(m) ? m : (m as { records: unknown[] }).records);
  const subs = c.subs.map((s) => ({ agent: s.agent as string | null, records: recs(s.records) }));
  return { main, subs };
}
const list = async (platform: string, opts: Record<string, unknown> = {}) =>
  (await listChats(home, { platforms: [platform], ...opts } as never)) as Array<
    Entry & { platform: string; id: string; link?: string }
  >;

// Protobuf encoder for fixtures: [[field, number | string | Buffer], ...] --------------------------

const varint = (n: number) => {
  const out: number[] = [];
  do {
    let b = n % 128;
    n = Math.floor(n / 128);
    if (n) b |= 128;
    out.push(b);
  } while (n);
  return Buffer.from(out);
};
type Field = [number, number | string | Buffer];
const pb = (...fields: Field[]) =>
  Buffer.concat(
    fields.map(([f, v]) => {
      if (typeof v === "number") return Buffer.concat([varint(f * 8), varint(v)]);
      const b = Buffer.isBuffer(v) ? v : Buffer.from(String(v));
      return Buffer.concat([varint(f * 8 + 2), varint(b.length), b]);
    }),
  );
const pbTime = (t: number): Buffer => pb([1, Math.floor(t / 1000)], [2, (t % 1000) * 1e6]);

// Claude Code ----------------------------------------------------------------------------------

const usage = (ctx: number, output = 5) => ({
  input_tokens: 10,
  cache_creation_input_tokens: 0,
  cache_read_input_tokens: ctx - 10,
  output_tokens: output,
});

function writeClaude(
  sid: string,
  main: string,
  subs: Array<{ name: string; body: string; agentType?: string }> = [],
) {
  const proj = path.join(home, ".claude", "projects", "-tmp-widget");
  const subDir = path.join(proj, sid, "subagents");
  fs.mkdirSync(proj, { recursive: true });
  fs.writeFileSync(path.join(proj, `${sid}.jsonl`), main);
  for (const s of subs) {
    fs.mkdirSync(subDir, { recursive: true });
    fs.writeFileSync(path.join(subDir, `${s.name}.jsonl`), s.body);
    if (s.agentType)
      fs.writeFileSync(
        path.join(subDir, `${s.name}.meta.json`),
        JSON.stringify({ agentType: s.agentType, description: "x" }),
      );
  }
}

const claudeUser = (min: number, text: string, cwd = "/tmp/widget") =>
  line({ type: "user", timestamp: at(min), cwd, message: { role: "user", content: text } });
const claudeAssistant = (
  min: number,
  id: string,
  model: string,
  u: ReturnType<typeof usage> | undefined,
  content: unknown[] = [{ type: "text", text: "ok" }],
  effort?: string,
) =>
  line({
    type: "assistant",
    timestamp: at(min),
    effort,
    message: { id, model, usage: u, content },
  });

describe("shared/chats: Claude Code", () => {
  it("listChats lists every Claude Code chat with its subagents, and only the named chat for one run", async () => {
    const s1 = "11111111-2222-3333-4444-555555555555";
    const s2 = "66666666-7777-8888-9999-000000000000";
    writeClaude(
      s1,
      claudeUser(0, "hello") + claudeAssistant(1, "m1", "claude-opus-5-5", usage(1000)),
      [
        { name: "agent-a", body: claudeAssistant(2, "a1", "claude-sonnet-5-5", usage(2000)) },
        { name: "agent-b", body: claudeAssistant(3, "b1", "claude-sonnet-5-5", usage(2000)) },
      ],
    );
    writeClaude(
      s2,
      claudeUser(0, "other") + claudeAssistant(1, "m9", "claude-opus-5-5", usage(500)),
    );

    const all = await list("claude-code");
    expect(all.map((e) => e.id).sort()).toEqual([s1, s2].sort());
    const first = all.find((e) => e.id === s1);
    expect(first).toBeDefined();
    expect((await read(first as Entry)).subs).toHaveLength(2);
    expect((await read(all.find((e) => e.id === s2) as Entry)).subs).toHaveLength(0);

    const one = await list("claude-code", {
      run: {
        repo: "acme/widget",
        issue: null,
        start: ms(0),
        end: ms(60),
        sessions: [fp("claude-code", s2)],
      },
    });
    expect(one.map((e) => e.id)).toEqual([s2]);
    expect(one[0].link).toBe("read");
  });

  it("readChat returns one model-call record per Claude Code message.id with the last usage, model, effort and time", async () => {
    const sid = "11111111-2222-3333-4444-555555555555";
    writeClaude(
      sid,
      claudeUser(0, "go") +
        claudeAssistant(2, "m1", "claude-opus-5-5", usage(1000, 1), [], "high") +
        claudeAssistant(2, "m1", "claude-opus-5-5", usage(1000, 50), [], "high") +
        claudeAssistant(4, "m2", "claude-sonnet-5-5", usage(3000, 7), [], "low") +
        claudeAssistant(5, "x1", "<synthetic>", undefined),
    );
    const [entry] = await list("claude-code");
    const got = calls((await read(entry)).main);
    expect(got).toHaveLength(2);
    expect(got[0]).toMatchObject({
      id: "m1",
      model: "claude-opus-5-5",
      effort: "high",
      time: ms(2),
    });
    expect(got[0].tokens).toMatchObject({ input: 10, cacheRead: 990, output: 50 });
    expect(got[1]).toMatchObject({
      id: "m2",
      model: "claude-sonnet-5-5",
      effort: "low",
      time: ms(4),
    });
    expect(got[1].tokens).toMatchObject({ input: 10, cacheRead: 2990, output: 7 });
  });

  it("readChat names a Claude Code subagent's agent from its .meta.json agentType", async () => {
    const sid = "11111111-2222-3333-4444-555555555555";
    writeClaude(
      sid,
      claudeUser(0, "go") + claudeAssistant(1, "m1", "claude-opus-5-5", usage(1000)),
      [
        {
          name: "agent-a",
          body: claudeAssistant(2, "s1", "claude-sonnet-5-5", usage(2000)),
          agentType: "bkit-plan-generate",
        },
        { name: "agent-b", body: claudeAssistant(3, "s2", "claude-sonnet-5-5", usage(2000)) },
      ],
    );
    const [entry] = await list("claude-code");
    const { subs } = await read(entry);
    expect(subs.map((s) => s.agent).filter((a) => a === "bkit-plan-generate")).toHaveLength(1);
    const named = subs.find((s) => s.agent === "bkit-plan-generate");
    expect(calls(recordsOf(named))[0]).toMatchObject({ id: "s1", model: "claude-sonnet-5-5" });
  });

  it("listChatsSync gives a Claude Code main chat no parent and each subagent chat its session id as parent", () => {
    const sid = "11111111-2222-3333-4444-555555555555";
    writeClaude(
      sid,
      claudeUser(0, "go") + claudeAssistant(1, "m1", "claude-opus-5-5", usage(1000)),
      [
        { name: "agent-a", body: claudeAssistant(2, "a1", "claude-sonnet-5-5", usage(2000)) },
        { name: "agent-b", body: claudeAssistant(3, "b1", "claude-sonnet-5-5", usage(2000)) },
      ],
    );
    const [entry] = listChatsSync(home, { platforms: ["claude-code"] });
    expect(entry.id).toBe(sid);
    expect(entry.members).toHaveLength(3);
    const [main, ...subs] = entry.members;
    expect(main.id).toBe(sid);
    expect(main.parent).toBeNull();
    expect(subs.map((m) => m.parent)).toEqual([sid, sid]);
  });

  it("readChat returns tool-call and tool-result records with the shell command, read path and error flag", async () => {
    const sid = "11111111-2222-3333-4444-555555555555";
    const main =
      claudeUser(0, "go") +
      claudeAssistant(2, "m1", "claude-opus-5-5", usage(1000), [
        { type: "tool_use", id: "t1", name: "Bash", input: { command: "pnpm test --run" } },
        { type: "tool_use", id: "t2", name: "mcp__github__issue_read", input: {} },
      ]) +
      line({
        type: "user",
        timestamp: at(3),
        message: {
          role: "user",
          content: [
            { type: "tool_result", tool_use_id: "t1", content: "ok" },
            { type: "tool_result", tool_use_id: "t2", is_error: true, content: "boom" },
          ],
        },
      });
    const sub = claudeAssistant(3, "s1", "claude-sonnet-5-5", usage(2000), [
      { type: "tool_use", id: "u1", name: "Read", input: { file_path: "/repo/docs/a.md" } },
    ]);
    writeClaude(sid, main, [{ name: "agent-a", body: sub }]);
    const [entry] = await list("claude-code");
    const { main: m, subs } = await read(entry);
    const all = [...m, ...subs.flatMap((s) => s.records)];

    const bash = callById(all, "t1");
    expect(bash).toMatchObject({ name: "Bash", shell: "pnpm test --run" });
    const readCall = callById(all, "u1");
    expect(readCall).toMatchObject({ name: "Read", readPath: "/repo/docs/a.md" });
    const results = all.filter((r) => r.kind === "tool-result");
    expect(results.find((r) => r.id === "t1")?.isError).toBeFalsy();
    expect(results.find((r) => r.id === "t2")?.isError).toBe(true);
  });
});

// Codex ----------------------------------------------------------------------------------------

const CODEX_ID = "0199a1b2-0000-7000-8000-000000000001";
const codexEv = (min: number, type: string, payload: unknown) =>
  line({ timestamp: at(min), type, payload });
const tokenCount = (total: number, input: number, cached: number, output: number) => ({
  type: "token_count",
  info: {
    total_token_usage: { total_tokens: total },
    last_token_usage: {
      input_tokens: input,
      cached_input_tokens: cached,
      output_tokens: output,
      total_tokens: input + output,
    },
  },
});

function codexMain(cwd = "/tmp/widget"): string {
  return [
    codexEv(0, "session_meta", { id: CODEX_ID, cwd, cli_version: "0.146.0", source: "cli" }),
    codexEv(0, "turn_context", { turn_id: "t1", cwd, model: "gpt-5.5-codex", effort: "high" }),
    codexEv(1, "event_msg", { type: "user_message", message: "$bkit-build 652" }),
    codexEv(2, "response_item", {
      type: "function_call",
      name: "exec_command",
      call_id: "c1",
      arguments: JSON.stringify({ cmd: "pnpm test" }),
    }),
    codexEv(3, "response_item", {
      type: "function_call_output",
      call_id: "c1",
      output: "Process exited with code 0\nOutput:\nok",
    }),
    codexEv(3, "event_msg", tokenCount(11500, 11000, 9000, 500)),
    codexEv(3, "event_msg", tokenCount(11500, 11000, 9000, 500)),
    codexEv(4, "turn_context", {
      turn_id: "t2",
      cwd,
      model: "gpt-5.5-codex-mini",
      effort: "low",
    }),
    codexEv(5, "event_msg", tokenCount(23500, 11500, 10000, 500)),
  ].join("");
}

function codexChild(cwd = "/tmp/widget"): string {
  return [
    codexEv(2, "session_meta", {
      id: "child-1",
      cwd,
      cli_version: "0.146.0",
      parent_thread_id: CODEX_ID,
      source: {
        subagent: {
          thread_spawn: { parent_thread_id: CODEX_ID, depth: 1, agent_role: "explorer" },
        },
      },
    }),
    codexEv(2, "turn_context", { turn_id: "t1", cwd, model: "gpt-5.5-codex-mini", effort: "low" }),
    codexEv(3, "event_msg", tokenCount(2000, 2000, 0, 100)),
  ].join("");
}

const codexDir = (...p: string[]) => path.join(home, ".codex", ...p);

describe("shared/chats: Codex", () => {
  it("readChat reads a Codex rollout and its .zst copy to the same records, with model and effort per turn from turn_context.payload", async () => {
    const plain = path.join(codexDir("sessions", "2026", "10", "19"));
    fs.mkdirSync(plain, { recursive: true });
    fs.writeFileSync(
      path.join(plain, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`),
      codexMain(),
    );
    const [a] = await list("codex");
    const fromPlain = await read(a);

    fs.rmSync(codexDir("sessions"), { recursive: true });
    const archived = codexDir("archived_sessions");
    fs.mkdirSync(archived, { recursive: true });
    fs.writeFileSync(
      path.join(archived, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl.zst`),
      zstdCompressSync(Buffer.from(codexMain())),
    );
    const [b] = await list("codex");
    const fromZst = await read(b);

    expect(fromZst.main).toEqual(fromPlain.main);
    const got = calls(fromPlain.main);
    expect(got).toHaveLength(2);
    expect(got[0]).toMatchObject({ model: "gpt-5.5-codex", effort: "high", time: ms(3) });
    expect(got[0].tokens).toMatchObject({ input: 2000, cacheRead: 9000, output: 500 });
    expect(got[1]).toMatchObject({ model: "gpt-5.5-codex-mini", effort: "low", time: ms(5) });
    expect(got[1].tokens).toMatchObject({ input: 1500, cacheRead: 10000, output: 500 });
  });

  it("listChats skips a Codex rollout that is not valid zstd or cannot be opened, logs each by file name, and still lists the others", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const dir = codexDir("archived_sessions");
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(
        path.join(dir, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl.zst`),
        zstdCompressSync(Buffer.from(codexMain())),
      );
      fs.writeFileSync(path.join(dir, "rollout-2026-10-19T01-01-00-bad.jsonl.zst"), "not zstd");
      const locked = path.join(dir, "rollout-2026-10-19T01-02-00-locked.jsonl");
      fs.writeFileSync(locked, codexMain());
      fs.chmodSync(locked, 0o000);

      const entries = await list("codex");
      expect(entries.map((e) => e.id)).toEqual([CODEX_ID]);
      expect(calls((await read(entries[0])).main)).toHaveLength(2);
      const lines = warn.mock.calls.map((c) => String(c[0]));
      expect(lines).toContainEqual(
        expect.stringMatching(
          /^\[bkit-telemetry\] chat file rollout-2026-10-19T01-01-00-bad\.jsonl\.zst not read: /,
        ),
      );
      expect(lines).toContainEqual(
        expect.stringMatching(
          /^\[bkit-telemetry\] chat file rollout-2026-10-19T01-02-00-locked\.jsonl not read: /,
        ),
      );
      expect(lines.some((l) => l.includes(tmp))).toBe(false);
    } finally {
      warn.mockRestore();
    }
  });

  it("readChat of a Codex rollout removed after it was listed reads no records and logs nothing", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const dir = codexDir("sessions", "2026", "10", "19");
      fs.mkdirSync(dir, { recursive: true });
      const file = path.join(dir, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`);
      fs.writeFileSync(file, codexMain());
      const [entry] = await list("codex");
      fs.rmSync(file);

      expect(calls((await read(entry)).main)).toEqual([]);
      expect(warn).not.toHaveBeenCalled();
    } finally {
      warn.mockRestore();
    }
  });

  it("readChat skips the copied parent history before subagent_history_start_ordinal in a Codex subagent rollout", async () => {
    const dir = codexDir("sessions", "2026", "10", "19");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`), codexMain());
    const cwd = "/tmp/widget";
    fs.writeFileSync(
      path.join(dir, "rollout-2026-10-19T01-02-00-sub-1.jsonl"),
      [
        codexEv(2, "session_meta", {
          id: "sub-1",
          cwd,
          cli_version: "0.146.0",
          parent_thread_id: CODEX_ID,
          subagent_history_start_ordinal: 4,
          source: {
            subagent: {
              thread_spawn: { parent_thread_id: CODEX_ID, depth: 1, agent_role: "worker" },
            },
          },
        }),
        // The copied parent history: its model and its last token_count.
        codexEv(1, "turn_context", { turn_id: "p1", cwd, model: "gpt-5.5-codex", effort: "high" }),
        codexEv(1, "event_msg", tokenCount(99999, 50000, 40000, 777)),
        codexEv(1, "event_msg", { type: "agent_message", message: "parent history" }),
        // The subagent's own lines start here.
        codexEv(2, "event_msg", { type: "agent_message", message: "subagent starts" }),
        codexEv(2, "turn_context", {
          turn_id: "s1",
          cwd,
          model: "gpt-5.5-codex-mini",
          effort: "low",
        }),
        codexEv(3, "event_msg", tokenCount(2000, 2000, 0, 100)),
      ].join(""),
    );
    const [entry] = await list("codex");
    const { subs } = await read(entry);
    expect(subs).toHaveLength(1);
    const got = calls(subs[0].records);
    expect(got).toHaveLength(1);
    expect(got[0]).toMatchObject({ model: "gpt-5.5-codex-mini", effort: "low" });
    expect(got[0].tokens).toMatchObject({ input: 2000, output: 100 });
  });

  it("listChats keys a Codex chat by session_meta.payload.id, folds subagents into it by parent_thread_id with agent from agent_role, and leads a subagent's id to its main chat", async () => {
    const dir = codexDir("sessions", "2026", "10", "19");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`), codexMain());
    // The file name does not hold the id: the session_meta does.
    fs.writeFileSync(path.join(dir, "rollout-2026-10-19T01-02-00-child.jsonl"), codexChild());

    const entries = await list("codex");
    expect(entries.map((e) => e.id)).toEqual([CODEX_ID]);
    const { subs } = await read(entries[0]);
    expect(subs).toHaveLength(1);
    expect(subs[0].agent).toBe("explorer");

    const viaChild = await list("codex", {
      run: { sessions: [], chat: { platform: "codex", id: "child-1" } },
    });
    expect(viaChild.map((e) => e.id)).toEqual([CODEX_ID]);
    expect(viaChild[0].link).toBe("read");
  });

  it("listChats links a Codex chat as read when a run's session fingerprint names one of its spawned subagent threads", async () => {
    const dir = codexDir("sessions", "2026", "10", "19");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `rollout-2026-10-19T01-00-00-${CODEX_ID}.jsonl`), codexMain());
    fs.writeFileSync(path.join(dir, "rollout-2026-10-19T01-02-00-child.jsonl"), codexChild());

    const viaSession = await list("codex", { run: { sessions: [fp("codex", "child-1")] } });
    expect(viaSession.map((e) => [e.id, e.link])).toEqual([[CODEX_ID, "read"]]);
  });
});

// openDb ---------------------------------------------------------------------------------------

describe("shared/chats: openDb", () => {
  it("openDb reads a host database without creating -wal or -shm files beside it and sees rows still in its -wal", async () => {
    const src = path.join(tmp, "src");
    fs.mkdirSync(src);
    const writer = new DatabaseSync(path.join(src, "host.db"));
    try {
      writer.exec(
        "pragma journal_mode = wal; pragma wal_autocheckpoint = 0; create table t (x text); insert into t values ('in-wal')",
      );
      // The host still has the database open: copy what is on disk, the -wal included, no -shm.
      const dir = path.join(tmp, "host");
      fs.mkdirSync(dir);
      const file = path.join(dir, "host.db");
      fs.copyFileSync(path.join(src, "host.db"), file);
      fs.copyFileSync(path.join(src, "host.db-wal"), `${file}-wal`);
      expect(fs.statSync(`${file}-wal`).size).toBeGreaterThan(0);
      const before = fs.readdirSync(dir).sort();
      const walBefore = fs.statSync(`${file}-wal`).size;

      const privateTmp = path.join(tmp, "open-db-tmp");
      fs.mkdirSync(privateTmp);
      vi.stubEnv("TMPDIR", privateTmp);
      try {
        const db = await openDb(file);
        expect(db).not.toBeNull();
        expect(
          db
            ?.prepare("select x from t")
            .all()
            .map((r) => (r as { x: string }).x),
        ).toEqual(["in-wal"]);
        db?.close();
        expect(
          fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-")),
        ).toEqual([]);

        // A non-database file fails to open and must leave no temp copy behind.
        const corrupt = path.join(dir, "not-a-db.db");
        fs.writeFileSync(corrupt, "not sqlite");
        expect(await openDb(corrupt)).toBeNull();
        expect(
          fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-")),
        ).toEqual([]);

        // A copy error (e.g. disk full) must also remove the temp folder immediately.
        const copyFail = vi.spyOn(fs, "copyFileSync").mockImplementationOnce(() => {
          throw new Error("ENOSPC");
        });
        try {
          expect(await openDb(file)).toBeNull();
        } finally {
          copyFail.mockRestore();
        }
        expect(
          fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-")),
        ).toEqual([]);

        expect(fs.readdirSync(dir).sort()).toEqual([...before, "not-a-db.db"].sort());
        expect(fs.statSync(`${file}-wal`).size).toBe(walBefore);
        expect(await openDb(path.join(dir, "missing.db"))).toBeNull();
      } finally {
        vi.unstubAllEnvs();
      }
    } finally {
      writer.close();
    }
  });
});

// OpenCode -------------------------------------------------------------------------------------

describe("shared/chats: OpenCode", () => {
  it("readChat reads OpenCode model, effort from model.variant and agent per message, with tokens, and folds subagents by session_v2.parent_id", async () => {
    const dir = path.join(home, ".local", "share", "opencode");
    fs.mkdirSync(dir, { recursive: true });
    const db = new DatabaseSync(path.join(dir, "opencode.db"));
    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
      time_updated integer, data text)`);
    const ses = db.prepare(
      "insert into session_v2 values (?, 'p', ?, ?, 't', '2.1.2', ?, ?, ?, ?, 'succeeded')",
    );
    const msg = db.prepare("insert into session_message values (?, ?, ?, ?, ?, ?, ?)");
    ses.run("ses_root", null, "/tmp/widget", "plan", ms(0), ms(10), ms(10));
    ses.run("ses_child", "ses_root", "/tmp/widget", "bkit-design-generate", ms(2), ms(4), ms(4));
    const asst = (
      id: string,
      model: string,
      variant: string,
      agent: string,
      input: number,
      read: number,
      output: number,
    ) =>
      JSON.stringify({
        id,
        agent,
        model: { id: model, providerID: "openrouter", variant },
        tokens: { input, output, reasoning: 0, cache: { read, write: 0 } },
        content: [],
      });
    msg.run("m0", "ses_root", "user", 0, ms(0), ms(0), JSON.stringify({ text: "go" }));
    msg.run(
      "m1",
      "ses_root",
      "assistant",
      1,
      ms(1),
      ms(1),
      asst("a1", "anthropic/claude-opus-5.5", "high", "build", 1000, 9000, 50),
    );
    msg.run(
      "m2",
      "ses_root",
      "assistant",
      2,
      ms(5),
      ms(5),
      asst("a2", "anthropic/claude-sonnet-5.5", "max", "plan", 400, 100, 20),
    );
    msg.run(
      "m3",
      "ses_child",
      "assistant",
      3,
      ms(3),
      ms(3),
      asst("c1", "deepseek/deepseek-v4.1-flash", "low", "bkit-design-generate", 500, 0, 5),
    );
    db.close();

    const entries = await list("opencode");
    expect(entries.map((e) => e.id)).toEqual(["ses_root"]);
    const { main, subs } = await read(entries[0]);
    const got = calls(main);
    expect(got).toHaveLength(2);
    expect(got[0]).toMatchObject({
      model: "anthropic/claude-opus-5.5",
      effort: "high",
      agent: "build",
      time: ms(1),
    });
    expect(got[0].tokens).toMatchObject({ input: 1000, cacheRead: 9000, output: 50 });
    expect(got[1]).toMatchObject({
      model: "anthropic/claude-sonnet-5.5",
      effort: "max",
      agent: "plan",
      time: ms(5),
    });
    expect(subs).toHaveLength(1);
    expect(subs[0].agent).toBe("bkit-design-generate");
    expect(calls(subs[0].records)[0]).toMatchObject({
      model: "deepseek/deepseek-v4.1-flash",
      effort: "low",
    });
  });
});

// Cursor ---------------------------------------------------------------------------------------

const asstMsg = (modelName: string | null, text = "work") => ({
  role: "assistant",
  content: [
    {
      type: "text",
      text,
      ...(modelName ? { providerOptions: { cursor: { modelName } } } : {}),
    },
  ],
});

function cursorIde(cwd = "/tmp/widget") {
  const dir = path.join(home, "Library", "Application Support", "Cursor", "User", "globalStorage");
  fs.mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(path.join(dir, "state.vscdb"));
  db.exec(`create table composerHeaders (composerId text primary key, workspaceId text, createdAt integer, lastUpdatedAt integer,
    isArchived integer, isSubagent integer, subagentTypeName text, value text);
    create table cursorDiskKV (key text primary key, value blob)`);
  const kv = db.prepare("insert into cursorDiskKV values (?, ?)");
  const head = db.prepare("insert into composerHeaders values (?, 'w', ?, ?, 0, ?, ?, ?)");
  let h = 0;
  const blob = (m: unknown) => {
    const hex = (++h).toString(16).padStart(64, "0");
    kv.run(`agentKv:blob:${hex}`, Buffer.from(JSON.stringify(m)));
    return Buffer.from(hex, "hex");
  };
  return {
    data(id: string, msgs: unknown[], modelConfig: Record<string, unknown> = {}) {
      const state = pb(
        ...msgs.map((m): Field => [1, blob(m)]),
        [21, pb([1, cwd], [2, "dev"])],
        [22, "ide"],
        [26, ms(0)],
      );
      kv.run(
        `composerData:${id}`,
        Buffer.from(
          JSON.stringify({
            conversationState: "~" + state.toString("base64"),
            generatingBubbleIds: [],
            modelConfig,
          }),
        ),
      );
    },
    header(id: string, sub?: { type: string; parent: string }) {
      head.run(
        id,
        ms(0),
        ms(10),
        sub ? 1 : 0,
        sub?.type ?? null,
        JSON.stringify(
          sub
            ? {
                subagentInfo: {
                  parentComposerId: sub.parent,
                  rootParentConversationId: sub.parent,
                },
              }
            : { workspaceIdentifier: { uri: { fsPath: cwd } } },
        ),
      );
    },
    close: () => db.close(),
  };
}

function cursorCli(
  id: string,
  msgs: unknown[],
  info?: { parentAgentId: string; typeName: string },
  cwd = "/tmp/widget",
) {
  const dir = path.join(home, ".cursor", "chats", "h1", id);
  fs.mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(path.join(dir, "store.db"));
  db.exec(
    "create table meta (key text primary key, value text); create table blobs (id text primary key, data blob)",
  );
  const put = db.prepare("insert into blobs values (?, ?)");
  const store = (buf: Buffer) => {
    const hex = createHash("sha256").update(buf).digest("hex");
    put.run(hex, buf);
    return hex;
  };
  const hashes = msgs.map((m) => store(Buffer.from(JSON.stringify(m))));
  const root = pb(
    ...hashes.map((x): Field => [1, Buffer.from(x, "hex")]),
    [21, pb([1, cwd], [2, "dev"])],
    [22, "cli"],
  );
  const rootId = store(root);
  const metaJson = JSON.stringify({
    latestRootBlobId: rootId,
    ...(info ? { subagentInfo: info } : {}),
  });
  db.prepare("insert into meta values ('0', ?)").run(Buffer.from(metaJson).toString("hex"));
  db.close();
}

describe("shared/chats: Cursor", () => {
  it("listChats folds a Cursor CLI subagent under the chat its store.db meta subagentInfo.parentAgentId names, with agent from typeName", async () => {
    cursorCli("cli-root", [asstMsg("composer-2.5")]);
    cursorCli("cli-sub", [asstMsg("composer-2.5", "sub work")], {
      parentAgentId: "cli-root",
      typeName: "explore",
    });
    const entries = await list("cursor");
    expect(entries.map((e) => e.id)).toEqual(["cli-root"]);
    const { subs } = await read(entries[0]);
    expect(subs).toHaveLength(1);
    expect(subs[0].agent).toBe("explore");
    expect(calls(subs[0].records)).toHaveLength(1);
  });

  it("listChats finds the Cursor CLI chat whose store.db folder is the CURSOR_CONVERSATION_ID value", async () => {
    cursorCli("cli-other", [asstMsg("composer-2.5")]);
    cursorCli("conv-123", [asstMsg("composer-2.5")]);
    const found = await list("cursor", {
      run: { sessions: [], chat: { platform: "cursor", id: "conv-123" } },
    });
    expect(found.map((e) => e.id)).toEqual(["conv-123"]);
    expect(found[0].link).toBe("read");
  });

  it("listChats finds a Cursor IDE chat by its composer id and folds subagents by subagentInfo.parentComposerId, with agent from subagentTypeName", async () => {
    const ide = cursorIde();
    ide.data("cur-root", [asstMsg("composer-2.5")]);
    ide.header("cur-root");
    ide.data("cur-sub", [asstMsg("composer-2.5", "sub work")]);
    ide.header("cur-sub", { type: "explore", parent: "cur-root" });
    ide.close();

    const entries = await list("cursor");
    expect(entries.map((e) => e.id)).toEqual(["cur-root"]);
    expect((await read(entries[0])).subs.map((s) => s.agent)).toEqual(["explore"]);

    for (const id of ["cur-root", "cur-sub"]) {
      const found = await list("cursor", {
        run: { sessions: [], chat: { platform: "cursor", id } },
      });
      expect(found.map((e) => e.id)).toEqual(["cur-root"]);
      expect(found[0].link).toBe("read");
    }
  });

  it("readChat takes Cursor effort from the model name, else from the chat's selectedModels parameters, and never from -fast", async () => {
    const ide = cursorIde();
    ide.data("cur-a", [asstMsg("claude-opus-5-5-high-fast"), asstMsg("composer-2.5")], {
      modelName: "composer-2.5",
      selectedModels: [
        { modelId: "composer-2.5", parameters: [{ id: "reasoning_effort", value: "medium" }] },
      ],
    });
    ide.header("cur-a");
    ide.data("cur-b", [asstMsg("composer-2.5-fast")], { modelName: "composer-2.5-fast" });
    ide.header("cur-b");
    ide.close();

    const entries = await list("cursor");
    const a = calls((await read(entries.find((e) => e.id === "cur-a") as Entry)).main);
    expect(a).toHaveLength(2);
    expect(a[0]).toMatchObject({ model: "claude-opus-5-5-high-fast", effort: "high" });
    expect(a[1]).toMatchObject({ model: "composer-2.5", effort: "medium" });
    const b = calls((await read(entries.find((e) => e.id === "cur-b") as Entry)).main);
    expect(b).toHaveLength(1);
    expect(empty(b[0].effort)).toBeNull();
  });

  it("readChat gives Cursor records no tokens, and an archived IDE parent with no composerData an empty model and effort", async () => {
    const ide = cursorIde();
    // The archived parent: a header and a transcript, no composerData.
    ide.header("cur-arch");
    ide.data("cur-arch-sub", [asstMsg("composer-2.5", "sub work")]);
    ide.header("cur-arch-sub", { type: "explore", parent: "cur-arch" });
    ide.close();
    const tdir = path.join(
      home,
      ".cursor",
      "projects",
      "Users-x-widget",
      "agent-transcripts",
      "cur-arch",
    );
    fs.mkdirSync(tdir, { recursive: true });
    fs.writeFileSync(
      path.join(tdir, "cur-arch.jsonl"),
      line({
        role: "user",
        message: { content: [{ type: "text", text: "<user_query>\nfix\n</user_query>" }] },
      }) + line({ role: "assistant", message: { content: [{ type: "text", text: "on it" }] } }),
    );

    const entries = await list("cursor");
    expect(entries.map((e) => e.id)).toEqual(["cur-arch"]);
    const { main, subs } = await read(entries[0]);
    const parent = calls(main);
    expect(parent.length).toBeGreaterThan(0);
    for (const r of parent) {
      expect(r.model).toBeFalsy();
      expect(r.effort).toBeFalsy();
    }
    expect(subs).toHaveLength(1);
    const sub = calls(subs[0].records);
    expect(sub[0].model).toBe("composer-2.5");
    for (const r of [...parent, ...sub]) expect(noTokens(r)).toBe(true);
  });
});

// Linking a chat to a run ----------------------------------------------------------------------

describe("shared/chats: run links", () => {
  it("listChats links a run's chat by fingerprint as read, and otherwise by repo, issue and time as matched", async () => {
    const repo = path.join(tmp, "widget");
    fs.mkdirSync(repo);
    expect(git(repo, ["init", "-q"])).toBe("");
    expect(git(repo, ["remote", "add", "origin", "git@github.com:acme/widget.git"])).toBe("");
    const start = (min: number) =>
      line({
        type: "user",
        timestamp: at(min),
        cwd: repo,
        message: {
          role: "user",
          content: "<command-name>/bkit-plan</command-name>\n<command-args>650</command-args>",
        },
      });
    const sA = "aaaaaaaa-0000-0000-0000-000000000001";
    const sB = "bbbbbbbb-0000-0000-0000-000000000002";
    const sC = "cccccccc-0000-0000-0000-000000000003";
    writeClaude(
      sA,
      claudeUser(1, "named by fingerprint", repo) +
        claudeAssistant(2, "a1", "claude-opus-5-5", usage(100)),
    );
    writeClaude(sB, start(5) + claudeAssistant(6, "b1", "claude-opus-5-5", usage(100)));
    // Same workflow, but at a time outside the run.
    writeClaude(sC, start(500) + claudeAssistant(501, "c1", "claude-opus-5-5", usage(100)));

    const found = await list("claude-code", {
      run: {
        repo: "acme/widget",
        issue: 650,
        start: ms(0),
        end: ms(60),
        sessions: [fp("claude-code", sA)],
      },
    });
    const byId = Object.fromEntries(found.map((e) => [e.id, e.link]));
    expect(byId).toEqual({ [sA]: "read", [sB]: "matched" });
  });

  it("chatIssues names the issues the chat's /bkit-* workflow starts name", async () => {
    const sid = "11111111-2222-3333-4444-555555555555";
    writeClaude(
      sid,
      claudeUser(0, "<command-name>/bkit-plan</command-name>\n<command-args>650</command-args>") +
        claudeUser(1, "/bkit-build #651") +
        claudeUser(2, "also see #999 please") +
        claudeAssistant(3, "m1", "claude-opus-5-5", usage(100), [
          { type: "tool_use", id: "k1", name: "Skill", input: { skill: "bkit-ship", args: "652" } },
        ]),
    );
    const [entry] = await list("claude-code");
    const { main } = await read(entry);
    const issues = [...new Set(chatIssues(main as never))].sort();
    expect(issues).toEqual([650, 651, 652]);
  });
});

// Antigravity ----------------------------------------------------------------------------------

type Step = { idx: number; type: number; time?: number; pay?: Buffer };
type Gen = {
  model: string;
  label?: string;
  input: number;
  output: number;
  cacheRead: number;
  thinking?: number;
  steps: number[];
  /** Raw bytes written as the packed field 2, replacing the encoded step indices. */
  rawRun?: Buffer;
};

function agyDb(
  file: string,
  {
    steps = [] as Step[],
    gens = [] as Gen[],
    parentSummary = "",
    packed = false,
  }: { steps?: Step[]; gens?: Gen[]; parentSummary?: string; packed?: boolean } = {},
) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`create table steps (idx integer primary key, step_type integer, status integer, has_subtrajectory numeric, metadata blob,
      error_details blob, permissions blob, task_details blob, render_info blob, step_payload blob, step_format integer);
    create table gen_metadata (idx integer primary key, data blob, size integer);
    create table trajectory_metadata_blob (id text primary key, data blob);
    create table conversation_summaries (conversation_id text, parent_conversation_id text, nesting_depth integer)`);
  db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
    pb([2, pbTime(ms(0))], [6, path.basename(file, ".db")]),
  );
  if (parentSummary)
    db.prepare("insert into conversation_summaries values (?, ?, 1)").run(
      path.basename(file, ".db"),
      parentSummary,
    );
  const ins = db.prepare(
    "insert into steps (idx, step_type, status, metadata, step_payload) values (?, ?, 3, ?, ?)",
  );
  for (const s of steps)
    ins.run(s.idx, s.type, pb([1, pbTime(ms(s.time ?? s.idx))]), s.pay ?? pb([19, pb([2, "hi"])]));
  const gen = db.prepare("insert into gen_metadata values (?, ?, 0)");
  gens.forEach((g, i) => {
    const usageFields: Field[] = [
      [2, g.input],
      [3, g.output],
      [5, g.cacheRead],
    ];
    if (g.thinking !== undefined) usageFields.push([9, g.thinking]);
    const inner: Field[] = [
      [19, g.model],
      ...(g.label ? ([[21, g.label]] as Field[]) : []),
      [4, pb(...usageFields)],
      ...g.steps.map((s): Field => [2, s]),
    ];
    const stepFields: Field[] = packed
      ? [[2, g.rawRun ?? Buffer.concat(g.steps.map(varint))]]
      : g.steps.map((s): Field => [2, s]);
    gen.run(i, pb([1, pb(...inner)], ...stepFields));
  });
  db.close();
}
const agyFile = (root: string, id: string) =>
  path.join(home, ".gemini", root, "conversations", `${id}.db`);

describe("shared/chats: Antigravity", () => {
  it("readChat reads an Antigravity model from 1.19 without its effort suffix, and effort from the 1.21 suffix, else the 1.19 suffix", async () => {
    agyDb(agyFile("antigravity-ide", "ag-1"), {
      steps: [
        { idx: 0, type: 14 },
        { idx: 1, type: 15 },
        { idx: 2, type: 15 },
        { idx: 3, type: 15 },
      ],
      gens: [
        {
          model: "gemini-3.5-pro",
          label: "Gemini 3.5 Pro (High)",
          input: 10,
          output: 1,
          cacheRead: 1,
          steps: [1],
        },
        { model: "gemini-3.5-flash-medium", input: 10, output: 1, cacheRead: 1, steps: [2] },
        { model: "gemini-3.5-flash-lite", input: 10, output: 1, cacheRead: 1, steps: [3] },
      ],
    });
    const [entry] = await list("antigravity");
    const got = calls((await read(entry)).main);
    expect(got).toHaveLength(3);
    expect(got[0].model).toBe("gemini-3.5-pro");
    expect(got[0].effort?.toLowerCase()).toBe("high");
    expect(got[1].model).toBe("gemini-3.5-flash");
    expect(got[1].effort?.toLowerCase()).toBe("medium");
    expect(got[2].model).toBe("gemini-3.5-flash-lite");
    expect(empty(got[2].effort)).toBeNull();
  });

  it("readChat reads Antigravity tokens, context and call times from the .db, with cache-write empty and thinking from 1.4.9", async () => {
    agyDb(agyFile("antigravity", "ag-2"), {
      steps: [
        { idx: 0, type: 14 },
        { idx: 1, type: 15, time: 1 },
        { idx: 2, type: 15, time: 4 },
      ],
      gens: [
        {
          model: "gemini-3.8-flash",
          input: 1000,
          output: 40,
          cacheRead: 4000,
          thinking: 7,
          steps: [1],
        },
        { model: "gemini-3.8-flash", input: 200, output: 60, cacheRead: 5000, steps: [2] },
      ],
    });
    const [entry] = await list("antigravity");
    const got = calls((await read(entry)).main);
    expect(got).toHaveLength(2);
    expect(got[0].tokens).toMatchObject({ input: 1000, output: 40, cacheRead: 4000, thinking: 7 });
    expect(empty(got[0].tokens?.cacheWrite)).toBeNull();
    expect(got[1].tokens).toMatchObject({ input: 200, output: 60, cacheRead: 5000 });
    expect(empty(got[1].tokens?.cacheWrite)).toBeNull();
    // Context is input + cache-read.
    expect(got.map(ctxOf)).toEqual([5000, 5200]);
    expect(got.map((r) => r.time)).toEqual([ms(1), ms(4)]);
  });

  it("readChat times an Antigravity model call from packed step indices in gen_metadata", async () => {
    agyDb(agyFile("antigravity", "ag-packed"), {
      packed: true,
      steps: [
        { idx: 0, type: 14 },
        { idx: 1, type: 15, time: 7 },
        { idx: 2, type: 15, time: 9 },
      ],
      gens: [
        // One packed run of two step indices: the call takes its first step's time.
        { model: "gemini-3.8-flash", input: 10, output: 1, cacheRead: 5, steps: [1, 2] },
        // A packed run cut short in the middle of a varint gives no index, and no throw.
        {
          model: "gemini-3.8-flash",
          input: 20,
          output: 1,
          cacheRead: 5,
          steps: [],
          rawRun: Buffer.from([0x81]),
        },
      ],
    });
    const [entry] = await list("antigravity");
    const got = calls((await read(entry)).main);
    expect(got).toHaveLength(2);
    expect(got[0].time).toBe(ms(7));
    expect(got[1].time).toBeNull();
    expect(got[1].tokens).toMatchObject({ input: 20 });
  });

  const brief = (text: string) => pb([114, pb([4, pb([3, "ag-spawner"], [4, text])])]);
  const childSteps = (text: string): Step[] => [
    { idx: 0, type: 14 },
    { idx: 1, type: 101, pay: brief(text) },
    { idx: 2, type: 15 },
  ];
  const oneGen: Gen = { model: "gemini-3.5-flash", input: 10, output: 1, cacheRead: 1, steps: [2] };

  function makeSpawnerTree() {
    agyDb(agyFile("antigravity", "ag-manager"), {
      steps: [
        { idx: 0, type: 14 },
        { idx: 1, type: 15 },
      ],
      gens: [{ ...oneGen, steps: [1] }],
    });
    agyDb(agyFile("antigravity", "ag-spawner"), {
      steps: [
        { idx: 0, type: 14 },
        { idx: 1, type: 15 },
      ],
      gens: [{ ...oneGen, steps: [1] }],
    });
    const agent = (n: string) => `/repo/.agents/plugins/bkit/agents/${n}.md`;
    const briefs: Record<string, string> = {
      "ag-c1": `Read ${agent("bkit-build-tests")} and write the tests.`,
      "ag-c2": "Do the thing, no agent file named.",
      "ag-c3": `Read ${agent("bkit-plan-generate")} then ${agent("bkit-plan-review")}.`,
    };
    for (const [id, text] of Object.entries(briefs))
      agyDb(agyFile("antigravity", id), {
        steps: childSteps(text),
        gens: [oneGen],
        // The summaries point at the manager chat; they are not the spawner.
        parentSummary: "ag-manager",
      });
  }

  it("readChat names an Antigravity subagent's agent from the one bkit agent path in its brief, and none when the brief names none or several", async () => {
    makeSpawnerTree();
    const entries = await list("antigravity");
    const spawner = entries.find((e) => e.id === "ag-spawner") as Entry;
    const { subs } = await read(spawner);
    expect(subs).toHaveLength(3);
    const agents = subs.map((s) => s.agent);
    expect(agents.filter((a) => a === "bkit-build-tests")).toHaveLength(1);
    expect(agents.filter((a) => a === null)).toHaveLength(2);
  });

  it("listChats folds an Antigravity subagent under the chat its step 1 sender 114.4.3 names, not under the manager chat", async () => {
    makeSpawnerTree();
    const entries = await list("antigravity");
    expect(entries.map((e) => e.id).sort()).toEqual(["ag-manager", "ag-spawner"]);
    expect((await read(entries.find((e) => e.id === "ag-manager") as Entry)).subs).toHaveLength(0);
    expect((await read(entries.find((e) => e.id === "ag-spawner") as Entry)).subs).toHaveLength(3);
  });

  it("listChats lists Antigravity chats under all three roots once each and skips .pb files", async () => {
    const plain: Gen = {
      model: "gemini-3.5-flash",
      input: 10,
      output: 1,
      cacheRead: 1,
      steps: [1],
    };
    const steps: Step[] = [
      { idx: 0, type: 14 },
      { idx: 1, type: 15 },
    ];
    agyDb(agyFile("antigravity", "ag-a"), { steps, gens: [plain] });
    agyDb(agyFile("antigravity-cli", "ag-b"), { steps, gens: [plain] });
    agyDb(agyFile("antigravity-ide", "ag-c"), { steps, gens: [plain] });
    // The same chat under two roots.
    agyDb(agyFile("antigravity", "ag-c"), { steps, gens: [plain] });
    fs.writeFileSync(
      path.join(home, ".gemini", "antigravity", "conversations", "ag-old.pb"),
      Buffer.from([1, 2, 3]),
    );
    const appData = path.join(tmp, "app-data");
    agyDb(path.join(appData, "conversations", "ag-e.db"), { steps, gens: [plain] });

    const entries = await withEnv("ANTIGRAVITY_APP_DATA_DIR", appData, () => list("antigravity"));
    expect(entries.map((e) => e.id).sort()).toEqual(["ag-a", "ag-b", "ag-c", "ag-e"]);
  });

  it("readChat falls back to the Antigravity transcript's PLANNER_RESPONSE.model for model and effort when the .db cannot be read", async () => {
    const id = "ag-t";
    fs.mkdirSync(path.dirname(agyFile("antigravity", id)), { recursive: true });
    fs.writeFileSync(agyFile("antigravity", id), "this is not a database");
    const logs = path.join(
      home,
      ".gemini",
      "antigravity",
      "brain",
      id,
      ".system_generated",
      "logs",
    );
    fs.mkdirSync(logs, { recursive: true });
    fs.writeFileSync(
      path.join(logs, "transcript.jsonl"),
      line({ type: "SYSTEM_MESSAGE", created_at: at(0), content: "system" }) +
        line({
          type: "PLANNER_RESPONSE",
          created_at: at(1),
          model: "gemini-3.5-pro-high",
          input_tokens: 300,
          cache_read_tokens: 700,
        }) +
        line({
          type: "PLANNER_RESPONSE",
          created_at: at(2),
          model: "gemini-3.5-flash-lite",
          input_tokens: 10,
          cache_read_tokens: 20,
        }),
    );
    const entries = await list("antigravity");
    expect(entries.map((e) => e.id)).toEqual([id]);
    const got = calls((await read(entries[0])).main);
    expect(got).toHaveLength(2);
    expect(got[0].model).toBe("gemini-3.5-pro");
    expect(got[0].effort?.toLowerCase()).toBe("high");
    expect(got[0].time).toBe(ms(1));
    expect(ctxOf(got[0])).toBe(1000);
    expect(got[1].model).toBe("gemini-3.5-flash-lite");
    expect(empty(got[1].effort)).toBeNull();
  });

  it("listChats skips an Antigravity conversation whose workspace file URL cannot be turned into a path and still lists the others", async () => {
    const plain: Gen = {
      model: "gemini-3.5-flash",
      input: 10,
      output: 1,
      cacheRead: 1,
      steps: [1],
    };
    const steps: Step[] = [
      { idx: 0, type: 14 },
      { idx: 1, type: 15 },
    ];
    agyDb(agyFile("antigravity", "ag-good"), { steps, gens: [plain] });
    // Workspace URLs `fileURLToPath` rejects: a host other than localhost, and an encoded `/`.
    const badUrl = (id: string, url: string) => {
      agyDb(agyFile("antigravity", id), { steps, gens: [plain] });
      const db = new DatabaseSync(agyFile("antigravity", id));
      db.prepare("update trajectory_metadata_blob set data = ?").run(
        pb([1, pb([1, url])], [2, pbTime(ms(0))], [6, id]),
      );
      db.close();
    };
    badUrl("ag-host", "file://server/share/widget");
    badUrl("ag-slash", "file:///tmp/a%2Fwidget");

    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const entries = await list("antigravity");
      expect(entries.map((e) => e.id)).toEqual(["ag-good"]);
      expect(calls((await read(entries[0])).main)).toHaveLength(1);
      const lines = warn.mock.calls.map((c) => String(c[0]));
      expect(
        lines.filter((l) =>
          l.startsWith("[bkit-telemetry] antigravity workspace URL has no local path: "),
        ),
      ).toHaveLength(2);
    } finally {
      warn.mockRestore();
    }
  });

  it("readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace", async () => {
    const steps: Step[] = [
      { idx: 0, type: 14 },
      { idx: 1, type: 15 },
    ];
    const file = agyFile("antigravity", "ag-late-url");
    agyDb(file, {
      steps,
      gens: [{ model: "gemini-3.5-flash", input: 10, output: 1, cacheRead: 1, steps: [1] }],
    });
    const entries = await list("antigravity");
    expect(entries.map((e) => e.id)).toEqual(["ag-late-url"]);
    // The host rewrites the conversation between the listing and the read.
    const db = new DatabaseSync(file);
    db.prepare("update trajectory_metadata_blob set data = ?").run(
      pb([1, pb([1, "file://server/share/widget"])], [2, pbTime(ms(0))], [6, "ag-late-url"]),
    );
    db.close();

    const chat = await read(entries[0]);
    expect(calls(chat.main)).toHaveLength(1);
    expect(chat.main.filter((r) => r.kind === "meta").map((r) => r.cwd)).toEqual([null]);
  });

  it("readChat reads an Antigravity conversation whose metadata table lost its data column after it was listed", async () => {
    const steps: Step[] = [
      { idx: 0, type: 14 },
      { idx: 1, type: 15 },
    ];
    const file = agyFile("antigravity", "ag-late-col");
    agyDb(file, {
      steps,
      gens: [{ model: "gemini-3.5-flash", input: 10, output: 1, cacheRead: 1, steps: [1] }],
    });
    const entries = await list("antigravity");
    expect(entries.map((e) => e.id)).toEqual(["ag-late-col"]);
    const db = new DatabaseSync(file);
    db.exec("alter table trajectory_metadata_blob rename column data to payload");
    db.close();

    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      expect(calls((await read(entries[0])).main)).toHaveLength(1);
      expect(warn.mock.calls.map((c) => String(c[0]))).toContainEqual(
        expect.stringMatching(
          /^\[bkit-telemetry\] antigravity chat ag-late-col metadata not read: .*no such column: data/,
        ),
      );
    } finally {
      warn.mockRestore();
    }
  });

  it("an Antigravity run listing copies no conversation database last written before the run started", () => {
    const antigravityDir = path.join(tmp, "agy-app-data");
    const plain: Gen = {
      model: "gemini-3.5-flash",
      input: 10,
      output: 1,
      cacheRead: 1,
      steps: [1],
    };
    const steps: Step[] = [
      { idx: 0, type: 14 },
      { idx: 1, type: 15 },
    ];
    // Last written two hours before the run: it cannot belong to the run.
    const stale = path.join(antigravityDir, "conversations", "ag-stale.db");
    agyDb(stale, { steps, gens: [plain] });
    fs.utimesSync(stale, ms(-120) / 1000, ms(-120) / 1000);
    // Also old, but the run's session row names it: still listed.
    const named = path.join(antigravityDir, "conversations", "ag-named.db");
    agyDb(named, { steps, gens: [plain] });
    fs.utimesSync(named, ms(-120) / 1000, ms(-120) / 1000);
    // `listChatsSync` must never copy `ag-stale.db` and must remove any temp copy before returning.
    const privateTmp = path.join(tmp, "private-tmp");
    fs.mkdirSync(privateTmp);
    vi.stubEnv("TMPDIR", privateTmp);
    const copySpy = vi.spyOn(fs, "copyFileSync");
    let copiedSources: string[] = [];
    let entries: ReturnType<typeof listChatsSync>;
    try {
      entries = listChatsSync(home, {
        platforms: ["antigravity"],
        antigravityDir,
        run: {
          sessions: [fp("antigravity", "ag-named")],
          repo: "acme/widget",
          issue: 12,
          start: ms(0),
          end: ms(60),
        },
      });
      copiedSources = copySpy.mock.calls.map(([src]) => String(src));
    } finally {
      copySpy.mockRestore();
      vi.unstubAllEnvs();
    }
    expect(copiedSources).toContain(named);
    expect(copiedSources).not.toContain(stale);
    expect(fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-"))).toEqual(
      [],
    );
    expect(entries.map((e) => [e.id, e.link])).toEqual([["ag-named", "read"]]);
  });

  it("listChats then readChat for OpenCode, Cursor and Antigravity leave no bkit-chats-db copy in TMPDIR", async () => {
    const ocDir = path.join(home, ".local", "share", "opencode");
    fs.mkdirSync(ocDir, { recursive: true });
    const ocDb = new DatabaseSync(path.join(ocDir, "opencode.db"));
    ocDb.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
      version text, agent text, time_created integer, time_updated integer, time_idle integer);
      create table session_message (id text primary key, session_id text, type text, seq integer,
      time_created integer, time_updated integer, data text)`);
    ocDb
      .prepare("insert into session_v2 values (?, 'p1', null, ?, 't', '1.0', null, ?, ?, ?)")
      .run("oc-clean", "/repo", ms(0), ms(2), ms(2));
    ocDb.prepare("insert into session_message values (?, ?, 'assistant', 1, ?, ?, ?)").run(
      "m1",
      "oc-clean",
      ms(1),
      ms(1),
      JSON.stringify({
        role: "assistant",
        model: { modelID: "claude-opus-5-5", variant: "high" },
        tokens: { input: 10, output: 5 },
      }),
    );
    ocDb.close();

    const agDir = path.join(tmp, "agy-clean");
    agyDb(path.join(agDir, "conversations", "ag-clean.db"), {
      steps: [
        { idx: 0, type: 14 },
        { idx: 1, type: 15 },
      ],
      gens: [{ model: "gemini-3.5-flash", input: 100, output: 10, cacheRead: 0, steps: [1] }],
    });

    const ide = cursorIde("/repo");
    ide.data("cur-clean", [asstMsg("claude-opus-5-5-high")]);
    ide.header("cur-clean");
    ide.close();

    const privateTmp = path.join(tmp, "cleanup-tmp");
    fs.mkdirSync(privateTmp);
    vi.stubEnv("TMPDIR", privateTmp);
    try {
      const entries = await listChats(home, {
        platforms: ["opencode", "cursor", "antigravity"],
        antigravityDir: agDir,
      });
      expect(
        fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-")),
      ).toEqual([]);
      expect(entries.map((e) => e.id).sort()).toEqual(["ag-clean", "cur-clean", "oc-clean"]);
      for (const entry of entries) {
        const contents = await readChat(entry);
        expect(contents.main.length).toBeGreaterThanOrEqual(0);
      }
      expect(
        fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-")),
      ).toEqual([]);
    } finally {
      vi.unstubAllEnvs();
    }
  });
});

// Live context-size readers and shared token validation ----------------------------------------

describe("shared/chats: live context-size readers", () => {
  const writeAgyTranscript = (rootDir: string, id: string, content: string): string => {
    const file = path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content, "utf8");
    return file;
  };

  const makeOpencodeDb = (dbPath: string): DatabaseSync => {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const db = new DatabaseSync(dbPath);
    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
      time_updated integer, data text)`);
    return db;
  };

  it("readAntigravityContextSize reads last PLANNER_RESPONSE tokens via 256 KiB tail read", () => {
    expect(TAIL_READ_BUDGET).toBe(256 * 1024);
    const appDataDir = path.join(tmp, "agy-data");
    const padPayload = "x".repeat(4000);
    const lines: string[] = [
      line({
        type: "PLANNER_RESPONSE",
        created_at: at(0),
        model: "gemini-3.5-pro",
        input_tokens: 100,
        cache_read_tokens: 200,
      }),
    ];
    for (let i = 0; i < 70; i++) {
      lines.push(line({ type: "TOOL_RESULT", created_at: at(1), text: padPayload }));
    }
    lines.push(
      line({
        type: "PLANNER_RESPONSE",
        created_at: at(2),
        model: "gemini-3.5-pro",
        input_tokens: 12480,
        cache_read_tokens: 300000,
      }),
      line({ type: "SYSTEM_MESSAGE", created_at: at(3), text: "trailing event" }),
    );
    const file = writeAgyTranscript(appDataDir, "conv-tail", lines.join(""));
    expect(fs.statSync(file).size).toBeGreaterThan(TAIL_READ_BUDGET);

    expect(readAntigravityContextSize("conv-tail", { appDataDir })).toEqual({
      ok: true,
      size: 312480,
    });

    // Also resolves via home/.gemini/antigravity when appDataDir is omitted.
    const defaultRoot = path.join(home, ".gemini", "antigravity");
    writeAgyTranscript(
      defaultRoot,
      "conv-home",
      line({
        type: "PLANNER_RESPONSE",
        created_at: at(1),
        model: "gemini-3.5-pro",
        input_tokens: 5000,
        cache_read_tokens: 25000,
      }),
    );
    expect(readAntigravityContextSize("conv-home", { home })).toEqual({
      ok: true,
      size: 30000,
    });
  });

  it("readAntigravityContextSize reports missing, unparseable, no-tokens, oversize-record, and invalid id", () => {
    const appDataDir = path.join(tmp, "agy-unreadable");

    expect(readAntigravityContextSize("does-not-exist", { appDataDir })).toEqual({
      ok: false,
      reason: "missing",
    });
    expect(readAntigravityContextSize("../etc/passwd", { appDataDir })).toEqual({
      ok: false,
      reason: "missing",
    });
    expect(readAntigravityContextSize("", { appDataDir })).toEqual({
      ok: false,
      reason: "missing",
    });
    expect(readAntigravityContextSize("bad id", { appDataDir })).toEqual({
      ok: false,
      reason: "missing",
    });

    writeAgyTranscript(appDataDir, "conv-bad-json", "{not valid json\n");
    expect(readAntigravityContextSize("conv-bad-json", { appDataDir })).toEqual({
      ok: false,
      reason: "unparseable",
    });

    // < 256 KiB valid JSONL with no PLANNER_RESPONSE -> no-tokens (not oversize-record).
    writeAgyTranscript(
      appDataDir,
      "conv-no-planner",
      line({ type: "SYSTEM_MESSAGE", created_at: at(0), text: "hello" }) +
        line({ type: "USER_MESSAGE", created_at: at(1), text: "hi" }),
    );
    expect(readAntigravityContextSize("conv-no-planner", { appDataDir })).toEqual({
      ok: false,
      reason: "no-tokens",
    });

    // PLANNER_RESPONSE missing input_tokens or with negative tokens -> no-tokens (never 0).
    writeAgyTranscript(
      appDataDir,
      "conv-missing-tokens",
      line({ type: "PLANNER_RESPONSE", created_at: at(0), model: "gemini-3.5-pro" }) +
        line({
          type: "PLANNER_RESPONSE",
          created_at: at(1),
          model: "gemini-3.5-pro",
          input_tokens: -10,
          cache_read_tokens: 100,
        }),
    );
    expect(readAntigravityContextSize("conv-missing-tokens", { appDataDir })).toEqual({
      ok: false,
      reason: "no-tokens",
    });

    // Single record larger than 256 KiB at EOF -> oversize-record.
    writeAgyTranscript(
      appDataDir,
      "conv-oversize",
      line({
        type: "PLANNER_RESPONSE",
        created_at: at(0),
        input_tokens: 1000,
        text: "z".repeat(TAIL_READ_BUDGET + 2048),
      }),
    );
    expect(readAntigravityContextSize("conv-oversize", { appDataDir })).toEqual({
      ok: false,
      reason: "oversize-record",
    });
  });

  it("agyTranscriptRecords and opencodeRecords share token validation and reject negative or missing token fields", async () => {
    const agyRoot = path.join(home, ".gemini", "antigravity");
    writeAgyTranscript(
      agyRoot,
      "ag-validate",
      [
        line({
          type: "PLANNER_RESPONSE",
          created_at: at(0),
          model: "gemini-3.5-pro-high",
          input_tokens: 1000,
          output_tokens: 40,
        }),
        line({
          type: "PLANNER_RESPONSE",
          created_at: at(1),
          model: "gemini-3.5-flash-medium",
          input_tokens: -5,
          cache_read_tokens: 100,
        }),
        line({
          type: "PLANNER_RESPONSE",
          created_at: at(2),
          model: "gemini-3.5-flash",
          output_tokens: 20,
        }),
        line({
          type: "PLANNER_RESPONSE",
          created_at: at(3),
          model: "gemini-3.5-pro-low",
          input_tokens: 100,
          cache_read_tokens: -1,
        }),
      ].join(""),
    );
    const agyEntries = await listChats(home, {
      platforms: ["antigravity"],
      run: {
        repo: "owner/repo",
        issue: null,
        start: ms(0) - 60_000,
        end: ms(10),
        sessions: [fp("antigravity", "ag-validate")],
      },
    });
    const agyEntry = agyEntries.find((e) => e.id === "ag-validate");
    expect(agyEntry).toBeDefined();
    const agyCalls = calls((await read(agyEntry!)).main);
    expect(agyCalls).toHaveLength(4);
    expect(agyCalls[0]).toMatchObject({
      model: "gemini-3.5-pro",
      effort: "high",
      tokens: { input: 1000, cacheWrite: null, cacheRead: null, output: 40, thinking: null },
    });
    expect(agyCalls[1]).toMatchObject({
      model: "gemini-3.5-flash",
      effort: "medium",
      tokens: null,
    });
    expect(agyCalls[2]).toMatchObject({
      model: "gemini-3.5-flash",
      tokens: null,
    });
    expect(agyCalls[3]).toMatchObject({
      model: "gemini-3.5-pro",
      effort: "low",
      tokens: null,
    });

    const ocDbPath = path.join(home, ".local", "share", "opencode", "opencode.db");
    const db = makeOpencodeDb(ocDbPath);
    db.prepare(
      "insert into session_v2 values ('ses_val', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
    ).run(ms(0), ms(5), ms(5));
    const msg = db.prepare(
      "insert into session_message values (?, 'ses_val', 'assistant', ?, ?, ?, ?)",
    );
    msg.run(
      "m1",
      1,
      ms(1),
      ms(1),
      JSON.stringify({
        id: "a1",
        agent: "build",
        model: { id: "anthropic/claude-sonnet-5.5", variant: "high" },
        tokens: { input: 500, output: 10 },
        content: [],
      }),
    );
    msg.run(
      "m2",
      2,
      ms(2),
      ms(2),
      JSON.stringify({
        id: "a2",
        agent: "build",
        model: { id: "anthropic/claude-sonnet-5.5", variant: "medium" },
        tokens: { input: -10, output: 5 },
        content: [],
      }),
    );
    msg.run(
      "m3",
      3,
      ms(3),
      ms(3),
      JSON.stringify({
        id: "a3",
        agent: "build",
        model: { id: "anthropic/claude-opus-5.5", variant: "low" },
        content: [],
      }),
    );
    msg.run(
      "m4",
      4,
      ms(4),
      ms(4),
      JSON.stringify({
        id: "a4",
        agent: "build",
        model: { id: "anthropic/claude-opus-5.5", variant: "low" },
        tokens: { input: 100, cache: { read: -5 } },
        content: [],
      }),
    );
    db.close();

    const ocEntries = await listChats(home, { platforms: ["opencode"] });
    const ocEntry = ocEntries.find((e) => e.id === "ses_val");
    expect(ocEntry).toBeDefined();
    const ocCalls = calls((await read(ocEntry!)).main);
    expect(ocCalls).toHaveLength(4);
    expect(ocCalls[0]).toMatchObject({
      model: "anthropic/claude-sonnet-5.5",
      effort: "high",
      tokens: { input: 500, cacheRead: null, output: 10 },
    });
    expect(ocCalls[1]).toMatchObject({
      model: "anthropic/claude-sonnet-5.5",
      effort: "medium",
      tokens: null,
    });
    expect(ocCalls[2]).toMatchObject({
      model: "anthropic/claude-opus-5.5",
      effort: "low",
      tokens: null,
    });
    expect(ocCalls[3]).toMatchObject({
      model: "anthropic/claude-opus-5.5",
      effort: "low",
      tokens: null,
    });
  });

  it("readOpencodeContextSize reads last completed assistant message tokens from opencode.db", () => {
    const ocDbPath = path.join(tmp, "oc-live", "opencode.db");
    const db = makeOpencodeDb(ocDbPath);
    db.prepare(
      "insert into session_v2 values ('ses_live', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
    ).run(ms(0), ms(10), ms(10));
    const msg = db.prepare("insert into session_message values (?, 'ses_live', ?, ?, ?, ?, ?)");
    msg.run("m0", "user", 0, ms(0), ms(0), JSON.stringify({ text: "start" }));
    msg.run(
      "m1",
      "assistant",
      1,
      ms(1),
      ms(1),
      JSON.stringify({
        id: "a1",
        tokens: { input: 1000, output: 50, cache: { read: 2000, write: 500 } },
      }),
    );
    msg.run(
      "m2",
      "assistant",
      2,
      ms(2),
      ms(2),
      JSON.stringify({
        id: "a2",
        tokens: { input: 5000, output: 80, cache: { read: 310000, write: 12000 } },
      }),
    );
    // Newer aborted / tool-only assistant row without tokens must not mask seq 2.
    msg.run("m3", "assistant", 3, ms(3), ms(3), JSON.stringify({ id: "a3", content: [] }));
    db.close();

    expect(readOpencodeContextSize("ses_live", { opencodeDb: ocDbPath })).toEqual({
      ok: true,
      size: 315000,
    });
  });

  it("readOpencodeContextSize reports missing, unparseable, no-tokens, and invalid id", () => {
    const ocDbPath = path.join(tmp, "oc-err", "opencode.db");

    expect(readOpencodeContextSize("../escape", { opencodeDb: ocDbPath })).toEqual({
      ok: false,
      reason: "missing",
    });
    expect(readOpencodeContextSize("", { opencodeDb: ocDbPath })).toEqual({
      ok: false,
      reason: "missing",
    });
    expect(readOpencodeContextSize("ses_missing_db", { opencodeDb: ocDbPath })).toEqual({
      ok: false,
      reason: "missing",
    });

    // Corrupt non-SQLite file -> unparseable.
    const corruptDb = path.join(tmp, "oc-corrupt", "opencode.db");
    fs.mkdirSync(path.dirname(corruptDb), { recursive: true });
    fs.writeFileSync(corruptDb, "not a sqlite file", "utf8");
    expect(readOpencodeContextSize("ses_any", { opencodeDb: corruptDb })).toEqual({
      ok: false,
      reason: "unparseable",
    });

    const db = makeOpencodeDb(ocDbPath);
    db.prepare(
      "insert into session_v2 values ('ses_empty', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
    ).run(ms(0), ms(1), ms(1));
    db.prepare(
      "insert into session_v2 values ('ses_badjson', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
    ).run(ms(0), ms(1), ms(1));
    db.prepare(
      "insert into session_message values ('m_bad', 'ses_badjson', 'assistant', 1, ?, ?, ?)",
    ).run(ms(1), ms(1), "{corrupt json");
    db.close();

    expect(readOpencodeContextSize("ses_unknown", { opencodeDb: ocDbPath })).toEqual({
      ok: false,
      reason: "missing",
    });
    expect(readOpencodeContextSize("ses_empty", { opencodeDb: ocDbPath })).toEqual({
      ok: false,
      reason: "no-tokens",
    });
    expect(readOpencodeContextSize("ses_badjson", { opencodeDb: ocDbPath })).toEqual({
      ok: false,
      reason: "unparseable",
    });
  });

  it("readOpencodeContextSize returns unparseable instead of throwing when session_message schema lacks expected columns", () => {
    const driftedDb = path.join(tmp, "oc-schema-drift", "opencode.db");
    fs.mkdirSync(path.dirname(driftedDb), { recursive: true });
    const db = new DatabaseSync(driftedDb);
    db.exec("create table session_message (id text primary key, payload text)");
    db.close();

    expect(readOpencodeContextSize("ses_drift", { opencodeDb: driftedDb })).toEqual({
      ok: false,
      reason: "unparseable",
    });
  });

  it("listOpencode honors ListOptions.opencodeDb override for isolated testing", async () => {
    const customDb = path.join(tmp, "isolated-oc", "custom-opencode.db");
    const db = makeOpencodeDb(customDb);
    db.prepare(
      "insert into session_v2 values ('ses_custom', 'p', null, '/tmp/w', 't', '2.1.4', 'plan', ?, ?, ?, 'succeeded')",
    ).run(ms(0), ms(5), ms(5));
    db.prepare(
      "insert into session_message values ('m1', 'ses_custom', 'assistant', 1, ?, ?, ?)",
    ).run(
      ms(1),
      ms(1),
      JSON.stringify({
        id: "a1",
        agent: "plan",
        model: { id: "anthropic/claude-opus-5.5", variant: "high" },
        tokens: { input: 200, output: 10, cache: { read: 800, write: 0 } },
        content: [],
      }),
    );
    db.close();

    const entries = listChatsSync(home, { platforms: ["opencode"], opencodeDb: customDb });
    expect(entries.map((e) => e.id)).toEqual(["ses_custom"]);
    const got = calls((await read(entries[0])).main);
    expect(got).toHaveLength(1);
    expect(got[0].tokens).toMatchObject({ input: 200, cacheRead: 800 });
  });
});

// One place for every host's chat-file location ------------------------------------------------

describe("shared/chats: the only reader", () => {
  it("no engine or harvest file outside shared/chats.ts names a host's chat-file location", () => {
    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
    const LOCATIONS = [
      /system_generated/,
      /rollout-/,
      /opencode\.db/,
      /state\.vscdb/,
      /agent-transcripts/,
      /"subagents"\s*\)/,
      /"brain"/,
      /"conversations"/,
    ];
    const hits = chatLocationHits(root, [".bkit/core/engine", "scripts/harvest"], LOCATIONS);
    expect(hits).toEqual([]);
  });
});
